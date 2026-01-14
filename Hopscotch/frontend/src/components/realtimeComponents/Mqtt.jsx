import { toast } from "react-toastify";

const Mqtt = () => {
  return (
    <div className='w-full flex flex-col'>
      <div className="flex gap-2 rounded px-4 py-2">
        <input type="text" className="outline-none bg-gray-800  flex-1 rounded px-2 text-sm py-1" placeholder='wss://test.mosquitto.org:8081' />
        <div className="flex items-center flex-1 gap-2 bg-gray-800 rounded px-2 py-1">
          <h1 className="text-sm">Client ID</h1>
          <input type="text" className="outline-none flex-1 rounded px-2 text-sm" placeholder='hoppscotch' />
        </div>
        <button className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
          onClick={() => toast.success("Button Clicked")}
        >Connect</button>
      </div>
      <div className='flex items-center justify-between py-2 px-3 text-sm border-b border-gray-700 text-gray-400'>
        <h1>Connecting Config</h1>
        <label className='flex items-center gap-1 cursor-pointer'>
          <input type="checkbox" name="myCheckbox" className='accent-[#6366f1] w-4 h-4' /> Clear Session
        </label>
      </div>
      <div className='flex'>
        <div className='w-full flex flex-col border-r border-gray-700 flex-2/3'>
          <input type="text" className='border-b border-gray-700 text-sm py-1 px-2 outline-none' placeholder='Username' />
          <input type="text" className='border-b border-gray-700 text-sm py-1 px-2 outline-none' placeholder='Password' />
          <div className='border-b border-gray-700 text-sm flex items-center text-gray-400 py-1 px-2 gap-4'>
            <h1>Keep Alive</h1>
            <input type="text" className='placeholder-white outline-none' placeholder='60' />
          </div>
        </div>
        <div className='w-full flex flex-col'>
          <input type="text" className='border-b border-gray-700 text-sm py-1 px-2 outline-none' placeholder='Last-Will Topic' />
          <input type="text" className='border-b border-gray-700 text-sm py-1 px-2 outline-none' placeholder='Last-Will Message' />
          <div className='border-b border-gray-700 text-sm flex items-center justify-between text-gray-400 py-1 px-2 gap-2'>
            <div className='flex items-center gap-4'>
              <h1>Last-Will QoS</h1>
              <select name="" id="" className='text-white'>
                <option value="">0</option>
              </select>
            </div>
           <label className='flex items-center gap-1 cursor-pointer'>
          <input type="checkbox" name="myCheckbox" className='accent-[#6366f1] w-4 h-4' />Last-Will Retain
        </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Mqtt
