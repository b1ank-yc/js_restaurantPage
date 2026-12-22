import './styles.css';
import { renderHome } from './modules/home/home.js';
import { renderMenu } from './modules/menu/menu.js';
import { renderAbout } from './modules/about/about.js';

import * as dU from './utils/domUtils.js';

const display = dU.selectID('content');

const home = dU.selectID('home');
const menu = dU.selectID('menu');
const about = dU.selectID('about');

function render(elem) {
    dU.clearElem(display);
    dU.appendElem(display, elem);
};

dU.addEvent(home, 'click', () => render(renderHome()));
dU.addEvent(menu, 'click', () => render(renderMenu()));
dU.addEvent(about, 'click', () => render(renderAbout()));

dU.appendElem(display, renderHome());

// const addEvent = (elem, event, callback) =>
//      elem.addEventListener(event, callback);