import React from 'react'
import "./Nav.css"
import FooterPage from '../footer.js/Footer'
import { Link } from 'react-router-dom'



const NavPage = () => {
  return (
    <>
      <div>
        <p className='upper'>Issue 06 is out now. Get a free tote bag with your order</p>
        <hr />
        <nav className="navbar">
          <ul className="nav-links">
            <li><Link to="/">FILM </Link></li>
            <li><Link to="/two">SCIENCE </Link></li>
            <li><Link to="/three">HISTORY </Link></li>
            <li><Link to="four">ADMIN </Link></li>

          </ul>
          <div>
            <h3 className='the-beauty'>THE  BEAUTIFUL  TRUTH</h3></div>
          <div className='logoo'>
            <Link to="/cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart-icon lucide-shopping-cart oom"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>

            </Link>
            <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user book"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg></a>
            <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search book"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg></a>
            <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-table-of-contents-icon lucide-table-of-contents book"><path d="M16 5H3" /><path d="M16 12H3" /><path d="M16 19H3" /></svg></a>
          </div>
        </nav>
        <hr />
      </div>
    </>
  )
}

export default NavPage