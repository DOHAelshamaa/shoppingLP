import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Search } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    console.log("Searching for:", searchTerm);
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <ShoppingBag size={24} />
          Shopping
        </Link>

        <form className="navbar-search" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button type="submit">
            <Search size={16} />
          </button>
        </form>

        <nav className="navbar-links">
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
