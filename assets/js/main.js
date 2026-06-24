const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
    navToggle.setAttribute(
      'aria-expanded',
      siteNav.classList.contains('open') ? 'true' : 'false'
    );
  });
}

const forms = document.querySelectorAll('form');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.textContent = 'Submitting...';
      submitButton.disabled = true;
      setTimeout(() => {
        submitButton.textContent = 'Submitted';
        submitButton.disabled = false;
        form.reset();
      }, 800);
    }
  });
});
