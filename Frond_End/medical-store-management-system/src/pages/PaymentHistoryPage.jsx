import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function PaymentHistoryPage() {
  const [payments, setPayments] = useState([]);
  const [userType, setUserType] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  useEffect(() => {
    setUserType(localStorage.getItem('userType'));
    fetchPayments();
  }, []);

  const fetchPayments = () => {
    if (fromDate && toDate && fromDate > toDate) {
      setError('From Date cannot be after To Date.');
      return;
    }

    setLoading(true);
    setError('');

    const params = {};
    if (fromDate) params.fromDate = fromDate;
    if (toDate) params.toDate = toDate;

    axios
      .get('http://localhost:8077/payment/history', {
        withCredentials: true,
        params,
      })
      .then((res) => {
        setPayments(res.data);
        setError('');
      })
      .catch((err) => {
        console.error('Failed to fetch payment history:', err);
        setError('Failed to fetch payment history.');
      })
      .finally(() => setLoading(false));
  };

  const resetFilters = () => {
    setFromDate('');
    setToDate('');
    setError('');
    fetchPayments();
  };

  useEffect(() => {
    if (fromDate && toDate && fromDate <= toDate) {
      setError('');
    }
    if (!fromDate && !toDate) {
      setError('');
    }
  }, [fromDate, toDate]);

  return (
    <div className="container mt-5">
      <h3 className="mb-4 text-success">
        {userType === 'ADMIN' ? 'All Payment History' : 'My Payment History'}
      </h3>

      <div className="row mb-4">
        <div className="col-md-3">
          <input
            type="date"
            className="form-control"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            type="date"
            className="form-control"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
        <div className="col-md-3 d-flex gap-2">
          <button className="btn btn-primary" onClick={fetchPayments}>
            Apply Filter
          </button>
          <button className="btn btn-warning" onClick={resetFilters}>
            Clear Filter
          </button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center shadow-sm">
            <thead className="table-success">
              <tr>
                <th>Payment ID</th>
                <th>Cardholder Name</th>
                <th>Total Amount (₹)</th>
                <th>Payment Date</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.map((payment) => (
                  <tr key={payment.paymentid}>
                    <td>{payment.paymentid}</td>
                    <td>{payment.cardholderName}</td>
                    <td>₹{payment.amount.toFixed(2)}</td>
                    <td>{new Date(payment.paymentDate).toLocaleString()}</td>
                    <td>
                      <Link
                        to={`/receipt/${payment.paymentid}`}
                        className="btn btn-sm btn-outline-primary"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No payment records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default PaymentHistoryPage;
