const categories = document.querySelectorAll(".item");

let i = 0;
categories.forEach(categorie => i++);

console.log(`Number of categories: ${i}`);



const headers = document.querySelectorAll("h2");

headers.forEach(header => {  
const elem = header.nextElementSibling.children.length;
console.log(`Category: ${header.textContent}`);
console.log(`Elements: ${elem}`);    
}
);


    // const headers = document.querySelectorAll("h2");

// headers.forEach(header => {  
// const elems = header.nextElementSibling.children;
// let count = 0;
// Array.from(elems).forEach(elem => count++);
//     console.log(`Category: ${header.textContent}`);
//     console.log(`Elements: ${count}`);
// }
//     );




















// const liItems = document.querySelectorAll("li.item");

// let count = 0;
// liItems.forEach(liItem => count++);
// console.log(`NUmber of categories: ${count}`);


// const headers = document.querySelectorAll("#categories h2");

// headers.forEach(header => {
//     const li = header.nextElementSibling.children.length;
  
//     console.log(`${header.textContent}`);
//     console.log(li);
// });
