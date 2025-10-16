import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { dashboardRouter } from './controllers/dashboardController';
import { proxyMiddleware } from './middleware/proxy';
import { eventEmitter } from './events/eventEmitter';

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(proxyMiddleware);

// Routes
app.use('/api/dashboard', dashboardRouter);

// Event Emitter for data ingestion
eventEmitter.on('dataIngested', (data) => {
    console.log('New data ingested:', data);
    // Additional logic can be added here
});

// Export the app
export { app };