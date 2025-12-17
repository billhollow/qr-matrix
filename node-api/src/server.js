const express = require('express');
const { calcularEstadisticas } = require('./statsCalculator');

const app = express();

app.use(express.json());

/**
 * @api {post} /api/stats Calcular estadísticas de matrices
 * @apiBody {Number[][]} Q Matriz Q
 * @apiBody {Number[][]} R Matriz R
 * @apiBody {Number[][]} original Matriz original
 */
app.post('/api/stats', (req, res) => {
    try {  
        const { Q, R, original } = req.body;
        
        // Validación básica
        if (!Q || !R || !original) {
            return res.status(400).json({
                error: "Faltan datos. Es necesario Q, R y original",
                success: false
            });
        }

        // Calcular estadísticas
        const estadisticas = calcularEstadisticas({ Q, R, original });

        res.json({
            success: true,
            mensaje: "Estadísticas calculadas exitosamente",
            estadisticas: estadisticas,
            metadata: {
                timestamp: new Date().toISOString(),
                matrices_procesadas: 3
            }
        });

    } catch (error) {
        console.error("ERROR:", error.message);
        
        // Determinar código de error apropiado
        const statusCode = error.message.includes('Faltan') || 
                          error.message.includes('No hay valores') ? 400 : 500;
        
        res.status(statusCode).json({
            error: error.message,
            success: false,
            timestamp: new Date().toISOString()
        });
    }
});

module.exports = app;