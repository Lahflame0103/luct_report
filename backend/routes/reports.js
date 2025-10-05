const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

// simple middleware
function auth(req,res,next){
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({msg:'No token'});
  const token = authHeader.split(' ')[1];
  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.user = data;
    next();
  } catch(err){ return res.status(401).json({msg:'Invalid token'}); }
}

// Create report
router.post('/', auth, async (req,res)=>{
  try {
    const body = req.body;
    // expected fields from assignment
    const fields = [
      'faculty_name','class_name','week_of_reporting','date_of_lecture','course_name','course_code',
      'lecturer_name','actual_present','total_registered','venue','scheduled_time','topic','learning_outcomes','recommendations'
    ];
    const values = fields.map(f => body[f] || null);
    const placeholders = fields.map(_=>'?').join(',');
    const [result] = await pool.query(
      'INSERT INTO reports ('+fields.join(',')+') VALUES ('+placeholders+')',
      values
    );
    res.json({id: result.insertId, msg:'Report submitted'});
  } catch(err){ console.error(err); res.status(500).json({msg:'Server error'}); }
});

// Get reports (with optional search)
router.get('/', auth, async (req,res)=>{
  try {
    const q = req.query.q;
    let sql = 'SELECT * FROM reports ORDER BY id DESC LIMIT 500';
    let params = [];
    if (q){
      sql = 'SELECT * FROM reports WHERE faculty_name LIKE ? OR class_name LIKE ? OR course_name LIKE ? ORDER BY id DESC LIMIT 500';
      params = ['%'+q+'%','%'+q+'%','%'+q+'%'];
    }
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch(err){ console.error(err); res.status(500).json({msg:'Server error'}); }
});

module.exports = router;
