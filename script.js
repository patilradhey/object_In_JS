// Assignment 1: Create and Modify an Object
let student = {
  name: "Rahul",
  age: 20,
  grade: "A"
};
student.subject = "Math";
student.grade = "A+";
delete student.age;

console.log(student);

// Assignment 2: Nested Object

let book = {
  title: "Life's Amazing Secrets",
  author: "Gaur Gopal Das",
  details: {
    pages: 208,
    genre: "Motivational"
  }
};

console.log(book.details.pages);   
console.log(book.details.genre);  
console.log(book.title);  

// Assignment 3: Loop Through an Object

let product = {
  name: "Laptop",
  price: 55000,
  stock: 10
};

for (let key in product) {
  console.log(key + " : " + product[key]);
}

// Assignment 4: Add Methods to an Object

let calculator = {
  add: function (a, b) {
    return a + b;
  },

  subtract: function (a, b) {
    return a - b;
  },

  multiply: function (a, b) {
    return a * b;
  },

  divide: function (a, b) {
    if (b === 0) {
      return "Cannot divide by zero";
    }
    return a / b;
  }
};

console.log(calculator.add(10, 5));       
console.log(calculator.subtract(10, 5));  
console.log(calculator.multiply(10, 5)); 
console.log(calculator.divide(10, 5));   


// Assignment 5: Compare Objects

let person1 = {
  name: "Amit",
  age: 25
};

let person2 = {
  name: "Rahul",
  age: 25
};

// Compare name
if (person1.name === person2.name) {
  console.log("Both have the same name");
} else {
  console.log("Names are different");
}

// Compare age
if (person1.age === person2.age) {
  console.log("Both have the same age");
} else {
  console.log("Ages are different");
}
