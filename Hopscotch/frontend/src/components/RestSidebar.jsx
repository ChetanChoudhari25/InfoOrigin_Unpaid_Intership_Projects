import React, { useState } from 'react'
import { Folder, Layers, Clock, Share2, Code } from 'lucide-react';
import FolderSidebar from './restSidebar/Folder';
import EnvironmentSidebar from './restSidebar/Environment';
import HistorySidebar from './restSidebar/History';
import ShareSidebar from './restSidebar/Share';
import CodeSidebar from './restSidebar/Code';
import Tooltip from './ToolTip';

const RestSidebar = ({ refreshTrigger, setApiUrl, storageType }) => {
    const [sideBarOption, setSideBarOption] = useState("1");
  return (
    <div className="h-full">
        <div className='flex h-full'>
            <div className='border-r border-gray-700'>
                <ul className='flex flex-col gap-5 p-3 text-gray-400'>
                    <Tooltip text="Collections" position='right'><li className={`${sideBarOption === "1" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("1")}><Folder size={16} /></li></Tooltip>
                    <Tooltip text="Environments" position='right'><li className={`${sideBarOption === "2" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("2")}><Layers size={16} /></li></Tooltip>
                    <Tooltip text="History" position='right'><li className={`${sideBarOption === "3" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("3")}><Clock size={16} /></li></Tooltip>
                    <Tooltip text="Shared Request" position='right'><li className={`${sideBarOption === "4" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("4")}><Share2 size={16} /></li></Tooltip>
                    <Tooltip text="Generate Code" position='right'><li className={`${sideBarOption === "5" ? 'text-[#6366f1]' : 'hover:text-white hover:cursor-pointer'}`} onClick={()=>setSideBarOption("5")}><Code size={16} /></li></Tooltip>
                </ul>
            </div>
            <div className='w-full'>
                {
                    sideBarOption === "1" && <FolderSidebar/>
                }
                {
                    sideBarOption === "2" && <EnvironmentSidebar/>
                }
                {
                    sideBarOption === "3" && <HistorySidebar refreshTrigger={refreshTrigger} setApiUrl={setApiUrl} storageType={storageType} />
                }
                {
                    sideBarOption === "4" && <ShareSidebar/>
                }
                {
                    sideBarOption === "5" && <CodeSidebar/>
                }
            </div>
        </div>
    </div>
  )
}

export default RestSidebar
