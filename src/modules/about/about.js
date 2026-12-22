import './about.css';

import * as dU from '../../utils/domUtils.js';

function renderAbout() {
    const cont = dU.createElem('div');
    dU.addCls(cont, 'about__cont');

    const photo = dU.createElem('div');
    dU.addCls(photo, 'about__photo');

    const orange = dU.createElem('span');
    dU.addCls(orange, 'about__orange');
    dU.addText(orange, 'OUR STORY');
    const heading1 = dU.createElem('h1');
    dU.addCls(heading1, 'about__h1');
    dU.addText(heading1, 'More than just a meal.');
    const para1 = dU.createElem('p');
    dU.addCls(para1, 'about__para');
    dU.addText(para1, 'We believe good food brings people together. Our goal is simple: create delicious food, a welcoming atmosphere and memorable experiences.');

    const heading2 = dU.createElem('h2');
    dU.addCls(heading2, 'about__h2');
    dU.addText(heading2, 'Our philospohy');
    const para2 = dU.createElem('p');
    dU.addCls(para2, 'about__para');
    dU.addText(para2, 'Quality ingredients. Thoughtful preparation. Good company. That\' what we\'re all about.');

    // appending

    dU.appendElem(cont, photo);
    dU.appendElem(cont, orange);
    dU.appendElem(cont, heading1);
    dU.appendElem(cont, para1);
    dU.appendElem(cont, heading2);
    dU.appendElem(cont, para2);


    return cont;
}

export { renderAbout };

