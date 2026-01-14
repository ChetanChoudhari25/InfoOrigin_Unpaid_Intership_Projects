import { Languages, ChevronDown, Monitor, Sun, Cloud, Moon, RotateCcw, FileKey, FileUser, Bolt } from 'lucide-react';
import Switch from '@mui/material/Switch';
import { useState } from 'react';

const label = { inputProps: { 'aria-label': 'Switch demo' } };

const Settings = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectLanguage, setSelectLanguage] = useState("English");
  return (
    <div className='w-full h-fit'>
      <div className='flex border-b border-gray-800'>
        <div className='border-r border-gray-800 flex-1/6 p-4'>
          <h1 className='text-xl font-semibold'>General</h1>
          <h4 className='text-sm text-gray-400'>General settings used in application</h4>
        </div>
        <div className='flex flex-col flex-1/2 p-4'>
          <div className='flex flex-col gap-3'>
            <h1 className='font-semibold text-sm'>Language</h1>
            <div className='relative'>
              <div className='flex items-center text-sm gap-2 border w-fit px-2 py-1 rounded text-gray-400 hover:text-white cursor-pointer' onClick={() => { setShowDropdown(!showDropdown) }}>
                <Languages size={16} />
                <h1>{selectLanguage}</h1>
                <ChevronDown size={16} />
              </div>
              {
                showDropdown && <div className="absolute top-9 z-50 bg-black border border-gray-700 rounded shadow-md flex flex-col text-gray-300 px-3 py-2 gap-3 text-sm">
                  <div className='flex flex-col gap-2'>
                    <input type="text" className='border border-gray-700 py-1 px-2 rounded outline-none' placeholder='Search' />
                    <ul className='flex flex-col gap-2'>
                      <li className='cursor-pointer hover:text-white text-gray-400' onClick={() => { setSelectLanguage("English"), setShowDropdown(!showDropdown) }}>English</li>
                      <li className='cursor-pointer hover:text-white text-gray-400' onClick={() => { setSelectLanguage("Hindi"), setShowDropdown(!showDropdown) }}>Hindi</li>
                      <li className='cursor-pointer hover:text-white text-gray-400' onClick={() => { setSelectLanguage("Marathi"), setShowDropdown(!showDropdown) }}>Marathi</li>
                    </ul>
                  </div>
                </div>
              }

            </div>

          </div>
          <div className='flex flex-col mt-6'>
            <h1 className='font-semibold text-sm'>Query Parameters Encoding</h1>
            <h3 className='text-sm text-gray-400'>Configure encoding for query parameters in request</h3>
            <div className='flex flex-col mt-2 gap-1 text-gray-400'>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="enable" />
                Enable
              </label>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="disable" />
                Disable
              </label>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="auto" />
                Auto
              </label>
            </div>
          </div>
          <div className='flex flex-col mt-6'>
            <h1 className='font-semibold text-sm'>Experiments</h1>
            <h3 className='text-sm text-gray-400'>This is a collection of experiments we're working on that might turn out to be useful, fun, both, or neither. They're not final and may not be stable, so if something overly weird happens, don't panic. Just turn the dang thing off. Jokes aside, <span className='text-[#6366f1]'>Contact us</span></h3>
            <div className='text-xs flex flex-col gap-1 mt-4'>
              <label className='flex items-center gap-2'><Switch {...label} defaultChecked size="small" />Telemetry</label>
              <label className='flex items-center gap-2'><Switch {...label} defaultChecked size="small" />Expand navigation</label>
              <label className='flex items-center gap-2'><Switch {...label} defaultChecked size="small" />Sidebar on left</label>
              <label className='flex items-center gap-2'><Switch {...label} defaultChecked size="small" />AI Experiments</label>
            </div>
            <div className='flex flex-col gap-2 mt-2'>
              <h1 className='text-sm text-gray-400'>Request Naming Style</h1>
              <div className='text-xs text-gray-300 px-2 py-2 flex items-center justify-between border border-gray-900 cursor-pointer hover:text-white hover:border-gray-500 rounded'>
                <h1>Descriptive With Spaces</h1>
                <ChevronDown size={16} />
              </div>
              <label className='text-xs flex items-center gap-2'><Switch {...label} defaultChecked size="small" />Experiments scripting sandbox</label>
            </div>
          </div>
        </div>
      </div>

      <div className='flex border-b border-gray-800'>
        <div className='border-r border-gray-800 flex-1/6 p-4'>
          <h1 className='text-xl font-semibold'>Theme</h1>
          <h4 className='text-sm text-gray-400'>Customize your application theme.</h4>
        </div>
        <div className='flex flex-col flex-1/2 p-4'>
          <div className='flex flex-col'>
            <h1>Background</h1>
            <h1 className='text-sm text-gray-400'>Black</h1>
            <div className='flex items-center gap-2 mt-4'>
              <Monitor size={20} />
              <Sun size={20} />
              <Cloud size={20} />
              <Moon size={20} />
            </div>

          </div>
          <div className='flex flex-col mt-4'>
            <h1>Accent color</h1>
            <h1 className='text-sm text-gray-400'>Purple</h1>
            <div className='flex items-center gap-2 mt-4'>
              <input type="radio" className="accent-red-500" />
              <input type="radio" className="accent-blue-500" />
              <input type="radio" className="accent-green-500" />
              <input type="radio" className="accent-yellow-500" />
              <input type="radio" className="accent-purple-500" />
              <input type="radio" className="accent-pink-500" />
              <input type="radio" className="accent-orange-500" />
              <input type="radio" className="accent-teal-500" />
              <input type="radio" className="accent-lime-500" />
            </div>

          </div>
        </div>
      </div>

      <div className='flex border-b border-gray-800'>
        <div className='border-r border-gray-800 flex-1/6 p-4'>
          <h1 className='text-xl font-semibold'>Interceptor</h1>
          <h4 className='text-sm text-gray-400'>Middleware between application and APIs.</h4>
        </div>
        <div className='flex flex-col flex-1/2 p-4'>
          <div className='flex flex-col'>
            <h1>Interceptor</h1>
            <div className='flex flex-col mt-2 gap-1 text-gray-400'>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="browser" />
                Browser
              </label>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="proxy" />
                Proxy
              </label>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="agent" />
                Agent
              </label>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="extension" />
                Browser extension
              </label>
            </div>
          </div>
          <div className='flex flex-col mt-4'>
            <div className='flex flex-col'>
              <h1>Proxy</h1>
              <h3 className='text-xs text-gray-400'>Official Proxy is hosted by Hoppscotch. Read the <span className='text-[#6366F1]'>Proxy privacy policy</span></h3>
            </div>
            <div className='flex items-center justify-between gap-4 text-gray-400 text-xs mt-4 rounded relative'>
              <h1 className='border flex-1 px-2 py-2 rounded border-gray-800 cursor-no-drop'>https://proxy.hoppscotch.io/</h1>
              <div className='border p-1 rounded border-gray-800'>
                <RotateCcw size={16} />
              </div>
              <div className='absolute -top-2 start-4 bg-black px-1'>
                <h1 className='text-xs'>Proxy URL</h1>
              </div>
            </div>
          </div>
          <div className='flex flex-col text-gray-400 text-xs gap-4 mt-4'>
            <h1 className='text-white text-sm'>Agent</h1>
            <div className='flex items-center justify-between'>
              <h3>Global Defaults</h3>
              <div className='p-1 border border-gray-800 rounded cursor-pointer'>
                <Bolt size={16} />
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="agent" />
                Verify Host
              </label>
              <label className='flex items-center gap-2'>
                <input type="radio" name="myRadio" value="extension" />
                Verify Peer
              </label>
            </div>
            <div className='text-gray-400 flex items-center gap-4'>
              <div className='flex items-center gap-2 border border-gray-800 py-1 px-2 cursor-pointer hover:text-white hover:border-white rounded'>
                <FileUser size={16} />
                <h1>CA Certificate</h1>
              </div>
              <div className='flex items-center gap-2 border border-gray-800 py-1 px-2 cursor-pointer hover:text-white hover:border-white rounded'>
                <FileKey size={16} />
                <h1>Client Certificates</h1>
              </div>
            </div>
            <label className='flex items-center gap-2'>
              <input type="radio" name="myRadio" value="extension" />
              Proxy
            </label>
            <h1 className='text-gray-400'>Hoppscotch Agent and Desktop App supports HTTP/HTTPS/SOCKS proxies with NTLM and Basic Auth support.</h1>
            <div className='flex flex-col gap-2'>
              <h1 className='text-white text-sm'>Browser extension</h1>
              <h3>Extension Version: Not Reported</h3>
              <div className='flex items-center gap-2'>
                <div className='border border-gray-800 text-gray-400 px-2 py-1 gap-2 cursor-pointer hover:bg-gray-800 flex items-center rounded'>
                  <img className='w-4' src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Google_Chrome_icon_%28February_2022%29.svg/1024px-Google_Chrome_icon_%28February_2022%29.svg.png" alt="" />
                  <h1>Chrome</h1>
                </div>
                <div className='border border-gray-800 text-gray-400 px-2 py-1 gap-2 cursor-pointer hover:bg-gray-800 flex items-center rounded'>
                  <img className='w-4 rounded-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxS6m-zP50pxrKfTrl7-OHGBRQ7vRWJmkk7w&s" alt="" />
                  <h1>Firefox</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}

export default Settings
