import { Download, LifeBuoy, CloudUpload, Search, ArrowDown, ArrowUp, Undo2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Tooltip from './ToolTip';

const Header = () => {
    const [searchTab, setSearchTab] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    // Check token on mount
    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, []);

    // User presses logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        // navigate('/login');
    };

    // Used for closing the search tab using ESC key
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSearchTab("");
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div>
            <div className='text-white flex justify-between p-2 border-b box-border border-gray-700'>
                <div className='flex items-center justify-center text-sm font-medium ml-2'>HOPPSCOTCH</div>
                <div className='flex items-center justify-center gap-3'>
                    <div className='flex items-center bg-gray-800 rounded justify-between cursor-text px-2 w-85 text-xs py-2 text-gray-300'
                        onClick={() => setSearchTab("true")}>
                        <div className='flex items-center gap-2'>
                            <Search size={16} />
                            <h3>Search and commands</h3>
                        </div>
                        <div className='flex items-center gap-2'>
                            <h1 className='bg-gray-900 px-1 text-[10px] rounded border border-gray-300'>Ctrl</h1>
                            <h3 className='bg-gray-900 border px-1 text-[10px] rounded border-gray-300'>K</h3>
                        </div>
                    </div>
                    <div className='flex items-center justify-center gap-3'>
                        <Download size={16} />
                        <Tooltip text="Support" position='bottom'>
                        <LifeBuoy className='cursor-pointer' size={16} />
                        </Tooltip>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <button className='flex items-center gap-2 px-4 py-1 rounded text-sm font-medium justify-center bg-[#10B9811A] text-[#10B981] border hover:bg-[#10B9813A] hover:cursor-pointer'
                        onClick={() => toast.success("Button Clicked")}
                    >
                        <CloudUpload size={16} />
                        Save My Workspace
                    </button>

                    {/* LOGIN or LOGOUT Button */}
                    {isLoggedIn ? (
                        <button
                            className="px-5 py-1 rounded text-sm font-semibold bg-gray-700 hover:bg-gray-600 hover:cursor-pointer"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <button
                            className="px-5 py-1 rounded text-sm font-semibold bg-[#6366f1] hover:bg-[#4F46E5] hover:cursor-pointer"
                            onClick={() => navigate('/login')}
                        >
                            Login
                        </button>
                    )}
                </div>
            </div>

            {searchTab === "true" &&
                <div className='h-screen w-screen bg-transparent z-10 backdrop-blur-xs absolute top-0 flex justify-center'>
                    <div className='bg-black w-130 h-fit border border-gray-700 text-white rounded-2xl mt-20'>
                        <div className='w-full border-b border-gray-700 px-6 py-3'>
                            <input type="text" className='outline-none w-full rounded' placeholder='Type a command or search...' />
                        </div>
                        <div className='px-6 py-4 flex items-center justify-between text-xs'>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center gap-2'>
                                    <h1 className='border rounded border-gray-700 p-[1px]'><ArrowUp size={12} strokeWidth={1} /></h1>
                                    <h1 className='border rounded border-gray-700 p-[1px]'><ArrowDown size={12} strokeWidth={1} /></h1>
                                    <h1>to navigate</h1>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <h1 className='border rounded border-gray-700 p-[1px] rotate-y-180 rotate-z-180'><Undo2 size={12} strokeWidth={1} /></h1>
                                    <h1>to select</h1>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                <h1 className='border border-gray-700 rounded py-[1px] px-[2px] text-[10px]'>ESC</h1>
                                <h1>to close</h1>
                            </div>
                        </div>
                    </div>
                </div>}
        </div>
    )
}

export default Header;
