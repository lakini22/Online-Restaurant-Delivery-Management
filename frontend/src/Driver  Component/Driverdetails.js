import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useReactToPrint } from 'react-to-print';
import '../css/style.css';

function DriverDetails() {
    const componentPDF = useRef();
    const [showdiscounts, setshowdiscounts] = useState([]);
    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
    const [searchkey, setsearchkey] = useState('');

    // Fetch data
    const getfetchdata = async () => {
        try {
            const data = await axios.get('http://localhost:8020/driver/driver');
            if (data.data.success) {
                setshowdiscounts(data.data.data);
            }
        } catch (err) {
            alert(err);
        }
    };

    useEffect(() => {
        getfetchdata();
    }, []);

    // Delete item with confirmation
    const handledelete = async (id) => {
        const isConfirmed = window.confirm('Are you sure you want to delete this driver?');
        if (isConfirmed) {
            try {
                const data = await axios.delete(`http://localhost:8020/driver/driver_delete/${id}`);
                if (data.data.success) {
                    getfetchdata();
                    alert('Driver deleted Successfully!');
                }
            } catch (err) {
                alert('Failed to delete the driver');
            }
        }
    };

    // Update driver status (toggle available/not available)
    const updateStatus = async (id, currentStatus) => {
        try {
            const newStatus = !currentStatus; // Toggle the status
            const data = await axios.patch(`http://localhost:8020/driver/update_status/${id}`, { status: newStatus });
            if (data.data.success) {
                getfetchdata(); // Refresh the list after updating status
            }
        } catch (err) {
            alert('Failed to update driver status');
        }
    };

    // Generate PDF
    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Drivers Report',
        onBeforeGetContent: () => {
            setIsGeneratingPDF(true);
            return Promise.resolve();
        },
        onAfterPrint: () => {
            setIsGeneratingPDF(false);
            alert('Data saved in PDF');
        }
    });

    // Filter data based on the search key
    const filterdata = (searchKey) => {
        const filteredData = showdiscounts.filter(driver =>
            driver && driver.driver_name && driver.driver_name.toLowerCase().includes(searchKey.toLowerCase())
        );
        setshowdiscounts(filteredData);
    };

    // Handle search as you type
    const handlesearch = (e) => {
        const searchKey = e.target.value;
        setsearchkey(searchKey); // Update the search key in state
        filterdata(searchKey);    // Filter the data based on the updated search key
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
            <div className='headdingbar'>
                <h2>Total Drivers</h2>
                <div className='searchbtn'>
                    <input
                        type="search"
                        onChange={handlesearch} // Call handlesearch on input change
                        placeholder='Driver name'
                        className='in'
                    />
                </div>
            </div>
            <div ref={componentPDF} style={{ width: '100%' }}>
                {/* Table for displaying drivers */}
                <table>
                    <thead>
                        <tr>
                            <th>Driver Name</th>
                            <th>Driver Id</th>
                            <th>Contact Number</th>
                            <th>License Number</th>
                            <th>Age</th>
                            <th>Status</th> {/* New column for status */}
                            {!isGeneratingPDF && <th>Action</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {showdiscounts.map((driver) => (
                            <tr key={driver._id}>
                                <td>{driver.driver_name}</td>
                                <td>{driver.driver_id}</td>
                                <td>{driver.contact_no}</td>
                                <td>{driver.license_no}</td>
                                <td>{driver.age}</td>
                                <td>{driver.status ? 'Available' : 'Not Available'}</td> {/* Display status */}
                                {!isGeneratingPDF && (
                                    <td>
                                        <button 
                                            className='btn1' 
                                            onClick={() => updateStatus(driver._id, driver.status)}>
                                            {driver.status ? 'Mark Not Available' : 'Mark Available'}
                                        </button>
                                        <a className='btn2' href={`/driverupdate/${driver._id}`}>Edit</a>
                                        <button className='btn3' onClick={() => handledelete(driver._id)}>Delete</button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className='btn2' onClick={generatePDF}>Download Report</button>
        </div>
    );
}

export default DriverDetails;
