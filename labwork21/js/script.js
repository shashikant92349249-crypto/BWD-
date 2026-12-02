// 1. Change paragraph text
function changeMessage() {
  document.getElementById("message").textContent = "The message has been changed!";
}

// 2. Change text color (red or blue)
function changeColor(color) {
  document.getElementById("title").style.color = color;
}

// 3. Show current date and time
function showDate() {
  const now = new Date();
  document.getElementById("date").textContent = now.toLocaleString();
}

// 4. Add two numbers
function addNumbers() {
  const a = parseFloat(document.getElementById("num1").value);
  const b = parseFloat(document.getElementById("num2").value);

  if (isNaN(a) || isNaN(b)) {
    document.getElementById("result").textContent = "Please enter two valid numbers.";
    return;
  }
  document.getElementById("result").textContent = "Sum: " + (a + b);
}

// 5. Change the box's background color
const colors = ["tomato", "gold", "mediumseagreen", "dodgerblue", "orchid"];
let colorIndex = 0;

function changeBox() {
  colorIndex = (colorIndex + 1) % colors.length;
  document.getElementById("box").style.backgroundColor = colors[colorIndex];
}