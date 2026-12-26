import { renderThumbnails } from './render-thumbnails.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = document.querySelector('.img-filters__form');
const filterButtons = filtersForm.querySelectorAll('.img-filters__button');

const filterDefault = document.querySelector('#filter-default');
const filterRandom = document.querySelector('#filter-random');
const filterDiscussed = document.querySelector('#filter-discussed');

let originalPhotos = [];

// Утилиты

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

// Обработчик переключения фильтра

const applyFilter = (filterName, button) => {
  setActiveButton(button);
  const filtered = FILTERS[filterName](originalPhotos);
  renderThumbnails(filtered);
};

const debouncedApplyFilter = debounce(applyFilter, DEBOUNCE_DELAY);

// Инициализация

export const initFilters = (photos) => {
  originalPhotos = photos;

  // Показываем блок фильтров
  filtersContainer.classList.remove('img-filters--inactive');

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (button) {
      if (button === filterDefault) {
        debouncedApplyFilter('default', button);
      } else if (button === filterRandom) {
        debouncedApplyFilter('random', button);
      } else if (button === filterDiscussed) {
        debouncedApplyFilter('discussed', button);
      }
    }
  });
};
