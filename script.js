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

// Q5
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