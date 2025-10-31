function esPrimo(numero) {
  // Los números menores o iguales a 1 no son primos
  if (numero <= 1) {
    return false;
  }
  // 2 es el único número primo par
  if (numero === 2) {
    return true;
  }
  // Los números pares mayores que 2 no son primos
  if (numero % 2 === 0) {
    return false;
  }
  // Comprobar divisores impares desde 3 hasta la raíz cuadrada del número
  for (let i = 3; i * i <= numero; i += 2) {
    if (numero % i === 0) {
      return false;
    }
  }
  // Si no se encontraron divisores, es primo
  return true;
}

console.log(esPrimo(17)); // Output: true
console.log(esPrimo(10)); // Output: false
console.log(esPrimo(1));  // Output: false