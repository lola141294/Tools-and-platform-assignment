function multiplyAll(...numbers) {
  // If no arguments are passed, returning 0 or 1 is standard. 
  // Let's go with 0 for safety.
  if (numbers.length === 0) return 0;

  return numbers.reduce((accumulator, current) => accumulator * current);
}


// Example usage:
console.log(multiplyAll(2, 3, 4)); // output: 24
console.log(multiplyAll(5, 10));  // output: 50
console.log(multiplyAll());       // output: 0
