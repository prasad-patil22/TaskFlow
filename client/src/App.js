import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import GuestLayout from './components/guestLayout/GuestLayout';
import Register from './components/guestLayout/Register';
import Login from './components/guestLayout/Login';
import Profile from './components/guestLayout/Profile';
import Home from './components/guestLayout/Home';

import UserLayout from './components/userLayout.jsx/UserLayout';
import TaskControl from './components/userLayout.jsx/TaskControl';

import AdminLayout from './components/AdminLayout/AdminLayout';
import MangeTasks from './components/AdminLayout/MangeTasks';
import UserTasks from './components/AdminLayout/UserTasks';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <Toaster 
        position="top-right" 
        toastOptions={{ 
          className: 'dark:bg-slate-800 dark:text-white',
          style: { borderRadius: '12px', padding: '16px' }
        }} 
      />
      <Routes>
        <Route path="/" element={<GuestLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route path="/user" element={<UserLayout />}>
          <Route index element={<TaskControl />} />
          <Route path="tasks" element={<TaskControl />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<MangeTasks />} />
          <Route path="users" element={<MangeTasks />} />
          <Route path="users/:userId/tasks" element={<UserTasks />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
