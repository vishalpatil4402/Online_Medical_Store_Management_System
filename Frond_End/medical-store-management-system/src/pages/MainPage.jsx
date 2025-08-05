import React from 'react';
import { Link } from 'react-router-dom';
import mainPage from '../images/MainPage.webp';

function MainPage() {
  return (
    <>
    
      <section className="container-fluid py-5" style={{ backgroundColor: '#f2f2f2' }}>
        <div className="row align-items-center">
      
          <div className="col-md-6 text-center text-md-start" style={{ paddingLeft: '120px' }}>
            <h1>Welcome to</h1>
            <h1>Search Online Medicine</h1>
          </div>

          <div className="col-md-6 text-center">
            <img
              src={mainPage}
              alt="medicine"
              className="img-fluid"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default MainPage;
