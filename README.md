# QR LeadGen - Professional Business QR Code Generator

A modern, full-stack application for generating professional QR codes for business lead generation. Perfect for business cards, marketing materials, and networking events.

## Features

- 🚀 **Instant QR Code Generation** - Generate professional QR codes instantly
- 📱 **vCard Integration** - Contacts can download vCard files directly
- 📊 **Analytics & Tracking** - Track scans, views, and engagement
- 📱 **Mobile Optimized** - Perfect for mobile-first experiences
- 🎨 **Modern UI** - Beautiful, responsive design with professional branding
- 🔒 **Secure & Private** - Enterprise-grade privacy protection
- 📈 **Lead Generation** - Capture and manage leads effectively

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Framer Motion
- React Router
- Axios
- Lucide React Icons

### Backend
- Node.js
- Express.js
- SQLite Database
- QR Code Generation
- vCard Creation
- Rate Limiting & Security

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd qr-leadgen-tool
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server && npm install
   
   # Install client dependencies
   cd ../client && npm install
   ```

3. **Start the development servers**
   ```bash
   # From the root directory
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:5000
   - Frontend development server on http://localhost:3000

### Production Build

1. **Build the client**
   ```bash
   cd client && npm run build
   ```

2. **Start the production server**
   ```bash
   cd server && npm start
   ```

## Usage

### Generating QR Codes

1. Fill in your business information in the form
2. Click "Generate QR Code"
3. Download the QR code image
4. Download the vCard file
5. Share the generated URL

### Analytics

- View scan statistics
- Track device types (mobile vs desktop)
- Export analytics data
- Monitor engagement over time

### QR Code Display

- Professional display page for each QR code
- Contact information display
- vCard download functionality
- Scan tracking and analytics

## API Endpoints

### POST /api/generate-qr
Generate a new QR code with business information.

**Request Body:**
```json
{
  "name": "John Doe",
  "company": "Acme Corp",
  "title": "CEO",
  "email": "john@acme.com",
  "phone": "+1-555-0123",
  "website": "https://acme.com",
  "address": "123 Main St, City, State"
}
```

**Response:**
```json
{
  "success": true,
  "leadId": "uuid",
  "qrCode": "data:image/png;base64...",
  "vcardContent": "BEGIN:VCARD...",
  "shareUrl": "https://domain.com/qr/uuid"
}
```

### GET /api/lead/:id
Get lead information and scan count.

### POST /api/scan/:id
Record a QR code scan.

### GET /api/analytics/:id
Get detailed analytics for a lead.

## Database Schema

### Leads Table
- `id` (TEXT PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `company` (TEXT)
- `title` (TEXT)
- `email` (TEXT NOT NULL)
- `phone` (TEXT)
- `website` (TEXT)
- `address` (TEXT)
- `created_at` (DATETIME)

### Scans Table
- `id` (INTEGER PRIMARY KEY)
- `lead_id` (TEXT)
- `scanned_at` (DATETIME)
- `ip_address` (TEXT)
- `user_agent` (TEXT)

## Customization

### Branding
- Update colors in `client/tailwind.config.js`
- Modify logo and branding in `client/src/components/Header.js`
- Customize styling in `client/src/index.css`

### Features
- Add new form fields in `client/src/components/QRCodeForm.js`
- Extend vCard generation in `server/index.js`
- Add new analytics metrics in `client/src/pages/Analytics.js`

## Security Features

- Rate limiting (100 requests per 15 minutes per IP)
- Helmet.js for security headers
- Input validation and sanitization
- CORS protection
- SQL injection prevention

## Deployment

### Environment Variables
Create a `.env` file in the server directory:
```
NODE_ENV=production
PORT=5000
```

### Production Considerations
- Use a production database (PostgreSQL, MySQL)
- Set up proper logging
- Configure reverse proxy (nginx)
- Enable HTTPS
- Set up monitoring and alerts

## Version Control

This project uses Git branching for version control:

### Branches:
- **`main`** - Production-ready code
- **`v1.0`** - Stable version 1.0 release
- **`development`** - Active development branch
- **`feature/*`** - Feature branches (e.g., `feature/new-analytics`)

### Workflow:
1. **For new features**: Create a feature branch from `development`
   ```bash
   git checkout development
   git checkout -b feature/your-feature-name
   ```

2. **For bug fixes**: Create a hotfix branch from `main`
   ```bash
   git checkout main
   git checkout -b hotfix/bug-description
   ```

3. **For releases**: Merge `development` into `main` and create a version tag
   ```bash
   git checkout main
   git merge development
   git tag -a v1.1.0 -m "Release version 1.1.0"
   git push origin main --tags
   ```

### Current Versions:
- **v1.0** - Initial release with core QR generation features
- **development** - Latest development with new features

## Contributing

1. Fork the repository
2. Create a feature branch from `development`
3. Make your changes
4. Add tests if applicable
5. Submit a pull request to `development` branch

## License

MIT License - see LICENSE file for details

## Support

For support and questions, please open an issue in the repository.
