# ZeroTrustX - Frontend Documentation

## Overview
ZeroTrustX is an autonomous multi-agent system designed for real-time banking fraud detection and trust scoring. This frontend application serves as the user interface for interacting with the backend services, providing real-time insights into fraud detection and trust scoring.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/bidanivirang12/React.js-App_Virang.git
   ```
2. Navigate to the frontend directory:
   ```
   cd ZeroTrustX/frontend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
This will launch the application in your default web browser at `http://localhost:3000`.

### Building for Production
To create a production build, run:
```
npm run build
```
The build artifacts will be stored in the `build` directory.

## Project Structure
- **src/**: Contains all the source code for the frontend application.
  - **components/**: Reusable React components.
    - `Dashboard.tsx`: Displays live trust score and decision status.
    - `FraudInspector.tsx`: Shows details of suspicious transactions.
    - `TrustScoreWidget.tsx`: Visually represents the trust score.
    - `AgentMonitor.tsx`: Displays the status of various agents.
  - **pages/**: Contains page components.
    - `Home.tsx`: Landing page of the application.
    - `Demo.tsx`: Showcases real-time trust scoring and fraud detection.
  - **services/**: Contains API service functions for backend communication.
    - `api.ts`: Functions for making API calls to the backend.
  - **store/**: Contains Redux store setup.
    - `actions.ts`: Defines actions for managing application state.
    - `reducers.ts`: Defines reducers for updating application state.
  - `App.tsx`: Main entry point for the React application.
  - `index.tsx`: Renders the React application into the DOM.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.