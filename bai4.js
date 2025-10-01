let strNumber = "42"; // kiểu string
console.log("Giá trị ban đầu:", strNumber, "Kiểu dữ liệu:", typeof strNumber);

// Chuyển từ string sang number
let num = Number(strNumber); // hoặc parseInt(strNumber)

// Cộng thêm 8
let result = num + 8;

console.log("Sau khi chuyển:", num, "Kiểu dữ liệu:", typeof num);
console.log("Kết quả sau khi cộng 8:", result);