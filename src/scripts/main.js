'use strict';

const pageBody = document.querySelector('.page__body');
const subscriptionForm = document.querySelector('.subscription__form');

function updatePageScroll() {
  const isMenuOpen = window.location.hash === '#menu';

  pageBody.classList.toggle('page__body--menu-open', isMenuOpen);
}

window.addEventListener('hashchange', updatePageScroll);

updatePageScroll();

subscriptionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  subscriptionForm.reset();
});
