# MarketMate AI

AI-Powered Marketing Campaign & Promotional Offer Generator for SMEs.

## Architecture

This project is organized into two isolated and independent workspaces:

- **`backend/`**: Node.js + Express REST API with OpenRouter AI and Twilio SMS integrations.
- **`frontend/`**: React 18 + Vite + Tailwind CSS single page web application.

## Quick Start

### 1. Install Dependencies
```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

### 2. Configure Environment
Create `.env` in `backend/` (or copy from `backend/.env.example`):
```env
PORT=5000
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=mistralai/mistral-small-3.1-24b-instruct

# Twilio SMS (Optional)
TWILIO_ACCOUNT_SID=your_sid_here
TWILIO_AUTH_TOKEN=your_token_here
TWILIO_PHONE_NUMBER=your_twilio_number_here
```

### 3. Run Development Servers
Start both servers concurrently:
```bash
npm run dev
```

Or run separately:
```bash
# Terminal 1: Backend API (http://localhost:5000)
cd backend && npm start

# Terminal 2: Frontend App (http://localhost:5173)
cd frontend && npm run dev
```
