
//Pure Function
const tambahPure = (a, b) => a + b;
console.log("Pure:", tambahPure(3, 5));

//Non-Pure Function
let nilai = 0;

 function tambah(a, b) {
  return a + b;
}


console.log("Non-Pure:", tambah(5, 5));
console.log("Non-Pure:", tambah(10, 10));