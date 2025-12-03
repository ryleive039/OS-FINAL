import { useState } from "react";

export default function Navbar({ onHomeClick, onProjectsClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#e0d1d1] shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      
      {/* Logo */}
      <div className="text-[#6d3d3d] font-serif italic text-2xl select-none">
        Ryleivee
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-sm tracking-widest">
        <li>
          <button 
            onClick={onHomeClick}
            className="hover:text-[#6d3d3d] transition bg-none border-none cursor-pointer"
          >
            HOME
          </button>
        </li>
        <li>
          <button 
            onClick={onProjectsClick}
            className="hover:text-[#6d3d3d] transition bg-none border-none cursor-pointer"
          >
            PROJECTS
          </button>
        </li>
      </ul>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex flex-col gap-1.5 focus:outline-none"
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-0.5 bg-[#6d3d3d] transition-transform origin-left ${
            isOpen ? "rotate-45 translate-y-1.5" : ""
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-[#6d3d3d] transition-opacity ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-[#6d3d3d] transition-transform origin-left ${
            isOpen ? "-rotate-45 -translate-y-1.5" : ""
          }`}
        />
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="absolute top-full left-0 right-0 bg-[#e0d1d1] flex flex-col items-center gap-6 py-6 text-sm tracking-widest md:hidden shadow-md">
          <li>
            <button
              onClick={() => {
                onHomeClick();
                setIsOpen(false);
              }}
              className="hover:text-[#6d3d3d] transition bg-none border-none cursor-pointer"
            >
              HOME
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onProjectsClick();
                setIsOpen(false);
              }}
              className="hover:text-[#6d3d3d] transition bg-none border-none cursor-pointer"
            >
              PROJECTS
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}
