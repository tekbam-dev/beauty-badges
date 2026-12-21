
import "./SectionToolbar.css";

function SectionToolbar() {
    return (
        <div className="section-toolbar">

            <div className="toolbar-search">
                <input
                    type="text"
                    placeholder="Search sections..."
                />
            </div>

            <div className="toolbar-actions">

                <select defaultValue="all">
                    <option value="all">All sections</option>
                    <option value="published">Published</option>
                    <option value="draft">Drafts</option>
                </select>

                <button className="create-section-button">
                    + Create Section
                </button>

            </div>

        </div>
    );
}

export default SectionToolbar;
