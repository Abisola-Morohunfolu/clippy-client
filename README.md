# Clippy Client

A simple, accessible React application for creating video clips using the Clippy API.

## Features

- Create clips from online videos (YouTube, etc.)
- Specify optional start and end times
- Download generated clips
- Accessible with ARIA labels and keyboard navigation
- Responsive design
- Error handling and loading states

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- The Clippy API server running (default: http://localhost:8000)

### Installation

```bash
npm install
```

### Configuration

Copy `.env.example` to `.env` and update the API URL if needed:

```bash
cp .env.example .env
```

The default API URL is `http://localhost:8000`.

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at http://localhost:5173

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Usage

1. Enter a video URL (e.g., YouTube link)
2. Optionally specify start time (format: HH:MM:SS or seconds)
3. Optionally specify end time (format: HH:MM:SS or seconds)
4. Click "Create Clip"
5. Once processed, download your clip

## API Endpoints Used

- `POST /clips/create` - Create a new clip
- `GET /clips/:fileName` - Download a clip

## Accessibility

This app follows WCAG 2.1 guidelines:

- Semantic HTML
- ARIA labels for form controls
- Keyboard navigation support
- Focus indicators
- Screen reader announcements for status updates

## Tech Stack

- React 18
- Vite
- Native Fetch API
