// var là cục bộ và có thể gán lại giá trị.
console.log(a); // undefined (bị hoisting)
var a = 5;
console.log(a); // 5

// let có block scope, không cho phép khai báo lại trong cùng một scope, bị hoisting nhưng nằm trong Temporal Dead Zone (TDZ).
console.log(b); // ReferenceError (TDZ)
let b = 10;

// const giống let nhưng không thể gán lại giá trị mới sau khi đã khai báo.
const c = 20;
c = 30; // TypeError (không thể gán lại)