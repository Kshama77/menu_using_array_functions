// Food Menu

let menu = ["Pizza", "Burger", "Pasta", "Fries", "Cake"];

console.log("Original Menu:");
console.log(menu);

// push() - Add at the end
menu.push("Sandwich");
console.log(menu);

// pop() - Remove last item
menu.pop();
console.log(menu);

// unshift() - Add at the beginning
menu.unshift("Salad");
console.log(menu);

// shift() - Remove first item
menu.shift();
console.log(menu);

// splice() - Replace one item
menu.splice(2, 1, "Tacos");
console.log(menu);

// slice() - Copy part of the array
let newMenu = menu.slice(1, 3);
console.log(newMenu);

// concat() - Join two arrays
let drinks = ["Coke", "Juice"];
let fullMenu = menu.concat(drinks);
console.log(fullMenu);

// includes() - Check if an item exists
console.log(menu.includes("Pizza"));

// indexOf() - Find the position of an item
console.log(menu.indexOf("Burger"));

// join() - Convert array to a string
console.log(menu.join(", "));

// reverse() - Reverse the array
menu.reverse();
console.log(menu);

// sort() - Sort alphabetically
menu.sort();
console.log(menu);