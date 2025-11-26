function About() {
  return (
    <div className="about">
      <h1>About My Watchlist</h1>

      <p>
        My Watchlist is a modern, responsive web application designed to help
        film lovers organize and track their movie-watching journey. You can
        easily manage the movies you want to watch and update your list as you
        go.
      </p>

      <h2>Features</h2>
      <ul>
        <li>View your complete watchlist in one place</li>
        <li>Add new movies instantly</li>
        <li>Mark movies as watched or unwatched</li>
        <li>Clean, intuitive, user-friendly interface</li>
      </ul>

      <h2>Technology Stack</h2>
      <ul>
        <li><strong>React</strong> for building UI components</li>
        <li><strong>JSON Server</strong> for storing movie data</li>
        <li><strong>Custom CSS</strong> for all styling and theming</li>
      </ul>

      <p className="closing-line">
        Whether you're planning your next movie night or building your ultimate
        watchlist, My Watchlist makes the experience simple and enjoyable.
      </p>
    </div>
  );
}

export default About;
