import React from 'react';

function Dashboard({ user, token, onLogout }) {
  // Decode JWT token parts safely for assessment demonstration
  const decodeTokenPart = (part) => {
    try {
      if (!part) return '{}';
      const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
      const jsonStr = decodeURIComponent(
        window
          .atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.stringify(JSON.parse(jsonStr), null, 2);
    } catch (e) {
      return '{"error": "Failed to decode segment"}';
    }
  };

  const tokenParts = token ? token.split('.') : ['', '', ''];
  const headerDecoded = tokenParts[0] ? decodeTokenPart(tokenParts[0]) : '{}';
  const payloadDecoded = tokenParts[1] ? decodeTokenPart(tokenParts[1]) : '{}';
  const signatureSegment = tokenParts[2] || '';

  const userInitial = user?.username ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <div className="auth-card dashboard-card">
      <div className="dashboard-layout">
        
        {/* Left Side: Profile Summary */}
        <div className="profile-section">
          <div className="avatar-large">{userInitial}</div>
          <h2 className="profile-name">Hello, {user?.username || 'User'}!</h2>
          <p className="profile-email">{user?.email || 'user@example.com'}</p>
          
          <button onClick={onLogout} className="btn-secondary">
            Sign Out
          </button>
        </div>

        {/* Right Side: Technical JWT Visualizer */}
        <div className="jwt-section">
          <h3 className="jwt-title">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="20" height="20">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
            </svg>
            Authentication Token Verified
          </h3>
          
          {/* Colorized JWT Token string display */}
          <div className="jwt-container">
            <span className="jwt-header-part">{tokenParts[0]}</span>
            <span className="jwt-dot">.</span>
            <span className="jwt-payload-part">{tokenParts[1]}</span>
            <span className="jwt-dot">.</span>
            <span className="jwt-signature-part">{signatureSegment.substring(0, 30)}...</span>
          </div>

          {/* Interactive decoded segments */}
          <div className="jwt-decoded-grid">
            <div className="jwt-box">
              <div className="jwt-box-header header-type">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="14" height="14">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75 16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
                </svg>
                JWT Header (Decoded)
              </div>
              <pre className="jwt-json">{headerDecoded}</pre>
            </div>

            <div className="jwt-box">
              <div className="jwt-box-header payload-type">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="14" height="14">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
                JWT Payload (Claims Decoded)
              </div>
              <pre className="jwt-json">{payloadDecoded}</pre>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
