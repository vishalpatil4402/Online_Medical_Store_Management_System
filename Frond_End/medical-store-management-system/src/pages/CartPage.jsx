import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';

function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cartItems')) || []);

  const updateQuantity = (medid, delta) => {
    const updated = cart.map(item =>
      item.medid === medid
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    setCart(updated);
    localStorage.setItem('cartItems', JSON.stringify(updated));
  };

  const removeItem = (medid) => {
    const item = cart.find(i => i.medid === medid);
    const confirmDelete = window.confirm(`Are you sure you want to remove "${item.name}" from the cart?`);
    if (!confirmDelete) return;

    const updated = cart.filter(item => item.medid !== medid);
    setCart(updated);
    localStorage.setItem('cartItems', JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const formik = useFormik({
    initialValues: {
      address: '',
      city: '',
      state: '',
      pincode: '',
      phone: ''
    },
    validationSchema: Yup.object({
      address: Yup.string().required('Address is required'),
      city: Yup.string().required('City is required'),
      state: Yup.string().required('State is required'),
      pincode: Yup.string()
        .matches(/^\d{6}$/, 'Pincode must be 6 digits')
        .required('Pincode is required'),
      phone: Yup.string()
        .matches(/^[6-9]\d{9}$/, 'Phone number must be 10 digits starting with 6-9')
        .required('Phone number is required'),
    }),
    onSubmit: async (values) => {
      if (cart.length === 0) {
        alert("Cart is empty!");
        return;
      }

      const payload = {
        items: cart.map(({ medid, quantity }) => ({
          medid,
          quantity: parseInt(quantity)
        })),
        ...values
      };

      try {
        const res = await axios.post(
          'http://localhost:8077/api/order/place-multiple',
          payload,
          { withCredentials: true }
        );

        localStorage.removeItem('cartItems');
        setCart([]);
        const { totalPrice, orderIds } = res.data;

        navigate('/payment', {
          state: { totalPrice, orderIds }
        });
      } catch (err) {
        console.error('Order failed:', err);
        alert('Order failed. Please try again.');
      }
    }
  });

  return (
    <div className="container my-5">
      <h3 className="mb-4 text-success fw-bold">🛒 Your Cart</h3>

      {cart.length === 0 ? (
        <div className="alert alert-warning text-center">
          Your cart is empty.
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered table-hover text-center shadow-sm">
              <thead className="table-success">
                <tr>
                  <th>Name</th>
                  <th>Price (₹)</th>
                  <th>Quantity</th>
                  <th>Total (₹)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.medid}>
                    <td>{item.name}</td>
                    <td>{item.price.toFixed(2)}</td>
                    <td>
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQuantity(item.medid, -1)}>−</button>
                        <span className="px-2">{item.quantity}</span>
                        <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQuantity(item.medid, 1)}>+</button>
                      </div>
                    </td>
                    <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.medid)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form onSubmit={formik.handleSubmit} className="bg-light p-4 rounded shadow-sm mt-5">
            <h5 className="text-primary mb-3 fw-semibold">🏠 Delivery Information</h5>
            <div className="row g-3">
              {['address', 'city', 'state', 'pincode', 'phone'].map((field) => (
                <div className="col-md-3" key={field}>
                  <label className="form-label text-capitalize">{field}</label>
                  <input
                    type="text"
                    name={field}
                    className={`form-control ${formik.touched[field] && formik.errors[field] ? 'is-invalid' : ''}`}
                    value={formik.values[field]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched[field] && formik.errors[field] && (
                    <div className="invalid-feedback">{formik.errors[field]}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4">
              <h4 className="text-dark">Total Price: ₹{total.toFixed(2)}</h4>
              <button type="submit" className="btn btn-success btn-lg">
                Place Order
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

export default CartPage;
