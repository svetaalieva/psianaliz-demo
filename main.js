const $ = selector => document.querySelector(selector);
const menu = $('.menu');
const nav = $('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelectorAll('.topic').forEach(section => {
  const panel = section.querySelector('dialog');
  section.querySelector('.more').onclick = () => panel.showModal();
  panel.querySelector('.close').onclick = () => panel.close();
  panel.querySelector('a').onclick = () => panel.close();
  panel.onclick = event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  };
});
const reviews = [...document.querySelectorAll('blockquote')];
let index = 0;
function showReview(step) {
  index = (index + step + reviews.length) % reviews.length;
  reviews.forEach((element, i) => { element.hidden = i !== index; });
  $('#counter').textContent = (index + 1) + ' / ' + reviews.length;
}
$('.next').onclick = () => showReview(1);
$('.prev').onclick = () => showReview(-1);
showReview(0);

const form = $('#booking');
function draft() {
  const name = $('#name').value.trim();
  return 'Здравствуйте, Екатерина! ' + (name ? 'Меня зовут ' + name + '. ' : '') +
    'Хочу записаться на консультацию ' + form.elements.format.value +
    '. Подскажите, пожалуйста, стоимость, длительность и ближайшее свободное время.';
}
function updateLinks() {
  const text = encodeURIComponent(draft());
  $('#telegram').href = 'https://t.me/+79028013633?text=' + text;
  $('#whatsapp').href = 'https://wa.me/79028013633?text=' + text;
  $('#status').textContent = '';
}
form.oninput = updateLinks;
form.onsubmit = event => { event.preventDefault(); updateLinks(); $('#telegram').focus(); };
window.addEventListener('pageshow', updateLinks);
$('#copy').onclick = async () => {
  const text = draft();
  try {
    await navigator.clipboard.writeText(text);
    $('#status').textContent = 'Сообщение скопировано';
  } catch {
    $('#status').textContent = text;
    const range = document.createRange();
    range.selectNodeContents($('#status'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
  }
};
