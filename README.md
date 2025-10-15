# Notes Management App

A full-stack notes management application built with Next.js and Node.js.

## Features

- Create, read, update, and delete notes
- Clean and modern UI with Tailwind CSS
- RESTful API backend
- Responsive design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd notes-app
```

### 2. Install dependencies

#### Client (Frontend)

```bash
cd client
npm install
```

#### Server (Backend)

```bash
cd server
npm install
```

## Environment Setup

### Server Configuration

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/notes-app
# or use MongoDB Atlas connection string
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/notes-app
```

### Client Configuration

Create a `.env.local` file in the `client` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Running the Application

### Start the Server (Backend)

```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

### Start the Client (Frontend)

Open a new terminal:

```bash
cd client
npm run dev
```

The client will run on `http://localhost:3000`

## Usage

1. Navigate to `http://localhost:3000` in your browser
2. Click "Go to Notes" to access the notes management page
3. Create, edit, and delete notes as needed

## Project Structure

```
notes-app/
├── client/                 # Next.js frontend
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # React components
│   │   └── api/           # API client functions
│   └── package.json
│
└── server/                 # Node.js backend
    ├── models/            # MongoDB models
    ├── routes/            # API routes
    ├── server.js          # Entry point
    └── package.json
```

## API Endpoints

- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

## Technologies Used

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.