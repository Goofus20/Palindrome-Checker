let word = prompt("Enter a word(s):");
//Gets rid of spaces
if (word.includes(" ")) {
    ///\s+/g gets rid of all whitespace characters
    //The g flag means global search, meaning it will replace all instances, not just stopping at one
    word = word.replace(/\s+/g, "");
}
//Turns all upper case to lower case
word = word.toLowerCase();
//Split function splits a string into multiple substrings
//Reverse function reverses the order of the elements
//Join function combines all the substrings back into a single string
let reversedword = word.split("").reverse().join("");
console.log(reversedword);
if (word === reversedword) {
    console.log(word + " is a palindrome");
} else {
    console.log(word + " is not a palindrome");
}