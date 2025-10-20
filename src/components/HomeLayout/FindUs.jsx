import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <h1 className='font-bold mb-5'>Find Us on</h1>
            <div className="join join-vertical w-full ">
                <div className="btn bg-base justify-start join-item"><FaFacebook></FaFacebook> Facebook</div>
                <div className="btn bg-base justify-start  join-item"><FaTwitter></FaTwitter> Twitter</div>
                <div className="btn  bg-base justify-start join-item"><FaInstagram></FaInstagram> Instagram</div>
            </div>
        </div>
    );
};

export default FindUs;