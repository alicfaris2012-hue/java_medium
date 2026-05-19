function checkPalindrome(words) {
     for (let i = 0; i < words.length; i++) {
        let word = words[i];

        let twistedWord = word.split('').reverse().join('');

        if (word === twistedWord) {
            console.log(`${word} it is a palindrome`);
        } else {
            console.log(`${word} is not a palindrome`);
        }
     }
}

const wordList = ["Ana", "programer", "radar", "oko"];
checkPalindrome(wordList);