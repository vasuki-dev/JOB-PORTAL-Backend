import app from './app.js';
import connectDB from './config/db.config.js';
const host = process.env.HOST || 'localhost';
const port = process.env.pot || 3000;
connectDB();

app.listen(port, host, () => {
    console.log(`app listening ${host}:${port}`);
})