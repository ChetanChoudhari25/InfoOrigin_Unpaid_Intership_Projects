import { CircleQuestionMark, Trash2, MousePointerClick, WrapText, Copy, Play, Save } from 'lucide-react';
const Query = () => {
    return (
        <div className="flex flex-col">
            <div className='flex items-center justify-between px-3 py-2 border-b border-gray-700 text-gray-300'>
                <h1>Query</h1>
                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-2 text-[#6366f1]'>
                        <Play size={16} />
                        <h1>Request</h1>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Save size={16} />
                        <h1>Save</h1>
                    </div>
                    <div className='flex items-center gap-3'>
                        <CircleQuestionMark size={16} />
                        <Trash2 size={16} />
                        <WrapText size={16} className='text-[#6366f1]' />
                        <MousePointerClick size={16} />
                        <Copy size={16} />
                    </div>
                </div>
            </div>
            <div className='flex items-center gap-3 px-3 text-xs py-1'>
                <h1 className='text-gray-300'>1</h1>
                <input type="text" placeholder='Query' className='flex-1 outline-none' />
            </div>
        </div>
    )
}

export default Query
