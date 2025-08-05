import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import updateUser from '../images/UpdateUser.png';

function UpdateUserPage() {
  const { userid } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8077/updateUserForm/${userid}`)
      .then((res) => setInitialValues(res.data))
      .catch((err) => {
        console.error('Error fetching user:', err);
        alert('Failed to load user details');
      });
  }, [userid]);

  const validationSchema = Yup.object().shape({
    userid: Yup.number().required(),
    username: Yup.string()
      .min(3, 'Username must be at least 3 characters')
      .max(50, 'Username too long')
      .required('Username is required'),
    email: Yup.string()
      .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, 'Only Gmail addresses are allowed')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    userType: Yup.string()
      .oneOf(['ADMIN', 'CUSTOMER'], 'Invalid user type')
      .required('User type is required'),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: initialValues || {
      userid: '',
      username: '',
      email: '',
      password: '',
      userType: ''
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await axios.put('http://localhost:8077/updateUserForm', values);
        alert('User updated successfully!');
        navigate('/showAllUser');
      } catch (err) {
        console.error('Error updating user:', err);
        const message = err.response?.data?.message || err.response?.data;
        if (message === 'Email already exists') {
          formik.setFieldError('email', 'This email is already registered.');
          alert('This email is already registered.');
        } else {
          alert('Update failed');
        }
      }
    }
  });

  if (!initialValues) return <div className="container mt-5">Loading...</div>;

  return (
    <section className="container-fluid py-5" style={{ backgroundColor: '#f2f2f2' }}>
      <div className="row align-items-center justify-content-center">
        <div className="col-lg-5 col-md-6 text-center">
          <img
            src={updateUser}
            alt="Update User"
            className="img-fluid"
            style={{ maxHeight: '1000px', maxWidth: '120%' }}
          />
        </div>

        <div className="col-lg-5 col-md-6 d-flex justify-content-center">
          <div className="form-box shadow p-4 bg-white rounded" style={{ width: '100%', maxWidth: '500px' }}>
            <h2 className="text-center mb-4">Update User</h2>
            <form onSubmit={formik.handleSubmit} noValidate>
              <div className="form-group mb-3">
                <label className="fw-bold">User ID</label>
                <input
                  type="number"
                  name="userid"
                  className="form-control"
                  value={formik.values.userid}
                  readOnly
                />
              </div>

              <div className="form-group mb-3">
                <label className="fw-bold">Username</label>
                <input
                  type="text"
                  name="username"
                  className={`form-control ${formik.touched.username && formik.errors.username ? 'is-invalid' : ''}`}
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.username && formik.errors.username && (
                  <div className="invalid-feedback d-block">{formik.errors.username}</div>
                )}
              </div>

              <div className="form-group mb-3">
                <label className="fw-bold">Email</label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="invalid-feedback d-block">{formik.errors.email}</div>
                )}
              </div>

              <div className="form-group mb-3">
                <label className="fw-bold">Password</label>
                <input
                  type="password"
                  name="password"
                  className={`form-control ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password && (
                  <div className="invalid-feedback d-block">{formik.errors.password}</div>
                )}
              </div>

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
                  <div className="invalid-feedback d-block">{formik.errors.userType}</div>
                )}
              </div>

              <button type="submit" className="btn btn-primary w-100">Update User</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UpdateUserPage;
