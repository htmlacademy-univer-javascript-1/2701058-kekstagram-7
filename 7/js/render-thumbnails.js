import { openBigPicture } from './big-picture.js';

const renderThumbnail = (photo) => {
  const template = document.querySelector('#picture').content;
  const thumbnail = template.cloneNode(true);

  const img = thumbnail.querySelector('.picture__img');
  const likes = thumbnail.querySelector('.picture__likes');
  const comments = thumbnail.querySelector('.picture__comments');
  const pictureLink = thumbnail.querySelector('.picture'); // Ссылка <a class="picture">

  img.src = photo.url;
  img.alt = photo.description;
  likes.textContent = photo.likes;
  comments.textContent = photo.comments.length;

  // Добавляем обработчик клика.
  pictureLink.addEventListener('click', (evt) => {
    evt.preventDefault(); // Отменяем переход по ссылке (href="#")
    openBigPicture(photo);
  });

  return pictureLink;
};

export const renderThumbnails = (photos) => {
  const picturesContainer = document.querySelector('.pictures');
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(renderThumbnail(photo));
  });

  picturesContainer.append(fragment);
};
