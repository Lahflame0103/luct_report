import React, {useState} from 'react';
import axios from 'axios';
export default function Login({onLogin}){
  const [email,setEmail]=useState('admin@luct.test');
  const [password,setPassword]=useState('Password123!');
  const [err,setErr]=useState(null);
  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await axios.post((process.env.REACT_APP_API||'http://localhost:5000')+'/api/auth/login',{email,password});
      onLogin(res.data.user, res.data.token);
    }catch(e){ setErr(e.response?.data?.msg || 'Login failed'); }
  };
  return (
    <div className="card p-3">
      <h5>Login</h5>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit}>
        <div className="mb-2">
          <label>Email</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Password</label>
          <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
