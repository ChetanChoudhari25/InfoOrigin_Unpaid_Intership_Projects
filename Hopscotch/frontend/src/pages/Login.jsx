import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      toast.success("Login successful");
      setError('');
      window.location.href = '/';
    } catch (err) {
      const msg = err.response?.data || "Login failed";
      setError(msg); // show in the form
      toast.error(msg);
    }
  };

  return (
    <div className='text-white flex flex-col items-center justify-center h-screen'>
      <h1 className='mb-4 text-2xl font-semibold'>Login</h1>

      {error && (
        <p className="text-red-500 text-sm mb-2">{error}</p>
      )}

      <form className='flex flex-col gap-3 w-80' onSubmit={handleLogin}>
        <input type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} className="p-2 rounded bg-white text-black"/>
        <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} className="p-2 rounded text-black bg-white"/>
        <button className='bg-[#6366f1] p-2 rounded hover:bg-[#4F46E5]'>Login</button>
      </form>
      <p className='mt-4 text-sm'>Don't have an account? <Link to="/signup" className='text-blue-400'>Sign up</Link></p>
    </div>
  );
}

export default Login;
