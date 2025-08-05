import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function MedicineListPage() {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [cartCount, setCartCount] = useState(0); 

  const navigate = useNavigate();
  const userRole = localStorage.getItem('userType');

  const categories = ['ALL', 'Painkillers', 'Antibiotics', 'Vitamins', 'Cough & Cold', 'Skin Care', 'Digestive Care'];

  useEffect(() => {
    fetchMedicines();
    updateCartCount(); 
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartCount(cart.length);
  };

  const fetchMedicines = () => {
    axios.get('http://localhost:8077/showAllMed', { withCredentials: true })
      .then(res => setMedicines(res.data))
      .catch(err => console.error(err));
  };

  const addToCart = (med) => {
    const qtyStr = prompt(`Enter quantity for ${med.name}:`, '1');
    const quantity = parseInt(qtyStr);

    if (isNaN(quantity) || quantity <= 0) {
      alert("Please enter a valid positive number.");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    const index = existingCart.findIndex(item => item.medid === med.medid);

    if (index !== -1) {
      existingCart[index].quantity += quantity;
    } else {
      existingCart.push({ ...med, quantity });
    }

    localStorage.setItem('cartItems', JSON.stringify(existingCart));
    updateCartCount(); 
  };

  const goToCart = () => {
    navigate('/cart');
  };

  const handleEdit = (medid) => {
    navigate(`/updateMedicineForm/${medid}`);
  };

  const handleDelete = (medid) => {
  if (window.confirm('Are you sure you want to delete this medicine?')) {
    axios.delete(`http://localhost:8077/deleteMedicine/${medid}`, { withCredentials: true })
      .then(() => {
        alert('Medicine deleted successfully!');
        fetchMedicines(); 
      })
      .catch(err => {
        console.error(err);
        alert("Error deleting medicine.");
      });
  }
};


  const filtered = medicines.filter(med => {
    return med.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCategory === 'ALL' || med.category === selectedCategory);
  });

  return (
    <div className="p-4">
      <h3>Medicine List</h3>

      <div className="d-flex gap-2 mb-3 flex-wrap">
        {categories.map(cat => (
          <button key={cat} className={`btn btn-${cat === selectedCategory ? 'success' : 'outline-success'}`} onClick={() => setSelectedCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <input
        className="form-control mb-3"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <button className="btn btn-warning mb-3" onClick={goToCart}>
        Go to Cart ({cartCount})
      </button>

      <table className="table table-bordered table-hover text-center shadow-sm">
        <thead className="table-success">
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price (₹)</th>
            <th>Add</th>
            {userRole === 'ADMIN' && (
              <>
                <th>Edit</th>
                <th>Delete</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map(med => (
              <tr key={med.medid}>
                <td>{med.name}</td>
                <td>{med.category}</td>
                <td>{med.quantity}</td>
                <td>{med.price}</td>
                <td>
                  <button className="btn btn-primary btn-sm" onClick={() => addToCart(med)}>
                    Add to Cart
                  </button>
                </td>
                {userRole === 'ADMIN' && (
                  <>
                    <td>
                      <button className="btn btn-info btn-sm" onClick={() => handleEdit(med.medid)}>
                        Edit
                      </button>
                    </td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(med.medid)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={userRole === 'ADMIN' ? 7 : 5}>No medicines found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MedicineListPage;
