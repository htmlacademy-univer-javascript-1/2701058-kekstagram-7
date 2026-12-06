const imagePreview = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelInput = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const effectsList = document.querySelector('.effects__list');

// Настройки для каждого эффекта
const EFFECTS = {
  none: { min: 0, max: 100, step: 1, style: '', unit: '' }, // Оригинал
  chrome: { min: 0, max: 1, step: 0.1, style: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, style: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, style: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, style: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, style: 'brightness', unit: '' },
};

let currentEffect = 'none';

// Инициализация слайдера
noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
  format: {
    to: (value) => Number(value),
    from: (value) => Number(value),
  },
});

// Применение эффекта при движении ползунка
sliderElement.noUiSlider.on('update', () => {
  const value = sliderElement.noUiSlider.get();
  effectLevelInput.value = value; // Записываем в скрытое поле

  const effect = EFFECTS[currentEffect];
  if (currentEffect !== 'none') {
    imagePreview.style.filter = `${effect.style}(${value}${effect.unit})`;
  }
});

// Функция сброса/установки фильтра
const setEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  // Сбрасываем стили
  imagePreview.style.filter = '';

  if (effectName === 'none') {
    effectLevelContainer.classList.add('hidden'); // Скрываем слайдер для "Оригинала"
    return;
  }

  effectLevelContainer.classList.remove('hidden');

  // Обновляем параметры слайдера
  sliderElement.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step,
  });

  // Устанавливаем дефолтное значение для нового эффекта
  const initialValue = effect.max;
  effectLevelInput.value = initialValue;
  imagePreview.style.filter = `${effect.style}(${initialValue}${effect.unit})`;
};

// Обработчик переключения эффектов
effectsList.addEventListener('change', (evt) => {
  if (evt.target.name === 'effect') {
    setEffect(evt.target.value);
  }
});

// Функция для сброса эффектов при закрытии формы
export const resetEffects = () => {
  setEffect('none');
  document.querySelector('#effect-none').checked = true;
};

// Инициализация при старте
resetEffects();
