import { Link } from "react-router-dom";

const Navbar = () => (
 <nav>
  <Link to="/">Home</Link>{" "}
  <Link to="/add">Add Order</Link>
 </nav>
);

export default Navbar;
