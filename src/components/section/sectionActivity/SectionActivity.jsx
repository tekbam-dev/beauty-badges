import "./SectionActivity.css";

function SectionActivity() {
    return (
        <section className="section-activity">

            <div className="activity-heading">
                <h3>Recent Activity</h3>
                <span>View all</span>
            </div>

            <div className="activity-list">

                {/* First activity */}
                <div className="activity-item">
                    <div className="activity-indicator published-indicator"></div>

                    <div className="activity-details">
                        <p>Summer Sale Announcement published</p>
                        <span>20 December 2026</span>
                    </div>
                </div>

                {/* Second activity */}
                <div className="activity-item">
                    <div className="activity-indicator draft-indicator"></div>

                    <div className="activity-details">
                        <p>Winter Promotion saved as draft</p>
                        <span>19 December 2026</span>
                    </div>
                </div>

                {/* Third activity */}
                <div className="activity-item">
                    <div className="activity-indicator update-indicator"></div>

                    <div className="activity-details">
                        <p>Christmas Sale updated</p>
                        <span>18 December 2026</span>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default SectionActivity;