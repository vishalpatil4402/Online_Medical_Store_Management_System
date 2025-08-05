import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function ReceiptPage() {
  const { paymentId } = useParams();
  const [payment, setPayment] = useState(null);
  const [loadingPDF, setLoadingPDF] = useState(false);
  const receiptRef = useRef();

  useEffect(() => {
    axios
      .get(`http://localhost:8077/payment/${paymentId}`, { withCredentials: true })
      .then((res) => setPayment(res.data))
      .catch((err) => {
        console.error('Error fetching receipt:', err);
        alert('Failed to load receipt.');
      });
  }, [paymentId]);

  const handleDownloadPDF = () => {
    setLoadingPDF(true);
    const input = receiptRef.current;

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`receipt_${paymentId}.pdf`);
      setLoadingPDF(false);
    });
  };

  if (!payment) return <div className="container mt-5">Loading receipt...</div>;

  const firstOrder = payment.orders?.[0];
  const deliveryAddress = firstOrder
    ? `${firstOrder.deliveryAddress}, ${firstOrder.deliveryCity}, ${firstOrder.deliveryState} - ${firstOrder.deliveryPincode}`
    : 'N/A';
  const deliveryPhone = firstOrder?.deliveryPhone || 'N/A';

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">MediKart</h2>
        <p className="text-muted">Pune, Maharashtra, India</p>
        <hr />
      </div>

      <div ref={receiptRef} className="bg-white border border-2 p-5 rounded shadow">
        <div className="text-center mb-5">
          <h3 className="fw-bold text-success mb-4">Payment Receipt</h3>
        </div>

        <div className="row mb-4 justify-content-between">
          <div className="col-md-6">
            <p><strong>Cardholder Name:</strong> {payment.cardholderName}</p>
            <p><strong>Payment Date:</strong> {new Date(payment.paymentDate).toLocaleString()}</p>
            <p><strong>Payment Method:</strong> Credit/Debit Card</p>
          </div>
          <div className="col-md-5 text-md-end">
            <p><strong>Receipt No:</strong> MK-{String(payment.paymentid).padStart(6, '0')}</p>
            <p><strong>Status:</strong> <span className="text-success">Paid ✅</span></p>
          </div>
        </div>

        <h5 className="fw-bold border-bottom pb-2 mb-3">Delivery Details</h5>
        <div className="mb-4">
          <p><strong>Address:</strong> {deliveryAddress}</p>
          <p><strong>Phone:</strong> {deliveryPhone}</p>
        </div>

        <h5 className="fw-bold border-bottom pb-2 mb-3">Ordered Medicines</h5>
        <table className="table table-striped table-bordered text-center">
          <thead className="table-success">
            <tr>
              <th>#</th>
              <th>Medicine</th>
              <th>Quantity</th>
              <th>Total Price (₹)</th>
            </tr>
          </thead>
          <tbody>
            {payment.orders && payment.orders.length > 0 ? (
              payment.orders.map((order, idx) => (
                <tr key={idx}>
                  <td>{idx + 1}</td>
                  <td>{order.medicine?.name || order.medicineName}</td>
                  <td>{order.quantity}</td>
                  <td>{order.totalPrice.toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No medicines in this receipt.</td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="text-end mt-4">
          <h4 className="fw-bold">Grand Total: ₹{payment.amount.toFixed(2)}</h4>
        </div>

        <p className="text-muted small mt-4 text-center">
          MediKart Pharmacy Pvt. Ltd. | Drug License: MH-12345678<br />
          This is a computer-generated receipt. Goods once sold will not be taken back or exchanged. Please consult your physician before use.
        </p>
      </div>

      <div className="text-end mt-4">
        <button className="btn btn-outline-primary" onClick={handleDownloadPDF} disabled={loadingPDF}>
          {loadingPDF ? 'Generating PDF...' : '📄 Download PDF'}
        </button>
      </div>
    </div>
  );
}

export default ReceiptPage;
