function About() {
  return (
    <div className="about">
      <h1>About My Watchlist</h1>

      <p>
        My Watchlist is a simple React app that helps users keep track of the
        movies they want to watch. You can add new movies, see your full list,
        and mark each movie as watched whenever you're done.
      </p>

      <p>
        The app uses React Router for navigation and a json-server backend so
        that everything you add is saved. It also uses clean components and
        React hooks to keep the experience smooth and fast.
      </p>

      <p>
        Overall, My Watchlist is a small but complete project that shows how
        React, routing, and API requests work together in a real application.
      </p>
    </div>
  );
}

export default About;
