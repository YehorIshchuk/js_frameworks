import './styles.css';
import type { LibraryItemType } from './libraryItem';
import { createDemoLibrary, Library } from './library';

const appRoot = document.getElementById('app');
if (!appRoot) {
  throw new Error('#app root element not found');
}

const library: Library = createDemoLibrary();

function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  return el;
}

function renderApp(): void {
  appRoot.innerHTML = '';

  const container = createElement('div', 'app-container');

  const header = createElement('div', 'app-header');
  const title = createElement('div', 'app-title');
  title.textContent = 'Library (Browser UI)';
  const subtitle = createElement('div', 'app-subtitle');
  subtitle.textContent = 'Lab 4 · TypeScript · Classes · Interfaces';

  header.appendChild(title);
  header.appendChild(subtitle);

  const layout = createElement('div', 'app-layout');

  const formCard = renderFormCard();
  const listCard = renderListCard();

  layout.appendChild(formCard);
  layout.appendChild(listCard);

  container.appendChild(header);
  container.appendChild(layout);
  appRoot.appendChild(container);
}

function renderFormCard(): HTMLElement {
  const card = createElement('div', 'card');

  const cardTitle = createElement('div', 'card-title');
  cardTitle.textContent = 'Add library item';
  card.appendChild(cardTitle);

  const typeField = createElement('div', 'field');
  const typeLabel = createElement('label');
  typeLabel.textContent = 'Type';
  const typeSelect = createElement('select') as HTMLSelectElement;
  typeSelect.innerHTML = `
    <option value="book">Book</option>
    <option value="magazine">Magazine</option>
    <option value="dvd">DVD</option>
  `;
  typeField.appendChild(typeLabel);
  typeField.appendChild(typeSelect);

  const titleField = createElement('div', 'field');
  const titleLabel = createElement('label');
  titleLabel.textContent = 'Title';
  const titleInput = createElement('input') as HTMLInputElement;
  titleInput.type = 'text';
  titleInput.placeholder = 'Clean Code';
  titleField.appendChild(titleLabel);
  titleField.appendChild(titleInput);

  const authorField = createElement('div', 'field');
  const authorLabel = createElement('label');
  authorLabel.textContent = 'Author / Publisher';
  const authorInput = createElement('input') as HTMLInputElement;
  authorInput.type = 'text';
  authorInput.placeholder = 'Author name';
  authorField.appendChild(authorLabel);
  authorField.appendChild(authorInput);

  const extraField = createElement('div', 'field');
  const extraLabel = createElement('label');
  extraLabel.textContent = 'Pages / Issue / Duration (min)';
  const extraInput = createElement('input') as HTMLInputElement;
  extraInput.type = 'number';
  extraInput.min = '1';
  extraInput.placeholder = 'e.g. 320';
  extraField.appendChild(extraLabel);
  extraField.appendChild(extraInput);

  const row1 = createElement('div', 'form-row');
  row1.appendChild(typeField);
  row1.appendChild(titleField);

  const row2 = createElement('div', 'form-row');
  row2.appendChild(authorField);
  row2.appendChild(extraField);

  const actions = createElement('div', 'actions-row');
  const resetBtn = createElement('button', 'btn btn-ghost');
  resetBtn.type = 'button';
  resetBtn.textContent = 'Clear';

  const addBtn = createElement('button', 'btn btn-primary');
  addBtn.type = 'button';
  addBtn.textContent = 'Add item';

  actions.appendChild(resetBtn);
  actions.appendChild(addBtn);

  resetBtn.addEventListener('click', () => {
    titleInput.value = '';
    authorInput.value = '';
    extraInput.value = '';
    titleInput.focus();
  });

  addBtn.addEventListener('click', () => {
    const type = typeSelect.value as LibraryItemType;
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const extraValue = Number(extraInput.value);

    if (!title || !author || !extraInput.value) {
      alert('Please fill in all fields.');
      return;
    }

    if (Number.isNaN(extraValue) || extraValue <= 0) {
      alert('Numeric field must be a positive number.');
      return;
    }

    try {
      library.addItem(type, title, author, extraValue);
      titleInput.value = '';
      authorInput.value = '';
      extraInput.value = '';
      renderApp();
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert('Unknown error');
      }
    }
  });

  card.appendChild(row1);
  card.appendChild(row2);
  card.appendChild(actions);

  return card;
}

function renderListCard(): HTMLElement {
  const card = createElement('div', 'card');

  const header = createElement('div', 'list-header');
  const title = createElement('div', 'card-title');
  title.textContent = 'Library items';

  const info = createElement('span');
  const all = library.getAll();
  const available = library.getAvailable();
  info.textContent = `${available.length} available · ${all.length} total`;

  header.appendChild(title);
  header.appendChild(info);

  const list = createElement('div', 'items-list');

  if (all.length === 0) {
    const empty = createElement('div', 'empty-state');
    empty.textContent = 'No items yet. Add your first book, magazine or DVD.';
    list.appendChild(empty);
  } else {
    all.forEach((item) => {
      list.appendChild(renderItemRow(item.id));
    });
  }

  card.appendChild(header);
  card.appendChild(list);
  return card;
}

function renderItemRow(id: string): HTMLElement {
  const item = library.findById(id);
  if (!item) {
    throw new Error('Item not found');
  }

  const row = createElement('div', 'item-card');

  const main = createElement('div', 'item-main');
  const titleRow = createElement('div', 'item-title-row');
  const title = createElement('div', 'item-title');
  title.textContent = item.title;

  const typeBadge = createElement('span', 'badge');
  if (item.type === 'book') {
    typeBadge.classList.add('badge-type-book');
    typeBadge.textContent = 'Book';
  } else if (item.type === 'magazine') {
    typeBadge.classList.add('badge-type-magazine');
    typeBadge.textContent = 'Magazine';
  } else {
    typeBadge.classList.add('badge-type-dvd');
    typeBadge.textContent = 'DVD';
  }

  titleRow.appendChild(title);
  titleRow.appendChild(typeBadge);

  const meta = createElement('div', 'item-meta');
  meta.textContent = item.author;

  const extra = createElement('div', 'item-extra');
  extra.textContent = item.getInfo();

  main.appendChild(titleRow);
  main.appendChild(meta);
  main.appendChild(extra);

  const status = createElement('div');
  const statusBadge = createElement('span', 'badge');
  if (item.borrowed) {
    statusBadge.classList.add('badge-status-borrowed');
    statusBadge.textContent = 'Borrowed';
  } else {
    statusBadge.classList.add('badge-status-available');
    statusBadge.textContent = 'Available';
  }
  status.appendChild(statusBadge);

  const actions = createElement('div', 'item-actions');
  const borrowBtn = createElement('button', 'btn btn-secondary');
  borrowBtn.type = 'button';
  borrowBtn.textContent = 'Borrow';

  const returnBtn = createElement('button', 'btn btn-ghost');
  returnBtn.type = 'button';
  returnBtn.textContent = 'Return';

  borrowBtn.disabled = item.borrowed;
  returnBtn.disabled = !item.borrowed;

  borrowBtn.addEventListener('click', () => {
    library.borrow(id);
    renderApp();
  });

  returnBtn.addEventListener('click', () => {
    library.returnItem(id);
    renderApp();
  });

  actions.appendChild(borrowBtn);
  actions.appendChild(returnBtn);

  row.appendChild(main);
  row.appendChild(status);
  row.appendChild(actions);

  return row;
}

// Initial render
renderApp();
