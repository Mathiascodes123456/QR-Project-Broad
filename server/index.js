const express = require('express');
const cors = require('cors');
const QRCode = require('qrcode');
const vCard = require('vcard-json');
const { v4: uuidv4 } = require('uuid');
const sqlite3 = require('sqlite3').verbose();
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Database setup
const db = new sqlite3.Database('./database.sqlite');

// Initialize database tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    company TEXT,
    title TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    website TEXT,
    address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS scans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lead_id TEXT,
    scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    ip_address TEXT,
    user_agent TEXT,
    FOREIGN KEY (lead_id) REFERENCES leads (id)
  )`);
});

// Generate vCard content
function generateVCard(leadData) {
  const vcard = new vCard();
  
  vcard.add('FN', leadData.name);
  if (leadData.company) vcard.add('ORG', leadData.company);
  if (leadData.title) vcard.add('TITLE', leadData.title);
  if (leadData.email) vcard.add('EMAIL', leadData.email);
  if (leadData.phone) vcard.add('TEL', leadData.phone);
  if (leadData.website) vcard.add('URL', leadData.website);
  if (leadData.address) vcard.add('ADR', leadData.address);
  
  return vcard.toString();
}

// API Routes

// Create new lead and generate QR code
app.post('/api/generate-qr', async (req, res) => {
  try {
    const { name, company, title, email, phone, website, address } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const leadId = uuidv4();
    const leadData = {
      id: leadId,
      name,
      company,
      title,
      email,
      phone,
      website,
      address
    };

    // Save to database
    db.run(
      `INSERT INTO leads (id, name, company, title, email, phone, website, address) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [leadId, name, company, title, email, phone, website, address],
      function(err) {
        if (err) {
          console.error('Database error:', err);
          return res.status(500).json({ error: 'Failed to save lead data' });
        }
      }
    );

    // Generate vCard
    const vcardContent = generateVCard(leadData);
    
    // Generate QR code
    const qrCodeDataURL = await QRCode.toDataURL(vcardContent, {
      width: 300,
      margin: 2,
      color: {
        dark: '#1a1a1a',
        light: '#ffffff'
      }
    });

    res.json({
      success: true,
      leadId,
      qrCode: qrCodeDataURL,
      vcardContent,
      shareUrl: `${req.protocol}://${req.get('host')}/qr/${leadId}`
    });

  } catch (error) {
    console.error('Error generating QR code:', error);
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
});

// Get lead data and analytics
app.get('/api/lead/:id', (req, res) => {
  const leadId = req.params.id;
  
  db.get(
    `SELECT * FROM leads WHERE id = ?`,
    [leadId],
    (err, lead) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      
      if (!lead) {
        return res.status(404).json({ error: 'Lead not found' });
      }

      // Get scan count
      db.get(
        `SELECT COUNT(*) as scanCount FROM scans WHERE lead_id = ?`,
        [leadId],
        (err, result) => {
          if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
          }
          
          res.json({
            ...lead,
            scanCount: result.scanCount
          });
        }
      );
    }
  );
});

// Record QR code scan
app.post('/api/scan/:id', (req, res) => {
  const leadId = req.params.id;
  const ipAddress = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent');

  db.run(
    `INSERT INTO scans (lead_id, ip_address, user_agent) VALUES (?, ?, ?)`,
    [leadId, ipAddress, userAgent],
    function(err) {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Failed to record scan' });
      }
      
      res.json({ success: true, scanId: this.lastID });
    }
  );
});

// Get analytics for a lead
app.get('/api/analytics/:id', (req, res) => {
  const leadId = req.params.id;
  
  db.all(
    `SELECT * FROM scans WHERE lead_id = ? ORDER BY scanned_at DESC`,
    [leadId],
    (err, scans) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      
      res.json({ scans });
    }
  );
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/build'));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Keep server running
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  process.exit(0);
});
