My Watchlist is a simple React application that helps users track the movies they want to watch.
You can add movies, edit movie details (title, director, year), mark movies as watched or not watched,
search by title, and switch between dark and light themes.
The backend uses JSON Server to store and update the movie data.

------------------------------------------------------------
PROJECT STRUCTURE
------------------------------------------------------------

my-watchlist/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── MovieList.jsx
│   │   ├── NavBar.jsx
│   │   └── AddMovieForm.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AddMovie.jsx
│   │   └── About.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── db.json
├── package.json
├── vite.config.js
└── README.md

------------------------------------------------------------
FEATURES
------------------------------------------------------------

- Add new movies
- Edit movie details (title, director, year)
- Mark as watched / not watched
- Search movies by title
- Light mode / Dark mode toggle
- All data stored in db.json using JSON Server
- Clean UI with instant updates (optimistic updates)

------------------------------------------------------------
TECHNOLOGIES USED
------------------------------------------------------------

- React (with Hooks)
- Vite
- JSON Server
- React Router
- JavaScript (ES6)
- CSS

------------------------------------------------------------
GETTING STARTED
------------------------------------------------------------

1. Fork the Repository
   - Open the GitHub repository.
   - Click "Fork" in the top-right corner.
   - Select your account.
   - Your fork is now created.

2. Clone Your Fork

   git clone git@github.com:Makworoj/MY-WATCHLIST-PROJECT.git
   cd my-watchlist

3. Install Dependencies

   npm install

4. Run the React App

   npm run dev

   Vite will show a URL like:

   http://localhost:5173/

   Open this in your browser.

5. Start the JSON Server Backend

   Open a second terminal window:

   npx json-server --watch db.json --port 3000

   Your API will now run at:

   http://localhost:3000/movies

------------------------------------------------------------
EDITING MOVIE DETAILS
------------------------------------------------------------

When you click "Edit Details", you can change:
- Movie Name
- Director Name
- Release Year

When you press "Save":
1. The UI updates instantly.
2. A PATCH request is sent to JSON Server.
3. The changes appear immediately in db.json.

