// 1. Basic generics
function identity<T>(value: T): T {
  return value;
}

const str = identity("Hello");
const num = identity(100);
const bool = identity(true);

console.log(str, num, bool);

// 2. Generic function with array
function getFirst<T>(items: T[]): T {
  return items[0]!;
}

const firstName = getFirst(["Rakib", "Amina"]);
const firstNumber = getFirst([10, 20, 30]);

console.log(firstName);
console.log(firstNumber);