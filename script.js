// chapter-38-42

//  question 1:

function power(a, b) {
  const result = Math.pow(a, b);
  return result;
  console.log(result);
}

const result = power(2, 3);
console.log(result);

//  question 2:

function leapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  } else {
    return false;
  }
}
const result2 = leapYear(2020);
const result3 = leapYear(2021);
const result4 = leapYear(1900);
console.log(result2);
console.log(result3);
console.log(result4);

// question 3:

function calculateS(a, b, c) {
  const s = (a + b + c) / 2;
  return s;
}
const s = calculateS(3, 4, 5);
console.log(s);

function calculateArea(a, b, c) {
  const s = calculateS(a, b, c);
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  return area;
}

const area = calculateArea(3, 4, 5);
console.log(area);

// question 4:

function calculateAverage(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}

function calculatePercentage(m1, m2, m3) {
  const totalMarks = 300;
  return ((m1 + m2 + m3) / totalMarks) * 100;
}

function mainFunction(m1, m2, m3) {
  const avg = calculateAverage(m1, m2, m3);
  const per = calculatePercentage(m1, m2, m3);

  console.log("Average:", avg.toFixed(2));
  console.log("Percentage:", per.toFixed(2) + "%");
}

mainFunction(90, 70, 60);

// Question 5

function customIndexOf(str, char) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      return i;
    }
  }
  return -1;
}

console.log(customIndexOf("hello world", "w")); // 6
console.log(customIndexOf("hello world", "z")); // -1

// Question 6

function removeVowels(sentence) {
  if (sentence.length > 25) {
    return "Sentence must be 25 characters or less.";
  }

  let result = "";
  const vowels = "aeiouAEIOU";

  for (let i = 0; i < sentence.length; i++) {
    if (!vowels.includes(sentence[i])) {
      result += sentence[i];
    }
  }
  return result;
}

console.log(removeVowels("Pleases read this appl")); // Plss rd ths ppl

// Question 7

function countSuccessiveVowels(text) {
  let count = 0;
  const lower = text.toLowerCase();

  function isVowel(ch) {
    switch (ch) {
      case "a":
      case "e":
      case "i":
      case "o":
      case "u":
        return true;
      default:
        return false;
    }
  }

  for (let i = 0; i < lower.length - 1; i++) {
    if (isVowel(lower[i]) && isVowel(lower[i + 1])) {
      count++;
    }
  }

  return count;
}

console.log(
  countSuccessiveVowels("Pleases read this application and give me gratuity"),
);

// Question 8

function toMeters(km) {
  return km * 1000;
}

function toFeet(km) {
  return km * 3280.84;
}

function toInches(km) {
  return km * 39370.08;
}

function toCentimeters(km) {
  return km * 100000;
}

function printDistanceConversions(km) {
  console.log(toMeters(km));
  console.log(toFeet(km).toFixed(2));
  console.log(toInches(km).toFixed(2));
  console.log(toCentimeters(km));
}

printDistanceConversions(5);

// Question 9

function calculateOvertimePay(hoursWorked) {
  const regularHours = 40;
  const ratePerHour = 12;

  if (hoursWorked <= regularHours) {
    return 0;
  }

  const overtimeHours = Math.floor(hoursWorked - regularHours);
  return overtimeHours * ratePerHour;
}

console.log(calculateOvertimePay(45));

// Question 10

function calculateNotes(amount) {
  const hundreds = Math.floor(amount / 100);
  const remainingAfterHundreds = amount % 100;

  const fifties = Math.floor(remainingAfterHundreds / 50);
  const remainingAfterFifties = remainingAfterHundreds % 50;

  const tens = Math.floor(remainingAfterFifties / 10);

  return { hundreds, fifties, tens };
}

console.log(calculateNotes(470));
