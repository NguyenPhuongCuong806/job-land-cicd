import React from 'react';

const BannerJob = () => {
    return (
        <svg width="100%" height="500" viewBox="0 0 400 80" preserveAspectRatio="none">
            <defs>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#54151C" />
                    <stop offset="100%" stopColor="#121212" />
                </linearGradient>
            </defs>
            <path d="M0,0 L0,40 Q125,60 250,40 T500,40 L500,0 Z" fill="url(#waveGradient)" />
        </svg>
    );
};

export default BannerJob;