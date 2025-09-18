import { useNavigate } from 'react-router-dom';
import API from "../api"; 
import React, { useState, useEffect } from "react";



export default function Login(){
const [form,setForm]=useState({email:'',password:''});
const nav = useNavigate();
const submit = async e=>{
e.preventDefault();
try{
const res = await API.post('/api/auth/login', form);
localStorage.setItem('token', res.data.token);
nav('/dashboard');
}catch(err){ 
  console.error("Login error:", err); // ✅ log full error
  alert(err.response?.data?.msg || "Something went wrong");
}
 }

return (
<form onSubmit={submit}>
<h2>Login</h2>
<input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
<input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
<button type="submit">Login</button>
</form>
)
}