// Функция для отрисовки одной миниатюры (не экспортируем, она нужна только здесь)
const renderThumbnail = (photo) => {
  // 1. Находим шаблон в HTML по id
  const template = document.querySelector('#picture').content;

  // 2. Клонируем содержимое шаблона
  const thumbnail = template.cloneNode(true);

  // 3. Находим нужные элементы внутри клона
  const img = thumbnail.querySelector('.picture__img');
  const likes = thumbnail.querySelector('.picture__likes');
  const comments = thumbnail.querySelector('.picture__comments');

  // 4. Заполняем данными
  img.src = photo.url;
  img.alt = photo.description;
  likes.textContent = photo.likes;
  comments.textContent = photo.comments.length;

  // 5. Возвращаем готовый DOM-элемент (ссылка на него лежит в .querySelector)
  return thumbnail.querySelector('.picture');
};

// Главная функция модуля — она будет вызываться из main.js
export const renderThumbnails = (photos) => {
  const picturesContainer = document.querySelector('.pictures');

  // Создаём DocumentFragment для оптимизации вставки в DOM
  const fragment = document.createDocumentFragment();

  // Пробегаемся по массиву фотографий и добавляем элементы во фрагмент
  photos.forEach((photo) => {
    fragment.append(renderThumbnail(photo));
  });

  // Вставляем весь фрагмент в контейнер за один раз
  picturesContainer.append(fragment);
};
