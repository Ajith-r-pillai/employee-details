import React from 'react';

const ActionButtons = ({ onCancel, onCreate }) => (
  <div className="flex justify-end space-x-4 mt-6">
    <button
      onClick={onCancel}
      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      Cancel
    </button>
    <button
      onClick={onCreate}
      className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
    >
      Create Employee
    </button>
  </div>
);

export default ActionButtons;
