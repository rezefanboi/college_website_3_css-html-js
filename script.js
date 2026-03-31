// ── Smooth active nav highlight ──
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--accent)'
          : '';
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(sec => observer.observe(sec));

// ── Contact form mock submit ──
document.getElementById('sendBtn').addEventListener('click', () => {
  const inputs   = document.querySelectorAll('.contact-form input, .contact-form textarea');
  const allFilled = [...inputs].every(el => el.value.trim() !== '');

  if (!allFilled) {
    alert('Please fill in all fields before sending.');
    return;
  }

  document.getElementById('sendBtn').textContent = 'Sent ✓';
  document.getElementById('sendBtn').disabled = true;
  inputs.forEach(el => el.value = '');

  setTimeout(() => {
    document.getElementById('sendBtn').textContent = 'Send Message';
    document.getElementById('sendBtn').disabled = false;
  }, 3000);
});
