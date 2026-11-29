const smoothLinks = document.querySelectorAll('a[href^="#"]');

smoothLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const pathButtons = document.querySelectorAll('.path-step button');
pathButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const step = button.closest('.path-step');
    document.querySelectorAll('.path-step').forEach((item) => item.classList.remove('active'));
    step.classList.add('active');
  });
});

const answerButtons = document.querySelectorAll('.answers button');
answerButtons.forEach((button) => {
  button.addEventListener('click', () => {
    answerButtons.forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
});
