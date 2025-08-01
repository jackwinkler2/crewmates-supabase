import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <nav>
        <a href="/">Home</a>
        <a href="/create">Create a Crewmate</a>
        <a href="/gallery">Crewmate Gallery</a>
      </nav>
    </div>
  );
};

export default Sidebar;
