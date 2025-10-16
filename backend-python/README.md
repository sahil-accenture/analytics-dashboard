# Full-Stack Analytics Dashboard - Python Backend

This directory contains the Python backend for the Full-Stack Analytics Dashboard project. The backend is built using FastAPI and is responsible for processing analytics data, providing insights, and serving them to the Node.js API.

## Project Structure

- **app/**: Contains the main application code.
  - **main.py**: Entry point for the FastAPI application, setting up routes and middleware.
  - **analytics/**: Contains analytics-related logic.
    - **strategy.py**: Implements various analytics strategies.
    - **factory.py**: Creates analytics pipelines based on input parameters.
    - **command.py**: Executes asynchronous analytics jobs.
  - **pubsub/**: Implements the observer pattern for event handling.
    - **observer.py**: Listens for data ingestion events.
  - **models/**: Contains data models.
    - **kpi.py**: Represents Key Performance Indicators (KPIs).

## Requirements

To install the necessary dependencies, run:

```
pip install -r requirements.txt
```

## Running the Application

To start the FastAPI application, execute:

```
uvicorn app.main:app --reload
```

This will start the server in development mode, allowing for hot-reloading of changes.

## API Endpoints

The backend exposes various endpoints for analytics processing. Refer to the FastAPI documentation for details on how to interact with the API.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.