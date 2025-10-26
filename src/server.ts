import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';
import noteRoutes from './routes/note.routes';
import path from 'path';

dotenv.config();
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', noteRoutes);

const Port = process.env.PORT;

connectDB().then(() => {
    app.listen(Port, () => {
        console.log(`Server is running on Port ${Port}`);

    });
});