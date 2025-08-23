/**
 *  Create an HTML element
 * @param {string} type 
 * @param {object} attributs 
 * @returns {HTMLElement}
 */
export function createElement(type, attributs) {
    const element = document.createElement(type);
    Object.entries(attributs).forEach(([key, value]) => {
        if (value !== false && value !== null) {
            element.setAttribute(key, value);
        }
    });
    return element;
}

/**
 * Clone a template by its ID
 * @param {string} id 
 * @returns {DocumentFragment}
 */

export function cloneTemplate(id) {
    const template = document.getElementById(id);
    if (!template) {
        throw new Error(`Template with id "${id}" not found`);
    }
    return template.content.cloneNode(true);
}