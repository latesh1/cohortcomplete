import React from 'react';

export default function Button({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 
      text-white rounded hover:bg-blue-600
       dark:bg-gray-700 dark:hover:bg-gray-600 transition"
    >
      {children}
    </button>
  );
}
