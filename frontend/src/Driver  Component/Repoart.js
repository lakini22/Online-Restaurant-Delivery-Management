import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import '../css/style.css';
import { useReactToPrint } from 'react-to-print';

// Register ChartJS components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function DriverRepoart() {
    const componentPDF = useRef();
    const [countlist, setcountlist] = useState([]);
    const [customerlist, setcustomerlist] = useState([]);

    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Drivers Report',
        onBeforeGetContent: () => {
            return Promise.resolve();
        },
        onAfterPrint: () => {
            alert('Data saved in PDF');
        }
    });

    // Fetch data
    const getfetchdata = async () => {
        try {
            const data = await axios.get('http://localhost:8020/driver/driver_count');
            const { count } = data.data;
            setcountlist(count);
            setcustomerlist(data.data.data);
        } catch (err) {
            alert(err);
        }
    };

    useEffect(() => {
        getfetchdata();
    }, []);

    // Sort data by age
    const sortedCustomerList = [...customerlist].sort((a, b) => a.age - b.age);

    // Prepare data for the bar chart
    const chartData = {
        labels: sortedCustomerList.map(driver => driver.driver_name),
        datasets: [
            {
                label: 'Driver Age',
                data: sortedCustomerList.map(driver => driver.age),
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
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
            <div className='container'>
            {countlist !== null ? (
                <h2>Total Drivers: {countlist}</h2>
            ) : (
                <p>Loading...</p>
            )}


            {/* Content to be printed */}
            <div ref={componentPDF} className='pdf-content'>
                <h2 className='pdf-title'>Total Drivers Report</h2>

                {/* Bar chart */}
                <div className='chart-container'>
                    <Bar data={chartData} />
                </div>

                {/* Table */}
                <table>
                    <thead>
                        <tr>
                            <th>Driver Name</th>
                            <th>Driver Id</th>
                            <th>Driver Contacts</th>
                            <th>Driver License</th>
                            <th>Age</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedCustomerList.map((e) => (
                            <tr key={e.driver_id}>
                                <td>{e.driver_name}</td>
                                <td>{e.driver_id}</td>
                                <td>{e.contact_no}</td>
                                <td>{e.license_no}</td>
                                <td>{e.age}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            </div>

            <button className='btn2' onClick={generatePDF}>Download Report</button>
        </div>
    );
}

export default DriverRepoart;
