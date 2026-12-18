// Assignment 1: Rearrange Fruits Using splice()
// Moves the last 4 fruits to the beginning of the array, keeping their order.

function rearrangeFruits(fruitList) {
    // Step 1: Remove the last 4 fruits. splice() returns the removed items as an array.
    const removedFruits = fruitList.splice(fruitList.length - 4, 4);

    // Step 2: Insert the removed fruits at index 0 (delete 0 items), keeping the same order.
    fruitList.splice(0, 0, ...removedFruits);

    // Step 3: Return the modified array.
    return fruitList;
}

const fruits = [
    "Apple", "Banana", "Orange", "Mango", "Pineapple",
    "Grapes", "Strawberry", "Watermelon", "Peach", "Kiwi"
];

console.log(rearrangeFruits(fruits));
