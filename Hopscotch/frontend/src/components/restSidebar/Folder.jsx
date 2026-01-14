import { CircleQuestionMark, FolderDown, Plus } from 'lucide-react'
import { toast } from 'react-toastify';

const Folder = () => {
  return (
    <div className='text-xs'>
      <h3 className='border-b border-gray-700 px-2 py-2'>Personal Workspace &gt; Collections</h3>
      <input type="text" placeholder='Search' className='w-full outline-none px-2 py-2 border-b border-gray-700' />
      <div className='flex items-center justify-between px-2 py-2 border-b border-gray-700'>
        <div className='flex items-center gap-2'>
          <Plus size={16} />
          <h2>New</h2>
        </div>
        <div className='flex items-center gap-2'>
          <CircleQuestionMark size={16} />
          <FolderDown size={16} />
        </div>
      </div>
      <div className='flex flex-col items-center justify-center gap-2 text-xs'>
        <img src="https://hoppscotch.io/images/states/black/pack.svg" alt="boxImg" className='w-20 mt-4' />
        <h1>Collections are empty</h1>
        <h1 className='text-sm mt-2'>Import or create a collection</h1>
        <button className='flex items-center gap-2 w-28 py-[7px] mt-2 rounded text-sm font-medium justify-center bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer'
          onClick={() => toast.success("Button Clicked")}
        >
          <FolderDown size={16} />
          Import
        </button>
        <button className='flex items-center gap-2 w-28 py-[7px] mt-2 rounded text-sm font-medium justify-center bg-gray-800 hover:border hover:border-gray-500 hover:cursor-pointer'
          onClick={() => toast.success("Button Clicked")}
        >
          <Plus size={16} />
          Add new
        </button>
      </div>
    </div>
  )
}

export default Folder
