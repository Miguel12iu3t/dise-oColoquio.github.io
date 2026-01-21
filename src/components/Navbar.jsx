import React from 'react';

function Navbar({ links }) {
  return (
    <>
    <div className='navbar-container'>
      <nav className="navbar">
        <input type="checkbox" id="menu-toggle" className="menu-toggle" />
        <label htmlFor="menu-toggle" className="menu-icon">
          ☰
        </label>
        <ul className="navbar-links">
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.link} onClick={link.onClick}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      
    </div>
    </>
  );
}

export default Navbar;