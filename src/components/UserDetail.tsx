import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User as UserIcon, Mail, Phone, Globe, MapPin, Building2 } from 'lucide-react';
import { fetchUserById } from '../services/api';
import type { User } from '../types/user';
import './UserDetail.css';

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        if (id) {
          const data = await fetchUserById(id);
          setUser(data);
        }
      } catch (err) {
        setError('Failed to load user details.');
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [id]);

  if (loading) {
    return <div className="loading-state">Loading user profile...</div>;
  }

  if (error || !user) {
    return (
      <div className="error-state">
        <p>{error || 'User not found.'}</p>
        <button className="back-button mt-4" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="user-detail-page">
      <header className="detail-header">
        <button className="back-button" onClick={() => navigate('/')}>
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>
      </header>
      
      <main className="detail-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar-large">
              <UserIcon size={44} className="avatar-icon-large" />
            </div>
            <div className="profile-title">
              <h1>{user.name}</h1>
              <span className="profile-username">@{user.username}</span>
            </div>
          </div>
          
          <div className="profile-body">
            <div className="info-group">
              <h2><UserIcon size={18} /> Contact Information</h2>
              <ul className="info-list">
                <li>
                  <Mail className="info-icon" size={16} />
                  <div>
                    <span className="info-label">Email</span>
                    <a href={`mailto:${user.email}`} className="info-value link">{user.email}</a>
                  </div>
                </li>
                <li>
                  <Phone className="info-icon" size={16} />
                  <div>
                    <span className="info-label">Phone</span>
                    <a href={`tel:${user.phone}`} className="info-value link">{user.phone}</a>
                  </div>
                </li>
                <li>
                  <Globe className="info-icon" size={16} />
                  <div>
                    <span className="info-label">Website</span>
                    <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className="info-value link">{user.website}</a>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="info-group">
              <h2><Building2 size={18} /> Company</h2>
              <div className="company-info">
                <span className="company-name">{user.company.name}</span>
                <span className="company-catchphrase">"{user.company.catchPhrase}"</span>
                <span className="company-bs">{user.company.bs}</span>
              </div>
            </div>
            
            <div className="info-group full-width">
              <h2><MapPin size={18} /> Address</h2>
              <div className="address-info">
                <span>{user.address.street}, {user.address.suite}</span>
                <span>{user.address.city}, {user.address.zipcode}</span>
                <span className="geo-location">Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDetail;
