// 1. First User Interface
interface User {
  id: number;
  name: string;
  email: string;
}

const customer: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};




// 2. Player User Interface (Duplicate name এড়াতে PlayerUser ব্যবহার করা হলো)
interface PlayerUser {
  name: string;
  age: number;
}

const player: PlayerUser = {
  name: "Alex",
  age: 25
};




// 3. Animal Interface (legs optional বানিয়ে দেওয়ার পর)
interface Animal {
  name: string;
  legs?: number;
}

const dog: Animal = {
  name: "Buddy",
  legs: 4
};




// 4. Employee Interface Definition
interface Employee {
  id: number;
  name: string;
  getSalary: (bonus: number) => number; // Arrow syntax
  logDetails(): void;                   // Method shorthand
}