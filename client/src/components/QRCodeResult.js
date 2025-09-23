import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Copy, Share2, BarChart3 } from 'lucide-react';
import toast from 'react-hot-toast';

const QRCodeResult = ({ qrData }) => {
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrData.qrCode;
    link.download = `qr-code-${qrData.leadId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('QR Code downloaded!');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(qrData.shareUrl);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Business QR Code',
          text: 'Check out my business QR code!',
          url: qrData.shareUrl
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownloadVCard = () => {
    const blob = new Blob([qrData.vcardContent], { type: 'text/vcard' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `contact-${qrData.leadId}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('vCard downloaded!');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="card"
    >
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Your QR Code
        </h3>
        
        {/* QR Code Display */}
        <div className="bg-white p-6 rounded-xl border-2 border-gray-100 mb-6 inline-block">
          <img 
            src={qrData.qrCode} 
            alt="Generated QR Code" 
            className="w-64 h-64 mx-auto"
          />
        </div>
        
        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={handleDownload}
              className="btn-primary flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-4 h-4 mr-2" />
              Download QR
            </motion.button>
            
            <motion.button
              onClick={handleDownloadVCard}
              className="btn-secondary flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-4 h-4 mr-2" />
              Download vCard
            </motion.button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={handleCopyLink}
              className={`flex items-center justify-center py-2 px-4 rounded-lg border transition-colors duration-200 ${
                copied 
                  ? 'bg-green-50 border-green-300 text-green-700' 
                  : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? 'Copied!' : 'Copy Link'}
            </motion.button>
            
            <motion.button
              onClick={handleShare}
              className="btn-secondary flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </motion.button>
          </div>
        </div>
        
        {/* Share URL */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">Share URL:</p>
          <p className="text-xs text-gray-500 break-all">{qrData.shareUrl}</p>
        </div>
        
        {/* Analytics Link */}
        <div className="mt-4">
          <a
            href={`/analytics/${qrData.leadId}`}
            className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            <BarChart3 className="w-4 h-4 mr-1" />
            View Analytics
          </a>
        </div>
        
        {/* Instructions */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-left">
          <h4 className="font-semibold text-blue-900 mb-2">How to use:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Print the QR code on your business cards</li>
            <li>• Add it to your email signature</li>
            <li>• Use it on marketing materials</li>
            <li>• Share the link directly with contacts</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default QRCodeResult;
