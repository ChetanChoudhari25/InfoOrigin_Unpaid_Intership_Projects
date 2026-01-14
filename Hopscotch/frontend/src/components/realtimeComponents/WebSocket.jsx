import { useState } from 'react';
import { toast } from 'react-toastify';
import Communication from './Communication';
import Protocol from './Protocol';

const WebSocket = () => {
    const [contentSection, setContentSection] = useState("communication");

    return (
        <div>
            <div className="w-full flex border-b border-gray-700 py-3 px-4 gap-2">
                <input type="text" className="outline-none flex-1 px-2 bg-gray-800 rounded" placeholder='wss://echo-websocket.hoppscotch.io' />
                <button className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
                    onClick={() => toast.success("Button Clicked")}
                >Connect</button>
            </div>
            <div className='border-b border-gray-700 flex items-center px-4 py-1 text-sm'>
                <ul className='flex items-center gap-6 text-xs font-semibold text-gray-300'>
                    <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "communication" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("communication") }}>Communication</li>
                    <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "protocol" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("protocol") }}>Protocols</li>
                </ul>
            </div>
            {
                contentSection === "communication" && <Communication/>
            }
            {
                contentSection === "protocol" && <Protocol/>
            }
        </div>
    )
}

export default WebSocket
