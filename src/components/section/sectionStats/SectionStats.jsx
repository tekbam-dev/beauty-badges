import "./SectionStats.css";

function SectionStats() {
    return (
        <div className="section-stats">

            {/* Total number of sections */}
            <div className="stat-card">
                <span className="stat-label">Total Sections</span>
                <h3>12</h3>
                <p>All your website sections</p>
            </div>

            {/* Number of published sections */}
            <div className="stat-card">
                <span className="stat-label">Published</span>
                <h3>8</h3>
                <p>Currently live on websites</p>
            </div>

            {/* Number of draft sections */}
            <div className="stat-card">
                <span className="stat-label">Drafts</span>
                <h3>4</h3>
                <p>Sections not yet published</p>
            </div>

        </div>
    );
}

export default SectionStats;