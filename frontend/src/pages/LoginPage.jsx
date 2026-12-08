
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Mail, Lock, User, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

export default function LoginPage() {
  const [isNew, setNew] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: ''
  });

  const [msg, setMsg] = useState('');

  const { login } = useAuth();
  const go = useNavigate();

  const updateField = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  async function submit(e) {
    e.preventDefault();
    setMsg('');
    setLoading(true);

    try {
      if (isNew) {
        await api('/auth/register', {
          method: 'POST',
          body: form
        });
      }

      const data = await api('/auth/login', {
        method: 'POST',
        body: {
          email: form.email,
          password: form.password
        }
      });

      login(data);

      go(data.role === 'agent' ? '/agent' : '/my-parcels');

    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-brand">
          <div className="brand-icon">
            <Package size={30} />
          </div>
          <h2>SwiftParcel</h2>
          <p>Fast. Reliable. Delivered.</p>
        </div>

        <div className="login-heading">
          <p className="eyebrow">
            WELCOME TO SWIFTPARCEL
          </p>

          <h1>{isNew ? 'Create Account' : 'Welcome Back!'}</h1>

          <p>
            {isNew
              ? 'Create your account to start sending parcels.'
              : 'Log in to manage and track your parcels.'}
          </p>
        </div>

        <form onSubmit={submit} className="login-form">

          {isNew && (
            <>
              <label className="form-label">
                <span><User size={17} /> Full Name</span>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
              </label>

              <label className="form-label">
                <span><Phone size={17} /> Phone Number</span>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
              </label>
            </>
          )}

          <label className="form-label">
            <span><Mail size={17} /> Email Address</span>
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
          </label>

          <label className="form-label">
            <span><Lock size={17} /> Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              required
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
            />
          </label>

          {msg && (
            <p className="status-message" role="alert">
              {msg}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isNew
                ? 'Create Account'
                : 'Log In'}
          </button>

        </form>

        <div className="login-switch">
          {isNew
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setNew(!isNew);
              setMsg('');
            }}
          >
            {isNew ? 'Log In' : 'Register'}
          </button>
        </div>

        <div className="login-footer">
          <Package size={15} />
          <span>Your parcels, in safe hands.</span>
        </div>

      </div>
    </div>
  );
}
