import { ChevronDown, WrapText, Copy, Download } from 'lucide-react';

const Code = () => {
    return (
        <div className='text-xs'>
            <h3 className='border-b border-gray-700 px-2 py-2'>Request &gt; Code snippet</h3>
            <div className='m-4'>
                <div className='border border-gray-700 relative flex items-center justify-center p-2 rounded'>Shell - cURL
                    <ChevronDown size={16} className='absolute end-2' />
                </div>
                <div className='border border-gray-700 rounded mt-4'>
                    <div className='flex items-center justify-between px-2 py-1 border-b border-gray-700'>
                        <h1>Generated code</h1>
                        <div className='flex items-center gap-3'>
                            <WrapText className='text-[#6366f1]' size={16} />
                            <Download size={16} />
                            <Copy size={16} />
                        </div>
                    </div>
                    <div className='flex items-center'>
                        <div className='py-2 px-4 border-r border-gray-700'>
                            <h1>1</h1>
                            <h1>2</h1>
                        </div>
                        <div className='flex flex-col flex-1 px-2'>
                            <h1><span className='text-[#60a5fa]'>curl</span> <span className='text-[#e879f9]'>--request</span> <span>GET \</span></h1>
                            <h1><span className='text-[#e879f9]'>--url</span> <span>https://echo.hoppscotch.io/</span></h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Code
