import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../css/style.css";
import { useReactToPrint } from "react-to-print";

function ItemDetails() {
  const componentPDF = useRef();
  const [showdiscounts, setshowdiscounts] = useState([]);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [searchkey, setsearchkey] = useState("");

  const getfetchdata = async () => {
    try {
      const data = await axios.get("http://localhost:8020/items/item");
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

  const handledelete = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this item?"
    );
    if (isConfirmed) {
      try {
        const data = await axios.delete(
          "http://localhost:8020/items/item_delete/" + id
        );
        if (data.data.success) {
          getfetchdata(); // Refresh the list after successful deletion
          alert("Item deleted Successfully!");
        }
      } catch (error) {
        console.error("There was an error deleting the item:", error);
        alert("Failed to delete the item. Please try again.");
      }
    } else {
      alert("Item deletion canceled.");
    }
  };

  const generatePDF = useReactToPrint({
    content: () => componentPDF.current,
    documentTitle: "Total Item Report",
    onBeforeGetContent: () => {
      setIsGeneratingPDF(true);
      return Promise.resolve();
    },
    onAfterPrint: () => {
      setIsGeneratingPDF(false);
      alert("Data saved in PDF");
    },
  });

  const handlesearch = () => {
    filterdata(searchkey);
  };

  const filterdata = (searchKey) => {
    const filteredData = showdiscounts.filter(
      (item) =>
        item &&
        item.item_name &&
        item.item_name.toLowerCase().includes(searchKey.toLowerCase()) // Search by item_name
    );
    setshowdiscounts(filteredData);
  };

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button
          className="btn1"
          onClick={() => (window.location.href = "/itemdetails")}
        >
          Items
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/additem")}
        >
          Add Item
        </button>
      </div>
      <div className="headdingbar">
        <h2>Total Items</h2>
        <div className="searchbtn">
          <input
            type="search"
            onChange={(e) => setsearchkey(e.target.value)}
            placeholder="Item Name" // Updated placeholder
            className="in"
          />
          <button className="btn1" onClick={handlesearch}>
            Search
          </button>
        </div>
      </div>

      <div ref={componentPDF} style={{ width: "100%" }}>
        <table>
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Item Type</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Image</th>
              {!isGeneratingPDF && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {showdiscounts.map((e1) => {
              const imageUrl = e1.image
                ? `http://localhost:8020/uploads/${e1.image}`
                : "";
              return (
                <tr key={e1._id}>
                  <td>{e1.item_name}</td>
                  <td>{e1.item_type}</td>
                  <td>{e1.price}</td>
                  <td>{e1.quantity}</td>
                  <td>
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={e1.item_name}
                        style={{
                          width: "100px",
                          height: "auto",
                          border: "1px solid black",
                          borderRadius: "5px",
                        }}
                      />
                    ) : (
                      <span>No image</span>
                    )}
                  </td>
                  {!isGeneratingPDF && (
                    <td>
                      <button
                        className="btn2"
                        onClick={() =>
                          (window.location.href = `/itemupdate/${e1._id}`)
                        }
                      >
                        Edit Item
                      </button>
                      <button
                        className="btn3"
                        onClick={() => handledelete(e1._id)}
                      >
                        Delete Item
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="report">
        <button className="btn2" onClick={generatePDF}>
          Item Report
        </button>
      </div>
    </div>
  );
}

export default ItemDetails;
