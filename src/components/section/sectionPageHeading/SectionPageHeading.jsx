import "./SectionPageHeading.css";

function SectionPageHeading() {
    return (
        <div className="section-page-heading">

            {/* Page title and description */}
            <div className="heading-content">
                <h2>My Sections</h2>

                <p>
                    Manage, customise and publish your website sections.
                </p>
            </div>

            {/* Primary page action */}
            <button className="heading-action-button">
                + Create Section
            </button>

        </div>
    );
}

export default SectionPageHeading;