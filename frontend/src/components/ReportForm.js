import React, {useState} from 'react';
import axios from 'axios';
export default function ReportForm({token, onDone}){
  const init = {faculty_name:'', class_name:'', week_of_reporting:'', date_of_lecture:'', course_name:'', course_code:'', lecturer_name:'', actual_present:'', total_registered:'', venue:'', scheduled_time:'', topic:'', learning_outcomes:'', recommendations:''};
  const [data,setData]=useState(init);
  const [msg,setMsg]=useState(null);
  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await axios.post((process.env.REACT_APP_API||'http://localhost:5000')+'/api/reports', data, { headers: { Authorization: 'Bearer '+token }});
      setMsg('Report submitted');
      setData(init);
      if (onDone) onDone();
    }catch(e){ setMsg('Failed to submit'); console.error(e); }
  };
  return (
    <div className="card p-3">
      <h5>Lecturer Reporting Form</h5>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit}>
        <div className="row">
          <div className="col-md-6 mb-2"><label>Faculty</label><input className="form-control" value={data.faculty_name} onChange={e=>setData({...data, faculty_name:e.target.value})} /></div>
          <div className="col-md-6 mb-2"><label>Class</label><input className="form-control" value={data.class_name} onChange={e=>setData({...data, class_name:e.target.value})} /></div>
        </div>
        <div className="row">
          <div className="col-md-4 mb-2"><label>Week</label><input className="form-control" value={data.week_of_reporting} onChange={e=>setData({...data, week_of_reporting:e.target.value})} /></div>
          <div className="col-md-4 mb-2"><label>Date</label><input type="date" className="form-control" value={data.date_of_lecture} onChange={e=>setData({...data, date_of_lecture:e.target.value})} /></div>
          <div className="col-md-4 mb-2"><label>Scheduled Time</label><input className="form-control" value={data.scheduled_time} onChange={e=>setData({...data, scheduled_time:e.target.value})} /></div>
        </div>
        <div className="mb-2"><label>Course Name</label><input className="form-control" value={data.course_name} onChange={e=>setData({...data, course_name:e.target.value})} /></div>
        <div className="mb-2"><label>Course Code</label><input className="form-control" value={data.course_code} onChange={e=>setData({...data, course_code:e.target.value})} /></div>
        <div className="mb-2"><label>Lecturer Name</label><input className="form-control" value={data.lecturer_name} onChange={e=>setData({...data, lecturer_name:e.target.value})} /></div>
        <div className="row">
          <div className="col-md-6 mb-2"><label>Actual Present</label><input type="number" className="form-control" value={data.actual_present} onChange={e=>setData({...data, actual_present:e.target.value})} /></div>
          <div className="col-md-6 mb-2"><label>Total Registered</label><input type="number" className="form-control" value={data.total_registered} onChange={e=>setData({...data, total_registered:e.target.value})} /></div>
        </div>
        <div className="mb-2"><label>Venue</label><input className="form-control" value={data.venue} onChange={e=>setData({...data, venue:e.target.value})} /></div>
        <div className="mb-2"><label>Topic</label><input className="form-control" value={data.topic} onChange={e=>setData({...data, topic:e.target.value})} /></div>
        <div className="mb-2"><label>Learning Outcomes</label><textarea className="form-control" value={data.learning_outcomes} onChange={e=>setData({...data, learning_outcomes:e.target.value})} /></div>
        <div className="mb-2"><label>Lecturer Recommendations</label><textarea className="form-control" value={data.recommendations} onChange={e=>setData({...data, recommendations:e.target.value})} /></div>
        <button className="btn btn-primary">Submit Report</button>
      </form>
    </div>
  );
}
