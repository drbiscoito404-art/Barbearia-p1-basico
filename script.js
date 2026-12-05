const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', opened);
  toggle.textContent = opened ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
// Personalize o link abaixo com o WhatsApp da barbearia, incluindo código do país.
const whatsappNumber = '5500000000000';
document.getElementById('whatsapp-main').href = `https://wa.me/${whatsappNumber}`;
