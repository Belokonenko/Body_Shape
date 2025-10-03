'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const btnBurger = document.querySelector('.burger');
  console.log(btnBurger)
  if (btnBurger) {
    btnBurger.addEventListener('click', ()=> {
      btnBurger.classList.toggle('burger--active')
    })
  }

})


