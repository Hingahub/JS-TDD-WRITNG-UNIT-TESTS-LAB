
export function pointsForWord(word) {
  let points = 0;
  for (const char of word) {
    
    points += /[aeiou]/i.test(char) ? 1 : 2;
  }
  return points;
}


export function isPalindrome(word) {
  
  if (typeof word !== "string") {
    throw new Error("Input must be a string.");
  }


  if (word === "") {
    return false;
  }
  const alphaOnlyRegex = /^[A-Za-z]+$/;
  if (!alphaOnlyRegex.test(word)) {
    throw new Error("Input must contain only alphabetic characters.");
  }

  
  const lowerCaseWord = word.toLowerCase();
  const reversedWord = lowerCaseWord.split("").reverse().join("");

  return lowerCaseWord === reversedWord;
}