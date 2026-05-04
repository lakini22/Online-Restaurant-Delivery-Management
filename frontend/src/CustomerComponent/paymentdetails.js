import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import '../css/style.css';
import { useReactToPrint } from 'react-to-print';

function PaymentDetails() {
    const componentPDF = useRef();
    const [showdiscounts, setShowdiscounts] = useState([]);
    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
    const [searchKey, setSearchKey] = useState('');

    // Fetch data
    const getFetchData = async () => {
        try {
            const data = await axios.get('http://localhost:8020/payments/_payment');
            if (data.data.success) {
                setShowdiscounts(data.data.data);
            }
        } catch (err) {
            alert(err);
        }
    };

    useEffect(() => {
        getFetchData();
    }, []);

    // Delete item
    const handleDelete = async (id) => {
        try {
            const data = await axios.delete(`http://localhost:8020/payments/delete_payment/${id}`);
            if (data.data.success) {
                getFetchData();
                alert('Payment deleted successfully!');
            }
        } catch (error) {
            alert('Error deleting payment');
        }
    };

    // Generate PDF
    const generatePDF = useReactToPrint({
        content: () => componentPDF.current,
        documentTitle: 'Total Payment Report',
        onBeforeGetContent: () => {
            setIsGeneratingPDF(true);
            return Promise.resolve();
        },
        onAfterPrint: () => {
            setIsGeneratingPDF(false);
            alert('Data saved in PDF');
        }
    });

    // Search and filter data
    const handleSearch = (e) => {
        filterData(searchKey);
    };

    const filterData = (searchKey) => {
        const filteredData = showdiscounts.filter(payment =>
            payment && payment.U_name && payment.U_name.toLowerCase().includes(searchKey.toLowerCase())
        );
        setShowdiscounts(filteredData);
    };

    return (
        <div className="main">
            <div className='headdingbar'>
            <h2>Payment Details</h2>
            <div className='searchbtn'>
                <input 
                    type="search" 
                    onChange={(e) => setSearchKey(e.target.value)} 
                    placeholder='User Name' 
                    className='in' 
                />
                <button className='btn1'
                    id='search-btn'  
                    onClick={handleSearch}
                >
                    Search
                </button>
            </div> 
            </div>  
            <div ref={componentPDF} style={{ width: '100%' }}>
                
                <table>
                    <thead>
                        <tr>
                            <th>User Name</th>
                            <th>Card Number</th>
                            <th>Card Holder</th>
                            <th>Expiry Date</th>
                            <th>CVC</th>
                            <th>Coupon Code</th>
                            <th>Bank Slip</th> {/* Added column for bank slip */}
                            {!isGeneratingPDF && <th>Action</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {showdiscounts.map((e1) => (
                            <tr key={e1._id}>
                                <td>{e1.U_name}</td>
                                <td>{e1.card_number || 'N/A'}</td>
                                <td>{e1.card_holder || 'N/A'}</td>
                                <td>{e1.expir_date || 'N/A'}</td>
                                <td>{e1.cvc || 'N/A'}</td>
                                <td>{e1.coupon_code || 'N/A'}</td>
                                <td>
                                    {e1.payment_type === 'bank' && e1.bank_slip ? (
                                        <img 
                                            src={`http://localhost:8020/${e1.bank_slip}`} 
                                            alt="Bank Slip" 
                                            style={{ width: '100px', height: 'auto' }} 
                                        />
                                    ) : (
                                        'N/A'
                                    )}
                                </td>
                                {!isGeneratingPDF && (
                                    <td>
                                        <button className="btn2" onClick={() => window.location.href = `/updateorder_payment/${e1._id}`}>
                                            Edit Payment
                                            </button>
                                        <button className="btn3" onClick={() => handleDelete(e1._id)}>Reject</button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className='report'>
            <button className='btn2' onClick={generatePDF}>Download Report</button>
            </div>
            
        </div>
    );
}

export default PaymentDetails;
