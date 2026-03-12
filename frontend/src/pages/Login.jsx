import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../api/api.js';



const Login = () => {


  const Navigate = useNavigate();

  const [email, setEmail] = useState();
  const [password,setPassword] = useState();

  const handleLogin = async () =>{
    
    const res = await api.post('/auth/login',{
      email,
      password
    });

    localStorage.setItem('token',res.data.token);

    Navigate('/profile');
  }
  return (
    <div className='container'>
      <input  placeholder='email' onChange={(e)=>setEmail(e.target.value)} />
      <input placeholder='password' onChange={(e)=>setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login