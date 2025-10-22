let numbers = [3, 9, 2, 8, 4];
let min = numbers[0]
;
for (let i = 1; i < numbers.length; i++) {
  // Массивын 2 дахь элементээс эхэлнэ
  if (numbers[i] < min) {
    // Хэрэв одоогийн элемент max-аас их бол
    min = numbers[i]; // max утгыг шинэчилнэ
  }
}

console.log("Хамгийн их утга:", min);
