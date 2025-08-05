import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import './LoginPage.css';
import navbar1 from '../images/Navbar1.jpg';

function LoginPage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: '',
      password: ''
    },
    validationSchema: Yup.object({
      username: Yup.string().required('Username is required'),
      password: Yup.string().required('Password is required')
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await axios.post(
          'http://localhost:8077/api/auth/login',
          values,
          {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' }
          }
        );

        const res = await axios.get('http://localhost:8077/api/user/current-user', {
          withCredentials: true
        });

        const user = res.data;
        localStorage.setItem('authenticated', 'true');
        localStorage.setItem('username', user.username);
        localStorage.setItem('userType', user.userType);

        alert('Login successful!');
        navigate('/home');
      } catch (err) {
        console.error('Login failed:', err);
        alert('Invalid username or password');
      } finally {
        setSubmitting(false);
      }
    }
  });

  return (
    <>
      <section className="container-fluid g-0">
        <section className="row">
          <div className="col-12 p-0">
            <nav className="navbar navbar-expand-lg bg-info">
              <div className="container-fluid navbar-container ">
                <a className="navbar-brand" href="#">
                  <img src={navbar1} className="logo-img" style={{ marginLeft: '15px' }} />
                </a>
                <div className="mx-auto text-center">
                  <h1>Welcome to MediKart</h1>
                </div>
                <a className="navbar-brand" href="#">
                  <img
                    src="https://media.istockphoto.com/id/471629610/vector/caduceus-medical-symbol.jpg?s=612x612&w=0&k=20&c=jLnfdQQphRwsmm6wo0O80sEo-5PhbEY4PHmQgBiRkq0="
                    className="logo-img"
                    alt="logo"
                  />
                </a>
              </div>
            </nav>
          </div>
        </section>
      </section>

      <section className="container-fluid py-5" style={{ backgroundColor: '#f2f2f2' }}>
        <div className="row align-items-center">
          <div className="col-md-6 text-center" style={{ paddingLeft: '100px' }}>
            <img
              src="https://cdn3d.iconscout.com/3d/premium/thumb/medicine-bottle-and-pills-3d-icon-download-in-png-blend-fbx-gltf-file-formats--healthcare-pack-medical-icons-5889249.png?f=webp"
              alt="Medicine"
              className="img-fluid"
            />
          </div>

          <div className="col-md-6 d-flex align-items-center justify-content-center" style={{ paddingRight: '80px' }}>
            <div className="p-4 rounded shadow bg-white" style={{ width: '100%', maxWidth: '500px' }}>
              <h2 className="text-center mb-4">Login Page</h2>
              <form onSubmit={formik.handleSubmit}>
                <div className="form-group mb-3">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    name="username"
                    className={`form-control ${formik.touched.username && formik.errors.username ? 'is-invalid' : ''}`}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.username}
                  />
                  {formik.touched.username && formik.errors.username && (
                    <div className="invalid-feedback">{formik.errors.username}</div>
                  )}
                </div>

                <div className="form-group mb-3">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    name="password"
                    className={`form-control ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                  />
                  {formik.touched.password && formik.errors.password && (
                    <div className="invalid-feedback">{formik.errors.password}</div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary w-100 mt-3" disabled={formik.isSubmitting}>
                  {formik.isSubmitting ? 'Logging in...' : 'Login'}
                </button>

                <div className="text-center mt-3">
                  <p>
                    Don't have an account? <a href="/signup">Sign Up</a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LoginPage;
