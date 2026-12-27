const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const COMMENTS_PER_PORTION = 5;

let currentPhotoComments = []; // Все комментарии текущей фотографии
let shownCommentsCount = 0;    // Сколько уже показано
let isInitialized = false;
// Создание одного элемента списка комментариев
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

// Обновление текста счётчика "X из Y комментариев"
const shownCountElement = bigPicture.querySelector('.social__comment-shown-count');
const totalCountElement = bigPicture.querySelector('.social__comment-total-count');

const updateCommentsCount = () => {
  shownCountElement.textContent = shownCommentsCount;
  totalCountElement.textContent = currentPhotoComments.length;
};

// Функция для загрузки новой порции комментариев
const loadMoreComments = () => {
  const nextComments = currentPhotoComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PORTION
  );

  const fragment = document.createDocumentFragment();
  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);
  shownCommentsCount += nextComments.length;

  updateCommentsCount();

  // Если показали все комментарии — прячем кнопку "Загрузить ещё"
  if (shownCommentsCount >= currentPhotoComments.length) {
    commentsLoader.classList.add('hidden');
  }
};


function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
}

// Главная функция открытия окна
export const openBigPicture = (photo) => {
  // 1. Заполняем данные
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  // 2. Сохраняем комментарии и сбрасываем счётчики
  currentPhotoComments = photo.comments;
  shownCommentsCount = 0;
  socialComments.innerHTML = '';

  // 3. Показываем блоки счётчика и загрузки
  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  // 4. Загружаем первую порцию (5 штук)
  loadMoreComments();

  // 5. Показываем окно и блокируем скролл
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // 6. Слушатели
  document.addEventListener('keydown', onDocumentKeydown);

  if (!isInitialized) {
    commentsLoader.addEventListener('click', loadMoreComments);
    closeButton.addEventListener('click', closeBigPicture);
    isInitialized = true;
  }
};
