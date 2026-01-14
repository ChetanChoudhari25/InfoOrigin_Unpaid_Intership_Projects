import React from 'react';

const Tooltip = ({ text, children, position = 'top' }) => {
  const positionStyles = {
    top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
    'top-left': 'bottom-full mb-2 left-0',
    'top-right': 'bottom-full mb-2 right-0',

    bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
    'bottom-left': 'top-full mt-2 left-0',
    'bottom-right': 'top-full mt-2 right-0',

    left: 'right-full mr-2 top-1/2 -translate-y-1/2',
    right: 'left-full ml-2 top-1/2 -translate-y-1/2',
  };

  // Arrow position
  const arrowStyles = {
    top: 'left-1/2 -bottom-1 translate-x-[-50%]',
    'top-left': 'left-2 -bottom-1',
    'top-right': 'right-2 -bottom-1',

    bottom: 'left-1/2 -top-1 translate-x-[-50%]',
    'bottom-left': 'left-2 -top-1',
    'bottom-right': 'right-2 -top-1',

    left: 'top-1/2 -right-1 translate-y-[-50%]',
    right: 'top-1/2 -left-1 translate-y-[-50%]',
  };

  return (
    <div className="relative group inline-flex items-center justify-center">
      {/* Tooltip box */}
      <div
        className={`absolute z-10 hidden group-hover:flex ${positionStyles[position]} bg-white text-black text-xs px-2 py-1 rounded shadow-md whitespace-nowrap transition-all duration-200`}
      >
        {text}
        <div
          className={`absolute w-2 h-2 bg-white rotate-45 ${arrowStyles[position]}`}
        />
      </div>

      {/* Icon */}
      {children}
    </div>
  );
};

export default Tooltip;
