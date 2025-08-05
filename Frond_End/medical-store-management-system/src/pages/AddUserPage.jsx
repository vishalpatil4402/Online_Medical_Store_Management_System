import React, { useState } from 'react';
import axios from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import addUserPage from '../images/AddUserPage.png';

const validationSchema = Yup.object({
  username: Yup.string().min(3, 'Minimum 3 characters').required('Username is required'),
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, 'Only Gmail addresses are allowed')
    .required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
  userType: Yup.string().oneOf(['ADMIN', 'CUSTOMER'], 'Select a valid user type').required('User type is required'),
});

function AddUserPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      userType: '',
    },
    validationSchema,
    onSubmit: async (values, { resetForm, setFieldError }) => {
      setIsSubmitting(true);
      try {
        await axios.post('http://localhost:8077/addUserForm', {
          ...values,
          userType: values.userType.toUpperCase(),
        });
        alert('User added successfully!');
        resetForm();
        navigate('/showAllUser');
      } catch (error) {
        const message = error.response?.data?.message || error.response?.data;
        if (message === 'Email already exists') {
          setFieldError('email', 'This email is already registered.');
          alert('This email is already registered.');
        } else {
          console.error('Error adding user:', error);
          alert('Failed to add user.');
        }
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <section className="container-fluid py-5" style={{ backgroundColor: '#f2f2f2' }}>
      <div className="row align-items-center justify-content-center">
        <div className="col-lg-6 col-md-6 text-center">
          <img
            src={addUserPage}
            alt="Add User"
            className="img-fluid"
            style={{ maxHeight: '550px', width: '100%', objectFit: 'contain' }}
          />
        </div>

        <div className="col-lg-5 col-md-6 mb-4 ms-3 d-flex justify-content-center">
          <div className="form-box shadow p-4 bg-white rounded" style={{ width: '100%', maxWidth: '500px' }}>
            <h2 className="text-center mb-4">Add User</h2>
            <form onSubmit={formik.handleSubmit} noValidate>
              {['username', 'email', 'password'].map((field) => (
                <div className="form-group mb-3" key={field}>
                  <label className="text-capitalize fw-bold">{field}</label>
                  <input
                    type={field === 'password' ? 'password' : 'text'}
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

              <div className="form-group mb-3">
                <label className="fw-bold">User Type</label>
                <select
                  name="userType"
                  className={`form-select ${formik.touched.userType && formik.errors.userType ? 'is-invalid' : ''}`}
                  value={formik.values.userType}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  <option value="">Select User Type</option>
                  <option value="ADMIN">Admin</option>
                  <option value="CUSTOMER">Customer</option>
                </select>
                {formik.touched.userType && formik.errors.userType && (
                  <div className="invalid-feedback">{formik.errors.userType}</div>
                )}
              </div>

              <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                {isSubmitting ? 'Adding...' : 'Add User'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AddUserPage;