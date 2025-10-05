import React, {useState} from 'react';
import axios from 'axios';
export default function Register({onLogin}){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [role,setRole]=useState('student');
  const [msg,setMsg]=useState(null);
  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await axios.post((process.env.REACT_APP_API||'http://localhost:5000')+'/api/auth/register',{name,email,password,role});
      onLogin(res.data.user, res.data.token);
    }catch(e){ setMsg(e.response?.data?.msg || 'Register failed'); }
  };
  return (
    <div className="card p-3">
      <h5>Register</h5>
      {msg && <div className="alert alert-warning">{msg}</div>}
      <form onSubmit={submit}>
        <div className="mb-2"><label>Name</label><input className="form-control" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div className="mb-2"><label>Email</label><input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div className="mb-2"><label>Password</label><input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div className="mb-2">
          <label>Role</label>
          <select className="form-control" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="lecturer">Lecturer</option>
            <option value="prl">Principal Lecturer (PRL)</option>
            <option value="pl">Program Leader (PL)</option>
          </select>
        </div>
        <button className="btn btn-success">Register</button>
      </form>
    </div>
  );
}
