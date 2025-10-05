import React, {useEffect, useState} from 'react';
import ReportForm from './ReportForm';
import axios from 'axios';
export default function Dashboard({user, logout, apiBase}){
  const [reports,setReports]=useState([]);
  const [q,setQ]=useState('');
  const token = user.token;
  useEffect(()=>{ fetchReports(); },[]);
  const fetchReports = async (query='')=>{
    try{
      const res = await axios.get((process.env.REACT_APP_API||'http://localhost:5000')+'/api/reports'+(query?('?q='+encodeURIComponent(query)):''), { headers: { Authorization: 'Bearer '+token }});
      setReports(res.data);
    }catch(e){ console.error(e); }
  };
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Welcome, {user.name} <small className="text-muted">({user.role})</small></h3>
        <div>
          <button className="btn btn-secondary me-2" onClick={()=>fetchReports(q)}>Refresh</button>
          <button className="btn btn-outline-danger" onClick={logout}>Logout</button>
        </div>
      </div>
      <hr />
      <div className="row">
        <div className="col-md-6"><ReportForm token={token} onDone={()=>fetchReports()} /></div>
        <div className="col-md-6">
          <div className="mb-2">
            <input className="form-control" placeholder="Search reports by faculty / class / course" value={q} onChange={e=>setQ(e.target.value)} />
            <button className="btn btn-sm btn-primary mt-2" onClick={()=>fetchReports(q)}>Search</button>
          </div>
          <h5>Recent Reports</h5>
          <div style={{maxHeight: '60vh', overflow: 'auto'}}>
            {reports.map(r=>(
              <div key={r.id} className="card mb-2 p-2">
                <div><strong>{r.course_name} ({r.course_code})</strong> — {r.class_name}</div>
                <div className="small text-muted">{r.date_of_lecture} | {r.faculty_name}</div>
                <div>Topic: {r.topic}</div>
                <div>Present: {r.actual_present}/{r.total_registered}</div>
                <div>Venue: {r.venue}</div>
                <div>Outcomes: {r.learning_outcomes}</div>
                <div>Recommendations: {r.recommendations}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
