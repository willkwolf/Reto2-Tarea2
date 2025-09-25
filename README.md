# qa-test-tdd

Este proyecto contiene un generador de fibonacci simple y pruebas automatizadas usando Jest.

## Instalación

1. Clona el repositorio:
   ```sh
   git clone https://github.com/willkwolf/Reto2-Tarea2.git
   cd qa-test-tdd
   ```

2. Instala las dependencias:
   ```sh
   npm install
   ```

## Ejecutar pruebas

Para correr los tests, ejecuta:

```sh
npm test
```

Esto ejecutará las pruebas definidas en la carpeta `tests/` usando Jest.

## Estructura de archivos

- `src/fibonacci.js`: Código fuente de generador de fibonacci
- `tests/fibonacci.test.js`: Pruebas unitarias del generador.

## Ejemplo de prueba

```js
const { generateFibonacciSequence } = require("../src/fibonacci");

test('debe retornar la secuencia correcta para n = 7', () => {
        expect(generateFibonacciSequence(7)).toEqual([0, 1, 1, 2, 3, 5, 8]);
    })