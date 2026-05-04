import { useEffect, useState } from 'react';
import '../css/style.css';

function StockNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [filter, setFilter] = useState('all'); // State to hold filter value

  // Fetch all notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch('http://localhost:8020/notification/notifications');
        const data = await response.json();
        if (data.success) {
          setNotifications(data.data);
          setFilteredNotifications(data.data); // Set initial notifications to be displayed
        } else {
          console.error('Error fetching notifications:', data.message);
        }
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchNotifications();
  }, []);

  // Toggle status between 'unread' and 'read'
  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === 'unread' ? 'read' : 'unread';
    try {
      const response = await fetch(`http://localhost:8020/notification/notifications/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        // Update notifications state
        const updatedNotifications = notifications.map((notification) =>
          notification._id === id ? { ...notification, status: newStatus } : notification
        );
        setNotifications(updatedNotifications);

        // Reapply filter after status change
        applyFilter(filter, updatedNotifications);
      } else {
        console.error('Error updating status:', data.message);
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  // Apply filter to notifications
  const applyFilter = (filterValue, notificationsList = notifications) => {
    if (filterValue === 'read') {
      setFilteredNotifications(notificationsList.filter(notification => notification.status === 'read'));
    } else if (filterValue === 'unread') {
      setFilteredNotifications(notificationsList.filter(notification => notification.status === 'unread'));
    } else {
      setFilteredNotifications(notificationsList); // Show all
    }
  };

  // Handle filter change
  const handleFilterChange = (event) => {
    const newFilter = event.target.value;
    setFilter(newFilter);
    applyFilter(newFilter);
  };

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button
          className="btn1"
          onClick={() => (window.location.href = "/suppliers")}
        >
          Suppliers
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/addsupplier")}
        >
          Add Suppliers
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/allorders")}
        >
          All Orders
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/requestStock")}
        >
          Request Stock
        </button>
      </div>
      
      <div className="headdingbar">
        <h2>Request Stock</h2>
        {/* Filter Section */}
      <div className="filter-section">
        <label htmlFor="filter">Filter by Status: </label>
        <select className='filter' id="filter" value={filter} onChange={handleFilterChange}>
          <option value="all">All</option>
          <option value="read">Read</option>
          <option value="unread">Unread</option>
        </select>
      </div>
      </div>
      
      
      
      {filteredNotifications.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Stock Name</th>
              <th>Quantity</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredNotifications.map((notification) => (
              <tr key={notification._id}>
                <td>{notification.stockName}</td>
                <td>{notification.quantity}</td>
                <td>{notification.message}</td>
                <td>{notification.status}</td>
                <td>
                  <button className="btn3" onClick={() => handleStatusChange(notification._id, notification.status)}>
                    {notification.status === 'unread' ? 'Mark as Read' : 'Mark as Unread'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No notifications available</p>
      )}
    </div>
  );
}

export default StockNotifications;
