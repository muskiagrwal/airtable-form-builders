import React from 'react'

function Login({ onLogin }) {
  const handleLogin = () => {
    // Open a popup pointing directly to your backend route
    const popup = window.open(
      'http://localhost:5000/auth/airtable', 
      'airtable-auth', 
      'width=600,height=600'
    )

    // Poll until the popup is closed
    const checkClosed = setInterval(() => {
      if (!popup || popup.closed) {
        clearInterval(checkClosed)
        onLogin() // callback after login completes
      }
    }, 1000)
  }

  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Welcome to Airtable Form Builder</h2>
        <p style={{ margin: '20px 0' }}>Connect your Airtable account to start building forms</p>
        <button className="btn btn-primary" onClick={handleLogin}>
          Login with Airtable
        </button>
      </div>
    </div>
  )
}

export default Login
