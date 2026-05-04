import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../css/style.css";

function UpdateDiscount() {
  const { id } = useParams();
  const [updatediscount, setupdatediscount] = useState({
    offer_id: "",
    item: "",
    prize: "",
    dis: "",
    category: "",
    quantity: "", // Add quantity field
    image: "", // Initial image URL
  });
  const [errors, setErrors] = useState({
    prize: "",
    dis: "",
    quantity: "", // Add validation for quantity
  });

  const handleOnChange = (e) => {
    const { value, name } = e.target;
    let numericValue = value;
    let errorMessage = "";

    // Validate if the entered value is numeric
    if (name === "prize" || name === "dis" || name === "quantity") {
      numericValue = value.replace(/[^0-9.]/g, "");
      if (value !== numericValue) {
        errorMessage = "Please enter valid numeric values";
      }
    }

    // Update the state with the validated value and error message
    setupdatediscount((prev) => ({
      ...prev,
      [name]: numericValue,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: errorMessage,
    }));
  };

  const handlePrizeBlur = () => {
    setupdatediscount((prev) => ({
      ...prev,
      prize: prev.prize ? `RS. ${prev.prize}` : "",
    }));
  };

  const handlePrizeFocus = () => {
    setupdatediscount((prev) => ({
      ...prev,
      prize: prev.prize ? prev.prize.replace(/^RS. /, "") : "",
    }));
  };

  const handleDisBlur = () => {
    setupdatediscount((prev) => ({
      ...prev,
      dis: prev.dis ? `${prev.dis}%` : "",
    }));
  };

  const handleDisFocus = () => {
    setupdatediscount((prev) => ({
      ...prev,
      dis: prev.dis ? prev.dis.replace(/%$/, "") : "",
    }));
  };

  const handleFileChange = (e) => {
    setupdatediscount((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Remove "RS." prefix from prize and "%" suffix from dis
    const prizeValue = updatediscount.prize.replace(/^RS. /, "");
    const disValue = updatediscount.dis.replace(/%$/, "");

    // Check if prize, dis, and quantity are numeric
    if (
      !prizeValue ||
      isNaN(parseFloat(prizeValue)) ||
      !disValue ||
      isNaN(parseFloat(disValue)) ||
      isNaN(parseFloat(updatediscount.quantity))
    ) {
      alert(
        "Please enter valid numeric values for Price, Discount, and Quantity"
      );
      return;
    }

    const formData = new FormData();
    formData.append("offer_id", updatediscount.offer_id);
    formData.append("item", updatediscount.item);
    formData.append("prize", prizeValue);
    formData.append("dis", disValue);
    formData.append("category", updatediscount.category);
    formData.append("quantity", updatediscount.quantity); // Include quantity
    if (updatediscount.image) {
      formData.append("image", updatediscount.image);
    }

    try {
      const response = await fetch(
        `http://localhost:8020/discounts/update_discount/${id}`,
        {
          method: "PUT",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        console.log("Discount updated successfully");
        alert("Updated successfully");
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating discount:", error);
    }
  };

  useEffect(() => {
    const fetchDiscountData = async () => {
      try {
        const response = await fetch(
          `http://localhost:8020/discounts/discount/${id}`
        );
        const data = await response.json();

        if (data.success) {
          setupdatediscount({
            ...data.data,
            prize: `RS. ${data.data.prize}`,
            dis: `${data.data.dis}%`,
            quantity: data.data.quantity, // Set quantity
            image: data.data.image, // Set the current image URL
          });
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching discount data:", error);
      }
    };

    fetchDiscountData();
  }, [id]);

  return (
    <div className="main">
      <div className="upper-btn-bar">
        <button
          className="btn1"
          onClick={() => (window.location.href = "/discountdetails")}
        >
          Offers
        </button>
        <button
          className="btn1"
          onClick={() => (window.location.href = "/adddiscount")}
        >
          Add Offer
        </button>
      </div>
      <div className="headdingbar">
        <h2>Order Update</h2>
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
                onChange={handleOnChange}
                value={updatediscount.offer_id}
              />
              <br />
            </div>
            <div className="feild">
              <label>Offer Name:</label>
              <input
                type="text"
                id="item"
                name="item"
                onChange={handleOnChange}
                value={updatediscount.item}
              />
              <br />
            </div>
            <div className="feild" style={{ display: 'none' }}>
              <label>Price:</label>
              <input
                type="text"
                id="prize"
                name="prize"
                onChange={handleOnChange}
                onFocus={handlePrizeFocus}
                onBlur={handlePrizeBlur}
                value={updatediscount.prize}
              />
              <br />
              {errors.prize && <span className="error">{errors.prize}</span>}
            </div>
            <div className="feild" >
              <label>Discount Percentage:</label>
              <input
                type="text"
                id="dis"
                name="dis"
                onChange={handleOnChange}
                onFocus={handleDisFocus}
                onBlur={handleDisBlur}
                value={updatediscount.dis}
              />
              <br />
              {errors.dis && <span className="error">{errors.dis}</span>}
            </div>
          </div>
          <div className="sec-2">
            <div className="feild" style={{ display: 'none' }}>
              <label>Quantity:</label>
              <input
                type="text"
                id="quantity"
                name="quantity"
                onChange={handleOnChange}
                value={updatediscount.quantity}
              />
              <br />
              {errors.quantity && (
                <span className="error">{errors.quantity}</span>
              )}
            </div>
            <div className="feild">
              <label>Category:</label>
              <select
                id="category"
                name="category"
                onChange={handleOnChange}
                value={updatediscount.category}
              >
                <option value="">Select Category</option>
                <option value="seasonal offers">Seasonal Offers</option>
                <option value="standard offers">Standard Offers</option>
              </select>
              <br />
            </div>
            <div className="feild" style={{ display: 'none' }}>
              <label>Current Image:</label>
              {updatediscount.image && (
                <img
                  src={`http://localhost:8020/${updatediscount.image}`}
                  alt="Current Discount"
                  style={{ maxWidth: "200px", maxHeight: "200px" }}
                />
              )}
              <br />
              <label>New Image:</label>

              <input
                type="file"
                id="image"
                name="image"
                onChange={handleFileChange}
              />
              <br />
            </div>
          </div>
        </div>
        <div className="form-btn">
          <button className="btn1" type="submit">
            Update
          </button>
          <br />
          <br />
        </div>
      </form>
    </div>
  );
}

export default UpdateDiscount;
