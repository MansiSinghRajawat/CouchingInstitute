import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loginStatus = localStorage.getItem("loggedIn");
    setIsLoggedIn(loginStatus === "true");
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuClick = () => {
    window.scrollTo(0, 0);
    setIsOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    alert("Logged out successfully!");
    setIsLoggedIn(false);
    window.location.href = "/"; // refresh & go to home
  };
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));
  return (
    <nav className='w-full h-20 sticky p-5 bg-yellow-400 z-50'>
      <div className='flex justify-between items-center'>
        {/* Logo */}
        <div>
          <img src="appinLogo.png" alt="" className='w-20' />
        </div>

        {/* Desktop Menu */}
        <div className='hidden md:flex'>
          <ul className='flex gap-8 font-bold'>
            <li><Link to={'/'}>Home</Link></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#contactus">Contact Us</a></li>
            <li><a href="#affiliation">Our Affiliations</a></li>
          </ul>
        </div>




{ token ? (
  <div className='hidden md:flex gap-3 items-center'>
    <span className="font-bold">Hi, {user?.username || 'User'}</span>
    <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location.reload(); }}
      className="rounded-full bg-red-600 text-white px-5 py-2 font-bold">
      Logout
    </button>
  </div>
) : (
  <div className='hidden md:flex gap-3'>
    {/* login + signup buttons */}
  </div>
)}

        {/* Desktop Auth Buttons */}
        <div className='hidden md:flex gap-3'>
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className='rounded-full bg-red-600 text-white px-5 py-2 font-bold hover:bg-white hover:text-red-600 border-red-600 border-2 transition duration-700'
            >
              Logout
            </button>
          ) : (
            <>
              <Link to='/login' className='rounded-full bg-black text-white px-5 py-2 font-bold hover:bg-white hover:text-black border-white border-2 transition duration-700'>Log in</Link>
              <Link to='/signup' className='rounded-full bg-white text-black px-5 py-2 font-bold hover:bg-black hover:text-white border-black border-2 transition duration-700'>Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <div className='md:hidden'>
          <button onClick={toggleMenu}>
            <svg className='w-8 h-8 text-black' fill='none' stroke='currentColor'
              viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2'
                d={!isOpen ? 'M4 6h16M4 12h16M4 18h16' : 'M6 18L18 6M6 6l12 12'}
              />
            </svg>
          </button>
        </div>
      </div>


      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-0 left-0 w-full h-full bg-white ${isOpen ? 'block' : 'hidden'} z-50`}>
        <ul className='flex flex-col items-center gap-5 font-bold mt-20'>
          <li><Link to='/' onClick={handleMenuClick}>Home</Link></li>
          <li><a href="#about" onClick={handleMenuClick}>About Us</a></li>
          <li><a href="#courses" onClick={handleMenuClick}>Courses</a></li>
          <li><a href="#contactus" onClick={handleMenuClick}>Contact Us</a></li>
          <li><a href="#affiliation" onClick={handleMenuClick}>Our Affiliations</a></li>

          {isLoggedIn ? (
            <li>
              <button
                onClick={() => { handleLogout(); handleMenuClick(); }}
                className='rounded-full bg-red-600 text-white px-5 py-2 font-bold hover:bg-white hover:text-red-600 border-red-600 border-2 transition duration-700'
              >
                Logout
              </button>
            </li>
          ) : (
            <>
              <li><Link to='/login' className='rounded-full bg-black text-white px-5 py-2 font-bold hover:bg-yellow-400 hover:text-black transition duration-700'>Log in</Link></li>
              <li><Link to='/signup' className='rounded-full bg-black text-white px-5 py-2 font-bold hover:bg-yellow-400 hover:text-black transition duration-700'>Sign Up</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Header;
