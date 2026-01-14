import {CircleQuestionMark, Plus} from 'lucide-react';
import { toast } from 'react-toastify';

const Share = () => {
  return (
    <div className='text-xs'>
      <h3 className='border-b border-gray-700 px-2 py-2'>Personal Workspace &gt; Shared Requests</h3>
      <div className='flex items-center justify-between px-2 py-2 border-b border-gray-700'>
        <div className='flex items-center gap-2'>
          <Plus size={16} />
          <h2>New</h2>
        </div>
          <CircleQuestionMark size={16} />
      </div>
      <div className='flex flex-col justify-between items-center gap-3'>
        <img src="https://hoppscotch.io/images/states/black/add_files.svg" alt="doc" className='w-20 mt-4' />
        <h1>Login to view shared requests or create a new one</h1>
        <button className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
                        onClick={() => toast.success("Button Clicked")}
                        >Login</button>
      </div>
    </div>
  )
}

export default Share
