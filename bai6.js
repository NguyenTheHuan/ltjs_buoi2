let productName = "Laptop", price = 2500000, quantity = 2;
const DISCOUNT_RATE = 0.1; // Hằng số giảm giá 10%

// Tính tổng giá sau giảm
let totalPrice = price * quantity * (1 - DISCOUNT_RATE);

// In ra kết quả
console.log(
  "Sản phẩm: " + productName +
  ", Số lượng: " + quantity +
  ", Tổng giá: " + totalPrice
);