import { CircleQuestionMark, Trash, ExternalLink } from 'lucide-react'

const Auth = () => {
    return (
        <div>
            <div className='flex items-center justify-between px-3 py-2 border-b-1 border-gray-700'>
                <div className='flex items-center gap-2 text-xs'>
                    <h2>Authorization Type</h2>
                    <select name="" id="">
                        <option value="">None</option>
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
            <div className='flex flex-col items-center pt-5 gap-2 text-gray-400'>
                <img src="https://hoppscotch.io/images/states/black/login.svg" className='w-20' alt="" />
                <h1 className='text-xs'>This SocketIO connections does not any authentication.</h1>
                <div className='text-xs flex items-center gap-2 border px-2 py-1 rounded cursor-pointer hover:text-white'>
                    Documentation
                    <ExternalLink size={16} />
                </div>
            </div>

        </div>
    )
}

export default Auth
