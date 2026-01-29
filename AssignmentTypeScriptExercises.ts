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
