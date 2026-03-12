import React from 'react'
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import api from '../api/api.js';

const Register = () => {
const Navigate = useNavigate();
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

const HandleRegister = async () => {
  await api.post('/auth/register',{
    name,
    email,
    password

  });

  alert('Registration successful!');
  Navigate('/Login');
}


  return (
    <div className='container'>

        <h2>Register</h2>
        <input type="name" placeholder='name' onChange={(e)=>setName(e.target.value)}/>
        <input type="email"  placeholder='email' onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password"  placeholder='password' onChange={(e)=>setPassword(e.target.value)}/>
        <button onClick={HandleRegister}>Register</button>
    </div>
  )
} 
export default Register