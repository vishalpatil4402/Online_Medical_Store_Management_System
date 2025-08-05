import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const userType = localStorage.getItem('userType');

  const fetchOrders = () => {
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
      .get('http://localhost:8077/api/order/grouped-orders', {
        withCredentials: true,
        params,
      })
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.error('Error fetching grouped orders:', err);
        setError('Failed to load order history.');
      })
      .finally(() => setLoading(false));
  };

  const resetFilters = () => {
    setFromDate('');
    setToDate('');
    setError('');
    fetchOrders();
  };

  useEffect(() => {
    if (fromDate && toDate && fromDate <= toDate) setError('');
    if (!fromDate && !toDate) setError('');
  }, [fromDate, toDate]);

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container mt-5">
      <h3 className="mb-4 text-success">
        {userType === 'ADMIN' ? 'All Order History' : 'My Order History'}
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
          <button className="btn btn-primary" onClick={fetchOrders}>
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
                <th>Order ID</th>
                <th>Medicines</th>
                <th>Total Quantities</th>
                <th>Total Amount (₹)</th>
                <th>Status</th>
                <th>Date</th>
                <th>Delivery Address</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((payment) => {
                  const medicineNames = payment.orders
                    ?.map((order) => order?.medicine?.name || order?.medicineName || 'N/A')
                    .join(', ') || 'N/A';

                  const totalQuantity = payment.orders?.reduce(
                    (sum, order) => sum + (order?.quantity || 0),
                    0
                  );

                  const formattedDate = payment.paymentDate
                    ? new Date(payment.paymentDate).toLocaleDateString()
                    : 'N/A';

                  const firstOrder = payment.orders?.find(order =>
                    order?.deliveryAddress || order?.deliveryPhone
                  );

                  const fullAddress = firstOrder
                    ? `${firstOrder.deliveryAddress || 'N/A'}, ${firstOrder.deliveryCity || ''}, ${firstOrder.deliveryState || ''} - ${firstOrder.deliveryPincode || ''}`
                    : 'N/A';

                  const deliveryPhone = firstOrder?.deliveryPhone || 'N/A';

                  return (
                    <tr key={payment.paymentid}>
                      <td>{payment.paymentid}</td>
                      <td>{medicineNames}</td>
                      <td>{totalQuantity}</td>
                      <td>₹{payment.amount?.toFixed(2) || '0.00'}</td>
                      <td className="text-success fw-bold">Paid</td>
                      <td>{formattedDate}</td>
                      <td>{fullAddress}</td>
                      <td>{deliveryPhone}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8">No order history found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default OrderHistoryPage;
