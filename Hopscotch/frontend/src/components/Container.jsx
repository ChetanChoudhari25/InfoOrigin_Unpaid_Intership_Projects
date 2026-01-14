import {React, useState} from 'react'
import { Link2, Globe, Settings } from 'lucide-react';
import { SiGraphql } from "react-icons/si";
import Rest from './Rest';
import GraphQL from './GraphQL';
import Realtime from './Realtime';
import SettingsPage from './SettingsPage';
const Container = ({showSidebar, storageType}) => {
    const [leftTool, setleftTool] = useState("REST");

    return (
        <div className='text-white flex h-163 relative'>
            <div className='border-r border-gray-700 h-163 w-[4.75rem]'>
                <ul className='flex flex-col items-center text-xs'>
                    <li className={`flex flex-col items-center gap-2 w-full py-4 cursor-pointer hover:bg-gray-800 ${leftTool === "REST" ? 'bg-gray-900 border-l-3 border-[#4F46E5]' : ''}`} onClick={()=> setleftTool("REST")}><Link2 size={16} />REST</li>
                    <li className={`flex flex-col items-center gap-2 w-full py-4 cursor-pointer hover:bg-gray-800 ${leftTool === "GraphQL" ? 'bg-gray-900 border-l-3 border-[#4F46E5]' : ''}`} onClick={()=> setleftTool("GraphQL")}><SiGraphql size={16} />GraphQL</li>
                    <li className={`flex flex-col items-center gap-2 w-full py-4 cursor-pointer hover:bg-gray-800 ${leftTool === "Realtime" ? 'bg-gray-900 border-l-3 border-[#4F46E5]' : ''}`} onClick={()=> setleftTool("Realtime")}><Globe size={16} />Realtime</li>
                    <li className={`flex flex-col items-center gap-2 w-full py-4 cursor-pointer hover:bg-gray-800 ${leftTool === "SettingsPage" ? 'bg-gray-900 border-l-3 border-[#4F46E5]' : ''}`} onClick={()=> setleftTool("SettingsPage")}><Settings size={16} />Settings</li>
                </ul>
            </div>
            <div className='h-163 w-[calc(100%-4.75rem)] overflow-auto'>
                {
                    leftTool === "REST" && <Rest showSidebar={showSidebar} storageType={storageType} />
                }
                {
                    leftTool === "GraphQL" && <GraphQL showSidebar={showSidebar} />
                }
                {
                    leftTool === "Realtime" && <Realtime/>
                }
                {
                    leftTool === "SettingsPage" && <SettingsPage/>
                }
            </div>
        </div>
    )
}

export default Container
