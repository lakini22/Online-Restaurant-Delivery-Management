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
        documentTitle: 'Total Offer Report',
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
            const data = await axios.get('http://localhost:8020/discounts/count_discount');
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
    const sortedCustomerList = [...customerlist].sort((a, b) => a.prize - b.prize);

    // Prepare data for the bar chart
    const chartData = {
        labels: sortedCustomerList.map(driver => driver.item),
        datasets: [
            {
                label: 'offer',
                data: sortedCustomerList.map(driver => driver.prize),
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    };

    return (
        <div className='main'>
             <div className='upper-btn-bar'>
                <button className="btn1" onClick={() => window.location.href = '/discountdetails'}>
                    Offers
                </button>
                <button className="btn1" onClick={() => window.location.href = '/adddiscount'}>
                    Add Offer
                </button>
            </div>
            
            {countlist !== null ? (
                <h3>Total List: {countlist}</h3>
            ) : (
                <p>Loading...</p>
            )}

            {/* Content to be printed */}
            <div className='container'>
            <div ref={componentPDF} className='pdf-content'>
                <h2 className='pdf-title'>Total Offer Report</h2>

                {/* Bar chart */}
                <div className='chart-container'>
                    <Bar data={chartData} />
                </div>

                {/* Table */}
                <table >
                    <thead>
                        <tr>
                                  <th>Offer Id</th>
                                <th>Item Name</th>
                                <th>Item Price</th>
                                <th>Discounted Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedCustomerList.map((e) => (
                            <tr key={e.offer_id}>
                               <td>{e.offer_id}</td>
                                    <td>{e.item}</td>
                                    <td>{e.prize}</td>
                                    <td>{(e.prize - (e.dis / 100) * e.prize).toFixed(2)}</td>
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
