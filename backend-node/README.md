# Full-Stack Analytics Dashboard - Node.js Backend

This document provides an overview of the Node.js backend for the Full-Stack Analytics Dashboard project. The backend is responsible for handling API requests, data ingestion, and serving as an API gateway to the analytics microservice.

## Project Structure

The backend is organized into several key components:

- **Controllers**: Contains the logic for handling incoming HTTP requests.
  - `dashboardController.ts`: Manages requests related to the dashboard.

- **Services**: Contains business logic and data processing.
  - `reportService.ts`: Handles report generation and data filtering.

- **Repositories**: Abstracts database interactions.
  - `analyticsRepo.ts`: Manages database queries and interactions.

- **Middleware**: Contains functions that run during the request lifecycle.
  - `proxy.ts`: Implements authentication and rate limiting.

- **Events**: Manages event-driven communication.
  - `eventEmitter.ts`: Notifies the analytics service of new data ingestion.

- **App**: The main application setup.
  - `app.ts`: Configures the Express application, middleware, and routes.

- **Server**: Starts the application.
  - `server.ts`: Listens for incoming requests on the specified port.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd full-stack-analytics-dashboard/backend-node
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Running the Application

To start the Node.js backend server, run the following command:
```
npm start
```

The server will start and listen for requests on the specified port (default is 3000).

### API Endpoints

The backend exposes several API endpoints for the frontend to interact with. Refer to the `dashboardController.ts` for a complete list of available endpoints and their functionalities.

### Testing

To run tests, use the following command:
```
npm test
```

### License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Acknowledgments

- This project utilizes various design patterns to ensure a modular and maintainable codebase.
- Special thanks to the contributors and libraries that made this project possible.