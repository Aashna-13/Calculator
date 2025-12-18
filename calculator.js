let currentDisplay = "";
const display = document.getElementById("display");


function append(value) {
currentDisplay += value;
display.value = currentDisplay;
}


function clearDisplay() {
currentDisplay = "";
display.value = currentDisplay;
}


function calculate() {
try {
currentDisplay = eval(currentDisplay).toString();
display.value = currentDisplay;
} catch (e) {
display.value = "Error";
currentDisplay = "";
}
}


function backspace() {
  currentDisplay = currentDisplay.slice(0, -1);
  display.value = currentDisplay;
}