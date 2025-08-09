var numEl = document.getElementById("num-el")
var selectorEL = document.getElementById("selector-el")
var  num = 0

function increase(){
  num += 1
  numEl.innerText = num
}

function saveButton(){
    var numString = num + "  "+ " - "
    selectorEL.textContent += numString
} 

function resetButton() {
    num = num - num
    numEl.innerText = num
}

function decrement(){
  num = num - 1
  numEl.innerText = num
}