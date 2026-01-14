import { RefreshCw, ExternalLink, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const Body = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [contentType, setContentType] = useState("None");
    return (
        <div>
            <div className='flex items-center gap-4 text-xs px-3 py-1 border-b-1 border-gray-700'>
                <h2>Content Type</h2>
                <div className='relative flex items-center gap-1'>
                    <h1 className='text-gray-400 cursor-pointer font-semibold hover:text-white' onClick={()=>setShowDropdown(!showDropdown)}>{contentType
                        }</h1><ChevronDown size={16} />
                    {
                        showDropdown && <div className="absolute top-8 -start-20 z-50 bg-black border border-gray-700 rounded shadow-md py-1 max-h-64 overflow-y-auto px-3 text-gray-300 w-60">
                        <ul className='border-b border-gray-800 py-2 flex flex-col gap-1'>
                            <li className='cursor-pointer' onClick={()=>{setContentType("None"),setShowDropdown(!showDropdown)}}>None</li>
                        </ul>
                        <h1 className='mt-2 text-gray-400'>Text</h1>
                        <ul className='border-b border-gray-800 py-2 flex flex-col gap-1'>
                            <li className='cursor-pointer' onClick={()=>{setContentType("application"),setShowDropdown(!showDropdown)}}>application</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("application/Id+json"),setShowDropdown(!showDropdown)}}>application/Id+json</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("application/hal+json"),setShowDropdown(!showDropdown)}}>application/hal+json</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("application/vnd.api+json"),setShowDropdown(!showDropdown)}}>application/vnd.api+json</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("application/xml"),setShowDropdown(!showDropdown)}}>application/xml</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("text/xml"),setShowDropdown(!showDropdown)}}>text/xml</li>
                        </ul>
                        <h1 className='mt-2 text-gray-400'>Structured</h1>
                        <ul className='border-b border-gray-800 py-2 flex flex-col gap-1'>
                            <li className='cursor-pointer' onClick={()=>{setContentType("application/x-www-form-urlencoded"),setShowDropdown(!showDropdown)}}>application/x-www-form-urlencoded</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("multipart/form-data"),setShowDropdown(!showDropdown)}}>multipart/form-data</li>
                        </ul>
                        <h1 className='mt-2 text-gray-400'>Others</h1>
                        <ul className='py-2 flex flex-col gap-1'>
                            <li className='cursor-pointer' onClick={()=>{setContentType("text/html"),setShowDropdown(!showDropdown)}}>text/html</li>
                            <li className='cursor-pointer' onClick={()=>{setContentType("text/plain"),setShowDropdown(!showDropdown)}}>text/plain</li>
                        </ul>
                    </div>
                    }
                    
                </div>

                <div className='flex items-center gap-1 bg-gray-700 rounded px-2 py-[2px]'>
                    <RefreshCw size={15} />
                    <h3>Override</h3>
                </div>
            </div>
            <div className='flex flex-col items-center justify-center gap-2'>
                <img src="https://hoppscotch.io/images/states/black/upload_single_file.svg" alt="document_img"
                    className='mt-3'
                />
                <h3 className='text-xs'>This request does not have a body</h3>
                <div className='text-sm flex items-center gap-2 border px-2 py-1 rounded'>
                    Documentation
                    <ExternalLink size={16} />
                </div>
            </div>
        </div>
    )
}

export default Body
