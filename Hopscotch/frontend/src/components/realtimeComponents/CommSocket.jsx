import { CircleQuestionMark, Trash2, Send, MousePointerClick, WrapText, FilePlus, WifiHigh } from 'lucide-react';

const CommSocket = () => {
    return (
        <div>
            <div className='flex items-center gap-1 px-2 text-sm py-1 border-b border-gray-700'>
                <WifiHigh size={20} strokeWidth={2.5} className='text-[#6366f1] rotate-45' />
                <h1>Event/Topic Name</h1>
            </div>
            <div className='flex items-center justify-between px-3 py-2 border-b border-gray-700 text-gray-300 text-xs'>
                <div className='flex items-center gap-2'>
                    <h1>Message</h1>
                    <select name="" id="" >
                        <option value="">JSON</option>
                    </select>
                </div>
                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-2 text-[#6366f1]'>
                        <Send size={16} />
                        <h1>Send</h1>
                    </div>
                    <label className='flex items-center gap-1 cursor-pointer'>
                        <input type="checkbox" name="myCheckbox" className='accent-[#6366f1] w-4 h-4' /> Clear input
                    </label>
                    <div className='flex items-center gap-3'>
                        <CircleQuestionMark size={16} />
                        <Trash2 size={16} />
                        <WrapText size={16} className='text-[#6366f1]' />
                        <MousePointerClick size={16} />
                        <FilePlus size={16} />
                    </div>
                </div>
            </div>
            <div className='flex items-center gap-3 px-3 text-xs py-1'>
                <h1 className='text-gray-300'>1</h1>
                <input type="text" placeholder='Message' className='flex-1 outline-none' />
            </div>
        </div>
    )
}

export default CommSocket
