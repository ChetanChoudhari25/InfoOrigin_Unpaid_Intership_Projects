import { CircleQuestionMark, Trash2, WrapText, Sparkles } from 'lucide-react';

const PostRequest = () => {
  return (
    <div className='flex flex-col h-full'>
            <div className='flex items-center justify-between px-3 py-2 border-b-1 border-gray-700'>
                    <h2 className='text-xs'>JavaScript Code</h2>
                <div className='flex items-center gap-3 text-xs'>
                   <CircleQuestionMark size={16} />
                   <Trash2 size={16} />
                   <WrapText size={16} />
                   <Sparkles size={16} />
                </div>
            </div>
            <div className='flex text-xs flex-1'>
                <h1 className='p-3 border-r border-gray-700'>1</h1>
                <h3 className='flex-2 border-r border-gray-700 p-3'>JavaScript Code</h3>
                <div className='flex flex-col flex-1 p-3 gap-2'>
                    <h3>Post-request scripts are written in JavaScript, and are run after the response is received.</h3>
                    <h2>Read documentation</h2>
                    <div className='flex flex-col gap-3 mt-2'>
                        <h2>Snippets</h2>
                        <ul className='flex flex-col gap-2 text-blue-700'>
                            <li>Environment: Set an environment variable</li>
                            <li>Response: Status code is 200</li>
                            <li>Response: Assert property from body</li>
                            <li>Status code: Status code is 2xx</li>
                            <li>Status code: Status code is 3xx</li>
                            <li>Status code: Status code is 4xx</li>
                            <li>Status code: Status code is 5xx</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default PostRequest
