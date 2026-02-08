
const inputCreateElement = document.querySelector("#todo-input");
const buttonCreateElement = document.querySelector("#todo-form button");
const listElement = document.querySelector("#todo-list");

buttonCreateElement.addEventListener("click", (e) => {
  e.preventDefault();

  const liElement = document.createElement("li");
  listElement.append(liElement);

  const inputElement = document.createElement("input");
  inputElement.setAttribute("type", "checkbox");
  liElement.append(inputElement);

  const spanElement = document.createElement("span");
  spanElement.innerText = inputCreateElement.value;
  liElement.append(spanElement);

  const buttonDeleteElement = document.createElement("button");
  liElement.append(buttonDeleteElement);
  buttonDeleteElement.innerText = "x";
  
  buttonDeleteElement.addEventListener("click", () => {
    liElement.remove()})

    inputElement.addEventListener("change", () => {
      liElement.classList.toggle("completed")})

      inputCreateElement.value = "";

    inputElement.addEventListener('click', () => {
      alert("Задача " + spanElement.innerText + " успешно выполнена");
    })
});

