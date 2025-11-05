document.addEventListener('DOMContentLoaded', () => {
  const openMobileBtn = document.querySelector('.header__open-mobile');

  openMobileBtn?.addEventListener('click', () => {
    document.body.classList.toggle('open');
  });
});
