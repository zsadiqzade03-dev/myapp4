import React, { useEffect, useState } from "react";

function CarForm({ onAdd, onUpdate, editingCar }) {
    const [model, setModel] = useState("");
    const [vendor, setVendor] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    useEffect(() => {
        if (editingCar) {
            setModel(editingCar.model);
            setVendor(editingCar.vendor);
            setPrice(editingCar.price);
            setImageUrl(editingCar.imageUrl);
        } else {
            clearForm();
        }
    }, [editingCar]);

    const clearForm = () => {
        setModel("");
        setVendor("");
        setPrice("");
        setImageUrl("");
    };

    const handleAdd = (e) => {
        e.preventDefault();

        if (!model.trim() || !vendor.trim() || !price || !imageUrl.trim()) {
            alert("Please fill in all fields!");
            return;
        }

        if (Number(price) <= 0) {
            alert("Price must be greater than zero!");
            return;
        }

        onAdd({
            model: model.trim(),
            vendor: vendor.trim(),
            price: Number(price),
            imageUrl: imageUrl.trim()
        });

        clearForm();
    };

    const handleUpdate = (e) => {
        e.preventDefault();

        if (!editingCar) {
            alert("Please select a car first!");
            return;
        }

        if (!model.trim() || !vendor.trim() || !price || !imageUrl.trim()) {
            alert("Please fill in all fields!");
            return;
        }

        if (Number(price) <= 0) {
            alert("Price must be greater than zero!");
            return;
        }

        onUpdate({
            model: model.trim(),
            vendor: vendor.trim(),
            price: Number(price),
            imageUrl: imageUrl.trim()
        });
    };

    return (
        <form className="car-form">

            <div className="form-group">
                <label>Model</label>
                <input
                    type="text"
                    placeholder="Enter car model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Vendor</label>
                <input
                    type="text"
                    placeholder="Enter vendor"
                    value={vendor}
                    onChange={(e) => setVendor(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Price</label>
                <input
                    type="number"
                    placeholder="Enter price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Image URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                />
            </div>

            <div className="form-buttons">

                <button
                    type="button"
                    className="add-button"
                    onClick={handleAdd}
                >
                    ADD
                </button>

                <button
                    type="button"
                    className="update-button"
                    onClick={handleUpdate}
                >
                    UPDATE
                </button>

            </div>

            {editingCar && (
                <p className="editing-message">
                    Editing: {editingCar.model}
                </p>
            )}

        </form>
    );
}

export default CarForm;
