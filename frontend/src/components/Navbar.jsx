import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav className="nav-links">
        <br></br>
      <h2>🎓 SMS</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/students">Students</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/results">Results</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
       
      </div>
    </nav>
  );
}

export default Navbar;