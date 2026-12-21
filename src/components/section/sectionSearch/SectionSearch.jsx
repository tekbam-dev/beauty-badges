import "./SectionSearch.css";

function SectionSearch() {
    return (
        <div className="section-search">

            {/* Search icon */}
            <span className="search-icon">⌕</span>

            {/* Search input */}
            <input
                type="search"
                placeholder="Search your sections..."
                aria-label="Search sections"
            />

        </div>
    );
}

export default SectionSearch;