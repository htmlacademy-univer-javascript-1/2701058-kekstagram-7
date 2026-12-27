export const showMessage = (templateId) => {
  const template = document.querySelector(`#${templateId}`);
  const fragment = template.content.cloneNode(true);
  const section = fragment.querySelector('section');
  const inner = section.querySelector('div');

  function onKeyDown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      remove();
    }
  }

  function onBodyClick(evt) {
    if (!inner.contains(evt.target)) {
      remove();
    }
  }

  function remove() {
    section.remove();
    document.removeEventListener('keydown', onKeyDown);
    document.body.removeEventListener('click', onBodyClick);
  }

  section.querySelector('button').addEventListener('click', remove);
  document.body.append(section);
  document.addEventListener('keydown', onKeyDown);

  setTimeout(() => {
    document.body.addEventListener('click', onBodyClick);
  }, 0);

  return section;
};
