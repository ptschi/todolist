/**
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */

import { createElement } from "../function/dom.js";


export class TodoList {
    /**
     * @type {HTMLUListElement}
     */
    #listElement
    /**
     * @type {Todo[]}
     */
    #todos = []
    /**
     * @param {Todo[]} todos
     */
    constructor(todos = []) {
        this.#todos = todos;
    }
    /**
     * @param {HTMLElement} element
     */
    appendTo(element) {
        this.#listElement = element.querySelector('.list-group')
        for (let todo of this.#todos) {
            const todoElement = new TodoListElement(todo);
            this.#listElement.append(todoElement.element)
        }
        element.querySelector('form').addEventListener('submit', (e) => this.onsubmit(e))
            * element.querySelectorAll('.btn-group button').forEach(button => {
                button.addEventListener('click', (e) => { this.#toggleFilter(e) })
            })
    }
    /**
     * Change le filtre actif
     * @param {PointerEvent} e 
     */
    #toggleFilter(e) {
        e.preventDefault();
        e.currentTarget.parentElement.querySelector('.active').classList.remove('active');
        e.currentTarget.classList.add('active');
        const filter = e.currentTarget.getAttribute('data-filter');
        if (filter==='todo'){
            this.#listElement.classList.add('hide-completed')
            this.#listElement.classList.remove('hide-todo')
        }
        else if (filter=== 'done') {
            this.#listElement.classList.remove('hide-completed')
            this.#listElement.classList.add('hide-todo')
        }
        else if (filter=== 'all') {
            this.#listElement.classList.remove('hide-completed')
            this.#listElement.classList.remove('hide-todo')
        }
    }
    /**
     * 
     * @param {SubmitEvent} e 
     */
    onsubmit(e) {
        e.preventDefault();
        const form = e.currentTarget
        const title = new FormData(form).get('title').toString().trim();
        if (title.length > 0) {
            const todo = {
                id: Date.now(),
                title,
                completed: false
            }
            const todoElement = new TodoListElement(todo);
            this.#listElement.prepend(todoElement.element);
            form.reset();
        }
    }
}

class TodoListElement {

    #element
    /**
     * @param {Todo} todo
     */
    constructor(todo) {
        const li = createElement("li", { class: "todo list-group-item d-flex align-items-center" });
        this.#element = li;
        const checkbox = createElement("input", {
            class: "form-check-input", type: "checkbox",
            id: `todo-${todo.id}`,
            checked: todo.completed ? '' : null
        });
        const label = createElement("label", { class: "ms-2 form-check-label", for: `todo-${todo.id}` });
        label.innerText = todo.title;
        const button = createElement("label", { class: "ms-auto btn btn-danger btn-sm" });
        button.innerHTML = `<i class="bi-trash"></i>`;
        button.addEventListener("click", (e) => this.remove(e));
        checkbox.addEventListener("change", (e) => this.toggle(e.currentTarget));
        this.toggle(checkbox);
        li.append(checkbox, label, button);
    }

    /**
     * 
     * @returns {HTMLElement}
     */
    get element() {
        return this.#element;
    }

    /**
     * 
     * @param {ButtonEvent} e 
     */
    remove(e) {
        e.preventDefault();
        this.#element.remove();
    }
    /**
     *  Change l'état de la tâche
     * @param {HTMLInputElement} element 
     */
    toggle(element) {
        if (element.checked) {
            this.#element.classList.add('is-completed');
        } else {
            this.#element.classList.remove('is-completed')
        }
    }
}