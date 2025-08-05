import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import updateMedicine from '../images/UpdateMedicine.png';

function UpdateMedicinePage() {
  const { medid } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8077/updateMedicineForm/${medid}`)
      .then(res => setInitialValues(res.data))
      .catch(err => {
        console.error('Error fetching medicine:', err);
        alert('Failed to fetch medicine details.');
      });
  }, [medid]);

  const validationSchema = Yup.object().shape({
    medid: Yup.string().required(),
    name: Yup.string().min(2).max(50).required('Medicine name is required'),
    category: Yup.string().required('Category is required'),
    quantity: Yup.number()
      .typeError('Quantity must be a number')
      .integer('Quantity must be an integer')
      .min(0, 'Quantity cannot be negative')
      .required('Quantity is required'),
    price: Yup.number()
      .typeError('Price must be a number')
      .min(0, 'Price cannot be negative')
      .required('Price is required')
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: initialValues || {
      medid: '',
      name: '',
      category: '',
      quantity: '',
      price: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await axios.put('http://localhost:8077/updateMedicineForm', values);
        alert('Medicine updated successfully!');
        navigate('/showAllMed');
      } catch (error) {
        console.error('Update failed:', error);
        alert('Failed to update medicine.');
      }
    }
  });

  if (!initialValues) return <div className="container mt-5">Loading...</div>;

  return (
    <section className="container-fluid py-5" style={{ backgroundColor: '#f2f2f2' }}>
      <div className="row align-items-center justify-content-center">
        <div className="col-lg-5 col-md-6 mb-4 mb-md-0 d-flex justify-content-center">
          <div className="form-box shadow p-4 bg-white rounded" style={{ width: '100%', maxWidth: '500px' }}>
            <h2 className="text-center mb-4">Update Medicine</h2>
            <form onSubmit={formik.handleSubmit} noValidate>
              <div className="form-group mb-3">
                <label className="fw-bold">Medicine ID</label>
                <input
                  type="text"
                  name="medid"
                  value={formik.values.medid}
                  readOnly
                  className="form-control"
                />
              </div>

              {['name', 'category', 'quantity', 'price'].map((field) => (
                <div className="form-group mb-3" key={field}>
                  <label className="text-capitalize fw-bold">{field}</label>
                  <input
                    type={(field === 'quantity' || field === 'price') ? 'number' : 'text'}
                    name={field}
                    value={formik.values[field]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`form-control ${
                      formik.touched[field] && formik.errors[field] ? 'is-invalid' : ''
                    }`}
                  />
                  {formik.touched[field] && formik.errors[field] && (
                    <div className="invalid-feedback d-block">{formik.errors[field]}</div>
                  )}
                </div>
              ))}

              <button type="submit" className="btn btn-primary w-100">Update Medicine</button>
            </form>
          </div>
        </div>

        <div className="col-lg-5 col-md-6 text-center">
          <img
            src={updateMedicine}
            className="img-fluid"
            alt="Update Medicine"
            style={{ maxHeight: '1000px' }}
          />
        </div>
      </div>
    </section>
  );
}

export default UpdateMedicinePage;
