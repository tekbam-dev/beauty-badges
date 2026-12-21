import "./SectionActionMenu.css";

function SectionActionMenu() {
    return (
        <div className="section-action-menu">

            {/* Edit the section */}
            <button className="action-button edit-action">
                Edit
            </button>

            {/* Preview the section */}
            <button className="action-button preview-action">
                Preview
            </button>

            {/* Duplicate the section */}
            <button className="action-button duplicate-action">
                Duplicate
            </button>

            {/* Delete the section */}
            <button className="action-button delete-action">
                Delete
            </button>

        </div>
    );
}

export default SectionActionMenu;