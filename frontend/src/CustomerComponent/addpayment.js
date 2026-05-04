import { useState, useEffect } from "react";
import axios from "axios";
import "../css/style.css";
import { useNavigate, useLocation } from "react-router-dom";

function AddPayment() {
  const location = useLocation();
  const itemDetails = location.state?.itemDetails || {};
  const totalPrice = location.state?.totalPrice || 0;

  const [payment, setPayment] = useState({
    U_name: "",
    payment_amount: totalPrice, // Set initial payment amount from passed data
    card_number: "",
    card_holder: "",
    expir_date: "",
    cvc: "",
    coupon_code: "",
    payment_type: "card",
    bank_slip: null,
  });

  const [existingCard, setExistingCard] = useState({
    card_number: "",
    card_holder: "",
    expir_date: "",
    cvc: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPaymentDetails = async () => {
      if (payment.U_name) {
        try {
          const response = await axios.get(
            `http://localhost:8020/payments/user/${payment.U_name}`
          );
          if (response.data.success && response.data.data) {
            const paymentDetails = response.data.data;
            console.log("Fetched payment details:", paymentDetails);
            if (paymentDetails.payment_type === "card") {
              setExistingCard({
                card_number: paymentDetails.card_number,
                card_holder: paymentDetails.card_holder,
                expir_date: paymentDetails.expir_date,
                cvc: paymentDetails.cvc,
              });
            }
          }
        } catch (error) {
          console.error("Error fetching payment details:", error);
        }
      }
    };

    fetchPaymentDetails();
  }, [payment.U_name]);

  const validateForm = () => {
    const newErrors = {};
    if (!payment.U_name.trim()) {
      newErrors.U_name = "User name is required.";
    }

    if (payment.payment_type === "card") {
      if (!payment.card_holder.trim()) {
        newErrors.card_holder = "Card holder name is required.";
      } else if (!/^[A-Za-z\s]+$/.test(payment.card_holder)) {
        newErrors.card_holder = "Card holder name must contain only letters.";
      }
      if (!payment.card_number) {
        newErrors.card_number = "Card number is required.";
      } else if (!/^\d{16}$/.test(payment.card_number)) {
        newErrors.card_number = "Card number must be 16 digits.";
      }
      if (!payment.expir_date) {
        newErrors.expir_date = "Expiry date is required.";
      } else if (new Date(payment.expir_date) < new Date()) {
        newErrors.expir_date = "Expiry date must be in the future.";
      }
      if (!payment.cvc) {
        newErrors.cvc = "CVC is required.";
      } else if (!/^\d{3}$/.test(payment.cvc)) {
        newErrors.cvc = "CVC must be 3 digits.";
      }
    } else if (payment.payment_type === "bank") {
      if (!payment.bank_slip) {
        newErrors.bank_slip = "Bank slip is required for bank payments.";
      }
    }

    if (payment.coupon_code && !/^\d+$/.test(payment.coupon_code)) {
      newErrors.coupon_code = "Coupon code must be numeric.";
    }

    return newErrors;
  };

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setPayment((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setPayment((prevState) => ({
      ...prevState,
      bank_slip: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // Stop form submission if there are errors
    }

    try {
      const formData = new FormData();
      formData.append("U_name", payment.U_name);
      formData.append("payment_amount", payment.payment_amount);
      formData.append("payment_type", payment.payment_type);

      if (payment.payment_type === "card") {
        formData.append("card_number", payment.card_number);
        formData.append("card_holder", payment.card_holder);
        formData.append("expir_date", payment.expir_date);
        formData.append("cvc", payment.cvc);
      } else if (payment.payment_type === "bank") {
        formData.append("bank_slip", payment.bank_slip);
      }

      formData.append("coupon_code", payment.coupon_code);

      const response = await axios.post(
        "http://localhost:8020/payments/create_payment",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("Payment creation response:", response);
      alert("Payment confirmed!");
      navigate("/paymentdetails");
    } catch (error) {
      console.error("Error creating payment:", error);
    }
  };

  return (
    <div className="main">
      <div className="headdingbar">
        <h2>Add Payment</h2>
      </div>
      <form
        className="form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <div className="main-section">
          <div className="sec-1">
            <div className="feild">
              <label>User Name:</label>
              <input
                type="text"
                id="U_name"
                name="U_name"
                onChange={handleOnChange}
              />
              {errors.U_name && <span className="error">{errors.U_name}</span>}
            </div>

            <div className="feild">
              <label>Payment Amount:</label>
              <input
                type="number"
                id="payment_amount"
                name="payment_amount"
                value={payment.payment_amount}
                readOnly // Make this read-only
              />
              {errors.payment_amount && (
                <span className="error">{errors.payment_amount}</span>
              )}
            </div>

            <div className="feild">
              <label>Payment Type:</label>
              <select name="payment_type" onChange={handleOnChange}>
                <option value="card">Card</option>
                <option value="bank">Bank</option>
              </select>
            </div>

            {payment.payment_type === "card" && (
              <>
                <div className="feild">
                  <label>Card Number:</label>
                  <input
                    type="text"
                    id="card_number"
                    name="card_number"
                    onChange={handleOnChange}
                    value={payment.card_number}
                  />
                  {errors.card_number && (
                    <span className="error">{errors.card_number}</span>
                  )}
                </div>

                <div className="feild">
                  <label>Card Holder:</label>
                  <input
                    type="text"
                    id="card_holder"
                    name="card_holder"
                    onChange={handleOnChange}
                    value={payment.card_holder}
                  />
                  {errors.card_holder && (
                    <span className="error">{errors.card_holder}</span>
                  )}
                </div>

                <div className="feild">
                  <label>Expiry Date:</label>
                  <input
                    type="date"
                    id="expir_date"
                    name="expir_date"
                    onChange={handleOnChange}
                    value={payment.expir_date}
                  />
                  {errors.expir_date && (
                    <span className="error">{errors.expir_date}</span>
                  )}
                </div>

                <div className="feild">
                  <label>CVC:</label>
                  <input
                    type="text"
                    id="cvc"
                    name="cvc"
                    onChange={handleOnChange}
                    value={payment.cvc}
                  />
                  {errors.cvc && <span className="error">{errors.cvc}</span>}
                </div>
              </>
            )}

            {payment.payment_type === "bank" && (
              <div className="feild">
                <label>Bank Slip:</label>
                <input
                  type="file"
                  id="bank_slip"
                  name="bank_slip"
                  onChange={handleFileChange}
                />
                {errors.bank_slip && (
                  <span className="error">{errors.bank_slip}</span>
                )}
              </div>
            )}

            <div className="feild">
              <label>Coupon Code:</label>
              <input
                type="text"
                id="coupon_code"
                name="coupon_code"
                onChange={handleOnChange}
                value={payment.coupon_code}
              />
              {errors.coupon_code && (
                <span className="error">{errors.coupon_code}</span>
              )}
            </div>

            <button type="submit">Confirm Payment</button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddPayment;
