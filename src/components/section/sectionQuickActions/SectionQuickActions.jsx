import "./SectionQuickActions.css";

function SectionQuickActions() {
    return (
        <section className="section-quick-actions">

            <h3>Quick Actions</h3>

            <div className="quick-actions-list">

                {/* Create a new section */}
                <button className="quick-action-item">
                    <span className="quick-action-icon">+</span>
                    <span>Create New Section</span>
                </button>

                {/* View published sections */}
                <button className="quick-action-item">
                    <span className="quick-action-icon">↗</span>
                    <span>View Published Sections</span>
                </button>

                {/* Manage account settings */}
                <button className="quick-action-item">
                    <span className="quick-action-icon">⚙</span>
                    <span>Account Settings</span>
                </button>

            </div>

        </section>
    );
}

export default SectionQuickActions;