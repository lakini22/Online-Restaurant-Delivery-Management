import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import '../css/style.css';

function UpdateOrder() {
  const { id } = useParams();
  const [updateorder, setupdateorder] = useState({
    order_id: "",
    address: "",
    total: "",
    contact_no: "",
    date: "",
    driver: "", // To store selected driver ID
  });
  const [drivers, setDrivers] = useState([]);

  // Fetch order and drivers data
  useEffect(() => {
    const fetchOrderData = async () => {
      try {
        const response = await fetch(`http://localhost:8020/order/order_order/${id}`);
        const data = await response.json();
        if (data.success) {
          setupdateorder(data.data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching order data:", error);
      }
    };

    const fetchDrivers = async () => {
      try {
        const response = await fetch("http://localhost:8020/driver/available");
        const data = await response.json();
        if (data.success) {
          setDrivers(data.data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching drivers:", error);
      }
    };

    fetchOrderData();
    fetchDrivers();
  }, [id]);

  const handleInputChange = (e) => {
    setupdateorder({
      ...updateorder,
      [e.target.name]: e.target.value,
    });
  };

  const handleDriverChange = (e) => {
    setupdateorder({
      ...updateorder,
      driver: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(`http://localhost:8020/order/order_update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: updateorder._id,
          ...updateorder,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Order updated successfully");
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button className="btn1" onClick={() => (window.location.href = "/orderdetails")}>
          Orders
        </button>
        <button className="btn1" onClick={() => (window.location.href = "/addorder")}>
          Add Order
        </button>
      </div>
      <div className="heading-bar">
        <h2>Update Order</h2>
      </div>
      <form className="form">
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label>Order Id:</label>
              <input
                type="text"
                id="order_id"
                name="order_id"
                onChange={handleInputChange}
                value={updateorder?.order_id}
              />
              <br />
            </div>
            <div className="feild">
              <label>Address:</label>
              <input
                type="text"
                id="address"
                name="address"
                onChange={handleInputChange}
                value={updateorder?.address}
              />
              <br />
            </div>
            <div className="feild">
              <label>Total:</label>
              <input
                type="text"
                id="total"
                name="total"
                onChange={handleInputChange}
                value={updateorder?.total}
              />
              <br />
            </div>
          </div>
          <div className="sec-2">
            <div className="feild">
              <label>Contact Number:</label>
              <input
                type="text"
                id="contact_no"
                name="contact_no"
                onChange={handleInputChange}
                value={updateorder?.contact_no}
              />
              <br />
            </div>
            <div className="feild">
              <label>Date:</label>
              <input
                type="date"
                id="date"
                name="date"
                onChange={handleInputChange}
                value={updateorder?.date}
              />
              <br />
            </div>
            <div className="feild">
              <label>Assign Driver:</label>
              <select
                id="driver"
                name="driver"
                value={updateorder?.driver || ""}
                onChange={handleDriverChange}
              >
                <option value="">Select a driver</option>
                {drivers.map((driver) => (
                  <option key={driver._id} value={driver._id}>
                    {driver.driver_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="form-btn">
          <button type="button" className="btn1" onClick={handleUpdate}>
            Update Order
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateOrder;
