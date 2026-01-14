import { Folder, BookOpen, Clock, Box } from 'lucide-react';
import { useState } from 'react';
import FolderSidebar from './restSidebar/Folder';
import History from './restSidebar/History';
import Schema from './graphComponent/Schema';
import Document from './graphComponent/Document';

const GraphSidebar = () => {
  const [sideBarOption, setSideBarOption] = useState("1");
  return (
    <div className="h-full">
        <div className='flex h-full'>
            <div className='border-r border-gray-700'>
                <ul className='flex flex-col gap-5 p-3 text-gray-400'>
                    <li className={`${sideBarOption === "1" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("1")}><BookOpen size={16} /></li>
                    <li className={`${sideBarOption === "2" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("2")}><Box size={16} /></li>
                    <li className={`${sideBarOption === "3" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("3")}><Folder size={16} /></li>
                    <li className={`${sideBarOption === "4" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("4")}><Clock size={16} /></li>
                </ul>
            </div>
            <div className='w-full'>
                {
                    sideBarOption === "1" && <Document/>
                }
                {
                    sideBarOption === "2" && <Schema/>
                }
                {
                    sideBarOption === "3" && <FolderSidebar/>
                }
                {
                    sideBarOption === "4" && <History/>
                }
            </div>
        </div>
    </div>
  )
}

export default GraphSidebar
