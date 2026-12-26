import React, { useState } from "react";
import CarList from "./components/CarList";
import CarForm from "./components/CarForm";
import SortBar from "./components/SortBar";
import "./App.css";

function App() {
    const [cars, setCars] = useState([
        {
            id: 1,
            model: "BMW X5",
            vendor: "BMW",
            price: 45000,
            imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600"
        },
        {
            id: 2,
            model: "Mercedes C-Class",
            vendor: "Mercedes",
            price: 35000,
            imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600"
        },
        {
            id: 3,
            model: "Audi A6",
            vendor: "Audi",
            price: 60000,
            imageUrl: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600"
        }
    ]);

    const [editingCar, setEditingCar] = useState(null);
    const [sortType, setSortType] = useState("price");

    const addCar = (car) => {
        const newCar = {
            ...car,
            id: Date.now()
        };

        setCars((previousCars) => [...previousCars, newCar]);
    };

    const updateCar = (updatedCar) => {
        setCars((previousCars) =>
            previousCars.map((car) =>
                car.id === editingCar.id
                    ? { ...updatedCar, id: editingCar.id }
                    : car
            )
        );

        setEditingCar(null);
    };

    const editCar = (car) => {
        setEditingCar(car);
    };

    const deleteCar = (id) => {
        setCars((previousCars) =>
            previousCars.filter((car) => car.id !== id)
        );

        if (editingCar && editingCar.id === id) {
            setEditingCar(null);
        }
    };

    const sortedCars = [...cars].sort((a, b) => {
        if (sortType === "price") {
            return Number(b.price) - Number(a.price);
        }

        if (sortType === "name") {
            return a.model.localeCompare(b.model);
        }

        return 0;
    });

    return (
        <div className="app-container">

            <header className="page-header">
                <div>
                    <h1>CAR MANAGEMENT</h1>
                    <p>Manage your car collection</p>
                </div>
                <div className="header-icon">🚘</div>
            </header>

            <main className="main-box">

                <section className="left-side">

                    <div className="section-heading">
                        <div>
                            <h2>Car List</h2>
                            <p>Available cars</p>
                        </div>

                        <span className="car-count">
                            {cars.length} Cars
                        </span>
                    </div>

                    <SortBar
                        sortType={sortType}
                        setSortType={setSortType}
                    />

                    <CarList
                        cars={sortedCars}
                        onEdit={editCar}
                        onDelete={deleteCar}
                    />

                </section>

                <section className="right-side">

                    <div className="section-heading">
                        <div>
                            <h2>
                                {editingCar ? "Update Car" : "Add New Car"}
                            </h2>
                            <p>Enter car information</p>
                        </div>
                    </div>

                    <CarForm
                        onAdd={addCar}
                        onUpdate={updateCar}
                        editingCar={editingCar}
                    />

                </section>

            </main>

            <footer className="page-footer">
                Car Management System
            </footer>

        </div>
    );
}

export default App;
