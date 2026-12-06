import { generatePhotos } from './data.js';
import { renderThumbnails } from './render-thumbnails.js';

// Вызываем функцию, которую импортировали
const photos = generatePhotos();

// Вызываем функцию отрисовки
renderThumbnails(photos);
