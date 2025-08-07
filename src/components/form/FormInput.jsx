// FormInput component code

import React from 'react';
const FormInput = ({ label, required, type = "text", placeholder, value, onChange, className = "" }) => (
  <div className={`flex flex-col ${className}`}>
    <label className="text-sm font-medium text-gray-700 mb-1">
      {/* Support gray part inside label */}
      {typeof label === 'string' ? label : (
        <>
          {label.text}
          <span className="text-gray-400"> {label.subtext}</span>
        </>
      )}
      {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);


export default FormInput;
