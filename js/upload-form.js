import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showMessage } from './messages.js';

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

const DEFAULT_PREVIEW = 'img/upload-default-image.jpg';
const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

let previewObjectUrl = null;

// Настройка Pristine
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper__error',
});

// Константы валидации
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;

const getHashtags = (value) =>
  value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const validateHashtagFormat = (value) => {
  if (!value.trim()) {
    return true;
  }
  return getHashtags(value).every((tag) => HASHTAG_REGEX.test(tag));
};

const validateHashtagsCount = (value) => {
  if (!value.trim()) {
    return true;
  }
  return getHashtags(value).length <= MAX_HASHTAGS;
};

const validateHashtagsUnique = (value) => {
  if (!value.trim()) {
    return true;
  }
  const tags = getHashtags(value);
  return new Set(tags).size === tags.length;
};

const validateDescription = (value) => value.length <= MAX_DESCRIPTION_LENGTH;

pristine.addValidator(
  hashtagsInput,
  validateHashtagFormat,
  'Хэш-тег должен начинаться с # и содержать 1–20 символов: буквы, цифры'
);
pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  'Нельзя добавлять больше 5 хэш-тегов'
);
pristine.addValidator(
  hashtagsInput,
  validateHashtagsUnique,
  'Хэш-теги не должны повторяться'
);
pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Длина комментария не может превышать 140 символов'
);

// Блокировка кнопки отправки на время запроса
const toggleSubmitButton = (disabled) => {
  submitButton.disabled = disabled;
  submitButton.textContent = disabled ? 'Отправляем...' : 'Опубликовать';
};

// Закрытие формы и полный сброс
function closeForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();

  resetScale();
  resetEffects();

  fileInput.value = '';
  if (previewObjectUrl) {
    URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = null;
  }
  previewImage.src = DEFAULT_PREVIEW;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });

  document.removeEventListener('keydown', onEscKeyDown);
}

function onEscKeyDown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeForm();
  }
}

// Открытие формы и показ выбранной фотографии
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];

  if (!file || !FILE_TYPES.includes(file.type)) {
    return;
  }

  if (previewObjectUrl) {
    URL.revokeObjectURL(previewObjectUrl);
  }

  previewObjectUrl = URL.createObjectURL(file);
  previewImage.src = previewObjectUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${previewObjectUrl})`;
  });

  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
});

cancelButton.addEventListener('click', closeForm);

uploadForm.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  const isValid = pristine.validate();
  if (!isValid) {
    return;
  }

  toggleSubmitButton(true);

  try {
    const formData = new FormData(uploadForm);
    await sendData(formData);

    closeForm();
    showMessage('success');
  } catch (error) {
    showMessage('error');
  } finally {
    toggleSubmitButton(false);
  }
});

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
