function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

function longestPalindrome(str) {
  // try every length, biggest first
  for (let length = str.length; length > 0; length--) {
    // try every starting position for this length
    for (let start = 0; start + length <= str.length; start++) {
      let part = str.slice(start, start + length);

      if (isPalindrome(part)) {
        return part;
      }
    }
  }
  return "";
}

console.log(longestPalindrome("141343121")); // 13431
