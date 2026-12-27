import { renderThumbnails } from './render-thumbnails.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = document.querySelector('.img-filters__form');
const filterButtons = filtersForm.querySelectorAll('.img-filters__button');

const FILTER_BY_ID = {
  'filter-default': 'default',
  'filter-random': 'random',
  'filter-discussed': 'discussed',
};

let originalPhotos = [];


// Получить N случайных уникальных элементов
const getRandomUniquePhotos = (photos, count) => {
  const shuffled = [...photos].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Сортировка по убыванию комментариев
const sortByComments = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

// Фильтры

const FILTERS = {
  default: (photos) => photos,
  random: (photos) => getRandomUniquePhotos(photos, RANDOM_PHOTOS_COUNT),
  discussed: (photos) => sortByComments(photos),
};

// Debounce

const debounce = (fn, delay) => {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
};

// Управление активным классом

const setActiveButton = (activeButton) => {
  filterButtons.forEach((btn) => {
    btn.classList.toggle('img-filters__button--active', btn === activeButton);
  });
};

// Отрисовка с debounce

const renderByFilter = (filterName) => {
  const filtered = FILTERS[filterName](originalPhotos);
  renderThumbnails(filtered);
};

const debouncedRender = debounce(renderByFilter, DEBOUNCE_DELAY);

// Инициализация

export const initFilters = (photos) => {
  originalPhotos = photos;

  // Показываем блок фильтров
  filtersContainer.classList.remove('img-filters--inactive');

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    setActiveButton(button);

    const filterName = FILTER_BY_ID[button.id];
    if (filterName) {
      debouncedRender(filterName);
    }
  });
};
