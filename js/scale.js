const scaleInput = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const imagePreview = document.querySelector('.img-upload__preview img');

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

let currentScale = SCALE_DEFAULT;

const updateScale = (value) => {
  currentScale = value;
  scaleInput.value = `${currentScale}%`;
  imagePreview.style.transform = `scale(${currentScale / 100})`;
};

export const resetScale = () => {
  updateScale(SCALE_DEFAULT);
};

smallerButton.addEventListener('click', () => {
  const newValue = currentScale - SCALE_STEP;
  if (newValue >= SCALE_MIN) {
    updateScale(newValue);
  }
});

biggerButton.addEventListener('click', () => {
  const newValue = currentScale + SCALE_STEP;
  if (newValue <= SCALE_MAX) {
    updateScale(newValue);
  }
});

// Инициализация при загрузке страницы
resetScale();
