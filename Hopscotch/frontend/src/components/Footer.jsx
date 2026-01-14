import { useState } from 'react';
import ShortcutPanel from './ShortcutPanel'; // <-- Import
import { Zap, Share2, PanelRightClose, PanelRight, ShieldCheck, CircleQuestionMark, Columns2 } from 'lucide-react';
import Tooltip from './ToolTip';

const Footer = ({ showSidebar, setShowSidebar }) => {
  const [showShortcut, setShowShortcut] = useState(false);

  const toggleSidebar = () => setShowSidebar(!showSidebar);

  return (
    <>
      <div className='border-t border-gray-700 text-white h-7 flex items-center justify-between px-2'>
        <ul className='flex items-center gap-4'>
          <Tooltip text="Collapse sidebar" position='top-left'>
            <li className='hover:cursor-pointer'><PanelRight className='rotate-180' size={16} /></li>
          </Tooltip>
          <Tooltip text="Interceptor">
            <li className='hover:cursor-pointer'><ShieldCheck size={16} /></li>
          </Tooltip>
        </ul>

        <ul className='flex items-center gap-4'>
          <li className='text-xs flex items-center text-gray-300 font-bold gap-2 hover:text-white hover:cursor-pointer'>
            <CircleQuestionMark size={16} /> Help & Feedback
          </li>
          <Tooltip text="Shortcuts ctrl /">
            <li className='hover:cursor-pointer' onClick={() => setShowShortcut(true)}>
              <Zap size={16} />
            </li>
          </Tooltip>
          <Tooltip text="Share">
            <li className='hover:cursor-pointer'><Share2 size={16} /></li>
          </Tooltip>
          <Tooltip text="Horizontal layout" position='top-right'>
            <li className='hover:cursor-pointer'> <Columns2 size={16} /></li>
          </Tooltip>
          <Tooltip text={showSidebar ? "Collapse sidebar" : "Expand sidebar"} position='top-right'>
            <li className='hover:cursor-pointer' onClick={toggleSidebar}>
              {showSidebar ? <PanelRightClose size={16} /> : <PanelRightClose className='rotate-180' size={16} />}
            </li>
          </Tooltip>
        </ul>
      </div>

      {showShortcut && <ShortcutPanel onClose={() => setShowShortcut(false)} />}
    </>
  );
};

export default Footer;
