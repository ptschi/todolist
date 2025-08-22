import { fetchJson } from "./function/api.js"
import { createElement } from "./function/dom.js"
import { TodoList } from "./component/Todo.js"

try {
    const todos = await fetchJson("https://jsonplaceholder.typicode.com/todos?_limit=5")
    const todoList = new TodoList(todos);
    todoList.appendTo(document.querySelector('#todolist'));
} catch (error) {
    const alertElement = createElement("div", { class: "alert alert-danger", role: "alert" })
    alertElement.innerText = error.message
    document.body.prepend(alertElement)
}

