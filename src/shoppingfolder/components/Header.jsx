import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='headerSection'>
        
        <div className='left'>
            <div className='title'>
                <h5>KLU SHOPPING MALL</h5>
            </div>
        </div>

        <div className='center'>
            <ul>
                <li><NavLink to="/women" className={({isActive}) => isActive ? 'active' : ''}>Women</NavLink></li>
                <li><NavLink to="/men" className={({isActive}) => isActive ? 'active' : ''}>Men</NavLink></li>
                <li>Childrens</li>
                <li>Beauty</li>
                <li>Watches</li>
            </ul>
        </div>

        <div className='search'>
            <input type="text" placeholder='search.....'/>
        </div>

        <div className='right'>
            <div className='signin'>
                SignIn/SIGNUP
            </div>
            <div className='cart'>
                Cart
            </div>
        </div>

    </div>
  )
}

export default Header