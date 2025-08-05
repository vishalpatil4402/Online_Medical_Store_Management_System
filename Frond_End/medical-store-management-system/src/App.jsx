import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './components/NavbarLayout';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import MainPage from './pages/MainPage';
import AddUserPage from './pages/AddUserPage';
import AddMedicinePage from './pages/AddMedicinePage';
import UpdateMedicinePage from './pages/UpdateMedicinePage';
import UpdateUserPage from './pages/UpdateUserPage';
import UserListPage from './pages/UserListPage';
import MedicineListPage from './pages/MedicineListPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import PaymentFormPage from './pages/PaymentFormPage';
import PaymentHistoryPage from './pages/PaymentHistoryPage';
import CartPage from './pages/CartPage'; 
import ReceiptPage from './pages/ReceiptPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login1" />} />
        <Route path="/login1" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route element={<MainLayout />}>
          <Route path="/home" element={<MainPage />} />
          <Route path="/addUserForm" element={<AddUserPage />} />
          <Route path="/addMedicineForm" element={<AddMedicinePage />} />
          <Route path="/updateMedicineForm/:medid" element={<UpdateMedicinePage />} />
          <Route path="/updateUserForm/:userid" element={<UpdateUserPage />} />
          <Route path="/showAllUser" element={<UserListPage />} />
          <Route path="/showAllMed" element={<MedicineListPage />} />
          <Route path="/showAllOrder" element={<OrderHistoryPage />} />
          <Route path="/payment" element={<PaymentFormPage />} /> 
          <Route path="/payment_history" element={<PaymentHistoryPage />} />
          <Route path="/cart" element={<CartPage />} /> 
          <Route path="/receipt/:paymentId" element={<ReceiptPage />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;
