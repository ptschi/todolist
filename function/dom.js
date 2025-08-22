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