// TabNavigation component code

import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = ['Employee Details', 'Address', 'Skill Set'];

  return (
    <div className=" px-6">
      <div className="flex space-x-8">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            onClick={() => setActiveTab(index)}
            className={`py-4 px-2 border-b-2 font-medium text-sm ${
              activeTab === index
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
        <div className="ml-auto py-4">
          <button className="p-2 hover:bg-blue-100 rounded">
            <MoreHorizontal size={16} className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;
