import './home.css';

import * as dU from '../../utils/domUtils.js';


function renderHome() {
    // main container
    const cont = dU.createElem('div');
    dU.addCls(cont, 'home__cont');

    // 2 additional containers
    const upper = dU.createElem('div');
    const lower = dU.createElem('div');
    dU.addCls(upper, 'home__upper');
    dU.addCls(lower, 'home__lower');

    // upper div with a large photo
    const upper_div = dU.createElem('div'); // photo div
    dU.addCls(upper_div, 'upperPhoto');
    const upper_span = dU.createElem('span');
    dU.addText(upper_span, 'GOOD FOOD, GOOD MOOD.');
    const upper_h2 = dU.createElem('h2');
    dU.addText(upper_h2, 'A little taste of something special.');
    const upper_para = dU.createElem('p');
    dU.addText(upper_para, 'Fresh ingredients, comforting flavours and a place to slow down and enjoy.');
    const upper_btn = dU.createElem('button');
    dU.addText(upper_btn, 'EXPLORE OUR MENU ->');

    // lower div with 2 smaller photos
    const lower_h2 = dU.createElem('h2');
    dU.addCls(lower_h2, 'home__text');
    dU.addText(lower_h2, 'Made with care.');
    const lower_cont = dU.createElem('div');
    dU.addCls(lower_cont, 'home__2photoDiv');

    const lower_left_cont = dU.createElem('div');
    dU.addCls(lower_left_cont, 'home__leftCont');
    const lower_left_photo = dU.createElem('div');
    dU.addCls(lower_left_photo, 'home__leftPhoto');
    const lower_div_left = dU.createElem('div'); // left photo
    const lower_left_h3 = dU.createElem('h3');
    dU.addText(lower_left_h3, 'Fresh ingredients');
    const lower_left_p = dU.createElem('p');
    dU.addText(lower_left_p, 'Simple things, done right.');

    const lower_right_cont = dU.createElem('div');
    dU.addCls(lower_right_cont, 'home__rightCont');
    const lower_right_photo = dU.createElem('div');
    dU.addCls(lower_right_photo, 'home__rightPhoto');
    const lower_div_right = dU.createElem('div'); // right photo
    const lower_right_h3 = dU.createElem('h3');
    dU.addText(lower_right_h3, 'Warm atmosphere');
    const lower_right_p = dU.createElem('p');
    dU.addText(lower_right_p, 'A place to feel at home.');

    // appending everything
    dU.appendElem(cont, upper);
    dU.appendElem(cont, lower);

    dU.appendElem(upper, upper_div); // photo div
    dU.appendElem(upper, upper_span);
    dU.appendElem(upper, upper_h2);
    dU.appendElem(upper, upper_para);
    dU.appendElem(upper, upper_btn);

    dU.appendElem(lower, lower_h2); 
    dU.appendElem(lower, lower_cont); 

    dU.appendElem(lower_cont, lower_left_cont);
    dU.appendElem(lower_cont, lower_right_cont);

    dU.appendElem(lower_left_cont, lower_left_photo);
    dU.appendElem(lower_left_cont, lower_div_left); 
    dU.appendElem(lower_left_cont, lower_left_h3);
    dU.appendElem(lower_left_cont, lower_left_p);

    dU.appendElem(lower_right_cont, lower_right_photo);
    dU.appendElem(lower_right_cont, lower_div_right); 
    dU.appendElem(lower_right_cont, lower_right_h3);
    dU.appendElem(lower_right_cont, lower_right_p);

    return cont;
}


export { renderHome };