// Create an array named shoppingList with at least 5 items
let shoppingList = ["fish", "rice", "beans", "fufu", "garri"]
console.log("New Array:", shoppingList)
// Add a new item to the end of the list
shoppingList.push = ["wheat"]
console.log(shoppingList)
// Remove the first item from the list
shoppingList.shift()
console.log(shoppingList)
// Display the total number of items
console.log(shoppingList.length)
// Loop through the list and print each item with its position
for (let i = 0; i < shoppingList.length; i++) {
    console.log(shoppingList[i])
}
// create a function thatreturns the shopping list in a numbered format
function formatList(list) {
    let result = ""
    for (let i = 0; i < list.length; i++) {
        result += `${i + 1}. ${list[i]}\n`
        return result
    }
}