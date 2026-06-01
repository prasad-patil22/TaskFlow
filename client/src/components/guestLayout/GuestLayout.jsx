import React from 'react';
import GuestHeader from './GuestHeader';
import { Outlet } from 'react-router-dom';
import GuestFooter from './GuestFooter';

const GuestLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
            <GuestHeader />
            <main className="flex-1 pt-16">
                <Outlet />
            </main>
            <GuestFooter />
        </div>
    );
};

export default GuestLayout;