# Full-Stack Analytics Dashboard Deployment Documentation

This document provides an overview of the deployment setup for the Full-Stack Analytics Dashboard project. It outlines the necessary configurations and instructions for deploying the application using Docker and Nginx.

## Project Structure

The deployment setup consists of the following key components:

- **Docker Compose**: Used to define and run multi-container Docker applications.
- **Nginx**: Acts as a reverse proxy server to handle incoming requests and serve the frontend application.

## Prerequisites

Before deploying the application, ensure that you have the following installed:

- Docker
- Docker Compose

## Deployment Steps

1. **Clone the Repository**: Start by cloning the repository to your local machine.

   ```bash
   git clone <repository-url>
   cd full-stack-analytics-dashboard/deployment
   ```

2. **Build and Start the Containers**: Use Docker Compose to build and start the application containers.

   ```bash
   docker-compose up --build
   ```

   This command will build the images defined in the `docker-compose.yml` file and start the containers.

3. **Access the Application**: Once the containers are running, you can access the application in your web browser at `http://localhost`.

4. **Stopping the Application**: To stop the running containers, use the following command:

   ```bash
   docker-compose down
   ```

## Configuration Files

- **docker-compose.yml**: Defines the services, networks, and volumes for the application.
- **nginx.conf**: Contains the configuration for Nginx, including routing rules and proxy settings.

## Additional Notes

- Ensure that the backend services (Node.js and Python) are properly configured to communicate with each other and the database.
- Monitor the logs for any errors during the deployment process.

For further details on each component, refer to the respective README files in the `frontend`, `backend-node`, and `backend-python` directories.