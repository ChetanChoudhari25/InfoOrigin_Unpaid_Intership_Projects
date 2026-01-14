import { Trash2, Plus } from 'lucide-react';

const Protocol = () => {
  return (
    <div>
      <div className='text-sm flex items-center justify-between px-3 py-1 border-b border-gray-700'>
        <h1>Protocols</h1>
        <div className='flex items-center gap-3'>
            <Trash2 size={16} />
            <Plus size={16} />
        </div>
      </div>
      <div className='text-xs flex items-center flex-col py-5 gap-2'>
        <img src="https://hoppscotch.io/images/states/black/add_category.svg" className='w-20' alt="" />
        <h1>Protocols are empty</h1>
      </div>
    </div>
  )
}

export default Protocol
