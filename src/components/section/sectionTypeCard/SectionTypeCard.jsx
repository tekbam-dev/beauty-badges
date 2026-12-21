import "./SectionTypeCard.css";

function SectionTypeCard() {
    return (
        <article className="section-type-card">

            {/* Visual representation of the section */}
            <div className="section-type-preview">
                <div className="announcement-preview-bar">
                    Summer Sale! Get 30% off.
                </div>
            </div>

            {/* Section information */}
            <div className="section-type-content">
                <h3>Announcement Bar</h3>

                <p>
                    Display promotional messages, special offers
                    and important announcements on your website.
                </p>

                <button className="section-type-button">
                    Select Section
                </button>
            </div>

        </article>
    );
}

export default SectionTypeCard;