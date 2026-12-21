
import { Link, Outlet } from "react-router-dom";

import "./PublicLayout.css";

function PublicLayout() {
    return (
        <div className="public-layout">

            {/* Public website header */}
            <header className="public-header">

                <div className="public-logo">
                    <Link to="/">
                        Beauty Badges
                    </Link>
                </div>

                <nav className="public-navigation">
                    <Link to="/">Home</Link>
                    <Link to="/pricing">Pricing</Link>
                </nav>

                <div className="public-header-actions">
                    <Link to="/login">Login</Link>
                    <Link to="/register" className="public-register-button">
                        Get Started
                    </Link>
                </div>

            </header>

            {/* Current public page appears here */}
            <main className="public-main">
                <Outlet />
            </main>

            {/* Public website footer */}
            <footer className="public-footer">
                <p>© 2026 Beauty Badges. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default PublicLayout;
