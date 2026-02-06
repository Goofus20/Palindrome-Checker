let word = prompt("Enter a word(s):");
//Gets rid of spaces
if (word.includes(" ")) {
    ///\s+/g gets rid of all whitespace characters
    word = word.replace(/\s+/g, "");
}
//Split function splits a string into multiple substrings
//Reverse function reverses the order of the elements
//Join function combines all the substrings back into a single string
let reversedword = word.split("").reverse().join("");
if (word === reversedword) {
    console.log(word + " is a palindrome");
} else {
    console.log(word + " is not a palindrome");
}