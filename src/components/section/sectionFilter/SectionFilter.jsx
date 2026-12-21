
import "./SectionFilter.css";

function SectionFilter() {
    return (
        <div className="section-filter">

            <div className="filter-group">
                <label htmlFor="section-status">
                    Status
                </label>

                <select id="section-status" defaultValue="all">
                    <option value="all">All statuses</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                </select>
            </div>

            <div className="filter-group">
                <label htmlFor="section-type">
                    Section Type
                </label>

                <select id="section-type" defaultValue="all">
                    <option value="all">All types</option>
                    <option value="announcement-bar">
                        Announcement Bar
                    </option>
                    <option value="testimonial">
                        Testimonial
                    </option>
                </select>
            </div>

        </div>
    );
}

export default SectionFilter;
