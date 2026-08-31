// ==========================================
// Problem 1: Type Assertion
// ==========================================
let val: unknown = "Hello TypeScript";

// 1. Asserting type using 'as string'
let len1 = (val as string).length;

// 2. Asserting type using '<string>'
let len2 = (<string>val).length;

console.log(len1); // Output: 16
console.log(len2); // Output: 16


// ==========================================
// Problem 2: Safe Casting & Risky Double Assertion
// ==========================================
let value: string | number = "100";

// Safe casting: converting string to number and adding 10
let result = Number(value) + 10;
console.log(result); // Output: 110

// Risky double assertion example:
// let risky = (value as unknown) as boolean;
// Comment: Risky because 'as unknown as T' completely bypasses type checking, 
// which can cause serious unexpected bugs or crashes at runtime.


// ==========================================
// Problem 3: Optional Properties in Interface
// ==========================================
interface Product {
  title: string;
  price: number;
  inStock?: boolean; // '?' makes this property optional
}

// Product object without 'inStock'
const laptop: Product = { title: "Laptop", price: 55000 };

// Product object with 'inStock'
const mouse: Product = { title: "Mouse", price: 500, inStock: true };

// Function to log product price
function showPrice(p: Product): void {
  console.log(p.price);
}

showPrice(laptop); // Output: 55000
showPrice(mouse);  // Output: 500


// ==========================================
// Problem 4: Type Alias vs Interface
// ==========================================
// Type alias for union of string literals
type PaymentMethod = "cash" | "card" | "mobile";

// Comment: Interface cannot express union types directly (e.g., interface PaymentMethod = "cash" | "card")
// because interfaces are meant to define object shapes, not primitive union values.

interface Order {
  id: number;
  method: PaymentMethod;
}

let myOrder: Order = { id: 1, method: "card" };
console.log(myOrder); // Output: { id: 1, method: "card" }


// ==========================================
// Problem 5: Generic Function
// ==========================================
// Generic function where <T> is a placeholder for any type
function getLastElement<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

// Testing with array of numbers
console.log(getLastElement([10, 20, 30])); // Output: 30

// Testing with array of strings
console.log(getLastElement(["a", "b", "c"])); // Output: "c"


// ==========================================
// Problem 6: Generic Interface
// ==========================================
interface Container<T> {
  item: T;
}

// Container holding a number
const numBox: Container<number> = { item: 100 };

// Container holding a string
const strBox: Container<string> = { item: "Books" };

console.log(numBox); // Output: { item: 100 }
console.log(strBox); // Output: { item: "Books" }


// ==========================================
// Problem 7: Generic Constraints
// ==========================================
interface HasId {
  id: number;
}

// Constraint: T must extend HasId (must have an 'id' property)
function findById<T extends HasId>(items: T[], searchId: number): T | undefined {
  return items.find(item => item.id === searchId);
}

const users = [{ id: 1, name: "A" }, { id: 2, name: "B" }];
console.log(findById(users, 2)); // Output: { id: 2, name: "B" }

// Constraint violation example:
// findById([{ name: "C" }], 1); 
// Error: Property 'id' is missing in type '{ name: string; }'


// ==========================================
// Problem 8: String Enum
// ==========================================
enum OrderStatus {
  Placed = "PLACED",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
  Cancelled = "CANCELLED"
}

function showStatus(status: OrderStatus): void {
  console.log(`Current status: ${status}`);
}

showStatus(OrderStatus.Shipped); // Output: "Current status: SHIPPED"


// ==========================================
// Problem 9: as const & Type Derivation
// ==========================================
const appConfig = {
  theme: "dark",
  version: 2
} as const; // Locking object properties to read-only

// Mutation attempt:
// appConfig.theme = "light"; 
// Error: Cannot assign to 'theme' because it is a read-only property.

// Deriving a union type from an array using typeof + as const
const colors = ["red", "green", "blue"] as const;
type ColorUnion = typeof colors[number]; // Type: "red" | "green" | "blue"


// ==========================================
// Problem 10: Utility Types
// ==========================================
interface Employee {
  id: number;
  name: string;
  salary: number;
  department: string;
}

// 1. Partial<Employee>: makes all properties optional
function updateEmp(data: Partial<Employee>): void {
  console.log(data);
}
updateEmp({ name: "Rafi" }); // Output: { name: "Rafi" }

// 2. Pick<Employee, "name" | "id">: creates a type with selected properties
type BasicInfo = Pick<Employee, "name" | "id">;

// 3. Omit<Employee, "salary">: creates a type excluding 'salary'
type PublicInfo = Omit<Employee, "salary">;