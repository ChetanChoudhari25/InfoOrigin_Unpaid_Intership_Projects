import { useState } from 'react'
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Plus, Layers, ChevronUp, Eye, X, Save, Check, FileCode, RotateCcw, CodeXml, Delete, Share2, FolderPlus } from 'lucide-react';
import { toast } from 'react-toastify';
import Parameter from './restComponent/Parameter';
import Body from './restComponent/Body';
import HeaderRest from './restComponent/HeaderRest';
import Auth from './restComponent/Auth';
import PreRequest from './restComponent/PreRequest';
import PostRequest from './restComponent/PostRequest';
import Variables from './restComponent/Variables';
import BottomPart from './BottomPart';
import RestSidebar from './RestSidebar';
import Tooltip from './ToolTip';
import { useNavigate } from 'react-router-dom';
// Import the local storage API functions
import { addHistory as addLocalHistory } from '../utils/localStorageApi';

const Rest = ({ showSidebar, storageType }) => {
  const navigate = useNavigate();

  const [authType, setAuthType] = useState("None");
  const [authData, setAuthData] = useState({});

  const [params, setParams] = useState([
    { key: '', value: '' }
  ]);

  const [contentSection, setContentSection] = useState("parameter");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSendDropdown, setShowSendDropdown] = useState(false);
  const [showSaveDropdown, setShowSaveDropdown] = useState(false);
  const [showEnvironment, setShowEnvironment] = useState(false);

  const [apiUrl, setApiUrl] = useState('');
  const [apiResponse, setApiResponse] = useState('');
  const [status, setStatus] = useState('');

  const [requests, setRequests] = useState([
    { method: 'GET', title: 'Untitled' }
  ]);
  const [activeRequestIndex, setActiveRequestIndex] = useState(0);

  const [method, setMethod] = useState("GET");

  const methods = [
    { name: "GET", color: "text-green-500" },
    { name: "POST", color: "text-yellow-400" },
    { name: "PUT", color: "text-cyan-400" },
    { name: "PATCH", color: "text-purple-400" },
    { name: "DELETE", color: "text-red-500" },
    { name: "HEAD", color: "text-emerald-400" },
    { name: "OPTIONS", color: "text-blue-500" },
    { name: "CONNECT", color: "text-gray-500" },
    { name: "TRACE", color: "text-gray-500" },
    { name: "CUSTOM", color: "text-gray-500" },
  ];

  const addHistory = async () => {
    if (!method || !apiUrl) {
      toast.error("Please enter the URL");
      return;
    }

    const token = localStorage.getItem('token');
    // Conditional logic for storing history
    if (storageType === 'json') {
      addLocalHistory({ method, apiUrl });
      toast.success("Request sent and saved to local history");
    } else if (storageType === 'db') {
      if (!token) {
        toast.error("You must login first");
        // navigate('/login'); // Uncomment this if you want to redirect
        return;
      }
    }

    try {
      // Build fetch options
      let options = {
        method,
        headers: {
          'Authorization': `Bearer ${token}`
        }
      };

      // If POST or PUT, prepare JSON body from params
      if (method === "POST" || method === "PUT") {
        const bodyObj = {};
        params.forEach(p => {
          if (p.key && p.value) {
            bodyObj[p.key] = p.value;
          }
        });
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(bodyObj);
      }

      // ⚠ Insert AUTH logic before calling fetch:
      if (authType === 'Basic Auth') {
        const encoded = btoa(`${authData.username || ''}:${authData.password || ''}`);
        options.headers['Authorization'] = `Basic ${encoded}`;
      }
      if (authType === 'OAuth 2.0') {
        if (authData.token) {
          options.headers['Authorization'] = `Bearer ${authData.token}`;
        }
      }
      console.log(authData)

      // Call the API
      const res = await fetch(apiUrl, options);

      const contentType = res.headers.get("content-type");
      let data;

      if (!res.ok) {
        // API returned error status
        setStatus(`${res.status} ${res.statusText}`);
        setApiResponse(`Error: ${res.status} ${res.statusText}\nInvalid or non-existent API endpoint.`);
      } else if (contentType && contentType.includes("application/json")) {
        data = await res.json();
        setApiResponse(data);
        setStatus(`${res.status} ${res.statusText}`);
      } else {
        data = await res.text();
        setApiResponse(data);
        setStatus(`${res.status} ${res.statusText}`);
      }

      // Save to history only if valid response from apiUrl
      if (res.ok) {
        // Save history route is protected, so also include token
        await fetch('http://localhost:3000/add-history', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ request: method, api_link: apiUrl }),
        });

        toast.success("Request sent and saved to history");
      }

    } catch (err) {
      setStatus("Error");
      setApiResponse(`Network Error or Invalid API.\n${err.message}`);
      toast.error("Error: " + err.message);
    }
  };




  return (
    // REST Section
    <div className="flex w-full h-full">
      <PanelGroup direction="horizontal">
        <Panel defaultSize={65} minSize={65} maxSize={75}>
          {/* Left Content */}
          <div className={`flex border-r border-gray-700 flex-col w-full h-full`}>
            <PanelGroup direction="vertical">
              <Panel defaultSize={70} maxSize={70} minSize={50}>
                {/* Top Part */}
                <div className='flex flex-col h-full w-full border-b border-gray-700'>
                  <div className='flex items-center justify-between px-4 py-2 border-b-1 border-gray-700'>
                    <div className='flex items-center gap-4'>
                      {requests.map((req, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer group
    ${idx === activeRequestIndex ? 'border-t-3 border-[#4F46E5] bg-gray-800' : 'hover:bg-gray-800'}
  `}
                        >
                          <div
                            className='flex items-center gap-2'
                            onClick={() => {
                              setActiveRequestIndex(idx);
                              setMethod(req.method);
                            }}
                          >
                            <h1 className={`text-xs font-semibold ${methods.find(m => m.name === req.method)?.color}`}>{req.method}</h1>
                            <h2 className='text-sm'>{req.title}</h2>
                          </div>

                          <X
                            size={14}
                            className='text-gray-400 ml-1 hover:text-red-500 hidden group-hover:inline'
                            onClick={(e) => {
                              e.stopPropagation();
                              const updated = [...requests];
                              updated.splice(idx, 1);

                              if (updated.length === 0) {
                                setRequests([{ method: 'GET', title: 'Untitled' }]);
                                setActiveRequestIndex(0);
                                setMethod('GET');
                              }

                              if (idx === activeRequestIndex && updated.length > 0) {
                                setActiveRequestIndex(Math.max(0, idx - 1));
                                setMethod(updated[Math.max(0, idx - 1)].method);
                              } else if (idx < activeRequestIndex) {
                                setActiveRequestIndex(activeRequestIndex - 1);
                              }

                              setRequests(updated);
                            }}
                          />
                        </div>


                      ))}


                      <Plus
                        size={16}
                        className='cursor-pointer hover:text-[#4F46E5]'
                        onClick={() => {
                          const newReq = { method: 'GET', title: 'Untitled' };
                          setRequests([...requests, newReq]);
                          setActiveRequestIndex(requests.length); // Focus on new one
                          setMethod('GET');
                        }}
                      />
                    </div>

                    <div className='flex items-center gap-4'>
                      <div className='relative'>
                        <Tooltip text="Select environment" position='bottom'>
                          <div className='flex items-center text-gray-400 hover:text-white gap-2 cursor-pointer' onClick={() => { setShowEnvironment(!showEnvironment) }}>
                            <Layers size={16} />
                            <h3 className='text-xs font-semibold'>Select environment</h3>
                            <ChevronUp size={16} className='rotate-180' />
                          </div>
                        </Tooltip>
                        {
                          showEnvironment &&
                          <div className="absolute top-8 -start-55 z-50 bg-black border border-gray-700 rounded shadow-md flex flex-col text-gray-300 px-4 py-3 gap-3 w-100 text-sm">
                            <input type="text" className='border border-gray-700 outline-none rounded px-2 py-1' placeholder='Search' />
                            <div className='flex items-center justify-between'>
                              <h1>No environment</h1>
                              <Check size={16} className='text-[#6366F1] font-bold' />
                            </div>
                            <div className='flex items-center bg-gray-900 justify-center rounded gap-3 py-1 text-gray-400'>
                              <h1 className='text-white cursor-pointer border-b-3 border-[#6366F1]'>Personal Environments</h1>
                              <h1 className='cursor-no-drop hover:text-white'>Workspace Environments</h1>
                            </div>
                            <div className='flex flex-col items-center mt-2 gap-2 mb-5'>
                              <img src="https://hoppscotch.io/images/states/black/blockchain.svg" className='w-20' alt="" />
                              <h1 className='text-xs'>Environments are empty</h1>
                            </div>
                          </div>
                        }
                      </div>
                      <Tooltip text="Environment Quick Pick" position='bottom-right'>
                        <Eye className=' text-gray-400 hover:text-white cursor-pointer' size={16} />
                      </Tooltip>
                    </div>
                  </div>
                  <div className='flex items-center  gap-3 px-2 py-2'>
                    <div className='flex-1 flex items-center gap-4 ml-4 bg-gray-800 px-2 rounded'>
                      <div className='flex items-center cursor-pointer relative'
                        onClick={() => setShowDropdown(!showDropdown)}>
                        <h2 className={`text-sm text-center w-20 font-semibold ${methods.find(m => m.name === method)?.color}`}>{method}</h2>
                        <ChevronUp size={14} className='rotate-180' />
                        {showDropdown && (
                          <div className="absolute top-8 start-[-20px] z-50 bg-black border border-gray-700 rounded shadow-md py-1 w-36 max-h-64 overflow-y-auto">
                            {methods.map((m) => (
                              <div
                                key={m.name}
                                className={`px-4 py-1 text-sm hover:bg-gray-700 cursor-pointer ${m.color}`}
                                onClick={() => {
                                  setRequests(prev => {
                                    const updated = [...prev];
                                    updated[activeRequestIndex] = {
                                      ...updated[activeRequestIndex],
                                      method: m.name,
                                    };
                                    return updated;
                                  });
                                  setMethod(m.name);
                                  setShowDropdown(false);
                                }}

                              >
                                {m.name}
                              </div>
                            ))}
                          </div>
                        )}

                      </div>

                      <input
                        type="text"
                        placeholder='https://echo.hoppscotch.io'
                        value={apiUrl}
                        onChange={(e) => setApiUrl(e.target.value)}
                        className='flex-1 rounded py-1 px-2 text-sm outline-none'
                      />
                    </div>

                    <div className='flex items-center bg-[#6366f1] rounded'>
                      <Tooltip text="Send">
                        <button className='text-sm font-semibold rounded py-1 px-6 hover:bg-[#4F46E5] hover:cursor-pointer
              ' onClick={addHistory} >
                          Send
                        </button></Tooltip>
                      <div className='relative'>
                        <Tooltip text="Options">
                          <ChevronUp size={16} className='rotate-180 hover:bg-[#4F46E5] hover:cursor-pointer mx-2' onClick={() => { setShowSendDropdown(!showSendDropdown) }} />
                        </Tooltip>
                        {
                          showSendDropdown &&
                          <div className="absolute top-8 -start-25 z-50 bg-black border border-gray-700 rounded shadow-md py-4 max-h-64 flex items-center justify-center w-35 text-gray-300">
                            <div className='flex flex-col gap-1'>
                              <div className='flex items-center gap-2 text-xs hover:bg-gray-800 px-2 py-1 rounded cursor-pointer' onClick={() => { setShowSendDropdown(!showSendDropdown) }}>
                                <FileCode size={16} />
                                <h1>Import cURL</h1>
                                <h3 className='border rounded px-1 py-0.5 text-[8px] bg-gray-800'>C</h3>
                              </div>
                              <div className='flex items-center gap-2 text-xs hover:bg-gray-800 px-2 py-1 rounded cursor-pointer' onClick={() => { setShowSendDropdown(!showSendDropdown) }}>
                                <CodeXml size={16} />
                                <h1>Show code</h1>
                                <h3 className='border rounded px-1 py-0.5 text-[8px] bg-gray-800'>S</h3>
                              </div>
                              <div className='flex items-center gap-2 text-xs hover:bg-gray-800 px-2 py-1 rounded cursor-pointer' onClick={() => { setShowSendDropdown(!showSendDropdown) }}>
                                <RotateCcw size={16} />
                                <h1>Clear all</h1>
                                <Delete size={16} />
                              </div>
                            </div>


                          </div>
                        }
                      </div>
                    </div>

                    <div className='flex items-center gap-3 py-1 px-2 rounded bg-gray-800'>
                      <button className='flex items-center text-sm font-semibold gap-2 text-gray-300 hover:text-white hover:cursor-pointer'>

                        <Save size={15} />
                        Save
                      </button>
                      <div className='relative'>
                        <Tooltip text="Options">
                          <ChevronUp size={16} className='rotate-180 mr-2 hover:cursor-pointer' onClick={() => { setShowSaveDropdown(!showSaveDropdown) }} />
                        </Tooltip>
                        {
                          showSaveDropdown &&
                          <div className="absolute top-8 -right-2 z-50 bg-black border border-gray-700 rounded shadow-md py-2 max-h-64 flex items-center justify-center w-32 text-gray-300">
                            <div className='flex flex-col gap-2 text-xs'>
                              <h1 className='bg-gray-900 rounded px-2 py-2'>Untitled</h1>
                              <div className='flex items-center gap-2 border-b border-gray-800 px-2 py-2 hover:bg-gray-800 cursor-pointer rounded'
                                onClick={() => { setShowSaveDropdown(!showSaveDropdown) }}>
                                <FolderPlus size={16} />
                                <h1>Save as</h1>
                              </div>
                              <div className='flex items-center gap-2 border-gray-800 px-2 py-2 hover:bg-gray-800 cursor-pointer rounded'
                                onClick={() => { setShowSaveDropdown(!showSaveDropdown) }}>
                                <Share2 size={16} />
                                <h1>Send Request</h1>
                              </div>
                            </div>
                          </div>
                        }
                      </div>
                    </div>


                  </div>
                  <div className='flex items-center justify-between px-2 border-b-1 border-gray-700 box-border h-[2rem]'>
                    <ul className='flex items-center gap-5 text-xs font-semibold text-gray-300'>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "parameter" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("parameter") }}>Parameters</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "body" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("body") }}>Body</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "header" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("header") }}>Headers</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "auth" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("auth") }}>Authorization</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "pre" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("pre") }}>Pre-request Script</li>
                      <li className={`hover:text-white hover:cursor-pointer py-1 ${contentSection === "post" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("post") }}>Post-request Script</li>
                    </ul>
                    <h3 className={`text-xs font-semibold text-gray-300 hover:text-white hover:cursor-pointer ${contentSection === "variable" ? 'border-b-3 border-[#4F46E5] text-white' : ''}`} onClick={() => { setContentSection("variable") }}>Variables</h3>
                  </div>
                  <div className='flex-1 overflow-auto'>
                    {
                      contentSection === "parameter" && <Parameter params={params} setParams={setParams} />
                    }
                    {
                      contentSection === "body" && <Body />
                    }
                    {
                      contentSection === "header" && <HeaderRest />
                    }
                    {
                      contentSection === "auth" && <Auth
                        authType={authType}
                        setAuthType={setAuthType}
                        authData={authData}
                        setAuthData={setAuthData}
                      />
                    }
                    {
                      contentSection === "pre" && <PreRequest />
                    }
                    {
                      contentSection === "post" && <PostRequest />
                    }
                    {
                      contentSection === "variable" && <Variables />
                    }
                  </div>
                </div>
              </Panel>
              <PanelResizeHandle className="h-[3px] bg-transparent hover:bg-[#4F46E5] cursor-row-resize" />
              {/* Bottom Part */}
              <Panel defaultSize={30} maxSize={50} minSize={30}>
                <BottomPart response={apiResponse} status={status} />
              </Panel>
            </PanelGroup>
          </div>

        </Panel>
        <PanelResizeHandle className="w-[3px] bg-transparent hover:bg-[#4F46E5] cursor-col-resize" />
        {/* Right Content */}

        {showSidebar &&
          <Panel defaultSize={35} maxSize={35} minSize={25}>
            <RestSidebar refreshTrigger={apiResponse} setApiUrl={setApiUrl} storageType={storageType} />
          </Panel>
        }

      </PanelGroup>
    </div>
  )
}

export default Rest
