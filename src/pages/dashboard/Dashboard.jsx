
import "./Dashboard.css";

import SectionPageHeading from "../../components/section/sectionPageHeading/SectionPageHeading.jsx";
import SectionStats from "../../components/section/sectionStats/SectionStats.jsx";
import SectionSearch from "../../components/section/sectionSearch/SectionSearch.jsx";
import SectionFilter from "../../components/section/sectionFilter/SectionFilter.jsx";
import SectionCard from "../../components/section/SectionCard.jsx";
import SectionEmptyState from "../../components/section/sectionEmptyState/SectionEmptyState.jsx";
import SectionPagination from "../../components/section/sectionPagination/SectionPagination.jsx";
import SectionActivity from "../../components/section/sectionActivity/SectionActivity.jsx";
import SectionQuickActions from "../../components/section/sectionQuickActions/SectionQuickActions.jsx";

const sections = [
    {
        id: 1,
        name: "Summer Sale Announcement",
        type: "Announcement Bar",
        status: "published",
        updatedAt: "20 December 2026"
    },
    {
        id: 2,
        name: "Winter Promotion",
        type: "Announcement Bar",
        status: "draft",
        updatedAt: "19 December 2026"
    },
    {
        id: 3,
        name: "Christmas Sale",
        type: "Announcement Bar",
        status: "published",
        updatedAt: "18 December 2026"
    }
];

function Dashboard() {
    return (
        <main className="dashboard-content">

            <SectionPageHeading />

            <SectionStats />

            <div className="section-controls">
                <SectionSearch />
                <SectionFilter />
            </div>

            <section className="dashboard-sections">

                <div className="sections-heading">
                    <h2>My Sections</h2>
                    <span>{sections.length} sections</span>
                </div>

                {sections.length > 0 ? (
                    <div className="sections-grid">
                        {sections.map((section) => (
                            <SectionCard
                                key={section.id}
                                section={section}
                            />
                        ))}
                    </div>
                ) : (
                    <SectionEmptyState />
                )}

                <SectionPagination />

            </section>

            <div className="dashboard-bottom">
                <SectionActivity />
                <SectionQuickActions />
            </div>

        </main>
    );
}

export default Dashboard;
