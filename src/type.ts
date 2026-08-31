type User = {
  id: number;
  name: string;
  email: string;
  isAdmin?: boolean; // Optional property
};

// #another type

const newUser: User = {
  id: 1,
  name: "Alex",
  email: "alex@example.com"
};


interface Product {
  sku: string;
  price: number;
}

const item: Product = {
  sku: "ABC-123",
  price: 29.99
};
