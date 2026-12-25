export const showDataErrorMessage = () => {
  const errorSection = document.createElement('section');
  errorSection.classList.add('data-error');

  errorSection.innerHTML = `
    <div class="data-error__inner">
      <h2 class="data-error__title">Не удалось загрузить данные</h2>
      <p class="data-error__text">Попробуйте обновить страницу позже.</p>
      <button type="button" class="data-error__button">Закрыть</button>
    </div>
  `;

  const remove = () => {
    errorSection.remove();
    document.removeEventListener('keydown', onKeyDown);
  };

  const onKeyDown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      remove();
    }
  };

  errorSection.querySelector('.data-error__button').addEventListener('click', remove);
  document.addEventListener('keydown', onKeyDown);
  document.body.append(errorSection);
};

