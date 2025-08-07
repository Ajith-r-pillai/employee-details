// Main EmployeeCreationForm page

import React, { useState } from 'react';
import Header from '../components/layout/Header';
import TabNavigation from '../components/navigation/TabNavigation';
import EmployeeDetailsForm from '../components/table/EmployeeDetailsForm';
import EmployeeTable from '../components/table/EmployeeTable';
import ActionButtons from '../components/common/ActionButtons';

const EmployeeCreationForm = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    employeeId: '',
    employeeType: 'own',
    firstName: '',
    middleName: '',
    lastName: '',
    mobilePhone: '',
    homePhone: '',
    personalEmail: '',
    physicallyHandicapped: ''
  });

  const employees = [
    { no: '01', type: 'XXXX', firstName: 'XXXXXX', lastName: 'XXXXX' }
  ];

  const handleCancel = () => console.log('Cancel clicked');
  const handleCreate = () => console.log('Create Employee:', formData);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="bg-white">
        <div className="px-6 py-4 bg-blue-50">
          <h1 className="text-lg font-semibold text-gray-900">Employee Creation</h1>
        </div>
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="px-6 py-6">
          {activeTab === 0 && (
            <>
              <EmployeeDetailsForm formData={formData} setFormData={setFormData} />
              <EmployeeTable employees={employees} />
             
            </>
          )}
          {activeTab === 1 && <div className="text-center py-12 text-gray-500">Address form goes here</div>}
          {activeTab === 2 && <div className="text-center py-12 text-gray-500">Skill set form goes here</div>}
        </div>
      </div>
    </div>
  );
};

export default EmployeeCreationForm;
