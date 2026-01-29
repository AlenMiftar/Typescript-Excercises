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
