import React from 'react';

const RocketIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.12-.67-.82-2.32-1.41-3.12-1.05z" />
        <path d="M12 13.41 17.5 19l1.5-1.5-5.59-5.59" />
        <path d="m21 2-9.64 9.64" />
        <path d="M18.5 5.5c-2.07-2.07-5.43-2.07-7.5 0s-2.07 5.43 0 7.5" />
    </svg>
);

export default RocketIcon;
