/**
 * Utilidades para operaciones con matrices
 */

/**
 * Verifica si una matriz es diagonal
 * @param {Array[]} matriz - Matriz a verificar
 * @returns {boolean} True si es diagonal
 */
function esMatrizDiagonal(matriz) {
    if (!matriz || !Array.isArray(matriz) || matriz.length === 0) {
        return false;
    }

    const filas = matriz.length;
    const columnas = matriz[0].length;

    // Solo matrices cuadradas pueden ser diagonales
    if (filas !== columnas) {
        return false;
    }

    // Verificar cada elemento
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            // Si no está en la diagonal y no es (casi) cero
            if (i !== j && Math.abs(matriz[i][j]) > 1e-10) {
                return false;
            }
        }
    }

    return true;
}

/**
 * Valida que sea una matriz numérica válida
 * @param {Array[]} matriz - Matriz a validar
 * @returns {boolean} True si es válida
 */
function esMatrizValida(matriz) {
    if (!Array.isArray(matriz) || matriz.length === 0) {
        return false;
    }
    
    const columnas = matriz[0].length;
    
    // Todas las filas deben tener el mismo número de columnas
    for (let i = 0; i < matriz.length; i++) {
        if (!Array.isArray(matriz[i]) || matriz[i].length !== columnas) {
            return false;
        }
        
        // Todos los elementos deben ser números
        for (let j = 0; j < matriz[i].length; j++) {
            if (typeof matriz[i][j] !== 'number' || isNaN(matriz[i][j])) {
                return false;
            }
        }
    }
    
    return true;
}

/**
 * Aplana una matriz 2D a un array 1D
 * @param {Array[]} matriz - Matriz a aplanar
 * @returns {number[]} Array aplanado
 */
function aplanarMatriz(matriz) {
    if (!esMatrizValida(matriz)) {
        return [];
    }
    return matriz.flat();
}

module.exports = {
    esMatrizDiagonal,
    esMatrizValida,
    aplanarMatriz
};