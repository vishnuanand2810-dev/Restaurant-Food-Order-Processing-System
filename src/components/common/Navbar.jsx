import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h3>🍽 Restaurant System</h3>
      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add Order</Link>
        <Link to="/kitchen">Kitchen</Link>
      </div>
    </div>
  );
}
