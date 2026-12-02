import { sendContact, validPhone } from './contact-delivery.mjs';

const form = document.querySelector('#contact-form');
const button = form.querySelector('button[type="submit"]');
const label = button.querySelector('.send-label');
const status = document.querySelector('#form-status');
const name = document.querySelector('#contact-name');
const phone = document.querySelector('#contact-phone');
const message = document.querySelector('#message');
const email = document.querySelector('#contact-email');
let sending = false;

const validate = () => {
  name.setCustomValidity(name.value.trim().length >= 2 ? '' : 'Укажите ваше имя — не менее двух символов.');
  phone.setCustomValidity(validPhone(phone.value.trim()) ? '' : 'Укажите телефон: от 7 до 15 цифр. Можно использовать +, пробелы и скобки.');
  message.setCustomValidity(message.value.trim().length >= 10 ? '' : 'Опишите задачу хотя бы в нескольких словах — от 10 символов.');
};
form.addEventListener('input', validate);

const messages = {
  accepted: 'Спасибо! Заявка принята. Свяжемся с вами по указанным контактам.',
  activation: 'Отправка пока не подключена: владельцу почты компании нужно подтвердить адрес. Ваши данные остались в форме. Свяжитесь с нами по телефону +7 920 907 95 44.',
  limited: 'Сервис временно ограничил отправку. Данные сохранены в форме. Попробуйте позднее или позвоните: +7 920 907 95 44.',
  error: 'Сервис не подтвердил приём заявки. Данные остались в форме. Попробуйте позже или позвоните: +7 920 907 95 44.',
  network: 'Не удалось подтвердить отправку. Проверьте соединение. Данные остались в форме; связаться с нами можно по телефону +7 920 907 95 44.',
  timeout: 'Подтверждение отправки не пришло вовремя. Чтобы не отправить заявку дважды, свяжитесь с нами: +7 920 907 95 44. Данные остались в форме.'
};

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (sending) return;
  validate();
  if (!form.reportValidity()) return;
  if (form.elements._honey.value) return;
  const payload = {
    'Имя': name.value.trim(),
    'Телефон': phone.value.trim(),
    'Направление': form.elements.service.value,
    'Сообщение': message.value.trim(),
    'Согласие': form.elements.consent.value,
    _subject: 'Новая заявка — СК ТопТрансБизнес',
    _template: 'table',

    _honey: ''
  };
  if (/^https?:$/.test(location.protocol)) payload._url = location.origin + location.pathname;
  if (email.value.trim()) payload.email = email.value.trim();
  sending = true;
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  label.textContent = 'Отправляем…';
  status.hidden = false;
  status.dataset.state = 'sending';
  status.textContent = 'Передаём вашу заявку. Пожалуйста, подождите.';
  const controls = [...form.querySelectorAll('input,select,textarea')];
  controls.forEach(control => { control.disabled = true; });
  const result = await sendContact(payload);
  controls.forEach(control => { control.disabled = false; });
  sending = false;
  button.disabled = false;
  form.removeAttribute('aria-busy');
  label.textContent = 'Отправить заявку';
  status.dataset.state = result === 'accepted' ? 'success' : 'error';
  status.textContent = messages[result];
  if (result === 'accepted') {
    form.reset();
    [name, phone, message].forEach(input => input.setCustomValidity(''));
  }
  status.focus({ preventScroll: true });
});
