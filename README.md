# ZeroTrustX – Autonomous Multi-Agent System for Real-Time Banking Fraud & Trust Scoring

## Overview
ZeroTrustX is a full-stack application designed to detect banking fraud in real-time and provide trust scoring using an autonomous multi-agent system. This project leverages machine learning models to analyze transactions and user behavior, ensuring secure banking experiences.

## Features
- **Real-Time Fraud Detection**: Utilizes advanced algorithms to identify suspicious transactions.
- **Trust Scoring**: Combines outputs from various agents to generate a comprehensive trust score for users.
- **Modular Architecture**: Clean separation of concerns with controllers, services, and models.
- **User-Friendly Interface**: React-based frontend for easy interaction and visualization of data.

## Project Structure
```
ZeroTrustX
├── backend                # Backend API
│   ├── src
│   │   ├── controllers    # Request handlers
│   │   ├── services       # Business logic
│   │   ├── models         # Data models
│   │   ├── routes         # API routes
│   │   ├── utils          # Utility functions
│   │   ├── app.ts         # Application initialization
│   │   └── server.ts      # Server setup
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
├── frontend               # Frontend application
│   ├── src
│   │   ├── components      # React components
│   │   ├── pages           # Application pages
│   │   ├── services        # API service calls
│   │   ├── store           # State management
│   │   ├── App.tsx         # Main application entry
│   │   └── index.tsx       # React rendering
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
├── shared                 # Shared types
│   └── types
├── docker-compose.yml      # Docker configuration
├── .env.example            # Environment variables example
├── package.json            # Root dependencies
└── README.md               # Project overview
```

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- Docker (for containerization)
- TypeScript (for backend and frontend)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/bidanivirang12/React.js-App_Virang.git
   cd ZeroTrustX
   ```

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

### Running the Application
1. Start the backend server:
   ```
   cd backend
   npm run start
   ```

2. Start the frontend application:
   ```
   cd frontend
   npm run start
   ```

3. Access the application at `http://localhost:3000`.

### Docker Setup
To run the application using Docker, execute:
```
docker-compose up --build
```

### Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

### License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
- Inspired by the need for enhanced security in banking transactions.
- Developed using modern web technologies for a seamless user experience.