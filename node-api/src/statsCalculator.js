const math = require('mathjs');
const { esMatrizDiagonal, aplanarMatriz, esMatrizValida } = require('./matrixUtils');

/**
 * Calcula estadísticas de un conjunto de matrices
 * @param {Object} matrices - Objeto con matrices Q, R y original
 * @returns {Object} Estadísticas calculadas
 */
function calcularEstadisticas(matrices) {
    const { Q, R, original } = matrices;
    
    // Validar matrices
    if (!Q || !R || !original) {
        throw new Error('Faltan matrices requeridas');
    }
    
    // Validar que sean matrices válidas
    const esQValida = esMatrizValida(Q);
    const esRValida = esMatrizValida(R);
    const esOriginalValida = esMatrizValida(original);
    
    if (!esQValida || !esRValida || !esOriginalValida) {
        throw new Error('Una o más matrices contienen valores no numéricos válidos');
    }

    // Aplanar todas las matrices
    const valoresQ = aplanarMatriz(Q);
    const valoresR = aplanarMatriz(R);
    const valoresOriginal = aplanarMatriz(original);
    
    // Combinar todos los valores
    const todosValores = [...valoresQ, ...valoresR, ...valoresOriginal];
    
    if (todosValores.length === 0) {
        throw new Error('No hay valores numéricos válidos');
    }
    
    // Calcular estadísticas
    const estadisticas = {
        maximo: math.max(todosValores),
        minimo: math.min(todosValores),
        suma_total: math.sum(todosValores),
        promedio: math.mean(todosValores),
        cantidad_valores: todosValores.length,
        es_diagonal: esMatrizDiagonal(Q) || esMatrizDiagonal(R) || esMatrizDiagonal(original)
    };
    
    // Redondear a 3 decimales
    const redondear = (num) => Number(num.toFixed(3));
    
    estadisticas.maximo = redondear(estadisticas.maximo);
    estadisticas.minimo = redondear(estadisticas.minimo);
    estadisticas.suma_total = redondear(estadisticas.suma_total);
    estadisticas.promedio = redondear(estadisticas.promedio);
    
    return estadisticas;
}

module.exports = {
    calcularEstadisticas
};