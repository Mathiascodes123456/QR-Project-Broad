import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BarChart3, Eye, Smartphone, Monitor, TrendingUp, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const Analytics = () => {
  const { id } = useParams();
  const [leadData, setLeadData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalyticsData = () => {
      try {
        // Load data from localStorage
        const storedData = localStorage.getItem(`qr-lead-${id}`);
        
        if (storedData) {
          const leadData = JSON.parse(storedData);
          setLeadData(leadData);
          setAnalytics({ scans: leadData.scans || [] });
        } else {
          setLeadData(null);
          setAnalytics(null);
        }
      } catch (error) {
        console.error('Error loading analytics:', error);
        toast.error('Failed to load analytics data');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadAnalyticsData();
    }
  }, [id]);

  const getDeviceType = (userAgent) => {
    if (/Mobile|Android|iPhone|iPad/.test(userAgent)) {
      return 'Mobile';
    }
    return 'Desktop';
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  const exportAnalytics = () => {
    if (!analytics || !leadData) return;
    
    const csvContent = [
      ['Timestamp', 'Device Type', 'IP Address'],
      ...analytics.scans.map(scan => [
        new Date(scan.scanned_at).toLocaleString(),
        getDeviceType(scan.user_agent),
        scan.ip_address
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics-${leadData.name.replace(/\s+/g, '-').toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Analytics exported!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!leadData || !analytics) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analytics Not Found</h2>
          <p className="text-gray-600 mb-4">The analytics data you're looking for doesn't exist.</p>
          <a href="/" className="btn-primary">Go Home</a>
        </div>
      </div>
    );
  }

  const totalScans = analytics.scans.length;
  const mobileScans = analytics.scans.filter(scan => getDeviceType(scan.user_agent) === 'Mobile').length;
  const desktopScans = totalScans - mobileScans;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <a 
            href="/" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </a>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-gray-600">QR Code performance for {leadData.name}</p>
            </div>
            <button
              onClick={exportAnalytics}
              className="btn-secondary flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="card text-center"
          >
            <div className="text-3xl font-bold text-primary-600 mb-2">{totalScans}</div>
            <div className="text-gray-600">Total Scans</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card text-center"
          >
            <div className="text-3xl font-bold text-green-600 mb-2">{mobileScans}</div>
            <div className="text-gray-600">Mobile Scans</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card text-center"
          >
            <div className="text-3xl font-bold text-blue-600 mb-2">{desktopScans}</div>
            <div className="text-gray-600">Desktop Scans</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card text-center"
          >
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {totalScans > 0 ? Math.round((mobileScans / totalScans) * 100) : 0}%
            </div>
            <div className="text-gray-600">Mobile Rate</div>
          </motion.div>
        </div>

        {/* Recent Scans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Scans</h2>
            <div className="flex items-center text-sm text-gray-500">
              <TrendingUp className="w-4 h-4 mr-1" />
              Last 30 days
            </div>
          </div>
          
          {analytics.scans.length === 0 ? (
            <div className="text-center py-12">
              <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No scans yet. Share your QR code to start tracking!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.scans.slice(0, 10).map((scan, index) => (
                <div key={scan.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                      {getDeviceType(scan.user_agent) === 'Mobile' ? (
                        <Smartphone className="w-5 h-5 text-primary-600" />
                      ) : (
                        <Monitor className="w-5 h-5 text-primary-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {getDeviceType(scan.user_agent)} Device
                      </p>
                      <p className="text-sm text-gray-500">
                        {scan.ip_address} • {getTimeAgo(scan.scanned_at)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {new Date(scan.scanned_at).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(scan.scanned_at).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              
              {analytics.scans.length > 10 && (
                <div className="text-center pt-4">
                  <p className="text-sm text-gray-500">
                    Showing 10 of {analytics.scans.length} scans
                  </p>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Device Distribution */}
        {totalScans > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="card mt-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Device Distribution</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Smartphone className="w-5 h-5 text-green-600 mr-3" />
                  <span className="text-gray-700">Mobile</span>
                </div>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${(mobileScans / totalScans) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{mobileScans}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Monitor className="w-5 h-5 text-blue-600 mr-3" />
                  <span className="text-gray-700">Desktop</span>
                </div>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${(desktopScans / totalScans) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{desktopScans}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Analytics;
