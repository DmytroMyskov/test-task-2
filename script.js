document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.getElementById('burger-btn');
  const navMenu = document.getElementById('nav-menu');

  burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      burgerBtn.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });

  const toggleButtons = document.querySelectorAll('.tariffs__toggle-btn');
  const priceElements = document.querySelectorAll('.tariff-card__price');
  const dropdowns = document.querySelectorAll('.dropdown');

  let currentTradeType = 'spot';

  function updatePrices() {
    priceElements.forEach(priceEl => {
      const card = priceEl.closest('.tariff-card');
      const dropdown = card.querySelector('.dropdown');
      const selectedMonths = dropdown.querySelector('.dropdown-toggle').dataset.selectedMonths;

      const dataKey = `${currentTradeType}-${selectedMonths}`;

      const newPrice = priceEl.dataset[dataKey];
      if (newPrice) {
        priceEl.textContent = newPrice;
      }
    });
  }

  document.querySelector('.tariffs__toggle-wrapper').addEventListener('click', (e) => {
    if (!e.target.classList.contains('tariffs__toggle-btn')) return;

    currentTradeType = e.target.dataset.type;

    toggleButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    updatePrices();
  });

  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();

      dropdowns.forEach(otherDropdown => {
        if (otherDropdown !== dropdown) {
          otherDropdown.querySelector('.dropdown-toggle').classList.remove('active');
          otherDropdown.querySelector('.dropdown-menu').classList.remove('active');
        }
      });

      toggle.classList.toggle('active');
      menu.classList.toggle('active');
    });

    menu.addEventListener('click', (e) => {
      if (!e.target.classList.contains('dropdown-menu__item')) return;

      const selectedMonths = e.target.dataset.months;
      const monthsText = e.target.textContent;

      toggle.querySelector('span').textContent = monthsText;
      toggle.dataset.selectedMonths = selectedMonths;

      toggle.classList.remove('active');
      menu.classList.remove('active');

      updatePrices();
    });
  });

  document.addEventListener('click', () => {
    dropdowns.forEach(dropdown => {
      dropdown.querySelector('.dropdown-toggle').classList.remove('active');
      dropdown.querySelector('.dropdown-menu').classList.remove('active');
    });
  });

  updatePrices();


  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq__header');
    header.addEventListener('click', () => {
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq__content').style.maxHeight = '0';
        }
      });

      item.classList.toggle('active');
      const content = item.querySelector('.faq__content');
      if (item.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = '0';
      }
    });
  });
});