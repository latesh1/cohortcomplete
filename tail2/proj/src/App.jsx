import React from 'react';
import Button from './components/Button'; // Make sure path is correct

function App() {
  return (
    <div className='h-screen bg-white dark:bg-blue-800 text-black dark:text-white flex flex-col items-center justify-center'>
      <Button
        onClick={() => {
          const html = document.querySelector("html");
          const isDark = html.classList[0] === "dark";
          html.classList.toggle("dark", !isDark);
        }}
      >
        togglebutton
      </Button>

      <div className='mt-4 text-2xl dark:text-red-200 text-blue-800'>
        hi there
      </div>
    </div>
  );
}

export default App;
