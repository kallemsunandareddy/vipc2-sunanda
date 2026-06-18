import React from 'react';
import { useCart } from '../context/CartContext';

const Header = ({ setCurrentPage, isLoggedIn, isAdmin, userName, onLogout }) => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="header-container novakart-header">
      <div className="header-wrapper">
        <div 
          className="header-logo" 
          onClick={() => setCurrentPage(isAdmin ? 'adminDashboard' : 'home')}
          title="Go to Homepage"
        >
          NovaMart
        </div>
        
        <div className="header-actions">
          {!isLoggedIn ? (
            <>
              <button className="btn-login" onClick={() => setCurrentPage('login')}>
                 Login
              </button>
              <button className="btn-register" onClick={() => setCurrentPage('register')}>
                 Register
              </button>
            </>
          ) : (
            <>
              {isAdmin ? (
                <div className="header-profile-btn" onClick={() => setCurrentPage('adminDashboard')}>
                  <span style={{fontSize: '1.2rem', title: 'Dashboard'}}>⚙️</span>
                </div>
              ) : (
                <>
                  <div className="header-profile-btn" onClick={() => setCurrentPage('profile')} title="Profile">
                    <span style={{fontSize: '1.2rem'}}>👤</span>
                  </div>
                  <div className="header-cart" onClick={() => setCurrentPage('cart')}>
                    <span style={{marginRight: '0.5rem'}}>🛒</span> Cart
                    {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                  </div>
                </>
              )}
              <button className="btn-register" onClick={onLogout}>
                 Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
