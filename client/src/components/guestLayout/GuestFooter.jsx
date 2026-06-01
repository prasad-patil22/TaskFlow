import React from 'react';
import { CheckSquare, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const GuestFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-12 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-6">

          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-teal-500 p-2 rounded-xl text-white group-hover:bg-teal-600 transition-colors shadow-sm shadow-teal-500/20">
              <CheckSquare size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500">
              TaskFlow
            </span>
          </div>

          <div className="flex gap-4 sm:gap-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors">
              <Youtube size={20} />
            </a>
          </div>

          <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
            &copy; {currentYear} TaskFlow Management. All rights reserved. Made with love for better productivity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default GuestFooter;