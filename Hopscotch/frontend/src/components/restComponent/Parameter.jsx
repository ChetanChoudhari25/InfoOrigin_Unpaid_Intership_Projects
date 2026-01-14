import { Plus, CircleCheckBig, Trash } from 'lucide-react';

const Parameter = ({ params, setParams }) => {

  const handleKeyChange = (index, newKey) => {
    const updated = [...params];
    updated[index].key = newKey;
    setParams(updated);
  };

  const handleValueChange = (index, newValue) => {
    const updated = [...params];
    updated[index].value = newValue;
    setParams(updated);
  };

  const addParamRow = () => {
    setParams([...params, { key: '', value: '' }]);
  }

  const removeParam = (index) => {
    const updated = [...params];
    updated.splice(index, 1);
    if (updated.length === 0) {
      updated.push({ key: '', value: '' });
    }
    setParams(updated);
  };

  return (
    <div>
      <div className='flex items-center justify-between px-2 text-xs border-b-1 border-gray-600 py-2'>
        <div>Query Parameters</div>
        <button onClick={addParamRow}>
          <Plus size={16} className='cursor-pointer' />
        </button>
      </div>

      {params.map((item, index) => (
        <div key={index} className="flex items-center bg-black text-gray-300 px-2 gap-2 w-full border-b-1 border-gray-700">
          <div className='w-[1rem]'>{index + 1}</div>
          <input
            type="text"
            placeholder="Key"
            value={item.key}
            onChange={(e) => handleKeyChange(index, e.target.value)}
            className="bg-transparent border-x-1 border-gray-700 outline-none flex-1 text-sm placeholder-gray-500 py-1 pl-2"
          />
          <input
            type="text"
            placeholder="Value"
            value={item.value}
            onChange={(e) => handleValueChange(index, e.target.value)}
            className="bg-transparent border-r-1 border-gray-700 outline-none flex-1 text-sm placeholder-gray-500 py-1"
          />
          <div className='flex items-center gap-3'>
            <CircleCheckBig size={16} className='text-green-500' />
            <Trash size={16} className='text-red-500 cursor-pointer' onClick={() => removeParam(index)} />
          </div>
        </div>
      ))}

    </div>
  );
}

export default Parameter;
