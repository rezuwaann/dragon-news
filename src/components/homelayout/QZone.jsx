import React from 'react';
import SwimmingPng from '../../assets/swimming.png'
import ClassPng from '../../assets/class.png'
import PlayGroundPng from '../../assets/playground.png'

const QZone = () => {
    return (
        <div>
            <h2 className='font-semibold'>Q-Zone</h2>
            <div className='space-y-5'>
                <img className='w-full' src={SwimmingPng}alt="" />
                <img className='w-full' src={ClassPng} alt="" />
                <img className='w-full' src={PlayGroundPng} alt="" />
                </div>
        </div>
    );
};

export default QZone;