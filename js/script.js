'use strict';

let elements = {};

elements.title = document.getElementsByTagName('h1')[0];

const handlerBtns = document.getElementsByClassName('handler_btn');
elements.calculateBtn = handlerBtns[0];
elements.resetBtn = handlerBtns[1];

elements.plusBtn = document.querySelector('.screen-btn');

elements.percentItems = document.querySelectorAll('.other-items.percent');
elements.numberItems = document.querySelectorAll('.other-items.number');

elements.rollbackRange = document.querySelector('.rollback input[type="range"]');

elements.rollbackValue = document.querySelector('.rollback .range-value');

elements.totalInputs = document.getElementsByClassName('total-input');

elements.screenBlocks = document.querySelectorAll('.screen');