
import { Outlet, NavLink } from "react-router-dom";

import Header from "../Header.jsx";

import "./CustomerLayout.css";

function CustomerLayout() {
    return (
        <div className="customer-layout">

            {/* Dashboard header */}
            <Header />

            <div className="customer-dashboard-body">

                {/* Customer sidebar */}
                <aside className="customer-sidebar">

                    <div className="customer-sidebar-heading">
                        CUSTOMER WORKSPACE
                    </div>

                    <nav className="customer-navigation">

                        <NavLink to="/dashboard" end>
                            Dashboard
                        </NavLink>

                        <NavLink to="/dashboard/badges">
                            My Badges
                        </NavLink>

                        <NavLink to="/dashboard/billing">
                            Billing
                        </NavLink>

                        <NavLink to="/dashboard/settings">
                            Account Settings
                        </NavLink>

                    </nav>

                </aside>

                {/* Selected customer page */}
                <main className="customer-main">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default CustomerLayout;
