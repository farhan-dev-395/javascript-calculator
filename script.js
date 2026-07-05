let history = []; // array to store history

function calculate(operator) {

  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;

  let num1 = Number(n1);
  let num2 = Number(n2);

  if (isNaN(num1) || isNaN(num2)) {
    showResult("❌ Invalid input");
    return;
  }

  let result;

  if (operator === '+') {
    result = num1 + num2;
  } 
  else if (operator === '-') {
    result = num1 - num2;
  } 
  else if (operator === '*') {
    result = num1 * num2;
  } 
  else if (operator === '/') {

    if (num2 === 0) {
      showResult("❌ Cannot divide by zero");
      return;
    }

    result = num1 / num2;
  }

  showResult("✅ Result: " + result);

  let record = `${num1} ${operator} ${num2} = ${result}`;
  history.push(record);

  updateHistory();
}

function showResult(msg) {
  document.getElementById("result").innerText = msg;
}

function updateHistory() {
  let list = document.getElementById("historyList");
  list.innerHTML = "";

  for (let i = 0; i < history.length; i++) {
    list.innerHTML += `<p>${history[i]}</p>`;
  }
}