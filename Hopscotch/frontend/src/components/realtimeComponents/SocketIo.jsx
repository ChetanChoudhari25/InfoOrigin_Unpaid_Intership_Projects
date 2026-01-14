import { toast } from 'react-toastify';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import CommSocket from './CommSocket';
import Auth from './Auth';

const SocketIo = () => {
  const [contentSection, setContentSection] = useState("communication");

  return (
    <div className='w-full'>
      <div className='flex items-center gap-3 px-4 py-2'>
        <div className='flex items-center bg-gray-800 w-full gap-3 px-3 py-1 rounded'>
          <div className='flex items-center text-sm'>
            <h1>Client v4</h1>
            <ChevronDown size={16} />
          </div>
          <input type="text" placeholder='wss://echo-socketio.hoppscotch.io' className='flex-1 outline-none px-2 text-sm' />
          <input type="text" placeholder='/socket.io' className='flex-1 outline-none px-2 text-sm' />
        </div>
        <button className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
          onClick={() => toast.success("Button Clicked")}
        >Connect</button>
      </div>
      <div className='border-b border-gray-700 flex items-center px-4 py-1 text-sm'>
        <ul className='flex items-center gap-6 text-xs font-semibold text-gray-300'>
          <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "communication" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("communication") }}>Communication</li>
          <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "auth" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("auth") }}>Authorization</li>
        </ul>
      </div>
      {
                contentSection === "communication" && <CommSocket/>
            }
            {
                contentSection === "auth" && <Auth/>
            }
    </div>
  )
}

export default SocketIo
