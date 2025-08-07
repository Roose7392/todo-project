const form = document.querySelector("form")
const input = document.querySelector("input")
const todoListNode = document.querySelector("ul")
let todoList = []

form.addEventListener("submit", (e) => {
    e.preventDefault()
    addTodo(input.value)
    renderTodos()
    saveTodos()
    input.value = ""
})

function addTodo(todo) {
    todoList.push({title: todo, id: crypto.randomUUID()})
}

function renderTodos() {
    while (todoListNode.firstChild) {
        todoListNode.removeChild(todoListNode.firstChild)
    }
    for (const todo of todoList) {    
        const todoDiv = document.createElement("div")
        todoNode = document.createElement("li")
        todoNode.textContent = todo.title
        const deleteButton = document.createElement("button")
        deleteButton.textContent = "delete"
        deleteButton.addEventListener("click", e => {
            todoList = todoList.filter(t => t.id !== todo.id)
            renderTodos()
            saveTodos()
        })
        todoDiv.appendChild(todoNode)
        todoDiv.appendChild(deleteButton)
        todoListNode.appendChild(todoDiv)
    }
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todoList))
}

function loadTodos() {
    const todos = JSON.parse(localStorage.getItem("todos"))
    if (todos == null) {
        return
    }

    todoList = todos
}

loadTodos()
renderTodos()
