// Q1.
// JavaScript Object kya hota hai? Real-world example ke sath explain karein.

// {} ise object khete hain iske under value or key dono hun tab ise object khete hain...

// Q2.
// Dot notation aur Bracket notation me kya difference hai?

// dot notation se Object ke under se .value krke nikalta hai or [] bracket notation property ke age[] laga ker niklte hian braket ma yeh far hai.. variable ke under store ho pair value to wo nikal sakte hain. 

// const user = {
//     name: "Hasan",
//     age: 22
// };
// console.log(user.name); 
// console.log(user["age"]);  

// Q3.
// Niche diye object ka output batayein.

// const student = {
// name: "Ali",
// age: 20
// };


// console.log(student.city = "Karachi");
// console.log(student);

// delete student.age;
// console.log(student);

// Q4.
// Object.keys(), Object.values(), aur Object.entries() kya return karte hain?

// const user = {
//     name: "Hasan",
//     age: 22,
//     city: "Karachi"
// };

// Object.keys()
// Object ki tamam keys ka array return karta hai.
// console.log(Object.keys(user));

// Object.values()
// Object ki tamam values ka array return karta hai.
// console.log(Object.values(user));

// Object.entries()
// Object ki keys aur values ko nested array ki form me return karta hai.
// console.log(Object.entries(user));

// Q5.
// Ek function likhein jo object ke andar total properties count kare.

// function countProperties(obj) {
//     return Object.keys(obj).length;
// }

// console.log(
//     countProperties({
//         name: "Ali",
//         age: 20,
//         city: "Lahore"
//     })
// );

// Q6
// Array aur Object me kya difference hai?

// array [] ese khete hain.. array ma object bhi asakta hai array aam tor per jab banyie jate hian jese example eak array ma  eak sath multiple value store ke jasakte hian.
// object ese khete hain {} object mai key value pairs ma i cheezen banyien jaten hian  


// Q7.
// Output predict karein.

// const arr = [10,20,30];
// arr.push(40);

// arr.pop();

// console.log(arr);
// phele isme arr ma 40 ko pecha se add keya or phir use ko update keya or pecha se pop ke method ke xaryie wohi "40" ko remove krdia. 


// Q8.
// Array ke first aur last element ko print karne ke 2 methods likhein.

// let array = [10,20,30,40,50];

// console.log(array[0]);
// console.log(array[array.length -1]);

// Q9.
// Ek function likhein jo array ka sum return kare.

// function sum(arr) {
//     let total = 0 

//     for( i=0; i < arr.length; i++) {
//        total = total+arr[i];
//     }
     
//     return total;
// }

// console.log(sum([5,5,10]));

// Q10.
// Ek array me duplicate values remove karein.
// let arr = [1, 2, 2, 3, 4, 4, 5];
// let unique = [...new Set(arr)];
// console.log(unique);


// Q11.
// Destructuring kya hoti hai?
// Array aur Object dono ki syntax likhein.

// let arr = [10, 20, 30];
// let [a, b, c] = arr;

// console.log(a);
// console.log(b); 
// console.log(c); 

// let person = {
//   name: "Ali",
//   age: 22
// };
// let { name, age } = person;

// console.log(name); 
// console.log(age); 

// Q12.
// Output predict karein.

// const colors = ["red","blue","green"];
// const [a,b,c] = colors;

// console.log(b);     blue

// Q13.
// Output batayein.

// const user = {
// name:"Hasan",
// age:22
// };
// const {name, age} = user;

// console.log(age);    22

// Q14.
// Nested Object destructuring karein.

// const user = {
//   name: "Ali",
//   address: {
//     city: "Karachi"
//   }
// };
// const {
//   address: { city }
// } = user;

// console.log(city);

// shallowcopy
// Shallow copy copies only the first level of an object.
// If nested objects are changed, the original object is also affected.

// deepcopy
// Deep copy copies all levels of an object.
// Changes in the copied object do not affect the original object.

// Q16.
// Output predict karein.

// const user1 = {
//   name: "Ali",
//   address: {
//     city: "Karachi"
//   }
// };
// const user2 = user1;
// user2.address.city = "Lahore";

// console.log(user1.address.city);

// Q17.
// Spread operator se object copy karne par nested object me kya issue hota hai?
// Explain karein.

// Spread operator makes a shallow copy.
// Nested objects shared hoti hain.
// Changing nested data also changes the original object.

// Q18.
// JavaScript me Deep Copy banane ke 3 methods likhein.

// let copy = structuredClone(obj);
// let copy = JSON.parse(JSON.stringify(obj));
// let copy = _.cloneDeep(obj);

// Q19.
// Rest Operator aur Spread Operator me kya difference hai?

// Spread (...)  Expands values.
// Rest (...)  Collects values.

// Q20.
// Output predict karein.

// const arr = [10, 20, 30];
// const newArr = [...arr, 40];
// console.log(newArr);
//  output yeh hai [10, 20, 30, 40]

