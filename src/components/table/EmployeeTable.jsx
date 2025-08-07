import React from 'react';
import { Search, Filter, Plus, Download, Upload, Copy, MoreHorizontal, ChevronDown, Edit, Trash2 } from 'lucide-react';

const EmployeeTable = ({ employees }) => (
  <div className="mt-8">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-medium text-gray-900">Added Employee Details</h3>
      <div className="flex items-center space-x-2">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search By"
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
          <Filter size={16} />
        </button>
        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
          <Plus size={16} />
        </button>
        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
          <Download size={16} />
        </button>
        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
          <Upload size={16} />
        </button>
        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
          <Copy size={16} />
        </button>
        <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left w-12">
              <input type="checkbox" className="rounded border-gray-300" />
            </th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">No</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
              <div className="flex items-center">
                Employee Type 
                <button className="ml-1 text-blue-600">
                  <ChevronDown size={14} />
                </button>
              </div>
            </th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
              <div className="flex items-center">
                First Name 
                <button className="ml-1 text-blue-600">
                  <ChevronDown size={14} />
                </button>
              </div>
            </th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
              <div className="flex items-center">
                Last Name 
                <button className="ml-1 text-blue-600">
                  <ChevronDown size={14} />
                </button>
              </div>
            </th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee, index) => (
            <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-3">
                <input type="checkbox" className="rounded border-gray-300" />
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">{employee.no}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{employee.type}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{employee.firstName}</td>
              <td className="px-4 py-3 text-sm text-gray-900">{employee.lastName}</td>
              <td className="px-4 py-3">
                <div className="flex space-x-2">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Edit size={14} className="text-gray-600" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Trash2 size={14} className="text-gray-600" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

// Action Buttons Component


export default EmployeeTable;
