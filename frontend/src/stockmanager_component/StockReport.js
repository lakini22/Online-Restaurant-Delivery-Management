import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import './css/stock.css';
import { useReactToPrint } from 'react-to-print';
import Header from './Header';

// Register ChartJS components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function StockReport() { 
    const componentPDF = useRef();
    const [countlist, setCountList] = useState(0);
    const [stockList, setStockList] = useState([]);
    const [loading, setLoading] = useState(true); 

    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Stocks Report',
        onBeforeGetContent: () => {
            return Promise.resolve();
        },
        onAfterPrint: () => {
            alert('Data saved in PDF');
        }
    });

    // Fetch data
    const getFetchData = async () => {
        try {
            const response = await axios.get('http://localhost:8020/stock/stockcount');
            const { count, data } = response.data; 
            setCountList(count);
            setStockList(data);
            setLoading(false); // Set loading to false after data is fetched
        } catch (err) {
            console.error(err);
            alert('Error fetching data. Please try again later.'); // User-friendly error message
            setLoading(false); // Ensure loading is set to false on error
        }
    };

    useEffect(() => {
        getFetchData();
    }, []);

    // Sort data by unit price
    const sortedStockList = [...stockList].sort((a, b) => a.unitPrice - b.unitPrice);

    // Prepare data for the bar chart
    const chartData = {
        labels: sortedStockList.map(stock => stock.name),
        datasets: [
            {
                label: 'Stocks Total',
                data: sortedStockList.map(stock => stock.quantity),
                backgroundColor: 'rgba(173, 51, 62, 0.2)',
                borderColor: 'rgba(153, 41, 52, 1)',
                borderWidth: 1,
            }
        ]
    };

    return (
    <div>
        <div>
                <Header />
            </div>
        <div className='report'> 
            {loading ? (
                <p>Loading...</p>
            ) : (
                <h3>Total Stocks : {countlist}</h3>
            )}
            {/* Content to be printed */}
            <div ref={componentPDF} className='pdf-content'>
                <h2 className='pdf-title'>Total Stocks Report</h2>

                {/* Bar chart */}
                <div className='chart-container'>
                    <Bar data={chartData} />
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Stock Name</th>
                            <th>Quantity</th>
                            <th>Stock Type</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedStockList.map((stock) => (
                            <tr key={stock.stock_id || stock.name}>
                                <td>{stock.name}</td>
                                <td>{stock.quantity}</td>
                                <td>{stock.stocktype}</td>
                                <td>{stock.unitPrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className='report-btn-container'>
                <button onClick={generatePDF} className='btn'>Download Report</button>
            </div>
        </div>
        </div>
    );
}

export default StockReport;
