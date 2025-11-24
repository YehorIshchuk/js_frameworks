# Lab 3 - Library Management (TypeScript)

This is a sample implementation for Laboratory Work #3:
- TypeScript classes & interfaces
- Generics (Library<T>)
- Modules and namespaces
- LocalStorage persistence
- Borrow/Return logic with a 3-book limit per user
- Simple UI using Bootstrap (CDN)

How to run:
1. Install dependencies: `npm install`
2. Start dev server: `npm run start` (opens http://localhost:9000)
3. Build: `npm run build`

Notes:
- Files are modular in `src/`.
- Data persists to LocalStorage keys `lab3_books` and `lab3_users`.
- Validation enforced for numeric user id and 4-digit year.
