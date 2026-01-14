import { useEffect, useState } from 'react';
import { CircleQuestionMark, Funnel, Trash2 } from 'lucide-react';
// Import both sets of API functions
import { getHistory as getLocalHistory, deleteHistory as deleteLocalHistory } from '../../utils/localStorageApi';

const History = ({ refreshTrigger, setApiUrl, storageType }) => {
  const [history, setHistory] = useState([]);

  const methodColors = {
    GET: 'text-green-500',
    POST: 'text-yellow-400',
    PUT: 'text-blue-400',
    PATCH: 'text-purple-400',
    DELETE: 'text-red-500',
    HEAD: 'text-emerald-400',
    OPTIONS: 'text-blue-500',
    CONNECT: 'text-gray-500',
    TRACE: 'text-gray-500',
  };

  // Fetch history from backend
  const fetchHistory = async () => {
    try {
      let data;
      if (storageType === 'db') {
        const res = await fetch('http://localhost:3000/history');
        if (!res.ok) throw new Error('Failed to fetch history from DB');
        data = await res.json();
      } else { // storageType === 'json'
        data = getLocalHistory();
      }
      setHistory(data);
    } catch (err) {
      console.error('Error fetching history:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refreshTrigger, storageType]);

  // Delete history entry
  const handleDelete = async (id) => {
    try {
      if (storageType === 'db') {
        const res = await fetch(`http://localhost:3000/history/${id}`, {
          method: 'DELETE',
        });
        if (!res.ok) throw new Error('Delete failed on DB');
      } else { // storageType === 'json'
        deleteLocalHistory(id);
      }
      // Update state to reflect the deletion
      setHistory((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Error deleting:', err);
    }
  };

  return (
    <div className='text-xs text-gray-300 h-full'>
      <h3 className='border-b border-gray-700 px-2 py-2'>
        Personal Workspace &gt; History
      </h3>

      <div className='flex items-center justify-between gap-3 px-2 py-2 border-b border-gray-700'>
        <input
          type='text'
          className='flex-1 bg-transparent outline-none'
          placeholder='Search'
        />
        <div className='flex items-center gap-3'>
          <CircleQuestionMark size={16} />
          <Funnel size={16} />
          <Trash2 size={16} />
        </div>
      </div>

      {/* Group label */}
      <div className='px-2 py-2 text-gray-400'>Last week</div>

      {/* History List */}
      <div className='flex flex-col gap-2 px-2 h-full overflow-auto'>
        {history.map((item, index) => (
          <div
            key={item.id || index}
            className='flex items-center justify-between group px-2 py-1 hover:text-white cursor-pointer rounded'
            onClick={() => setApiUrl(item.api_link)} // Restore URL
          >
            <div className='flex items-center gap-2'>
              <span
                className={`font-semibold ${methodColors[item.request] || 'text-white'}`}
              >
                {item.request}
              </span>
              <h1 className='truncate'>{item.api_link}</h1>
            </div>

            {/* Delete icon (shown only on hover) */}
            <Trash2
              size={14}
              className='text-red-500 hidden group-hover:inline'
              onClick={() => handleDelete(item.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
