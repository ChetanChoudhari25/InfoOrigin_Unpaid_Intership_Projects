import React from 'react';

const StorageSelector = ({ onSelectStorage }) => {
    return (
        <div className='bg-black text-white flex flex-col justify-center items-center h-screen'>
            <div className='flex flex-col items-center gap-2 border p-10 rounded bg-gray-900'>
                <h2>Select Data Storage Type</h2>
                <div className='flex items-center gap-4'>
                    <button className='border px-2 py-1 rounded bg-red-800' onClick={() => onSelectStorage('db')}>
                        Use Database
                    </button>
                    <button className='border px-2 py-1 rounded bg-green-800' onClick={() => onSelectStorage('json')}>
                        Use Local JSON
                    </button>
                </div>

            </div>
        </div>
    );
};



export default StorageSelector;