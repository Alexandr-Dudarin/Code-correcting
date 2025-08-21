// функция для вычисления суммы

function calculateSum(x, y){
  return parseFloat(x) + parseFloat(y);

 
}

// Обновите код в фукнции calculateSum, чтобы следующие выражения работали ожидаемым образом
console.log(calculateSum(10, '10'));  // 20
console.log(calculateSum('5', '10')); // 15
console.log(calculateSum(8, 8.8));  // 16.8


// функция для получения рекомендаци по погоде
let isSunny = true;
let isRainy = false;
let isSnowy = true;

function getWeatherRecommendations(isSunny, isRainy, isSnowy) {
  if (isSunny && isSnowy) {
    console.log('Snow and sun are outside, do not forget the hat and sunglasses.');
    }
    else if (isRainy) {
      console.log('It is rainy, take an umbrella.');
    }
     else if (isSunny) {
      console.log('It is sunny, use sun protection.');
     }
     else if (isSnowy){
      console.log('It is snow outside, do not forget the hat.');
     }
     else {
      console.log('Casual day, have a great one!');
     }
}

getWeatherRecommendations(isSunny, isRainy, isSnowy)


// Функция для проверки значения на false, измените функцию таким образом, 
// чтобы только переменна boolean типа со значением false давала результат "Значение равно false"
function checkIfValIsFalse(value) {
    if (value === false && typeof value === 'boolean') {
      console.log("Значение равно false");
  } else {
      console.log("Значение не равно false");
  }
}

checkIfValIsFalse(false); // "Значение равно false"
checkIfValIsFalse(0); // "Значение не равно false"
checkIfValIsFalse(''); // "Значение не равно false"
checkIfValIsFalse(null); // "Значение не равно false"


// Функция для демонстрации работы со строками
function stringOperations() {
    let greeting = "Hello, world!";

    // Вывод длины строки
    console.log(greeting.length);

    // Получение символа строки по индексу
    console.log(greeting[1]);

    // Преобразование строки в верхний регистр
    console.log(greeting.toUpperCase());

    // Поиск подстроки в строке
    let searchTerm = "world";

    console.log(greeting.includes(searchTerm));

    /// напишите код, который будет выводить "Строка содержит подстроку <searchTerm>" если searchTerm есть в greeting
    
    let firstName = "John";
    let lastName = "Doe";
    console.log(`${firstName} ${lastName}`);


    // получите подстроку world из строки hello world
    // let subString = ???
    //console.log(`Подстрока: ${subString}`);

    let subString = greeting.substring(7, 12);
    console.log(`Подстрока: ${subString}`);
}

stringOperations()