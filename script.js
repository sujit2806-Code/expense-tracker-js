const categoryInput = document.getElementById("category");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");

const addBtn = document.getElementById("addBtn");


const expenseList = document.getElementById("expenseList");

const errorEl = document.getElementById("error");

const API_URL = "https://jsonplaceholder.typicode.com/posts";



addBtn.addEventListener("click", addExpense)

 async function addExpense(){
  const category = categoryInput.value.trim();
  const amount = amountInput.value.trim();
  const date = dateInput.value;

  if (!category || !amount || !date){

    errorEl.textContent = "please fill all field";
    return;
  }

  errorEl.textContent= "";
  
  const expense = {
    title: category,
    body: `₹${amount} on ${date}`,
    userId : 1

  }

  try{
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },


      body: JSON.stringify(expense)
    })

    const data = await response.json();
    renderExpense(data);

    categoryInput.value = "";
    amountInput.value = "";
    dateInput.value = "";








  }catch(errror){
    errorEl.textContent = "API ERROR!";
  }

  

 }
 function renderExpense(expense){
    const Li = document.createElement("Li");
    Li.innerHTML = `
    <span>${expense.title}</span>
    <span>${expense.body}</span>`

    expenseList.appendChild(Li);
  }