# Full-Stack Analytics Dashboard

## Overview
The Full-Stack Analytics Dashboard is a comprehensive platform designed to deliver real-time insights through interactive dashboards and reports. This project integrates a React.js frontend, a Node.js backend, and a Python FastAPI microservice to provide a modular and scalable solution for data visualization and analytics.

## Tech Stack
- **Frontend**: React.js, Chart.js / Recharts
- **Backend (API)**: Node.js (Express / Nest.js)
- **Backend (Microservice)**: Python (FastAPI)
- **Database**: PostgreSQL / MongoDB
- **Cache / Queue**: Redis + RabbitMQ
- **Deployment**: Docker, Nginx, AWS (ECS / Lambda)

## Project Structure
```
full-stack-analytics-dashboard
├── frontend                # Frontend application
│   ├── src                 # Source files for React app
│   ├── public              # Public assets
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
├── backend-node            # Node.js backend application
│   ├── src                 # Source files for Node.js app
│   ├── package.json        # Backend dependencies
│   ├── tsconfig.json       # TypeScript configuration
│   └── README.md           # Backend documentation
├── backend-python          # Python FastAPI microservice
│   ├── app                 # Source files for Python app
│   ├── requirements.txt    # Python dependencies
│   └── README.md           # Python documentation
├── database                # Database setup
│   ├── migrations          # SQL migration files
│   └── README.md           # Database documentation
├── cache-queue             # Cache and queue setup
│   ├── redis-config        # Redis configuration
│   ├── rabbitmq-config     # RabbitMQ configuration
│   └── README.md           # Cache and queue documentation
├── deployment              # Deployment configuration
│   ├── docker-compose.yml   # Docker Compose file
│   ├── nginx.conf          # Nginx configuration
│   └── README.md           # Deployment documentation
└── README.md               # Overall project documentation
```

## Features
- Real-time data visualization with interactive charts.
- Dynamic filtering options for data analysis.
- Modular architecture for easy maintenance and scalability.
- Event-driven architecture for real-time updates.

## Getting Started
1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd full-stack-analytics-dashboard
   ```

2. **Frontend Setup**:
   - Navigate to the `frontend` directory.
   - Install dependencies:
     ```
     npm install
     ```
   - Start the development server:
     ```
     npm start
     ```

3. **Backend Setup**:
   - Navigate to the `backend-node` directory.
   - Install dependencies:
     ```
     npm install
     ```
   - Start the Node.js server:
     ```
     npm run dev
     ```

4. **Python Microservice Setup**:
   - Navigate to the `backend-python` directory.
   - Install dependencies:
     ```
     pip install -r requirements.txt
     ```
   - Start the FastAPI server:
     ```
     uvicorn app.main:app --reload
     ```

5. **Database Setup**:
   - Run the SQL migration scripts located in the `database/migrations` directory to initialize the database schema.

6. **Cache and Queue Setup**:
   - Configure Redis and RabbitMQ using the provided configuration files.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.