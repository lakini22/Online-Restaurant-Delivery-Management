import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../css/style.css";

function UpdateItem() {
  const { id } = useParams();
  const [updateorder, setupdateorder] = useState({
    item_name: "",
    item_type: "",
    price: "",
    quantity: "",
    image: "",
  });
  const [imageFile, setImageFile] = useState(null);

  // Fetch item data when component mounts
  useEffect(() => {
    const fetchItemData = async () => {
      try {
        const response = await fetch(
          `http://localhost:8020/items/item_order/${id}`
        );
        const data = await response.json();

        if (data.success) {
          setupdateorder(data.data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching item data:", error);
      }
    };

    fetchItemData();
  }, [id]);

  // Handle input changes for text fields
  const handleInputChange = (e) => {
    setupdateorder({
      ...updateorder,
      [e.target.name]: e.target.value,
    });
  };

  // Handle file change for image upload
  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  // Handle update submission
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("id", id);
      formData.append("item_no", updateorder.item_no);
      formData.append("item_name", updateorder.item_name);
      formData.append("item_type", updateorder.item_type);
      formData.append("price", updateorder.price);
      formData.append("quantity", updateorder.quantity);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const response = await fetch(`http://localhost:8020/items/item_update`, {
        method: "PUT",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert("Item updated successfully");
        setupdateorder((prevState) => ({
          ...prevState,
          image: data.data.image, // Update with the new image filename from backend
        }));
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  const imageUrl = updateorder.image
    ? `http://localhost:8020/uploads/${updateorder.image}`
    : "";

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
        <h2>Order Update</h2>
      </div>
      <form className="form">
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label>Item Name:</label>
              <input
                type="text"
                id="item_name"
                name="item_name"
                onChange={handleInputChange}
                value={updateorder.item_name}
              />
              <br />
            </div>
            <div className="feild">
              <label>Item Type:</label>
              <select
                id="item_type"
                name="item_type"
                onChange={handleInputChange}
                value={updateorder.item_type}
              >
                <option value="">Select Item Type</option>
                <option value="Burgers">Burgers</option>
                <option value="Beverages">Beverages</option>
                <option value="Rice">Rice</option>
              </select>
              <br />
            </div>
          </div>
          <div className="sec-2">
            <div className="feild">
              <label>Price:</label>
              <input
                type="text"
                id="price"
                name="price"
                onChange={handleInputChange}
                value={updateorder.price}
              />
              <br />
            </div>
            <div className="feild">
              <label>Quantity:</label>
              <input
                type="text"
                id="quantity"
                name="quantity"
                onChange={handleInputChange}
                value={updateorder.quantity}
              />
              <br />
            </div>
            <div className="feild">
              <label>Current Image:</label>
              {imageUrl ? (
                <div>
                  <img
                    src={imageUrl}
                    alt={updateorder.item_name}
                    style={{ width: "100px", height: "100px" }}
                  />
                </div>
              ) : (
                <span>No image</span>
              )}
              <br />
            </div>
            <div className="feild">
              <label>Update Image:</label>
              <input type="file" accept="image/*" onChange={handleFileChange} />
              <br />
            </div>
          </div>
        </div>
        <div className="form-btn">
          <button type="button" className="btn1" onClick={handleUpdate}>
            Update Item
          </button>
          <br />
          <br />
        </div>
      </form>
    </div>
  );
}

export default UpdateItem;
