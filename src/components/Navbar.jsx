"use client";

import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/userContext";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = ({ setOpenAuthModal, setCurrentPage }) => {
  const { user, clearUser } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    clearUser();
    setMenuOpen(false);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-gray-800 p-4 px-6 text-white shadow-md relative z-50">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-bold">
          <Link to="/" onClick={() => setMenuOpen(false)}>Resumate</Link>
        </div>

        {/* Hamburger icon for mobile */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {menuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:underline">Home</Link>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>

          {user ? (
            <>
              <span className="text-sm font-medium">{user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-1 rounded-md text-white text-sm hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setCurrentPage("login");
                setOpenAuthModal(true);
              }}
              className="bg-purple-100 text-sm font-semibold text-black px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <Link to="/" onClick={() => setMenuOpen(false)} className="hover:underline">Home</Link>
          <a href="#about" onClick={() => setMenuOpen(false)} className="hover:underline">About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:underline">Contact</a>

          {user ? (
            <>
              <span className="text-sm font-medium">{user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-1 rounded-md text-white text-sm hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setCurrentPage("login");
                setOpenAuthModal(true);
                setMenuOpen(false);
              }}
              className="bg-purple-100 text-sm font-semibold text-black px-4 py-2 rounded-lg hover:bg-gray-200"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
