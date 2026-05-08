import React from 'react';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0, backgroundColor: '#f3f4f6', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div style={{ width: '100%', maxWidth: '400px', backgroundColor: '#ffffff', borderRadius: '10px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', padding: '30px' }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#333333' }}>Create an account</div>
        <form style={{ display: 'flex', flexDirection: 'column' }} action="#">
          <div>
            <label htmlFor="email" style={{ fontSize: '14px', color: '#666666', marginBottom: '10px' }}>Your email</label>
            <input
              type="email"
              name="email"
              id="email"
              style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #cccccc', borderRadius: '5px' }}
              placeholder="name@company.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" style={{ fontSize: '14px', color: '#666666', marginBottom: '10px' }}>Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #cccccc', borderRadius: '5px' }}
              required
            />
          </div>
          <div>
            <label htmlFor="confirm-password" style={{ fontSize: '14px', color: '#666666', marginBottom: '10px' }}>Confirm password</label>
            <input
              type="password"
              name="confirm-password"
              id="confirm-password"
              placeholder="••••••••"
              style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #cccccc', borderRadius: '5px' }}
              required
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            <input
              id="terms"
              aria-describedby="terms"
              type="checkbox"
              style={{ marginRight: '10px' }}
              required
            />
            <label htmlFor="terms" style={{ fontSize: '14px', color: '#666666' }}>I accept the <a href="#" style={{ color: '#007bff' }}>Terms and Conditions</a></label>
          </div>
          <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#007bff', color: '#ffffff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Create an account</button>
          <p style={{ marginTop: '20px', fontSize: '14px', color: '#666666', textAlign: 'center' }}>Already have an account? <Link to={'/login'} style={{ color: '#007bff' }}>Login here</Link> </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
