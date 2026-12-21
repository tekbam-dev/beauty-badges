import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from "./components/layout/Header.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import { Routes, Route } from "react-router-dom";
import './App.css'
import PublicLayout from './components/layout/publicLayout/PublicLayout.jsx';
import CustomerLayout from "./components/layout/customerLayout/CustomerLayout.jsx";
import AdminLayout from './components/layout/adminLayout/AdminLayout.jsx';

function App() {
  

  return (
 <Routes>
   {/* Public routes */}
   <Route element ={<PublicLayout />} >
            <Route
                path="/"
                element={<div>Public Area</div>}
            />

            <Route
                path="/pricing"
                element={<div>Pricing</div>}
            />

            <Route
                path="/login"
                element={<div>Login</div>}
            />

            <Route
                path="/register"
                element={<div>Register</div>}
            />

            </Route>

             {/* CUSTOMER AREA */}
            <Route path="/dashboard" element={<CustomerLayout />}>

                <Route
                    index
                    element={<div>Customer Dashboard</div>}
                />

                <Route
                    path="badges"
                    element={<div>My Badges Test</div>}
                />

                <Route
                    path="billing"
                    element={<div>Billing</div>}
                />

                <Route
                    path="settings"
                    element={<div>Account Settings</div>}
                />

            </Route>

             {/* ADMIN AREA */}
            <Route path="/admin" element={<AdminLayout />}>

                <Route
                    index
                    element={<div>Admin Dashboard</div>}
                />

                <Route
                    path="customers"
                    element={<div>Manage Customers</div>}
                />

                <Route
                    path="badges"
                    element={<div>Manage Component Templates</div>}
                />

                <Route
                    path="pricing"
                    element={<div>Manage Pricing Plans</div>}
                />

                <Route
                    path="subscriptions"
                    element={<div>Manage Subscriptions</div>}
                />

                <Route
                    path="settings"
                    element={<div>Platform Settings</div>}
                />

            </Route>


            {/* UNKNOWN ROUTES */}
            <Route
                path="*"
                element={<div>Page Not Found</div>}
            />

        </Routes>
  )
}

export default App
