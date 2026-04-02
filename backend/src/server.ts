import express, { Express, Request, Response, NextFunction } from 'express';
import bodyParser from 'body-parser';
import { createServer } from 'http';
import appRoutes from './routes/api';
import { logError, logInfo } from './utils/logger';

const app: Express = express();
const server = createServer(app);

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api', appRoutes);

// Error handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    logError(err.message);
    res.status(500).send('Internal Server Error');
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    logInfo(`Server is running on port ${PORT}`);
});