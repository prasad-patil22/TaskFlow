import React from 'react';
import UserHeader from './UserHeader';
import { Outlet } from 'react-router-dom';
import GuestFooter from '../guestLayout/GuestFooter';

const UserLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
            <UserHeader />
            <main className="flex-1 pt-16">
                <Outlet />
            </main>
            <GuestFooter />
        </div>
    );
};

export default UserLayout;