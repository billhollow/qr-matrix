const { calcularEstadisticas } = require('../src/statsCalculator');

describe('Calculadora de estadísticas', () => {
    
    test('debe calcular estadísticas correctamente', () => {
        const matrices = {
            Q: [[0.707, -0.707], [0.707, 0.707]],
            R: [[1.414, 0], [0, 1.414]],
            original: [[1, 2], [3, 4]]
        };
        
        const resultado = calcularEstadisticas(matrices);
        
        expect(resultado).toHaveProperty('maximo');
        expect(resultado).toHaveProperty('minimo');
        expect(resultado).toHaveProperty('suma_total');
        expect(resultado).toHaveProperty('promedio');
        expect(resultado).toHaveProperty('cantidad_valores');
        expect(resultado).toHaveProperty('es_diagonal');
        
        // Verificar tipos
        expect(typeof resultado.maximo).toBe('number');
        expect(typeof resultado.minimo).toBe('number');
        expect(typeof resultado.suma_total).toBe('number');
        expect(typeof resultado.promedio).toBe('number');
        expect(typeof resultado.cantidad_valores).toBe('number');
        expect(typeof resultado.es_diagonal).toBe('boolean');
    });
    
    test('debe lanzar error si faltan matrices', () => {
        expect(() => calcularEstadisticas({})).toThrow('Faltan matrices requeridas');
        expect(() => calcularEstadisticas({ Q: [[1]], R: [[1]] })).toThrow('Faltan matrices requeridas');
    });
    
    test('debe lanzar error si no hay valores válidos', () => {
        const matricesInvalidas = {
            Q: [[NaN]],
            R: [[1]],
            original: [[2]]
        };
        expect(() => calcularEstadisticas(matricesInvalidas)).toThrow('Una o más matrices contienen valores no numéricos válidos');
    });
    
    test('debe detectar correctamente matrices diagonales', () => {
        const matricesConDiagonal = {
            Q: [[1, 0], [0, 1]],  // Diagonal
            R: [[2, 1], [0, 3]],  // No diagonal
            original: [[1, 2], [3, 4]]  // No diagonal
        };
        
        const resultado = calcularEstadisticas(matricesConDiagonal);
        expect(resultado.es_diagonal).toBe(true);
    });
    
    test('debe redondear correctamente a 3 decimales', () => {
        const matrices = {
            Q: [[1.123456, 2.123456]],
            R: [[3.123456]],
            original: [[4.123456]]
        };
        
        const resultado = calcularEstadisticas(matrices);
        
        // Verificar que todos tengan máximo 3 decimales
        expect(resultado.maximo.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(3);
        expect(resultado.minimo.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(3);
        expect(resultado.suma_total.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(3);
        expect(resultado.promedio.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(3);
    });
});