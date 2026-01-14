import { toast } from 'react-toastify';

const Ssl = () => {
  return (
    <div className='px-3 py-4'>
      <div className="flex gap-2 rounded">
                <input type="text" className="outline-none bg-gray-800  flex-1 rounded px-2 text-sm py-1" placeholder='https://express-eventsource.herokuapp.com/events' />
                <div className="flex items-center flex-1 gap-2 bg-gray-800 rounded px-2 py-1">
                    <h1 className="text-sm">Event type</h1>
                    <input type="text" className="outline-none flex-1 rounded px-2 text-sm" placeholder='data' />
                </div>
                <button className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
                    onClick={() => toast.success("Button Clicked")}
                >Start</button>
            </div>
    </div>
  )
}

export default Ssl
