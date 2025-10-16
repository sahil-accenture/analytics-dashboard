import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { dashboardRouter } from './controllers/dashboardController';
import { proxyMiddleware } from './middleware/proxy';
import { eventEmitter } from './events/eventEmitter';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(proxyMiddleware);

// Routes
app.use('/api/dashboard', dashboardRouter);

// Event Emitter for data ingestion
eventEmitter.on('dataIngested', (data) => {
    console.log('New data ingested:', data);
    // Additional logic can be added here
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});