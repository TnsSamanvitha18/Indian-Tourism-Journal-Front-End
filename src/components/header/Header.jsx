import React from 'react';
import './Header.css';
import SearchBar from '../searchbar/SearchBar';
import { Link } from 'react-router-dom';
import { LiaPlaneDepartureSolid } from "react-icons/lia";
import { IoHome } from "react-icons/io5";
import { PiTrademarkRegisteredBold } from "react-icons/pi";
import { IoMdLogIn } from "react-icons/io";
import { RiInformation2Fill } from "react-icons/ri";


function Header() {
  return (
    <div>
      <div className="header">
      <LiaPlaneDepartureSolid className="fs-1"/>
      <h1 className="headingmain">Explore India</h1>
      <LiaPlaneDepartureSolid className="fs-1"/>
      <nav>
        <ul className="nav">
          <li className="nav-item">
            <Link to="" className="nav-link">
              <IoHome /> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="register" className="nav-link">
              <PiTrademarkRegisteredBold /> Sign Up
            </Link>
          </li>
          <li className="nav-item">
            <Link to="login" className="nav-link">
              <IoMdLogIn /> Sign In
            </Link>
          </li>
          <li className="nav-item">
            <Link to="about" className="nav-link">
              <RiInformation2Fill /> About Us
            </Link>
          </li>
        </ul>
      </nav>
      </div>
      <div className='header2'>
        <SearchBar/>
      </div>
    </div>


  );
}


export default Header;