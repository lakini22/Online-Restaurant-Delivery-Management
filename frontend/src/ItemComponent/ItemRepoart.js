import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';
import '../css/style.css';
import { useReactToPrint } from 'react-to-print';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function ItemReport() {
    const componentPDF = useRef();
    const [countlist, setcountlist] = useState(null);
    const [itemlist, setitemlist] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Item Report',
        onAfterPrint: () => {
            alert('Data saved in PDF');
        }
    });

    const getfetchdata = async () => {
        try {
            const { data } = await axios.get('http://localhost:8020/items/item_count');
            setcountlist(data.count);
            setitemlist(data.data);
        } catch (err) {
            alert(err);
        }
    };

    useEffect(() => {
        getfetchdata();
    }, []);

    const sortedItemList = [...itemlist].sort((a, b) => a.price - b.price);

    // Filter items based on search query
    const filteredItemList = sortedItemList.filter(item =>
        item.item_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const chartData = {
        labels: filteredItemList.map(item => item.item_name),
        datasets: [
            {
                label: 'Item Prices',
                data: filteredItemList.map(item => item.price),
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            }
        ]
    };

    return (
        <div className='main'>
            <div className='upper-btn-bar'>
                <button className="btn1" onClick={() => window.location.href = '/itemdetails'}>
                    Items
                </button>
                <button className="btn1" onClick={() => window.location.href = '/additem'}>
                    Add Item
                </button>
            </div>

            {countlist !== null ? (
                <h3>Total Items: {countlist}</h3>
            ) : (
                <p>Loading...</p>
            )}

            <div className='search-container'>
                <input
                    type="text"
                    placeholder="Search by item name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className='container'>
                <div ref={componentPDF} className='pdf-content'>
                    <h2 className='pdf-title'>Total Item Report</h2>

                    <div className='chart-container'>
                        <Bar data={chartData} />
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Item Name</th>
                                <th>Item Type</th>
                                <th>Price</th>
                                <th>Quantity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredItemList.map((e) => (
                                <tr key={e.item_no}>
                                    <td>{e.item_name}</td>
                                    <td>{e.item_type}</td>
                                    <td>{e.price}</td>
                                    <td>{e.quantity}</td>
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

export default ItemReport;
