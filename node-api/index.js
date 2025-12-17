const app = require('./src/server');

const PORT = process.env.PORT || 3001;
const server = app.listen(PORT, () => {
    console.log(`Servidor Node.js en http://localhost:${PORT}`);
    console.log(`Endpoint: POST http://localhost:${PORT}/api/stats`);
});

module.exports = server;