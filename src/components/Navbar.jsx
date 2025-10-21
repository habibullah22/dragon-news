import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userImage from "../assets/user.png";
import { AuthContext } from '../Provider/AuthProvider';

const Navbar = () => {
    const {user, logOut} = use(AuthContext);

    const handleLogout = () =>{
        console.log('user trying...');

        logOut()
        .then(() =>{
            alert("You Logged Out Successfully");
        })
        .catch((error) => {
            console.log(error);
        })
    }

    return (
        <div className='flex justify-between items-center'>
            <div>{user && user.email}</div>
            <div className='nav flex gap-5'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>
            <div className='login-btn flex gap-5'>
                <img className='w-12 rounded-full' src={`${user ? user.photoURL : userImage }`} alt="" />
                {
                    user ? <button onClick={handleLogout} className='btn btn-primary'>Logout</button> : <Link to="/auth/login" className='btn btn-primary'>Login</Link>
                }
                
            </div>
        </div>
    );
};

export default Navbar;