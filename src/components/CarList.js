import React from "react";
import CarCard from "./CarCard";

function CarList({ cars, onEdit, onDelete }) {
    return (
        <div className="car-list">

            {cars.length === 0 ? (
                <div className="empty-message">
                    <span>🚗</span>
                    <h3>No cars found</h3>
                    <p>Add a new car to your collection.</p>
                </div>
            ) : (
                cars.map((car) => (
                    <CarCard
                        key={car.id}
                        car={car}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))
            )}

        </div>
    );
}

export default CarList;
