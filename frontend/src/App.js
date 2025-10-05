import React, {useState, useEffect} from 'react';
import axios from 'axios';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

const API = process.env.REACT_APP_API || 'http://localhost:5000/api';

function App(){
  const [user, setUser] = useState(null);
  useEffect(()=>{
    const raw = localStorage.getItem('luct_user');
    if (raw) setUser(JSON.parse(raw));
  },[]);
  const onLogin = (user, token) => {
    localStorage.setItem('luct_user', JSON.stringify({...user, token}));
    setUser({...user, token});
  };
  const logout = ()=>{ localStorage.removeItem('luct_user'); setUser(null); };
  if (!user) return (
    <div className="container py-5">
      <h2 className="mb-4">LUCT Reporting - Login / Register</h2>
      <div className="row">
        <div className="col-md-6"><Login onLogin={onLogin} /></div>
        <div className="col-md-6"><Register onLogin={onLogin} /></div>
      </div>
    </div>
  );
  return <Dashboard user={user} logout={logout} apiBase={API} />;
}

export default App;
