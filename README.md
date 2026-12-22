# BookShelf

BookShelf is a React app for browsing books from Open Library. You can search the catalog, filter by genre, save favorites, and mark books as To read, Reading, or Read.

![Home](docs/screenshots/home.png)

## Features

- Home loads 50 English books. **Load more** fetches the next page.
- Search waits briefly after typing, then shows up to 20 matching books.
- Genre chips filter the list on the current page.
- A book opens a modal with its description and reading status.
- Favorites, My Library, and Reading List are stored in the browser.
- On Favorites, My Library, and Reading List, the search box filters that list by title and author.

## Screenshots

Search:

![Search results](docs/screenshots/search.png)

Book details:

![Book modal](docs/screenshots/modal.png)

Favorites:

![Favorites](docs/screenshots/favorites.png)

Reading List:

![Reading List](docs/screenshots/reading.png)

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`.

## Build

```bash
npm run build
```
