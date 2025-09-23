import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Download, BarChart3, Smartphone, Users, Shield, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import QRCodeForm from '../components/QRCodeForm';
import QRCodeResult from '../components/QRCodeResult';

const Home = () => {
  const [qrData, setQrData] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateQR = async (formData) => {
    setLoading(true);
    try {
      // Generate QR code locally for now
      const QRCode = require('qrcode');
      const vcardContent = generateVCard(formData);
      const qrCodeDataURL = await QRCode.toDataURL(vcardContent, {
        width: 300,
        margin: 2,
        color: {
          dark: '#1a1a1a',
          light: '#ffffff'
        }
      });
      
      const leadId = 'local-' + Date.now();
      const qrData = {
        success: true,
        leadId,
        qrCode: qrCodeDataURL,
        vcardContent,
        shareUrl: `${window.location.origin}/qr/${leadId}`,
        leadData: formData
      };
      
      // Store in localStorage for analytics
      localStorage.setItem(`qr-lead-${leadId}`, JSON.stringify({
        ...formData,
        id: leadId,
        scanCount: 0,
        scans: []
      }));
      
      setQrData(qrData);
      toast.success('QR Code generated successfully!');
    } catch (error) {
      console.error('Error generating QR code:', error);
      toast.error('Failed to generate QR code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  const features = [
    {
      icon: <QrCode className="w-8 h-8" />,
      title: "Instant QR Generation",
      description: "Generate professional QR codes instantly with your business information"
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: "vCard Download",
      description: "Contacts can download your vCard file directly from the QR code"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Tracking",
      description: "Track scans, views, and engagement with detailed analytics"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Optimized",
      description: "Perfect for business cards and mobile-first experiences"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Lead Generation",
      description: "Capture and manage leads effectively with professional tools"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Private",
      description: "Your data is secure with enterprise-grade privacy protection"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Generate Professional
                <span className="gradient-text block">QR Codes</span>
                for Your Business
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Create stunning QR codes that instantly share your contact information. 
                Perfect for business cards, marketing materials, and networking events.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <button 
                onClick={() => document.getElementById('qr-form').scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary text-lg px-8 py-4"
              >
                <Zap className="w-5 h-5 mr-2" />
                Generate QR Code
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QR Code Generator Section */}
      <section id="qr-form" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Create Your Business QR Code
            </h2>
            <p className="text-lg text-gray-600">
              Fill in your business information and get a professional QR code instantly
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <QRCodeForm onSubmit={generateQR} loading={loading} />
            </div>
            <div>
              {qrData ? (
                <QRCodeResult qrData={qrData} />
              ) : (
                <div className="card h-full flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Your QR code will appear here</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose QR LeadGen?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional tools designed for modern businesses to capture leads and grow their network
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-primary-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Generate Your QR Code?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Create professional QR codes for your business in seconds
          </p>
          <button 
            onClick={() => document.getElementById('qr-form').scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-lg"
          >
            Generate QR Code
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
