import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get('http://localhost:8077/showAllUser', { withCredentials: true })
      .then(res => {
        if (Array.isArray(res.data)) {
          setUsers(res.data);
        } else {
          console.error('Unexpected response:', res.data);
          setError('Invalid user data received.');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setError('Failed to fetch users. You may not have permission or your session expired.');
        setLoading(false);
      });
  };

  const handleDelete = (userid) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      axios
        .delete(`http://localhost:8077/deleteUser/${userid}`, { withCredentials: true })
        .then(res => {
          alert(res.data || 'User deleted successfully');
          fetchUsers();
        })
        .catch(err => {
          console.error('Error deleting user:', err);
          const msg = err.response?.data || 'Delete failed. The user may have existing orders.';
          alert(`Failed to delete user: ${msg}`);
        });
    }
  };

  if (loading) return <div className="container mt-5 text-center">Loading users...</div>;
  if (error) return <div className="container mt-5 alert alert-danger text-center">{error}</div>;

  return (
    <div className="container mt-4">
      <h3 className="text-success mb-4 text-center">User List</h3>
      {users.length === 0 ? (
        <p className="text-center text-muted">No users available.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center shadow-sm">
            <thead className="table-success">
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>User Type</th>
                <th>Email</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.userid}>
                  <td>{user.userid}</td>
                  <td>{user.username}</td>
                  <td>{user.userType}</td>
                  <td>{user.email}</td>
                  <td>
                    <Link
                      to={`/updateUserForm/${user.userid}`}
                      className="btn btn-primary btn-sm"
                      onClick={(e) => {
                        if (!window.confirm('Are you sure you want to update this user?')) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <i className="fa fa-pencil"></i> Edit
                    </Link>
                  </td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(user.userid)}
                    >
                      <i className="fa fa-trash"></i> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UserListPage;
