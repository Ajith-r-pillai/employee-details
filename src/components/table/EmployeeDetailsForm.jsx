import React from 'react';
import FormInput from './../form/FormInput';
import FormSelect from './../form/FormSelect';

const EmployeeDetailsForm = ({ formData, setFormData, onCancel, onCreate }) => {
  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="space-y-6">
      {/* Basic Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
       <FormInput
  label={{ text: "Employee ID", subtext: "(Not yet created)" }}
  required
  value={formData.employeeId}
  onChange={handleInputChange('employeeId')}
/>

        <FormSelect
          label="Employee Type"
          required
          options={[
            { value: 'own', label: 'Own' },
            { value: 'contract', label: 'Contract' },
            { value: 'consultant', label: 'Consultant' }
          ]}
          value={formData.employeeType}
          onChange={handleInputChange('employeeType')}
        />
      </div>

      {/* Name Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormInput
          label="First Name"
          required
          value={formData.firstName}
          onChange={handleInputChange('firstName')}
        />
        <FormInput
          label="Middle Name"
          value={formData.middleName}
          onChange={handleInputChange('middleName')}
        />
        <FormInput
          label="Last Name"
          required
          value={formData.lastName}
          onChange={handleInputChange('lastName')}
        />
      </div>

      {/* Personal Details Section */}
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <FormInput
            label="Mobile Phone"
            type="tel"
            value={formData.mobilePhone}
            onChange={handleInputChange('mobilePhone')}
          />
          <FormInput
            label="Home Phone"
            type="tel"
            value={formData.homePhone}
            onChange={handleInputChange('homePhone')}
          />
          <FormInput
            label="Personal Email"
            type="email"
            value={formData.personalEmail}
            onChange={handleInputChange('personalEmail')}
          />
          <FormSelect
            label="Physically Handicapped"
            options={[
              { value: '', label: 'Select' },
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' }
            ]}
            value={formData.physicallyHandicapped}
            onChange={handleInputChange('physicallyHandicapped')}
          />
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-blue-50 p-4 rounded-md">
        <p className="text-sm text-gray-600 mb-4">
          <strong>Note:</strong> You acknowledge that you have read and understood our Privacy Policy, 
          outlining how we collect, use, and protect your personal information.
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onCreate}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
          >
            Create Employee
          </button>
        </div>
      </div>
    </div>
  );
};
export default EmployeeDetailsForm;