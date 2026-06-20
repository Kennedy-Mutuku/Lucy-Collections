import React from 'react';
import logo from '../assets/logo bq.png';

const Header = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] bg-white border-b border-slate-100 py-4">
      <div className="flex flex-col items-center justify-center relative max-w-3xl mx-auto px-4">
        <img src={logo} alt="Logo" className="h-12 w-auto mix-blend-multiply mb-1" />
        <h1 className="text-2xl font-black tracking-tighter text-slate-900 leading-none">LUCY COLLECTIONS</h1>
        <p className="text-[10px] font-bold tracking-[0.3em] text-rose-500 mt-1.5 uppercase">Home & Dashboard</p>
      </div>
    </nav>
  );
};

export default Header;
