import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, Users, User as UserIcon } from 'lucide-react';
import { fetchUsers } from '../services/api';
import type { User } from '../types/user';
import './Dashboard.css';

type SortKey = 'name' | 'company';
type SortDirection = 'asc' | 'desc';

const Dashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError('Failed to load users');
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    // Search filter: By Name or Email
    if (searchQuery.trim() !== '') {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        user =>
          user.name.toLowerCase().includes(lowerQuery) ||
          user.email.toLowerCase().includes(lowerQuery)
      );
    }

    // Sort: By Name or Company name
    result.sort((a, b) => {
      let valA = '';
      let valB = '';
      
      if (sortKey === 'name') {
        valA = a.name.toLowerCase();
        valB = b.name.toLowerCase();
      } else if (sortKey === 'company') {
        valA = a.company.name.toLowerCase();
        valB = b.company.name.toLowerCase();
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, searchQuery, sortKey, sortDirection]);

  if (loading) {
    return <div className="loading-state">Loading users...</div>;
  }
  
  if (error) {
    return <div className="error-state">{error}</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-title">
          <Users className="header-icon" />
          <h1>User Directory</h1>
        </div>
        
        <div className="dashboard-controls">
          <div className="search-bar">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search by Name or Email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="sort-controls">
            <span className="sort-label">Sort by:</span>
            <button 
              className={`sort-button ${sortKey === 'name' ? 'active' : ''}`}
              onClick={() => handleSort('name')}
            >
              Name 
              {sortKey === 'name' && (sortDirection === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
            </button>
            <button 
              className={`sort-button ${sortKey === 'company' ? 'active' : ''}`}
              onClick={() => handleSort('company')}
            >
              Company
              {sortKey === 'company' && (sortDirection === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedUsers.length > 0 ? (
                filteredAndSortedUsers.map(user => (
                  <tr 
                    key={user.id} 
                    className="user-row"
                    onClick={() => navigate(`/user/${user.id}`)}
                  >
                    <td>
                      <div className="user-info">
                        <div className="avatar">
                          <UserIcon size={20} className="avatar-icon" />
                        </div>
                        <span className="user-name">{user.name}</span>
                      </div>
                    </td>
                    <td className="user-email">{user.email}</td>
                    <td className="user-phone">{user.phone}</td>
                    <td className="user-company">{user.company.name}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="no-results">No users found matching your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
