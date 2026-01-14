import { useState } from "react";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Unplug, SatelliteDish, ArrowRightLeft, Satellite } from 'lucide-react';
import WebSocket from "./realtimeComponents/WebSocket";
import Sse from "./realtimeComponents/Sse";
import BottomPart from "./BottomPart";
import SocketIo from "./realtimeComponents/SocketIo";
import Mqtt from "./realtimeComponents/Mqtt";

const Realtime = () => {
  const [contentSection, setContentSection] = useState("webSocket");

  return (
    <div className='flex w-full h-full'>
      <PanelGroup direction="vertical">
        <Panel defaultSize={70} minSize={50} maxSize={70} className="border-b border-gray-700" >
          <div className="w-full h-full">
            <div className="border-b border-gray-700 flex items-center px-4 py-1 text-sm">
              <ul className="flex items-center gap-6 text-xs font-semibold text-gray-300">
                <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "webSocket" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("webSocket") }}><Unplug size={16} />WebSocket</li>
                <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "sse" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("sse") }}><SatelliteDish size={16} />SSE</li>
                <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "socketIo" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("socketIo") }}><ArrowRightLeft size={16} className="rotate-135 border rounded-full p-[1px]" />Socket.IO</li>
                <li className={`hover:text-white hover:cursor-pointer py-1 flex gap-2 ${contentSection === "mqtt" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("mqtt") }}><Satellite size={16} />MQTT</li>
              </ul>
            </div>
            {
                contentSection === "webSocket" && <WebSocket/>
            }
            {
              contentSection === "sse" && <Sse/>
            }
            {
              contentSection === "socketIo" && <SocketIo/>
            }
            {
              contentSection === "mqtt" && <Mqtt/>
            }
          </div>
        </Panel>
        <PanelResizeHandle className="h-[3px] bg-transparent hover:bg-[#4F46E5] cursor-row-resize" />
        <Panel defaultSize={30} minSize={30} maxSize={50} >
            <BottomPart/>
        </Panel>
      </PanelGroup>
    </div>
  )
}

export default Realtime
