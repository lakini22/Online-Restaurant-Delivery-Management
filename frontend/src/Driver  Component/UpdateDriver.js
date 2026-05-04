import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../css/style.css';

function Updatedriver() {
  const { id } = useParams();
  const [updateorder, setupdateorder] = useState({
    driver_name: "",
    driver_id: "",
    contact_no: "",
    license_no: "",
    age: "",
  });
  const [orders, setOrders] = useState([]); // State for the orders related to the driver

  // Fetch driver data by id
  useEffect(() => {
    const fetchDriverData = async () => {
      try {
        const response = await fetch(`http://localhost:8020/driver/driver_order/${id}`);
        const data = await response.json();
        if (data.success) {
          setupdateorder(data.data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error('Error fetching driver data:', error);
      }
    };

    fetchDriverData();
  }, [id]);

  // Fetch orders associated with the driver
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`http://localhost:8020/order/orders_by_driver/${id}`);
        const data = await response.json();
        if (data.success) {
          setOrders(data.orders); // Set the orders related to the driver
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };

    fetchOrders();
  }, [id]);

  const handleInputChange = (e) => {
    setupdateorder({
      ...updateorder,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(`http://localhost:8020/driver/driver_update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: updateorder._id,
          ...updateorder,
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert("Driver updated successfully");
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error('Error updating driver:', error);
    }
  };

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
        <h2>Update Driver</h2>
      </div>

      <form className="form">
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label>Driver Name:</label>
              <input
                type="text"
                id="driver_name"
                name="driver_name"
                onChange={handleInputChange}
                value={updateorder?.driver_name}
              />
            </div>
            <div className="feild">
              <label>Driver Id:</label>
              <input
                type="text"
                id="driver_id"
                name="driver_id"
                onChange={handleInputChange}
                value={updateorder?.driver_id}
              />
            </div>
            <div className="feild">
              <label>Contact Number:</label>
              <input
                type="text"
                id="contact_no"
                name="contact_no"
                onChange={handleInputChange}
                value={updateorder?.contact_no}
              />
            </div>
          </div>
          <div className="sec-2">
            <div className="feild">
              <label>License Number:</label>
              <input
                type="text"
                id="license_no"
                name="license_no"
                onChange={handleInputChange}
                value={updateorder?.license_no}
              />
            </div>
            <div className="feild">
              <label>Driver Age:</label>
              <input
                type="text"
                id="age"
                name="age"
                onChange={handleInputChange}
                value={updateorder?.age}
              />
            </div>
          </div>
        </div>
        <div className="form-btn">
          <button className='btn1' type="button" onClick={handleUpdate}>
            Update Driver
          </button>
        </div>
      </form>

      {/* Orders Table */}
      <div className="orders-section">
        <h3>Orders Assigned to This Driver</h3>
        {orders.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Status</th>
                <th>Total</th>
                <th>Date</th>
                <th>Contact Number</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.order_id}</td>
                  <td>{order.status}</td> {/* Show the order status */}
                  <td>{order.total}</td>
                  <td>{order.date}</td>
                  <td>{order.contact_no}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No orders assigned to this driver.</p>
        )}
      </div>
    </div>
  );
}

export default Updatedriver;
