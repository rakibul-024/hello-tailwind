
// Using as
let value: unknown = "Hello";

let text = value as string;

console.log(text.length);



let value1: unknown = 100;

let text1 = value1 as string;



// as const
const user = {
  name: "Rakib",
  role: "developer"
} as const;


// direction = "right";
let direction = "left" as const;