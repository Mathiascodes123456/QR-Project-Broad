import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Eye, BarChart3, ArrowLeft, QrCode, User, Building, Mail, Phone, Globe, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const QRDisplay = () => {
  const { id } = useParams();
  const [leadData, setLeadData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState(null);

  useEffect(() => {
    const loadQRData = async () => {
      try {
        // Load data from localStorage
        const storedData = localStorage.getItem(`qr-lead-${id}`);
        
        if (storedData) {
          const leadData = JSON.parse(storedData);
          
          // Record this scan
          const newScan = {
            id: Date.now(),
            scanned_at: new Date().toISOString(),
            ip_address: 'Unknown',
            user_agent: navigator.userAgent
          };
          
          leadData.scans = leadData.scans || [];
          leadData.scans.push(newScan);
          leadData.scanCount = leadData.scans.length;
          
          // Update localStorage
          localStorage.setItem(`qr-lead-${id}`, JSON.stringify(leadData));
          
          setLeadData(leadData);
          
          // Generate QR code for display
          const QRCode = require('qrcode');
          const vcardContent = generateVCard(leadData);
          const qrDataURL = await QRCode.toDataURL(vcardContent, {
            width: 300,
            margin: 2,
            color: {
              dark: '#1a1a1a',
              light: '#ffffff'
            }
          });
          setQrCode(qrDataURL);
        } else {
          setLeadData(null);
        }
        
      } catch (error) {
        console.error('Error loading QR data:', error);
        toast.error('Failed to load QR code data');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadQRData();
    }
  }, [id]);

  const generateVCard = (data) => {
    let vcard = 'BEGIN:VCARD\n';
    vcard += 'VERSION:3.0\n';
    vcard += `FN:${data.name}\n`;
    if (data.company) vcard += `ORG:${data.company}\n`;
    if (data.title) vcard += `TITLE:${data.title}\n`;
    if (data.email) vcard += `EMAIL:${data.email}\n`;
    if (data.phone) vcard += `TEL:${data.phone}\n`;
    if (data.website) vcard += `URL:${data.website}\n`;
    if (data.address) vcard += `ADR:${data.address}\n`;
    vcard += 'END:VCARD';
    return vcard;
  };

  const handleDownloadVCard = () => {
    if (!leadData) return;
    
    const vcardContent = generateVCard(leadData);
    const blob = new Blob([vcardContent], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `contact-${leadData.name.replace(/\s+/g, '-').toLowerCase()}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Contact downloaded!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading QR code...</p>
        </div>
      </div>
    );
  }

  if (!leadData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <QrCode className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">QR Code Not Found</h2>
          <p className="text-gray-600 mb-4">The QR code you're looking for doesn't exist or has been removed.</p>
          <a href="/" className="btn-primary">Go Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <a 
            href="/" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </a>
          <h1 className="text-3xl font-bold text-gray-900">Business Contact</h1>
          <p className="text-gray-600">Scan the QR code or download the contact information</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* QR Code Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="card text-center"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">QR Code</h2>
            
            {qrCode && (
              <div className="bg-white p-6 rounded-xl border-2 border-gray-100 mb-6 inline-block">
                <img 
                  src={qrCode} 
                  alt="QR Code" 
                  className="w-64 h-64 mx-auto"
                />
              </div>
            )}
            
            <p className="text-sm text-gray-600 mb-4">
              Scan this QR code to add the contact to your phone
            </p>
            
            <button
              onClick={handleDownloadVCard}
              className="btn-primary w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Contact
            </button>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <User className="w-5 h-5 text-primary-600 mr-3" />
                <div>
                  <p className="font-semibold text-gray-900">{leadData.name}</p>
                  {leadData.title && (
                    <p className="text-sm text-gray-600">{leadData.title}</p>
                  )}
                </div>
              </div>
              
              {leadData.company && (
                <div className="flex items-center">
                  <Building className="w-5 h-5 text-primary-600 mr-3" />
                  <p className="text-gray-900">{leadData.company}</p>
                </div>
              )}
              
              {leadData.email && (
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-primary-600 mr-3" />
                  <a 
                    href={`mailto:${leadData.email}`}
                    className="text-primary-600 hover:text-primary-700"
                  >
                    {leadData.email}
                  </a>
                </div>
              )}
              
              {leadData.phone && (
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary-600 mr-3" />
                  <a 
                    href={`tel:${leadData.phone}`}
                    className="text-primary-600 hover:text-primary-700"
                  >
                    {leadData.phone}
                  </a>
                </div>
              )}
              
              {leadData.website && (
                <div className="flex items-center">
                  <Globe className="w-5 h-5 text-primary-600 mr-3" />
                  <a 
                    href={leadData.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    {leadData.website}
                  </a>
                </div>
              )}
              
              {leadData.address && (
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-primary-600 mr-3 mt-0.5" />
                  <p className="text-gray-900">{leadData.address}</p>
                </div>
              )}
            </div>
            
            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-gray-600">
                  <Eye className="w-4 h-4 mr-2" />
                  <span className="text-sm">Scanned {leadData.scanCount} times</span>
                </div>
                <a
                  href={`/analytics/${id}`}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  <BarChart3 className="w-4 h-4 mr-1" />
                  View Analytics
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default QRDisplay;
