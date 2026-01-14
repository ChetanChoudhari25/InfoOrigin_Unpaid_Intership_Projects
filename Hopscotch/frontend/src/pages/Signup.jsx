import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/auth/signup', { name, email, password });
      toast.success("Signup successful");
      navigate('/login');
    } catch (err) {
      toast.error("Signup error");
    }
  };

  return (
    <div className='text-white flex flex-col items-center justify-center h-screen'>
      <h1 className='mb-4 text-2xl font-semibold'>Sign Up</h1>
      <form className='flex flex-col gap-3 w-80' onSubmit={handleSignup}>
        <input type="text" placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)} className="p-2 rounded text-black bg-white"/>
        <input type="email" placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} className="p-2 rounded text-black bg-white"/>
        <input type="password" placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} className="p-2 rounded text-black bg-white"/>
        <button className='bg-[#6366f1] p-2 rounded hover:bg-[#4F46E5]'>Sign Up</button>
      </form>
      <p className='mt-4 text-sm'>Already have an account? <Link to="/login" className='text-blue-400'>Login</Link></p>
    </div>
  );
}

export default Signup;
