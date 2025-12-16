import express from 'express';
import userroute from './routes/user.routes.js';
const app = express();


app.get('/healthcheck', (req, res) => {
    console.log('I am good...');
});
app.use('/api/user', userroute);

export default app;