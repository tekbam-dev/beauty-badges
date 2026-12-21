function SectionCard({ section }) {
    return (
        <article className="section-card">

            <div className="section-card-top">
                <span className="section-type">
                    {section.type}
                </span>

                <span className={`status-badge ${section.status}`}>
                    {section.status}
                </span>
            </div>

            <h3>{section.name}</h3>

            <p>Last updated: {section.updatedAt}</p>

            <div className="section-card-actions">
                <button className="btn-secondary">Edit</button>
                <button className="btn-primary">Manage</button>
            </div>

        </article>
    );
}

export default SectionCard;