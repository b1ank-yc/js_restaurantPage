// create select

const createElem = (elem) => document.createElement(elem);

const selectElem = (elem) => document.querySelector(elem);

const selectAll = (elem) => document.querySelectorAll(elem);

const selectID = (elem) => document.getElementById(elem);

// append remove clear

const appendElem = (parent, child) => parent.append(child);

const removeElem = (elem) => elem.remove();

const clearElem = (elem) => elem.replaceChildren();

// add/remove/toggle/check class

const addCls = (elem, cls) => elem.classList.add(cls);

const removeCls = (elem, cls) => elem.classList.remove(cls);

const toggleCls = (elem, cls) => elem.classList.toggle(cls);

const hasCls = (elem, cls) => elem.classList.contains(cls);

// set/remove/get attribute

const setAttr = (elem, attr, value) => elem.setAttribute(attr, value);

const getAttr = (elem, attr) => elem.getAttribute(attr);

const removeAttr = (elem, attr) => elem.removeAttribute(attr);

// add/remove event

const addEvent = (elem, event, callback) => elem.addEventListener(event, callback);

const removeEvent = (elem, event, callback) => elem.removeEventListener(event, callback);

// add textContent

const addText = (elem, text) => elem.textContent = text;

export { createElem, selectElem, selectAll, selectID,
    appendElem, removeElem, clearElem, addCls, removeCls,
    toggleCls, hasCls, setAttr, getAttr, removeAttr,
    addEvent, removeEvent, addText };