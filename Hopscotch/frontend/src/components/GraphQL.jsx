import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { useState } from 'react'
import { Plus } from 'lucide-react';
import { toast } from 'react-toastify';
import Query from "./graphComponent/Query";
import Variable from "./graphComponent/Variable";
import Header from "./graphComponent/HeaderGraph";
import Auth from "./graphComponent/Auth";
import BottomPart from "./BottomPart";
import GraphSidebar from "./GraphSidebar";

const GraphQL = ({ showSidebar }) => {
  const [contentSection, setContentSection] = useState("query");
  return (
    <div className='flex w-full h-full'>
      <PanelGroup direction="horizontal">
        <Panel defaultSize={65} minSize={65} maxSize={75}>
          {/* left content */}
          <PanelGroup direction="vertical" className="border-r border-gray-700">
            {/* top content */}
            <Panel defaultSize={70} maxSize={70} minSize={50}>
              <div className="w-full h-full text-sm flex flex-col">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between gap-4 px-4 py-2">
                    <input type="text" className="flex-1 bg-gray-800 rounded outline-none px-2 py-1" placeholder="https://echo.hoppscotch.io/graphql" />
                    <button className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
                      onClick={() => toast.success("Button Clicked")}
                    >Connect</button>
                  </div>
                  <div className="border-y border-gray-700 flex items-center px-3 py-2 gap-3">
                    <h1>Untitled</h1>
                    <Plus size={16} />
                  </div>
                  <div className="flex items-center px-2 border-b-1 border-gray-700 box-border h-[2rem]">
                    <ul className="flex items-center gap-5 text-xs font-semibold text-gray-300">
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "query" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("query") }}>Query</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "variables" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("variables") }}>Variables</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "headers" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("headers") }}>Headers</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "auth" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("auth") }}>Authorization</li>
                    </ul>
                  </div>

                </div>
                <div className="overflow-auto flex-1 border-b border-gray-700">
                {
                  contentSection === "query" && <Query/>
                }
                {
                  contentSection === "variables" && <Variable/>
                }
                {
                  contentSection === "headers" && <Header/>
                }
                {
                  contentSection === "auth" && <Auth/>
                }
                </div>
              </div>
            </Panel>
            <PanelResizeHandle className="h-[3px] bg-transparent hover:bg-[#4F46E5] cursor-row-resize" />
            {/* bottom content */}
            <Panel defaultSize={30} maxSize={50} minSize={30}>
              <BottomPart/>
            </Panel>
          </PanelGroup>
        </Panel>
        <PanelResizeHandle className="w-[3px] bg-transparent hover:bg-[#4F46E5] cursor-col-resize" />
        {/* right content - sidebar */}
        {showSidebar &&
          <Panel defaultSize={35} maxSize={35} minSize={25}>
            <GraphSidebar/>
          </Panel>
        }
      </PanelGroup>
    </div>
  )
}

export default GraphQL
