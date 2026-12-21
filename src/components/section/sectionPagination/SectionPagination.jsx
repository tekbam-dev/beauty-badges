import "./SectionPagination.css";

function SectionPagination() {
    return (
        <nav className="section-pagination" aria-label="Section pages">

            {/* Previous page */}
            <button className="pagination-button" disabled>
                Previous
            </button>

            {/* Page numbers */}
            <button className="pagination-button active">
                1
            </button>

            <button className="pagination-button">
                2
            </button>

            <button className="pagination-button">
                3
            </button>

            {/* Next page */}
            <button className="pagination-button">
                Next
            </button>

        </nav>
    );
}

export default SectionPagination;