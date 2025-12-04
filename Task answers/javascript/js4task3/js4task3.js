// Library Membership System
let member = {
    name: "Olufemi Idolo",
    membershipType: "basic",
    borrowBooks: ["Americanan Gods", "The Great Gatsby"],
}
// add a new book to the borrowBooks array
function borrowBook(bookTitle) {
    member.borrowBooks.push(bookTitle);
    console.log(`${bookTitle} has been borrowed.`);
}
// add a method that returns how many books the member has borrowed
function getBorrowedBookCount() {
    return member.borrowBooks.length;
}
// add a method that returns a message based on membership type
function getMembershipInfo() {
    if (member.membershipType === "basic") {
        return "Basic members can borrow up to 5 books.";
    } else if (member.membershipType === "premium") {
        return "Premium members can borrow up to 10 books and access exclusive content.";
    }
    return "Unknown membership type.";
}
getMembershipInfo();
console.log(getMembershipInfo());
