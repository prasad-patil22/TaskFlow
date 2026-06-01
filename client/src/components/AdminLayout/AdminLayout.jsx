import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminHeader from './AdminHeader';
import GuestFooter from '../guestLayout/GuestFooter';

const AdminLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900">
            <AdminHeader />
            <main className="flex-1 pt-16">
                <Outlet />
            </main>
            <GuestFooter />
        </div>
    );
};

export default AdminLayout;