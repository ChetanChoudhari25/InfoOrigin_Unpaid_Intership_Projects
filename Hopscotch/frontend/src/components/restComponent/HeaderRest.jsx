import { Plus, SquarePen, Trash2, CircleQuestionMark, CircleCheckBig, Trash } from 'lucide-react'

const Header = () => {
  return (
    <div>
      <div className='flex items-center justify-between px-2 text-xs border-b-1 border-gray-600 py-2'>
                <div>
                    Header List
                </div>
                <div className='flex items-center gap-3'>
                    <CircleQuestionMark size={16} />
                    <Trash2 size={16} />
                    <SquarePen size={16} />
                    <Plus size={16} />
                </div>
            </div>
            <div class="flex items-center bg-black text-gray-300 px-2  gap-2 w-full border-b-1 border-gray-700">
                <div className='w-[1rem]'></div>
                <input
                    type="text"
                    placeholder="Key"
                    className="bg-transparent border-x-1 border-gray-700 outline-none flex-1 text-sm placeholder-gray-500 py-1 pl-2"
                />
                <input
                    type="text"
                    placeholder="Value"
                    className="bg-transparent border-r-1 border-gray-700 outline-none flex-1 text-sm placeholder-gray-500 py-1"
                />
                <input
                    type="text"
                    placeholder="Description"
                    className="bg-transparent border-r-1 border-gray-700 outline-none flex-1 text-sm placeholder-gray-500 py-1"
                />
                <div className='flex items-center gap-3'>
                    <CircleCheckBig size={16} className='text-green-500' />
                    <Trash size={16} className='text-red-500' />
                </div>

            </div>
    </div>
  )
}

export default Header
