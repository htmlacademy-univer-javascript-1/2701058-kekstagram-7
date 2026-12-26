// js/main.js
import { getData } from './api.js';
import { renderThumbnails } from './render-thumbnails.js';
import { showDataErrorMessage } from './data-error.js';
import { initFilters } from './filters.js';
import './upload-form.js';

const loadPhotos = async () => {
  try {
    const photos = await getData();
    renderThumbnails(photos);
    initFilters(photos);
  } catch (error) {
    showDataErrorMessage();
  }
};

loadPhotos();
