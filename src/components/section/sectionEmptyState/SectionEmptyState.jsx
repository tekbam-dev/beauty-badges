
import "./SectionEmptyState.css";

function SectionEmptyState() {
    return (
        <div className="section-empty-state">

            <div className="empty-state-icon">
                +
            </div>

            <h3>No sections created yet</h3>

            <p>
                You haven't created any sections.
                Start by creating your first website section.
            </p>

            <button className="empty-state-button">
                Create Your First Section
            </button>

        </div>
    );
}

export default SectionEmptyState;
