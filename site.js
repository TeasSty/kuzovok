const menu = document.querySelector('.mobile-menu');
const menuButton = menu.querySelector('summary');

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu.open = false;
    menuButton.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menuButton.focus();
  }
});

document.addEventListener('click', (event) => {
  if (menu.open && !menu.contains(event.target)) {
    menu.open = false;
  }
});

const form = document.querySelector('.estimate-form');
const status = form.querySelector('.form-status');
const copyField = form.querySelector('.estimate-copy');
const copyLabel = form.querySelector('label[for="estimate-copy"]');

form.hidden = false;
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const car = form.elements.car.value.trim();
  const damage = form.elements.damage.value.trim();
  if (!car || !damage) {
    status.textContent = 'Укажите модель автомобиля и опишите повреждение.';
    form.elements[car ? 'damage' : 'car'].focus();
    return;
  }

  const message = 'Здравствуйте! Хотелось бы обсудить кузовной ремонт.\n\n' +
    'Автомобиль: ' + car + '\nПовреждение: ' + damage;

  try {
    await navigator.clipboard.writeText(message);
    copyLabel.hidden = true;
    copyField.hidden = true;
    status.textContent = 'Описание скопировано. Откройте VK, вставьте его и приложите снимки.';
  } catch {
    copyField.value = message;
    copyLabel.hidden = false;
    copyField.hidden = false;
    copyField.select();
    status.textContent = 'Скопируйте выделенный текст и вставьте его в сообщении VK.';
  }
});
