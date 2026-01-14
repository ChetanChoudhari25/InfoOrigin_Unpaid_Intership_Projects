import { ExternalLink, Undo2 } from 'lucide-react';

const BottomPart = ({ response, status }) => {
    const hasResponse = response && response !== '';

    const getStatusColor = () => {
        if (!status) return 'text-gray-400';
        if (status.startsWith('2')) return 'text-green-500';
        if (status.startsWith('4') || status.startsWith('5')) return 'text-red-500';
        return 'text-red-500';
    };

    return (
        <div className='text-gray-200 text-xs h-full overflow-auto'>
            {hasResponse ? (
                <div className='p-2 flex flex-col gap-2'>
                    <div className='flex items-center gap-3'>
                        <h1 className='font-semibold'>Status:</h1>
                        <p className={`font-semibold ${getStatusColor()}`}> {status}</p>
                    </div>
                    <div className='flex  gap-3'>
                        <h1 className='font-semibold'>Response:</h1>
                    <pre className='text-gray-300 whitespace-pre-wrap break-words'>
                        {typeof response === 'object'
                            ? JSON.stringify(response, null, 2)
                            : response}
                    </pre>
                    </div>
                </div>
            ) : (
                <div className='flex flex-col items-center justify-center gap-2 text-xs p-3'>
                    <div className='flex items-center gap-2'>
                        <h1>Send Request</h1>
                        <div className='flex items-center gap-2'>
                            <h1 className='bg-gray-900 px-1 text-[10px] rounded border'>Ctrl</h1>
                            <h3 className='bg-gray-900 border px-1 rounded rotate-z-180 rotate-y-180'><Undo2 size={12} /></h3>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <h1>Keyboard shortcuts</h1>
                        <div className='flex items-center gap-2'>
                            <h1 className='bg-gray-900 px-1 text-[10px] rounded border'>Ctrl</h1>
                            <h3 className='bg-gray-900 border px-1 text-[10px] rounded'>/</h3>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <h1>Search & command menu</h1>
                        <div className='flex items-center gap-2'>
                            <h1 className='bg-gray-900 px-1 text-[10px] rounded border'>Ctrl</h1>
                            <h3 className='bg-gray-900 border px-1 text-[10px] rounded'>K</h3>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <h1>Help menu</h1>
                        <h3 className='bg-gray-900 border px-1 text-[10px] rounded'>?</h3>
                    </div>
                    <div className='text-xs flex items-center gap-2 border px-2 py-1 rounded cursor-pointer hover:text-white'>
                        Documentation
                        <ExternalLink size={16} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default BottomPart;
