# QR Matrix Decomposition API

A microservices-based application that performs QR matrix decomposition and statistical analysis.

## 🚀 Features

- **Go API**: Performs QR matrix decomposition using Gram-Schmidt algorithm
- **Node.js API**: Calculates statistics (max, min, average, sum, diagonal check)
- **Dockerized**: Easy deployment with Docker Compose
- **RESTful APIs**: Clean, documented endpoints
- **Unit Tests**: Comprehensive test coverage

## 📋 Prerequisites

- Docker & Docker Compose
- Or:
  - Go 1.25+
  - Node.js 20+


## 🏗️ Architecture

Client → [Go API:3000] → QR Decomposition → [Node.js API:3001] → Statistics → Response

## 🚀 Quick Start

### Using Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/qr-matrix-project.git
cd qr-matrix-project

# Build and run with Docker Compose
docker-compose up --build

# The services will be available at:
# - Go API: http://localhost:3000
# - Node.js API: http://localhost:3001

Manual Installation
bash
# 1. Start Node.js API
cd node-api
npm install
npm start

# 2. Start Go API (in another terminal)
cd go-api
go mod download
go run main.go

API Endpoints
Go API (Port 3000)
POST /api/qr
Perform QR decomposition on a matrix.

Request:

{
  "matrix": [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]
}

Response:

{
    "estadisticas": {
        "estadisticas": {
            "cantidad_valores": 27,
            "es_diagonal": false,
            "maximo": 9,
            "minimo": -11.078,
            "promedio": 0.679,
            "suma_total": 18.338
        },
        "mensaje": "Estadísticas calculadas exitosamente",
        "metadata": {
            "matrices_procesadas": 3,
            "timestamp": "2025-12-17T18:37:35.642Z"
        },
        "success": true
    },
    "matriz_Q": [
        [
            -0.12309149097933281,
            0.9045340337332914,
            0.4082482904638621
        ],
        [
            -0.492365963917331,
            0.30151134457776285,
            -0.8164965809277264
        ],
        [
            -0.8616404368553292,
            -0.3015113445777631,
            0.4082482904638634
        ]
    ],
    "matriz_R": [
        [
            -8.124038404635959,
            -9.601136296387955,
            -11.078234188139948
        ],
        [
            0,
            0.9045340337332926,
            1.809068067466583
        ],
        [
            0,
            0,
            -8.881784197001252e-16
        ]
    ],
    "matriz_original": [
        [
            1,
            2,
            3
        ],
        [
            4,
            5,
            6
        ],
        [
            7,
            8,
            9
        ]
    ],
    "message": "Descomposición QR completada",
    "success": true
}

Node.js API (Port 3001)
POST /api/stats
Calculate statistics from matrices Q, R, and original.

GET /health
Health check endpoint.

🧪 Testing
bash
# Run Node.js tests
cd node-api
npm test

# Run with coverage
npm test -- --coverage
🐳 Docker Commands
bash
# Build images
docker-compose build

# Start services
docker-compose up

# Start in detached mode
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild and restart
docker-compose up --build --force-recreate


🛠️ Project Structure
text
qr-matrix-project/
├── go-api/          # Go Fiber API for QR decomposition
├── node-api/        # Node.js Express API for statistics
├── docker-compose.yml  # Multi-container orchestration
└── README.md        # This file

Configuration
Environment variables for Go API:

PORT: Server port (default: 3000)

NODE_API_URL: URL of Node.js API (default: http://node-api:3001)

Environment variables for Node.js API:

PORT: Server port (default: 3001)

NODE_ENV: Environment (development/production)