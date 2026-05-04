import { useState } from "react";
import axios from "axios";
import '../css/style.css';

function AddDiscount() {
  const [discount, setDiscount] = useState({
    offer_id: "OFFER123", // Hardcoded offer ID for testing
    item: " ", // You can hardcode this too for testing
    prize: "500", // Hardcoded prize value for testing
    dis: " ", // Hardcoded discount percentage for testing
    category: "",
    quantity: "100", // Hardcoded quantity value for testing
    image: null, // Initially null, but we'll hardcode a test image file in the formData
  });

  const [errors, setErrors] = useState({
    prize: "",
    dis: "",
    category: "",
    quantity: "",
  });

  const handleOnChange = (e) => {
    const { value, name } = e.target;
    let numericValue = value;
    let errorMessage = "";

    setDiscount((prev) => ({
      ...prev,
      [name]: numericValue,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: errorMessage,
    }));
  };

  const handlePrizeBlur = () => {
    setDiscount((prev) => ({
      ...prev,
      prize: prev.prize ? `RS. ${prev.prize}` : "",
    }));
  };

  const handlePrizeFocus = () => {
    setDiscount((prev) => ({
      ...prev,
      prize: prev.prize.replace(/^RS. /, ""),
    }));
  };

  const handleDisBlur = () => {
    setDiscount((prev) => ({
      ...prev,
      dis: prev.dis ? `${prev.dis}%` : "",
    }));
  };

  const handleDisFocus = () => {
    setDiscount((prev) => ({
      ...prev,
      dis: prev.dis.replace(/%$/, ""),
    }));
  };

  const handleFileChange = (e) => {
    setDiscount((prev) => ({
      ...prev,
      image: e.target.files[0], // Store the selected file
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const prizeValue = discount.prize.replace(/^RS. /, "");
    const disValue = discount.dis.replace(/%$/, "");

    if (
      !prizeValue ||
      isNaN(parseFloat(prizeValue)) ||
      !disValue ||
      isNaN(parseFloat(disValue)) ||
      !discount.category ||
      !discount.quantity ||
      isNaN(parseInt(discount.quantity))
    ) {
      alert(
        "Please enter valid numeric values for Price, Discount, Quantity, and select a Category"
      );
      return;
    }

    const formData = new FormData();
    formData.append("offer_id", discount.offer_id); // Hardcoded value
    formData.append("item", discount.item);
    formData.append("prize", prizeValue);
    formData.append("dis", disValue);
    formData.append("category", discount.category);
    formData.append("quantity", discount.quantity); // Hardcoded value

    // Hardcoded test image for the form data
    const testImage = new File([""], "test-image.jpg", { type: "image/jpeg" });
    formData.append("image", testImage); // Hardcoded image file for testing

    try {
      const response = await axios.post(
        "http://localhost:8020/discounts/create_discount",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response.data);
      alert("Discount added successfully!");
    } catch (error) {
      console.error("Error adding discount:", error);
      alert(
        "An error occurred while adding the discount. Please try again later."
      );
    }
  };

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button className="btn1" onClick={() => window.location.href = '/discountdetails'}>
          Offers
        </button>
        <button className="btn1" onClick={() => window.location.href = '/adddiscount'}>
          Add Offer
        </button>
      </div>
      <div className="heading-bar">
        <h2>Add Discount</h2>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="main-section">
          <div className="sec-1">
            <div className="feild" style={{ display: 'none' }}>
              <label>Offer Id:</label>
              <input
                type="text"
                id="offer_id"
                name="offer_id"
                value={discount.offer_id}
                onChange={handleOnChange}
              />
            </div>
            <br />
            <div className="feild">
              <label>Offer Name :</label>
              <input
                type="text"
                id="item"
                name="item"
                value={discount.item}
                onChange={handleOnChange}
              />
            </div>
            <br />
            <div className="feild" style={{ display: 'none' }}>
              <label>Price:</label>
              <input
                type="text"
                id="prize"
                name="prize"
                value={discount.prize}
                onChange={handleOnChange}
                onBlur={handlePrizeBlur}
                onFocus={handlePrizeFocus}
              />
            </div>
            <br />
            {errors.prize && <span className="error">{errors.prize}</span>}
            <div className="feild" >
              <label>Discount Percentage:</label>
              <input
                type="text"
                id="dis"
                name="dis"
                value={discount.dis}
                onChange={handleOnChange}
                onBlur={handleDisBlur}
                onFocus={handleDisFocus}
              />
            </div>
            <br />
            {errors.dis && <span className="error">{errors.dis}</span>}
          </div>
          <div className="sec-2">
            <div className="feild" style={{ display: 'none' }}>
              <label>Quantity:</label>
              <input
                type="text"
                id="quantity"
                name="quantity"
                value={discount.quantity}
                onChange={handleOnChange}
              />
            </div>
            <br />
            {errors.quantity && (
              <span className="error">{errors.quantity}</span>
            )}
            <div className="feild">
              <label>Category:</label>
              <select
                name="category"
                value={discount.category}
                onChange={handleOnChange}
              >
                <option value="">Select a category</option>
                <option value="seasonal offers">Seasonal Offers</option>
                <option value="standard offers">Standard Offers</option>
              </select>
            </div>
            <br />
            {errors.category && (
              <span className="error">{errors.category}</span>
            )}
            <div className="feild" style={{ display: 'none' }}>
              <label>Image:</label>
              <input
                type="file"
                id="image"
                name="image"
                onChange={handleFileChange}
              />
            </div>
            <br />
          </div>
        </div>
        <div className="form-btn">
          <button className="btn1" id="dis-btn" type="submit">
            Add Discount
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddDiscount;
