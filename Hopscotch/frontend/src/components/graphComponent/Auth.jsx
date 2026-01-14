import {  CircleQuestionMark, Trash, ExternalLink } from 'lucide-react'

const Auth = () => {
  return (
    <div className='flex flex-col h-full'>
            <div className='flex items-center justify-between px-3 py-2 border-b-1 border-gray-700'>
                <div className='flex items-center gap-2 text-xs'>
                    <h2>Authorization Type</h2>
                    <select name="" id="">
                        <option value="">Inherit</option>
                    </select>
                </div>
                <div className='flex items-center gap-3 text-xs'>
                    <label className='flex items-center gap-1 cursor-pointer'>
                        <input type="checkbox" name="myCheckbox" className='accent-[#6366f1] w-4 h-4' /> Enabled
                    </label>
                    < CircleQuestionMark size={16} />
                    <Trash size={16} />
                </div>
            </div>
            <div className='flex text-xs flex-1'>
                <h3 className='flex-2 border-r border-gray-700 p-3'>Please save this request in any collection to inherit the authorization</h3>
                <div className='flex flex-col flex-1 p-3 gap-2'>
                    <h3>The authorization header will be automatically generated when you send the request.</h3>
                    <div className='flex items-center gap-2 text-[#6366f1] font-semibold'>
                        <h3>Learn how</h3>
                        <ExternalLink size={16}/>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Auth
