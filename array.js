// let A = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5];
// how to access the individual elem of an array
// A[7] = 10;
// console.log(A);
// how to find the total Number of Elements of an array
// let B = ["a", "b", "c", 1, 2, 3];
// let len = B.length;
//accessing all the elem of an array
// for (i = 0; i <= len - 1; i++) {
//   console.log(B[i]);
// }

//           foreach ()
// Array.foreach((currentValue,index,arr)=>{

// })
// let B = ["a", "b", "c", 1, 2, 3];
// B.forEach((currentValue, index) => {
//   console.log(currentValue);
//   console.log(index);
// });

// Array.length()

//              concat ()

// let B = ["a", "b", "c"];
// Array.concat(array1,array2......)
// let c = A.concat(B, B, A);
// console.log(c);
// push();
// Array.push(element)
// let A = [1, 2, 3, 4];
// console.log(A);
// A.push("A", "B");
// console.log(A);

// pop();
// Array.pop();
// let A = [1, 2, 3, 4];
// let X = A.pop();
// console.log(A);
// console.log(X);

// shift()
// let A = [1, 2, 3, 4];
// let V = A.shift();
// console.log(V);
// console.log(A);

// unshift()
// let A = [1, 2, 3, 4];
// A.unshift("Hello", "Hi");
// console.log(A);
// slice()
// let A = [1, 2, 3, 4, 7, 8, 8, 9];
// let sliced = A.slice(1, 5);
// console.log(sliced);
// console.log(A);

// indexof()
// let A = [1, 2, 3, 4, 7, 8, 8, 9, 8, 8, 8];
// let val = A.indexOf(8);
// console.log(val);
// let A = [1, 2, 3, 4, 7, 8, 8, 9];
// let val = A.lastIndexOf(8);
// console.log(val);
// lastindexof()

// const numbers = [1, 2, 3, 4, 5];
// const doubled = numbers.map((dataItem, index) => dataItem * index);
// console.log(doubled);

// const numbers = [1, 2, 3, 4, 5];
// const even = numbers.filter((num) => num % 2 === 0);
// console.log(even);
// const numbers = [1, 2, 3, 4, 5];
// const even = numbers.filter((num) => num > 2);
// console.log(even);

// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((acc, num) => num + acc, 0);
// console.log(sum);

// const numbers = [1, 2, 3, 4, 5, 8];
// const isExist = numbers.some((num) => num === 8);
// console.log(isExist);
// const numbers = [1, 2, 3, 4, 5, 9];
// numbers.fill("hello");
// console.log(numbers);

// let sentence = "Hello world , welcome to JavaScript!";
// let words = sentence.split("");
// let words = sentence.split(" ", 4);
// console.log(words);
// console.log(words.join(" "));

// const bca = [
//   ["bibASH", 20],
//   ["avishek", 22],
// ];
// console.log(bca);
// console.log(bca.flat());

// const multarray = [[1, [2, 3]], [3, 4, 45], 1, 3];
// let value = multarray.flat();
// let value = multarray.flat(2);
// console.log(value);
