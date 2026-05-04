import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../css/style.css";

function UpdatePayment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [updateorder, setupdateorder] = useState({
    U_name: "",
    card_number: "",
    card_holder: "",
    expir_date: "",
    cvc: "",
    coupon_code: "",
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `http://localhost:8020/payments/order_payment/${id}`
        );
        const data = await response.json();
        console.log(data);

        if (data.success) {
          setupdateorder(data.data);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [id]);

  const handleInputChange = (e) => {
    setupdateorder({
      ...updateorder,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(
        `http://localhost:8020/payments/update_payment`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: updateorder._id,
            ...updateorder,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        console.log("Payment updated successfully");
        alert("payment updated successfully");
        navigate("/paymentdetails");
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <div className="main">
      <div className="headdingbar">
        <h2>Order Update</h2>
      </div>
      <form className="form">
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label>User Name:</label>
              <input
                type="text"
                id="U_name"
                name="U_name"
                onChange={handleInputChange}
                value={updateorder.U_name}
              />
              <br />
            </div>
            <div className="feild">
              <label>Card Number:</label>
              <input
                type="text"
                id="card_number"
                name="card_number"
                onChange={handleInputChange}
                value={updateorder.card_number}
              />
              <br />
            </div>
            <div className="feild">
              <label>Card Holder:</label>
              <input
                type="text"
                id="card_holder"
                name="card_holder"
                onChange={handleInputChange}
                value={updateorder.card_holder}
              />
              <br />
            </div>
          </div>
          <div className="sec-2">
            <div className="feild">
              <label>Expiry Date:</label>
              <input
                type="date"
                id="expir_date"
                name="expir_date"
                onChange={handleInputChange}
                value={updateorder.expir_date}
              />
              <br />
            </div>
            <div className="feild">
              <label>CVC:</label>
              <input
                type="text"
                id="cvc"
                name="cvc"
                onChange={handleInputChange}
                value={updateorder.cvc}
              />
              <br />
            </div>
            <div className="feild">
              <label>Coupon Code:</label>
              <input
                type="text"
                id="coupon_code"
                name="coupon_code"
                onChange={handleInputChange}
                value={updateorder.coupon_code}
              />
              <br />
            </div>
          </div>
        </div>
        <div className="form-btn">
          <button className="btn1" onClick={handleUpdate}>
            Update
          </button>
          <br />
          <br />
        </div>
      </form>
    </div>
  );
}

export default UpdatePayment;
