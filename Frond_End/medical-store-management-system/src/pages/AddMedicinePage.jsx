import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import addMedicinePage from '../images/AddMedicinePage.png';

function AddMedicinePage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: '',
      category: '',
      quantity: '',
      price: '',
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(2, 'Name must be at least 2 characters')
        .required('Name is required'),
      category: Yup.string()
        .min(2, 'Category must be at least 2 characters')
        .required('Category is required'),
      quantity: Yup.number()
        .typeError('Quantity must be a number')
        .integer('Quantity must be an integer')
        .positive('Quantity must be positive')
        .required('Quantity is required'),
      price: Yup.number()
        .typeError('Price must be a number')
        .positive('Price must be positive')
        .required('Price is required'),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        await axios.post('http://localhost:8077/addMedicineForm', values);
        alert('Medicine Added Successfully!');
        resetForm();
        navigate('/showAllMed');
      } catch (error) {
        console.error('Error adding medicine:', error);
        alert('Failed to add medicine. Check the console for details.');
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <section className="container-fluid py-5" style={{ backgroundColor: '#f2f2f2' }}>
      <div className="row align-items-center justify-content-center">

    
        <div className="col-lg-5 col-md-6 mb-4 mb-md-0 d-flex justify-content-center">
          <div className="form-box shadow p-4 bg-white rounded" style={{ width: '100%', maxWidth: '500px' }}>
            <h2 className="text-center mb-4">Add Medicine</h2>
            <form onSubmit={formik.handleSubmit}>
              {['name', 'category', 'quantity', 'price'].map((field) => (
                <div className="form-group mb-3" key={field}>
                  <label className="text-capitalize fw-bold">{field}</label>
                  <input
                    type={field === 'price' || field === 'quantity' ? 'number' : 'text'}
                    name={field}
                    value={formik.values[field]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`form-control ${
                      formik.touched[field] && formik.errors[field] ? 'is-invalid' : ''
                    }`}
                  />
                  {formik.touched[field] && formik.errors[field] && (
                    <div className="invalid-feedback">{formik.errors[field]}</div>
                  )}
                </div>
              ))}

              <button type="submit" className="btn btn-primary w-100" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? 'Adding...' : 'Add Medicine'}
              </button>
            </form>
          </div>
        </div>

        
        <div className="col-lg-5 col-md-6 text-center">
          <img
            src={addMedicinePage}
            alt="Medicine"
            className="img-fluid"
            style={{ maxHeight: '800px', maxWidth: '100%' }}
          />
        </div>
      </div>
    </section>
  );
}

export default AddMedicinePage;
