import React from "react";

function CarCard({ car, onEdit, onDelete }) {
    return (
        <div className="car-card">

            <div className="car-image-container">
                <img
                    src={car.imageUrl}
                    alt={car.model}
                    className="car-image"
                />
            </div>

            <div className="car-info">

                <h3>{car.model}</h3>

                <p>{car.vendor}</p>

                <div className="car-price">
                    ${Number(car.price).toLocaleString("en-US")}
                </div>

                <div className="car-actions">
                    <button
                        className="edit-button"
                        onClick={() => onEdit(car)}
                    >
                        EDIT
                    </button>

                    <button
                        className="delete-button"
                        onClick={() => onDelete(car.id)}
                    >
                        DELETE
                    </button>
                </div>

            </div>

        </div>
    );
}

export default CarCard;
