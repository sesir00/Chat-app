import React, { useState } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';

const TokenHelper = () => {
  const { getToken, isSignedIn } = useAuth();
  const { user } = useUser();
  console.log(user.id); // Clerk's user ID
  const [token, setToken] = useState('');
  const [copied, setCopied] = useState(false);

  const fetchToken = async () => {
    if (!isSignedIn) {
      alert('Please sign in first');
      return;
    }

    try {
      const authToken = await getToken();
      setToken(authToken || '');
    } catch (error) {
      console.error('Error getting token:', error);
      alert('Error getting token: ' + error.message);
    }
  };

  const copyToClipboard = async () => {
    if (!token) {
      alert('No token to copy');
      return;
    }

    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = token;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const openSwagger = () => {
    window.open('https://localhost:44321/swagger/index.html', '_blank');
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      border: '2px solid #007bff',
      borderRadius: '10px',
      margin: '20px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2>🔑 JWT Token Helper for Swagger Testing</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Status:</strong> {isSignedIn ? '✅ Signed In' : '❌ Not Signed In'}</p>
        {user && <p><strong>User:</strong> {user.primaryEmailAddress?.emailAddress}</p>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <button 
          onClick={fetchToken}
          disabled={!isSignedIn}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: isSignedIn ? 'pointer' : 'not-allowed',
            marginRight: '10px'
          }}
        >
          Get JWT Token
        </button>

        <button 
          onClick={openSwagger}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Open Swagger UI
        </button>
      </div>

      {token && (
        <div style={{ marginTop: '20px' }}>
          <h4>Your JWT Token:</h4>
          <div style={{
            backgroundColor: '#f1f3f4',
            padding: '15px',
            borderRadius: '5px',
            border: '1px solid #dee2e6',
            wordBreak: 'break-all',
            fontFamily: 'monospace',
            fontSize: '12px',
            maxHeight: '150px',
            overflowY: 'auto'
          }}>
            {token}
          </div>
          
          <button 
            onClick={copyToClipboard}
            style={{
              marginTop: '10px',
              padding: '8px 15px',
              backgroundColor: copied ? '#28a745' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: 'pointer'
            }}
          >
            {copied ? '✅ Copied!' : '📋 Copy Token'}
          </button>

          <div style={{ 
            marginTop: '15px', 
            padding: '10px', 
            backgroundColor: '#e7f3ff', 
            border: '1px solid #b8daff',
            borderRadius: '5px'
          }}>
            <h5>How to use in Swagger:</h5>
            <ol style={{ margin: '5px 0', paddingLeft: '20px' }}>
              <li>Copy the token above</li>
              <li>Open Swagger UI</li>
              <li>Click the "Authorize" button (🔒 icon)</li>
              <li>Enter: <code>Bearer YOUR_TOKEN_HERE</code></li>
              <li>Click "Authorize"</li>
              <li>Test your protected endpoints!</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenHelper;