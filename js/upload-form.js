// Импортируем функции сброса из других модулей
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

// === Элементы ===
const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

// === Настройка Pristine ===
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper__error',
});

// === Валидация хэштегов ===
const validateHashtags = (value) => {
  if (!value.trim()) {
    return true;
  }

  const hashtags = value.trim().toLowerCase().split(/\s+/);
  const regex = /^#[a-zа-яё0-9]{1,19}$/i;

  if (hashtags.length > 5) {
    return false;
  }

  const uniqueHashtags = new Set(hashtags);
  if (uniqueHashtags.size !== hashtags.length) {
    return false;
  }

  return hashtags.every((tag) => regex.test(tag));
};

// === Валидация комментария ===
const validateDescription = (value) => value.length <= 140;

// Привязываем валидаторы
pristine.addValidator(hashtagsInput, validateHashtags, 'Неверный формат хэштегов или их больше 5/они повторяются');
pristine.addValidator(descriptionInput, validateDescription, 'Длина комментария не может превышать 140 символов');

// === Открытие / Закрытие формы ===

function closeForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Сбрасываем форму и Pristine
  uploadForm.reset();
  pristine.reset();

  // Сбрасываем масштаб и эффекты (пункт 5)
  resetScale();
  resetEffects();

  fileInput.value = '';
  document.removeEventListener('keydown', onEscKeyDown);
}

function onEscKeyDown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeForm();
  }
}

// Обработчик выбора файла (один раз!)
fileInput.addEventListener('change', () => {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
});

// Обработчик кнопки закрытия (один раз!)
cancelButton.addEventListener('click', closeForm);

// === Отправка формы ===
uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();

  if (isValid) {
    // В будущем здесь будет AJAX-запрос
    uploadForm.submit();
  }
});

// === Запрет закрытия по Esc при фокусе в полях ===
hashtagsInput.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
});

descriptionInput.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
});
