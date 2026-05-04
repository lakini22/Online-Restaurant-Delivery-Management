import { useState } from "react";
import axios from "axios";
import '../css/style.css';

function Driver() {
    const [order, setOrder] = useState({
        driver_name: "",
        driver_id: "",
        contact_no: "",
        license_no: "",
        age: ""
    });

    const [errors, setErrors] = useState({});

    const handleOnChange = (e) => {
        const { value, name } = e.target;
        setOrder((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const validate = () => {
        let tempErrors = {};
        tempErrors.driver_name = order.driver_name ? "" : "Driver name is required.";
        tempErrors.driver_id = order.driver_id ? "" : "Driver ID is required.";
        tempErrors.contact_no = /^[0-9]{10}$/.test(order.contact_no) ? "" : "Contact number must be 10 digits.";
        tempErrors.license_no = order.license_no ? "" : "License number is required.";
        tempErrors.age = /^[1-9][0-9]?$|^100$/.test(order.age) ? "" : "Age must be a valid number between 1 and 100.";
        
        setErrors(tempErrors);
        return Object.values(tempErrors).every(x => x === "");
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            const data = await axios.post("http://localhost:8020/driver/driver_create", order);
            console.log(data);
            alert("Driver added successfully!");
        }
    }

    return (
        <div className='main'>
            <div className='upper-btn-bar'>
                <button className="btn1" onClick={() => window.location.href = '/driverdetails'}>
                    Drivers
                </button>
                <button className="btn1" onClick={() => window.location.href = '/adddriver'}>
                    Add Driver
                </button>
            </div>
            <div className='heading-bar'>
            <h2>Add Driver</h2>
            </div>
            <form className="form" onSubmit={handleSubmit}>
            <div className="main-section">
                    <div className="sec-1">
                        <div className="feild">
                <label>Driver Name:</label>
                <input type="text" id="driver_name" name="driver_name" onChange={handleOnChange} />
                {errors.driver_name && <div className="error">{errors.driver_name}</div>}
                </div>

                <div className="feild">
                <label>Driver ID:</label>
                <input type="text" id="driver_id" name="driver_id" onChange={handleOnChange} />
                {errors.driver_id && <div className="error">{errors.driver_id}</div>}
                </div>

                <div className="feild">
                <label>Contact Number:</label>
                <input type="text" id="contact_no" name="contact_no" onChange={handleOnChange} />
                {errors.contact_no && <div className="error">{errors.contact_no}</div>}
                </div>

                </div>
                    <div className="sec-2">

                <div className="feild">
                <label>License Number:</label>
                <input type="text" id="license_no" name="license_no" onChange={handleOnChange} />
                {errors.license_no && <div className="error">{errors.license_no}</div>}
                </div>

                <div className="feild">
                <label>Driver Age:</label>
                <input type="text" id="age" name="age" onChange={handleOnChange} />
                {errors.age && <div className="error">{errors.age}</div>}
                </div>

                </div>
                </div>
                <div className="form-btn">
                <button className="btn1" type="submit">Add Driver</button>
                </div>
            </form><br />
        </div>
    );
}

export default Driver;
