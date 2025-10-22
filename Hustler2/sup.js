for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz"); // 3 болон 5-д хуваагддаг тоо
  } else if (i % 3 === 0) {
    console.log("Fizz"); // Зөвхөн 3-д хуваагддаг тоо
  } else if (i % 5 === 0) {
    console.log("Buzz"); // Зөвхөн 5-д хуваагддаг тоо
  } else {
    console.log(i); // Бусад тоо
  }
}

