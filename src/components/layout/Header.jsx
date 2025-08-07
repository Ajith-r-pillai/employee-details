// Header component code

import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Header = () => (
  <div className="bg-white border-b border-gray-200 px-6 py-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
      
        <nav className="flex items-center space-x-2 text-sm">
          <span className="text-gray-500">Employee Master</span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-900 ">Employee Creation</span>
        </nav>
      </div>
    </div>
  </div>
);

export default Header;
