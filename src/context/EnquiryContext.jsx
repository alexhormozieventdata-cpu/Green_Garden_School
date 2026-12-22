import React, { createContext, useContext, useState } from 'react';
import AdmissionEnquiryModal from '../components/AdmissionEnquiryModal';

const EnquiryContext = createContext({
  openEnquiryModal: () => {},
  closeEnquiryModal: () => {},
});

export function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultClass, setDefaultClass] = useState('');

  const openEnquiryModal = (preselectedClass = '') => {
    setDefaultClass(typeof preselectedClass === 'string' ? preselectedClass : '');
    setIsOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsOpen(false);
  };

  return (
    <EnquiryContext.Provider value={{ openEnquiryModal, closeEnquiryModal }}>
      {children}
      <AdmissionEnquiryModal
        isOpen={isOpen}
        onClose={closeEnquiryModal}
        defaultClass={defaultClass}
      />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}
