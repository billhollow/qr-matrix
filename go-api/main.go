package main

import (
	"bytes"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"gonum.org/v1/gonum/mat"
)

func main() {
	app := fiber.New()

	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowHeaders: "Origin, Content-Type, Accept",
	}))

	// Ruta principal para descomposición QR
	app.Post("/api/qr", func(c *fiber.Ctx) error {
		// 1. Recibir la matriz del usuario
		var requestData struct {
			Matrix [][]float64 `json:"matrix"`
		}

		if err := c.BodyParser(&requestData); err != nil {
			return c.Status(400).JSON(fiber.Map{
				"error": "Datos inválidos. Envía una matriz en formato JSON",
				"ejemplo": map[string]interface{}{
					"matrix": [][]float64{{1, 2}, {3, 4}},
				},
			})
		}

		// 2. Verificar que la matriz no esté vacía
		if len(requestData.Matrix) == 0 {
			return c.Status(400).JSON(fiber.Map{
				"error": "La matriz no puede estar vacía",
			})
		}

		// 3. Convertir a formato de gonum
		rows := len(requestData.Matrix)
		cols := len(requestData.Matrix[0])
		flatData := make([]float64, rows*cols)

		// Poner todos los números en un solo array
		for i := 0; i < rows; i++ {
			for j := 0; j < cols; j++ {
				flatData[i*cols+j] = requestData.Matrix[i][j]
			}
		}

		// 4. Crear la matriz y hacer QR
		A := mat.NewDense(rows, cols, flatData)
		var qr mat.QR
		qr.Factorize(A)

		// Extraer Q y R
		var Q, R mat.Dense
		qr.QTo(&Q)
		qr.RTo(&R)

		// 5. Convertir de vuelta a arrays normales
		qRows, qCols := Q.Dims()
		qMatrix := make([][]float64, qRows)
		for i := 0; i < qRows; i++ {
			qMatrix[i] = make([]float64, qCols)
			for j := 0; j < qCols; j++ {
				qMatrix[i][j] = Q.At(i, j)
			}
		}

		rRows, rCols := R.Dims()
		rMatrix := make([][]float64, rRows)
		for i := 0; i < rRows; i++ {
			rMatrix[i] = make([]float64, rCols)
			for j := 0; j < rCols; j++ {
				rMatrix[i][j] = R.At(i, j)
			}
		}

		// 6. Preparar datos para enviar a Node.js
		payload := map[string]interface{}{
			"Q":        qMatrix,
			"R":        rMatrix,
			"original": requestData.Matrix,
		}

		// 7. Enviar a la API de Node.js
		nodeURL := os.Getenv("NODE_API_URL")
		if nodeURL == "" {
			nodeURL = "http://localhost:3001"
		}

		var stats map[string]interface{}

		// Intentar conectar con Node.js
		client := &http.Client{Timeout: 10 * time.Second}
		jsonData, _ := json.Marshal(payload)

		resp, err := client.Post(nodeURL+"/api/stats",
			"application/json",
			bytes.NewBuffer(jsonData))

		if err != nil {
			log.Printf("No se pudo conectar con Node.js: %v", err)
			stats = map[string]interface{}{
				"error": "Node.js API no disponible",
			}
		} else {
			defer resp.Body.Close()
			json.NewDecoder(resp.Body).Decode(&stats)
		}

		// 8. Responder con todo
		return c.JSON(fiber.Map{
			"success":         true,
			"message":         "Descomposición QR completada",
			"matriz_original": requestData.Matrix,
			"matriz_Q":        qMatrix,
			"matriz_R":        rMatrix,
			"estadisticas":    stats,
		})
	})

	// Iniciar servidor
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	log.Printf("Servidor Go iniciado en http://localhost:%s", port)
	log.Fatal(app.Listen(":" + port))
}
