import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import signupPage from '../images/SignupPage.png';
import navbar1 from '../images/Navbar1.jpg';
import navbar2 from '../images/Navbar2.jpg';

function SignupPage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      userType: '',
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, 'Username must be at least 3 characters').required('Username is required'),
      email: Yup.string()
        .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, 'Only Gmail addresses are allowed')
        .required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
      userType: Yup.string().oneOf(['ADMIN', 'CUSTOMER'], 'Select a valid user type').required('User type is required'),
    }),
    onSubmit: async (values, { setSubmitting, setFieldError }) => {
      try {
        await axios.post('http://localhost:8077/api/auth/signup', values, {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        });
        alert('Signup successful! Please login.');
        navigate('/login1');
      } catch (err) {
        const errorMessage = err.response?.data?.message || err.response?.data;
        if (errorMessage === 'Email already exists') {
          setFieldError('email', 'This email is already registered.');
          alert('This email is already registered.');
        } else {
          alert('Signup failed.');
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <>
      <section className="container-fluid g-0">
        <nav className="navbar navbar-expand-lg bg-info">
          <div className="container-fluid navbar-container">
            <div className="d-flex justify-content-start ps-2">
              <a className="navbar-brand" href="#">
                <img src={navbar1} alt="Logo Left" style={{ height: '100px' }} />
              </a>
            </div>
            <div className="collapse navbar-collapse justify-content-center">
              <h1>Welcome to MediKart</h1>
            </div>
            <div className="d-flex justify-content-end ">
              <a className="navbar-brand" href="#">
                <img src={navbar2} alt="Logo Right" style={{ height: '100px' ,marginLeft:'15px'}} />
              </a>
            </div>
          </div>
        </nav>
      </section>

      <section className="container-fluid py-3" style={{ backgroundColor: '#f2f2f2' }}>
        <div className="row">
          <div className="col-md-6 d-flex justify-content-center align-items-center">
            <div className="p-4 my-3 rounded shadow bg-white w-100" style={{ maxWidth: '600px', marginLeft: '80px' }}>
              <h2 className="text-center mb-4">Sign Up Page</h2>
              <form onSubmit={formik.handleSubmit} noValidate>
                {['username', 'email', 'password'].map((field) => (
                  <div className="form-group mb-3" key={field}>
                    <label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                    <input
                      type={field === 'password' ? 'password' : 'text'}
                      className={`form-control ${formik.touched[field] && formik.errors[field] ? 'is-invalid' : ''}`}
                      id={field}
                      name={field}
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
                  <label htmlFor="userType">User Type</label>
                  <select
                    className={`form-select ${formik.touched.userType && formik.errors.userType ? 'is-invalid' : ''}`}
                    id="userType"
                    name="userType"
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

                <button type="submit" className="btn btn-primary w-100" disabled={formik.isSubmitting}>
                  {formik.isSubmitting ? 'Signing Up...' : 'Sign Up'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-md-6 text-center d-flex align-items-center justify-content-center">
            <img src={signupPage} alt="Signup" className="img-fluid" style={{ maxHeight: '300px' }} />
          </div>
        </div>
      </section>
    </>
  );
}

export default SignupPage;