const inputEl = document.getElementById('text-input');
const checkBtnEl = document.getElementById('check-btn');
const resultEl = document.getElementById('result');

const alphaRegex = /[^a-z0-9]/gi;

checkBtnEl.addEventListener("click", () => {
  if(inputEl.value === ""){
    alert("Please input a value");
    return;
  }

  const palindrome = isPalindrome(inputEl.value);

  resultEl.innerHTML = palindrome ? `<strong>${inputEl.value}</strong> is a palindrome` : `<strong>${inputEl.value}</strong> is not a palindrome`;
});

function isPalindrome(str){
  const clearedStr = str.replace(alphaRegex, "").toLowerCase();
  
  const reversedStr = clearedStr.split("").reverse().join("");

  return clearedStr === reversedStr;
}
