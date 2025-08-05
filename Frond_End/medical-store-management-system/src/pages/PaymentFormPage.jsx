import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';

function PaymentFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalPrice, orderIds } = location.state || {};

  const today = new Date();
  today.setDate(1); 

  const formik = useFormik({
    initialValues: {
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: ''
    },
    validationSchema: Yup.object({
      cardNumber: Yup.string()
        .matches(/^\d{16}$/, 'Card number must be exactly 16 digits.')
        .required('Card number is required'),
      cardholderName: Yup.string()
        .matches(/^[A-Za-z\s]{2,50}$/, 'Name should contain only letters and spaces.')
        .required('Cardholder name is required'),
      expiryDate: Yup.string()
        .required('Expiry date is required')
        .test('expiryDate', 'Card has expired', function (value) {
          if (!value) return false;
          const [year, month] = value.split('-').map(Number);
          const expiry = new Date(year, month - 1);
          return expiry > today;
        }),
      cvv: Yup.string()
        .matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits.')
        .required('CVV is required')
    }),
    onSubmit: async (values) => {
      const payload = {
        orderIds,
        totalPrice,
        ...values
      };

      try {
        await axios.post('http://localhost:8077/payment/process-cart', payload, {
          withCredentials: true
        });

        alert('Payment successful!');
        navigate('/payment_history');
      } catch (err) {
        console.error('Payment failed:', err);
        alert('Payment failed. Try again.');
      }
    }
  });

  return (
    <div className="container mt-5">
      <div className="row justify-content-center align-items-center">
        <div className="col-lg-10">
          <div className="card shadow-lg rounded-4 border-0">
            <div className="row g-0">
              <div className="col-md-6 p-5 bg-white">
                <h4 className="mb-4 text-success fw-bold text-center">💳 Payment Form</h4>
                <form onSubmit={formik.handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      className={`form-control ${formik.touched.cardNumber && formik.errors.cardNumber ? 'is-invalid' : ''}`}
                      value={formik.values.cardNumber}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      maxLength={16}
                    />
                    {formik.touched.cardNumber && formik.errors.cardNumber && (
                      <div className="invalid-feedback d-block">{formik.errors.cardNumber}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Cardholder Name</label>
                    <input
                      type="text"
                      name="cardholderName"
                      className={`form-control ${formik.touched.cardholderName && formik.errors.cardholderName ? 'is-invalid' : ''}`}
                      value={formik.values.cardholderName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.cardholderName && formik.errors.cardholderName && (
                      <div className="invalid-feedback d-block">{formik.errors.cardholderName}</div>
                    )}
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Expiry Date</label>
                      <input
                        type="month"
                        name="expiryDate"
                        className={`form-control ${formik.touched.expiryDate && formik.errors.expiryDate ? 'is-invalid' : ''}`}
                        value={formik.values.expiryDate}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.expiryDate && formik.errors.expiryDate && (
                        <div className="invalid-feedback d-block">{formik.errors.expiryDate}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">CVV</label>
                      <input
                        type="password"
                        name="cvv"
                        className={`form-control ${formik.touched.cvv && formik.errors.cvv ? 'is-invalid' : ''}`}
                        value={formik.values.cvv}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        maxLength={4}
                      />
                      {formik.touched.cvv && formik.errors.cvv && (
                        <div className="invalid-feedback d-block">{formik.errors.cvv}</div>
                      )}
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <h5>Total: ₹{totalPrice}</h5>
                    <button type="submit" className="btn btn-success">
                      Pay Now
                    </button>
                  </div>
                </form>
              </div>

              <div className="col-md-6 d-none d-md-block">
                <img
                  src="https://img.freepik.com/free-vector/credit-card-payment_78370-2106.jpg"
                  alt="Payment"
                  className="img-fluid h-100 w-100"
                  style={{
                    objectFit: 'cover',
                    borderTopRightRadius: '1rem',
                    borderBottomRightRadius: '1rem'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentFormPage;
