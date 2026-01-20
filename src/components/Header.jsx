import { Link } from "react-router-dom";
import { useState } from "react";

function Header(){
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return(
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between items-center text-blue-100 bg-blue-900 h-16 w-screen px-6 shadow-lg">
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-serif font-bold">Student Management App</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 list-none text-base">
          <li><Link to="/" className="no-underline text-blue-100 hover:text-blue-300 transition">Home</Link></li>
          <li><Link to="/login" className="no-underline text-blue-100 hover:text-blue-300 transition">Login</Link></li>
          <li><Link to="/signup" className="no-underline text-blue-100 hover:text-blue-300 transition">Sign Up</Link></li>
          <li><Link to="/student_form" className="no-underline text-blue-100 hover:text-blue-300 transition">Student Form</Link></li>
        </ul>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-blue-100 transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-blue-100 transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-blue-100 transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-800 w-screen shadow-lg">
          <ul className="flex flex-col list-none text-base px-6 py-4 gap-4">
            <li><Link to="/" className="no-underline text-blue-100 hover:text-blue-300 transition block" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/login" className="no-underline text-blue-100 hover:text-blue-300 transition block" onClick={() => setIsOpen(false)}>Login</Link></li>
            <li><Link to="/signup" className="no-underline text-blue-100 hover:text-blue-300 transition block" onClick={() => setIsOpen(false)}>Sign Up</Link></li>
            <li><Link to="/student_form" className="no-underline text-blue-100 hover:text-blue-300 transition block" onClick={() => setIsOpen(false)}>Student Form</Link></li>
          </ul>
        </div>
      )}
    </div>
  )
}
export default Header;