'use strict';
const buttons = document.querySelectorAll('[data-screen]');
const guide = document.querySelector('.guide');
const screenImage = document.querySelector('#screen');
const zoom = document.querySelector('.zoom');
const modal = document.querySelector('dialog');
const fullSize = modal.querySelector('img');

function selectScreen(button) {
  const name = button.querySelector('b').textContent;
  const detail = button.querySelector('span span').textContent;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  guide.dataset.caption = detail;
  screenImage.src = button.dataset.screen;
  screenImage.alt = name + '. ' + detail;
  zoom.href = button.dataset.screen;
  zoom.setAttribute('aria-label', 'Ingrandisci schermata ' + name);
  document.querySelector('figcaption').textContent = name + ' · Dati dimostrativi';
}
for (const button of buttons) {
  button.addEventListener('click', () => selectScreen(button));
}
selectScreen(buttons[0]);
zoom.addEventListener('click', event => {
  if (!modal.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  fullSize.src = screenImage.src;
  fullSize.alt = screenImage.alt;
  modal.showModal();
});
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
