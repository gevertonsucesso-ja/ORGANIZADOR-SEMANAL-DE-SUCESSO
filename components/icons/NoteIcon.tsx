import React from 'react';

const NoteIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
        <polyline points="13 2 13 9 20 9" />
        <line x1="9" x2="15" y1="14" y2="14" />
        <line x1="9" x2="12" y1="18" y2="18" />
    </svg>
);

export default NoteIcon;
