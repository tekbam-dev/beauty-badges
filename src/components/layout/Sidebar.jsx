import Header from "./Header";


function Sidebar() {
    const navigationItems = [
        { label: "Dashboard", icon: "⌂", active: true },
        { label: "My Sections", icon: "▤", active: false },
        { label: "Create Section", icon: "+", active: false },
        { label: "Settings", icon: "⚙", active: false }
    ];

    return (
        <aside className="sidebar">

            {/* Sidebar heading */}
            <div className="sidebar-heading">
                WORKSPACE
            </div>

            {/* Navigation links */}
            <nav className="sidebar-navigation">
                {navigationItems.map((item) => (
                    <a
                        key={item.label}
                        href="#"
                        className={`sidebar-link ${
                            item.active ? "active" : ""
                        }`}
                    >
                        <span className="sidebar-icon">
                            {item.icon}
                        </span>

                        <span>{item.label}</span>
                    </a>
                ))}
            </nav>

        </aside>
    );
}

export default Sidebar;