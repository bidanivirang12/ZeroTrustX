# ZeroTrustX - Backend Documentation

## Overview
ZeroTrustX is an autonomous multi-agent system designed for real-time banking fraud detection and trust scoring. This backend service is built using TypeScript and provides APIs for fraud detection and trust scoring functionalities.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- TypeScript (installed globally)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/bidanivirang12/React.js-App_Virang.git
   cd ZeroTrustX/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Configuration
- Create a `.env` file in the backend directory based on the `.env.example` provided. Update the necessary environment variables.

### Running the Application
To start the backend server, run:
```
npm start
```
The server will start on the specified port (default is 3000).

### API Endpoints
- **Fraud Detection**
  - `POST /api/fraud/detect` - Detects fraudulent transactions.
  
- **Trust Scoring**
  - `GET /api/trust/score` - Retrieves the trust score for a user.

## Directory Structure
- `src/` - Contains the source code for the backend application.
  - `controllers/` - Contains controller files for handling requests.
  - `services/` - Contains service files for business logic.
  - `models/` - Contains data models.
  - `routes/` - Contains API route definitions.
  - `utils/` - Contains utility functions.
  - `app.ts` - Initializes the application.
  - `server.ts` - Starts the server.

## Testing
To run tests, use:
```
npm test
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.