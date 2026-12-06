const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

// Скрываем счетчик комментариев и кнопку загрузки
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

closeButton.addEventListener('click', closeBigPicture);

// Функция для создания одного комментария
const createCommentElement = (comment) => {
  const li = document.createElement('li');
  li.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  img.width = 35;
  img.height = 35;

  const p = document.createElement('p');
  p.classList.add('social__text');
  p.textContent = comment.message;

  li.append(img, p);
  return li;
};

// Главная функция открытия окна
export const openBigPicture = (photo) => {
  // 1. Заполняем данные
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  commentsCount.textContent = photo.comments.length;
  socialCaption.textContent = photo.description;

  // 2. Очищаем старые комментарии и добавляем новые
  socialComments.innerHTML = '';
  const commentsFragment = document.createDocumentFragment();
  photo.comments.forEach((comment) => {
    commentsFragment.append(createCommentElement(comment));
  });
  socialComments.append(commentsFragment);

  // 3. Скрываем лишние блоки
  commentCountBlock.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  // 4. Показываем окно
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // 5. Добавляем слушатель на Esc
  document.addEventListener('keydown', onDocumentKeydown);
};
