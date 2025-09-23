import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building, Mail, Phone, Globe, MapPin, Loader2 } from 'lucide-react';

const QRCodeForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    title: '',
    email: '',
    phone: '',
    website: '',
    address: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputFields = [
    { name: 'name', label: 'Full Name', icon: User, required: true },
    { name: 'company', label: 'Company', icon: Building, required: false },
    { name: 'title', label: 'Job Title', icon: Building, required: false },
    { name: 'email', label: 'Email Address', icon: Mail, required: true, type: 'email' },
    { name: 'phone', label: 'Phone Number', icon: Phone, required: false, type: 'tel' },
    { name: 'website', label: 'Website', icon: Globe, required: false, type: 'url' },
    { name: 'address', label: 'Address', icon: MapPin, required: false }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="card"
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Business Information
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {inputFields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Icon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={field.type || 'text'}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  className="input-field pl-10"
                  placeholder={`Enter your ${field.label.toLowerCase()}`}
                />
              </div>
            </div>
          );
        })}
        
        <motion.button
          type="submit"
          disabled={loading}
          className="w-full btn-primary flex items-center justify-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating QR Code...
            </>
          ) : (
            'Generate QR Code'
          )}
        </motion.button>
      </form>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Privacy Note:</strong> Your information is only used to generate the QR code and vCard file. 
          We don't store or share your personal data.
        </p>
      </div>
    </motion.div>
  );
};

export default QRCodeForm;
