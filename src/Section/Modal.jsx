// Modal.jsx
import React, { useContext } from 'react';
import { RxCross2 } from "react-icons/rx";
import { ThemeContext } from '../context/ThemeContext';

const Modal = ({ certificate, onClose }) => {
  if (!certificate) return null;

   const {theme} = useContext(ThemeContext)

  return (
    <div className={`cards  ${theme} fixed inset-0 bg-black/70 flex items-center justify-center z-50`}>
      <div className="bg-gray-800 p-6 rounded-2xl w-250 h-140 max-w-xl relative flex flex-col gap-4 text-white border-2 border-white">
       
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-2xl bg-gray-700 hover:bg-gray-600 p-1 rounded-full">
          <RxCross2 />
        </button>

        <h2 className="text-2xl font-bold">{certificate.title}</h2>
        <p className="text-gray-300"><strong>Certificate Provider:</strong> {certificate.name}</p>
        <p className="text-gray-300"><strong></strong> {certificate.date}</p>
        
        <div className="w-full h-90 bg-gray-700 rounded-xl overflow-hidden flex items-center justify-center">
          <img src={certificate.image} alt={certificate.title} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default Modal;