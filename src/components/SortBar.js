import React from "react";

function SortBar({ sortType, setSortType }) {
    return (
        <div className="sort-section">

            <p className="sort-title">SORT CARS</p>

            <div className="sort-bar">

                <button
                    className={sortType === "price" ? "sort-button active" : "sort-button"}
                    onClick={() => setSortType("price")}
                >
                    Higher To Lower
                    <span>↓</span>
                </button>

                <button
                    className={sortType === "name" ? "sort-button active" : "sort-button"}
                    onClick={() => setSortType("name")}
                >
                    A-Z
                    <span>↗</span>
                </button>

            </div>

        </div>
    );
}

export default SortBar;
