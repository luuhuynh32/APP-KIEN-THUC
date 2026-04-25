
import React from 'react';

export const TOTAL_QUESTIONS = 10;

// Fix: Add SUBJECTS constant with icons for the subject selection screen.
export const SUBJECTS = [
  {
    name: 'Thế Giới Động Vật',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 12.042a4.5 4.5 0 01-6.364 0M15.182 12.042a4.5 4.5 0 00-6.364 0M12 3.75a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H12a.75.75 0 01-.75-.75V4.5a.75.75 0 01.75-.75zM12 18a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H12a.75.75 0 01-.75-.75V18.75a.75.75 0 01.75-.75zM5.25 12a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H6a.75.75 0 01-.75-.75v-.008zM18 12a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H18.75a.75.75 0 01-.75-.75v-.008zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: 'Khoa Học Vui',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25,21v-3.375c0-.923.63-1.724,1.5-2.125l2.25-1c.87-.39,1.5-1.2,1.5-2.125V9.375M5.25,21v-3.375c0-.923-.63-1.724-1.5-2.125l-2.25-1c-.87-.39-1.5-1.2-1.5-2.125V9.375m18,0c0-3.314-2.686-6-6-6s-6,2.686-6,6v3.375c0,.923.63,1.724,1.5,2.125l2.25,1c.87.39,1.5,1.2,1.5,2.125V21" />
      </svg>
    ),
  },
  {
    name: 'Khám Phá Vũ Trụ',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.5,12a9.5,9.5,0,1,1-19,0,9.5,9.5,0,0,1,19,0Z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4,17.1a15,15,0,0,1,16-10.2"/>
      </svg>
    ),
  },
  {
    name: 'Lịch Sử Việt Nam',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4,21.5V3.5a1,1,0,0,1,1-1h14a1,1,0,0,1,1,1V18.5l-4-3-4,3-4-3-4,3Z"/>
        <line x1="16" y1="7.5" x2="8" y2="7.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="16" y1="11.5" x2="8" y2="11.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Địa Lý Quanh Ta',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12,22A10,10,0,1,0,2,12,10,10,0,0,0,12,22Z"/>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12,2a14.2,14.2,0,0,0,0,20,14.2,14.2,0,0,0,0-20Z"/>
        <line x1="2" y1="12" x2="22" y2="12" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Toán Học Thú Vị',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="7" y1="8" x2="17" y2="8" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="7" y1="12" x2="17" y2="12" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="7" y1="16" x2="17" y2="16" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Âm Nhạc',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9,18V5l12-2V15"/>
        <circle cx="6" cy="18" r="3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="15" r="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'Thể Thao',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563C9 9.254 9.254 9 9.563 9h4.874c.309 0 .563.254.563.563v4.874c0 .309-.254.563-.563.563H9.563c-.309 0-.563-.254-.563-.563V9.563z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.52 9.116l2.965 1.533m11.03 2.7l2.965-1.533M12 21v-3.5m0-11V3m-7.373 5.627l1.928 2.45m10.89 0l1.928-2.45m-9.373 9.746l-1.928-2.45m-1.072-4.842H3.5m17 0h-2.5" />
        </svg>
    ),
  },
];
