// Numeric Enums

enum Direction {
  Up,
  Down,
  Left,
  Right,
}
console.log(Direction.Up);    // 0
console.log(Direction.Right); // 3



// String Enums
enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST",
}
console.log(Role.Admin); // "ADMIN"


// function

enum OrderStatus {
  Pending = "PENDING",
  Processing = "PROCESSING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

function updateStatus(status: OrderStatus) {
  if (status === OrderStatus.Shipped) {
    console.log("Your order is on the way!");
  }
}

updateStatus(OrderStatus.Shipped);