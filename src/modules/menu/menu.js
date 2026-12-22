import './menu.css';

import * as dU from '../../utils/domUtils.js';

function renderMenu() {
    // main menu cont
    const cont = dU.createElem('div');


    const heading = dU.createElem('h2');
    dU.addText(heading, 'Our Menu.');
    dU.addCls(heading, 'menu__h2');
    const para = dU.createElem('p');
    dU.addText(para, 'A selection of favourites, made with love.');
    dU.addCls(para, 'menu__para');
    const photo = dU.createElem('div');
    dU.addCls(photo, 'menu__photo');

    // starters section
    const starters = dU.createElem('h3');
    dU.addText(starters, 'Starters');
    dU.addCls(starters, 'menu__orange');
    const starUL = dU.createElem('ul');
    dU.addCls(starUL, 'menu__ul');

    const li1 = dU.createElem('li');
    dU.addText(li1, 'Garlic bread');
    dU.addCls(li1, 'menu__li');
    const li2 = dU.createElem('li');
    dU.addText(li2, 'Tomato bruschetta');
    dU.addCls(li2, 'menu__li');
    const li3 = dU.createElem('li');
    dU.addText(li3, 'Soup of the day');
    dU.addCls(li3, 'menu__li');

    // main courses section
    const mainCourses = dU.createElem('h3');
    dU.addText(mainCourses, 'Main courses');
    dU.addCls(mainCourses, 'menu__orange');
    const mainUL = dU.createElem('ul');
    dU.addCls(mainUL, 'menu__ul');

    const li4 = dU.createElem('li');
    dU.addText(li4, 'Creamy pasta');
    dU.addCls(li4, 'menu__li');
    const li5 = dU.createElem('li');
    dU.addText(li5, 'Grilled chicken');
    dU.addCls(li5, 'menu__li');
    const li6 = dU.createElem('li');
    dU.addText(li6, 'House special');
    dU.addCls(li6, 'menu__li');

    // deserts section
    const desserts = dU.createElem('h3');
    dU.addText(desserts, 'Desserts');
    dU.addCls(desserts, 'menu__orange');
    const dessUL = dU.createElem('ul');
    dU.addCls(dessUL, 'menu__ul');

    const li7 = dU.createElem('li');
    dU.addText(li7, 'Chocolate cake');
    dU.addCls(li7, 'menu__li');
    const li8 = dU.createElem('li');
    dU.addText(li8, 'Tiramisu');
    dU.addCls(li8, 'menu__li');
    const li9 = dU.createElem('li');
    dU.addText(li9, 'Ice cream');
    dU.addCls(li9, 'menu__li');


    // appending

    dU.appendElem(starUL, li1);
    dU.appendElem(starUL, li2);
    dU.appendElem(starUL, li3);

    dU.appendElem(mainUL, li4);
    dU.appendElem(mainUL, li5);
    dU.appendElem(mainUL, li6);

    dU.appendElem(dessUL, li7);
    dU.appendElem(dessUL, li8);
    dU.appendElem(dessUL, li9);


    dU.appendElem(cont, heading);
    dU.appendElem(cont, para);
    dU.appendElem(cont, photo);
    dU.appendElem(cont, starters);
    dU.appendElem(cont, starUL);
    dU.appendElem(cont, mainCourses);
    dU.appendElem(cont, mainUL);
    dU.appendElem(cont, desserts);
    dU.appendElem(cont, dessUL);


    return cont;
}

export { renderMenu };