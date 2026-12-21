
import { Outlet, NavLink } from "react-router-dom";

import Header from "../Header.jsx";

import "./AdminLayout.css";

function AdminLayout() {
    return (
        <div className="admin-layout">

            {/* Admin header */}
            <Header />

            <div className="admin-dashboard-body">

                {/* Admin sidebar */}
                <aside className="admin-sidebar">

                    <div className="admin-sidebar-heading">
                        ADMINISTRATION
                    </div>

                    <nav className="admin-navigation">

                        <NavLink to="/admin" end>
                            Dashboard
                        </NavLink>

                        <NavLink to="/admin/customers">
                            Customers
                        </NavLink>

                        <NavLink to="/admin/badges">
                            Component Templates
                        </NavLink>

                        <NavLink to="/admin/pricing">
                            Pricing Plans
                        </NavLink>

                        <NavLink to="/admin/subscriptions">
                            Subscriptions
                        </NavLink>

                        <NavLink to="/admin/settings">
                            Platform Settings
                        </NavLink>

                    </nav>

                </aside>

                {/* Selected admin page */}
                <main className="admin-main">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default AdminLayout;

