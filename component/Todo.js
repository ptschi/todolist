/**
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */

import { createElement } from "../function/dom.js";
import { cloneTemplate } from "../function/dom.js";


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
        const template = cloneTemplate('todo-list-layout');
        console.log("test")
        element.append(template);
        this.#listElement = element.querySelector('.list-group')
        for (let todo of this.#todos) {
            const todoElement = new TodoListElement(todo);
            this.#listElement.append(todoElement.element)
        }
        element.querySelector('form').addEventListener('submit', (e) => this.onsubmit(e))
            * element.querySelectorAll('.btn-group button').forEach(button => {
                button.addEventListener('click', (e) => { this.#toggleFilter(e) })
            })
        this.#listElement.addEventListener('remove', ({detail:todo}) => {
            console.log("todo a supprimer ", todo);
            this.#todos = this.#todos.filter(t => t !== todo);
            console.log("nouvelle liste",this.#todos); ;
            this.#onUpdate()
        });

        this.#listElement.addEventListener('toggle', ({detail:todo}) => {
            console.log('update element');
            todo.completed = !todo.completed;
            this.#onUpdate()
        });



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
        if (filter === 'todo') {
            this.#listElement.classList.add('hide-completed')
            this.#listElement.classList.remove('hide-todo')
        }
        else if (filter === 'done') {
            this.#listElement.classList.remove('hide-completed')
            this.#listElement.classList.add('hide-todo')
        }
        else if (filter === 'all') {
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
            this.#todos.push(todo);
            this.#listElement.prepend(todoElement.element);
            form.reset();
            this.#onUpdate();
        }
    }
    
    #onUpdate(){
    console.log("update storage with")
    console.log(this.#todos)
    localStorage.setItem('todos', JSON.stringify(this.#todos));
    }
}

class TodoListElement {
    /** */
    #todo
    #element
    /**
     * @param {Todo} todo
     */
    constructor(todo) {
        this.#todo=todo;
        const template = cloneTemplate('todo-list-item');
        const li = template.firstElementChild
        //const li = createElement("li", { class: "todo list-group-item d-flex align-items-center" });
        this.#element = li;
        const checkbox = li.querySelector('input');
        if (todo.completed) {
            checkbox.setAttribute('checked', '');
        }
        console.log(checkbox)
        const label = li.querySelector('label');
        label.setAttribute('for', `todo-${todo.id}`);
        label.innerText = todo.title;
        const button = li.querySelector('button');
        button.innerHTML = `<i class="bi-trash"></i>`;
        button.addEventListener("click", (e) => this.remove(e));
        checkbox.addEventListener("change", (e) => this.toggle(e.currentTarget));
        this.toggle(checkbox);
    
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
        const customEvent = new CustomEvent('remove', {
            detail: this.#todo,
            bubbles: true,
            cancelable: true
        })
        this.#element.dispatchEvent(
            customEvent
        );
        /* example stop the event 
        if (customEvent.defaultPrevented) {
            return;
        }*/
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
        const customEvent = new CustomEvent('toggle', {
            detail: this.#todo,
            bubbles: true       })
        this.#element.dispatchEvent(
            customEvent
        );
    }


}