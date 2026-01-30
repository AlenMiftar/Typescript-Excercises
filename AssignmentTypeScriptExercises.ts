/* 1. Union Types ( | means OR ) Exercise 1:
 Create a type called IDType that can be either a number OR a string.
 Write a function showID that prints "Your ID is: ...".
 Call the function with both a number and a string.
*/

type IDType = number | string;

const showID = (ID: IDType) => {
  console.log(`Your ID is: ${ID}`);
};

showID(1);
showID("1");

/*Exercise 2:
 Make a type Fruit that can be "apple" OR "banana" OR "orange".
 Write a function eatFruit that prints "You ate an ...".
 Test with "apple" and "orange".
 */

type Fruit = "apple" | "banana" | "orange";

const eatFruit = (fruit: Fruit) => {
  console.log(`You ate an ${fruit}`);
};

eatFruit("apple");
eatFruit("orange");

/*Exercise 3:
 Create a type Result that can be either true OR false.
 Write a function printResult that prints "Pass" if true, and "Fail" if false.
 Test with both values.
 */

type Result = true | false;

const printResult = (result: Result) => {
  console.log(result);
};

printResult(true);
printResult(false);

// 2. Interfaces and Type Aliases ( & means AND )
/*Exercise 1:
 Create an interface Book with properties title (string) and pages (number).
 Write a function describeBook that prints:
 "The book [title] has [pages] pages."
 */

interface Book {
  title: string;
  pages: number;
}

const describeBook = (book: Book) => {
  console.log(`The Book ${book.title} has ${book.pages} pages.`);
};

describeBook({ title: "Harry Potter and the Sorcerer's Stone", pages: 316 });

/*Exercise 2:
 Create two interfaces:
•	Teacher with name and subject
•	Employee with id and email
Make a type SchoolTeacher that is both Teacher AND Employee.
 Write a function printTeacherInfo to show their data.
 */

interface Teacher {
  name: string;
  subject: string;
}

interface Employee {
  id: number;
  email: string;
}

type SchoolTeacher = Teacher & Employee;

const printTeacherInfo = (teacherData: SchoolTeacher) => {
  console.log(
    `Name: ${teacherData.name}, Teacher in: ${teacherData.subject}, Employee id: ${teacherData.id}, email: ${teacherData.email} `,
  );
};

printTeacherInfo({
  name: "Michiel",
  subject: "BackEnd",
  id: 1,
  email: "Michiel@dev.com",
});

/*Exercise 3:
 Make an interface Car with brand and year.
 Write a function printCar that prints "Brand: ... Year: ...".
 Call the function with your favorite car.
 */

interface Car {
  brand: string;
  year: number;
}

const printCar = (car: Car) => {
  console.log(`Brand: ${car.brand}, Year: ${car.year}`);
};

printCar({
  brand: "Toyota Corolla Verso",
  year: 2008,
});

/*3. Enums (fixed list of options)
Exercise 1:
 Create an enum Color with values: Red, Green, Blue.
 Write a function showColor that prints "You chose Red/Green/Blue".
 */

enum Color {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
}

const showColor = (color: Color) => {
  // if (color === Color.Red) {
  //   console.log("You chose Red");
  // } else if (color === Color.Green) {
  //   console.log("You chose Green");
  // } else if (color === Color.Blue) {
  //   console.log("You chose Blue");
  // }

  console.log(`You chose ${color}`);
};

showColor(Color.Blue);

/*Exercise 2:
 Create an enum PizzaSize with values: Small, Medium, Large.
 Write a function orderPizza that prints:
 "You ordered a [size] pizza."
 */

enum PizzaSize {
  Small = "Small",
  Medium = "Medium",
  Large = "Large",
}

const orderPizza = (size: PizzaSize) => {
  console.log(`You ordered a ${size} pizza.`);
};

orderPizza(PizzaSize.Large);

/* Exercise 3:
 Create an enum Role with values: Admin, User, Guest.
 Write a function printRole that checks the role:
•	Admin → "You have full access"
•	User → "You have limited access"
•	Guest → "You have guest access"
*/

enum Role {
  Admin,
  User,
  Guest,
}

const printRole = (role: Role) => {
  if (role === Role.Admin) {
    console.log("You have full access");
  } else if (role === Role.User) {
    console.log("You have limited access");
  } else if (role === Role.Guest) {
    console.log("You have guest access");
  }
};

printRole(Role.User);

/* 4. Generics ( <T> means reusable placeholder )
Exercise 1:
 Write a generic function wrapInArray<T> that takes one item and returns it inside an array.
 Example: wrapInArray("cat") → ["cat"]
*/

const wrapInArray = <T>(item: T): T[] => {
  return [item];
};
console.log(wrapInArray("cat"));

/*Exercise 2:
 Write a generic function firstItem<T> that takes an array and returns the first item.
 Test with [1, 2, 3] and ["a", "b", "c"].
 */

const firstItem = <T>(array: T[], value: T): T | undefined => {
  return array.find((item) => item === value);
};

console.log(firstItem([1, 2, 3], 1));
console.log(firstItem(["a", "b", "c"], "a"));

/*Exercise 3:
 Write a generic function swap<T> that takes two items and returns them in reverse order inside an array.
 Example: swap("hello", "world") → ["world", "hello"]
 */

const swap = <T>(item1: T, item2: T): T[] => {
  return [item1, item2].reverse();
};

console.log(swap("hello", "world"));
