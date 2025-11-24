import { Book } from './models/book';
import { User } from './models/user';
import { Services } from './services/library';
import { Services as StorageServices } from './services/storage';
import { Utils } from './utils/validators';

// Keys
const BOOKS_KEY = 'lab3_books';
const USERS_KEY = 'lab3_users';

const storageBooks = new StorageServices.Storage(BOOKS_KEY);
const storageUsers = new StorageServices.Storage(USERS_KEY);

// Load existing
const booksData = storageBooks.load<any>();
const usersData = storageUsers.load<any>();

const booksLib = new Services.Library<Book>(booksData.map((b:any)=> Object.assign(new Book(b.id,b.title,b.author,b.year), b)));
const usersLib = new Services.Library<User>(usersData.map((u:any)=> Object.assign(new User(u.id,u.name), u)));

const borrowService = new Services.BorrowService(booksLib as any, usersLib as any);

// UI helpers
function notify(msg:string, kind='info') {
  const container = document.getElementById('notifications')!;
  const el = document.createElement('div');
  el.className = 'alert alert-' + (kind === 'error' ? 'danger' : kind) + ' mt-2';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(()=> el.remove(), 4000);
}

function renderLists(filter = '') {
  const booksList = document.getElementById('books-list')!;
  booksList.innerHTML = '';
  const books = filter ? booksLib.search(b=> b.title.toLowerCase().includes(filter) || b.author.toLowerCase().includes(filter)) : booksLib.list();
  books.forEach(b=>{
    const card = document.createElement('div');
    card.className = 'card mb-2';
    card.innerHTML = `<div class="card-body">
      <h5>${b.title}</h5>
      <p>${b.author} — ${b.year}</p>
      <p>Status: ${b.isBorrowed ? 'Borrowed' : 'Available'}</p>
      <div>
        <button class="btn btn-sm btn-success borrow" data-id="${b.id}">Borrow</button>
        <button class="btn btn-sm btn-warning return" data-id="${b.id}">Return</button>
        <button class="btn btn-sm btn-danger del-book" data-id="${b.id}">Delete</button>
      </div>
    </div>`;
    booksList.appendChild(card);
  });

  const usersList = document.getElementById('users-list')!;
  usersList.innerHTML = '';
  usersLib.list().forEach(u=>{
    const card = document.createElement('div');
    card.className = 'card mb-2';
    card.innerHTML = `<div class="card-body">
      <h5>${u.name}</h5>
      <p>ID: ${u.id}</p>
      <p>Borrowed: ${u.borrowedCount}</p>
      <div>
        <button class="btn btn-sm btn-primary select-user" data-id="${u.id}">Select</button>
        <button class="btn btn-sm btn-danger del-user" data-id="${u.id}">Delete</button>
      </div>
    </div>`;
    usersList.appendChild(card);
  });

  bindListButtons();
}

let selectedUserId: string | null = null;
function bindListButtons() {
  document.querySelectorAll('.borrow').forEach(b=>{
    b.addEventListener('click', (e:any)=>{
      const bookId = e.target.dataset.id;
      if(!selectedUserId) { notify('Select a user first', 'error'); return; }
      const res = borrowService.borrowBook(bookId, selectedUserId);
      notify(res.message, res.success ? 'success' : 'error');
      saveAll();
      renderLists((document.getElementById('search-input') as HTMLInputElement).value.trim().toLowerCase());
    });
  });
  document.querySelectorAll('.return').forEach(b=>{
    b.addEventListener('click', (e:any)=>{
      const bookId = e.target.dataset.id;
      if(!selectedUserId) { notify('Select a user first', 'error'); return; }
      const res = borrowService.returnBook(bookId, selectedUserId);
      notify(res.message, res.success ? 'success' : 'error');
      saveAll();
      renderLists((document.getElementById('search-input') as HTMLInputElement).value.trim().toLowerCase());
    });
  });
  document.querySelectorAll('.del-book').forEach(b=>{
    b.addEventListener('click', (e:any)=>{
      const bookId = e.target.dataset.id;
      booksLib.removeById(bookId);
      notify('Book deleted', 'info');
      saveAll();
      renderLists();
    });
  });
  document.querySelectorAll('.del-user').forEach(b=>{
    b.addEventListener('click', (e:any)=>{
      const userId = e.target.dataset.id;
      usersLib.removeById(userId);
      notify('User deleted', 'info');
      saveAll();
      renderLists();
    });
  });
  document.querySelectorAll('.select-user').forEach(b=>{
    b.addEventListener('click', (e:any)=>{
      selectedUserId = e.target.dataset.id;
      notify('Selected user ' + selectedUserId, 'info');
    });
  });
}

function saveAll(){
  storageBooks.save(booksLib.list());
  storageUsers.save(usersLib.list());
}

// Forms
const bookForm = document.getElementById('book-form') as HTMLFormElement;
bookForm.addEventListener('submit', (ev)=>{
  ev.preventDefault();
  const title = (document.getElementById('book-title') as HTMLInputElement).value.trim();
  const author = (document.getElementById('book-author') as HTMLInputElement).value.trim();
  const year = (document.getElementById('book-year') as HTMLInputElement).value.trim();

  if(!title || !author || !year){ notify('All book fields are required', 'error'); return; }
  if(!Utils.isYear(year)){ notify('Year must be a valid 4-digit year', 'error'); return; }

  const id = 'b_' + Date.now();
  const book = new Book(id, title, author, parseInt(year));
  booksLib.add(book);
  notify('Book added', 'success');
  saveAll();
  renderLists();
  bookForm.reset();
});

const userForm = document.getElementById('user-form') as HTMLFormElement;
userForm.addEventListener('submit', (ev)=>{
  ev.preventDefault();
  const name = (document.getElementById('user-name') as HTMLInputElement).value.trim();
  const id = (document.getElementById('user-id') as HTMLInputElement).value.trim();

  if(!name || !id){ notify('All user fields are required', 'error'); return; }
  if(!Utils.isNumeric(id)){ notify('User ID must be numeric', 'error'); return; }

  const user = new User(id, name);
  usersLib.add(user);
  notify('User added', 'success');
  saveAll();
  renderLists();
  userForm.reset();
});

// Search with debounce
let debounceTimer: any;
const searchInput = document.getElementById('search-input') as HTMLInputElement;
searchInput.addEventListener('input', ()=>{
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(()=> {
    renderLists(searchInput.value.trim().toLowerCase());
  }, 250);
});

// Initial render
renderLists();
