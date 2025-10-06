 
import express from 'express';  

import {apiRoutes} from './routes/index.js';
const app=express();
app.use(express.json());

const PORT = process.env.PORT;
app.use('/api/v1', apiRoutes);
app.use((req, res) => {
    res.status(404).json({ message: "Error: Resource not found." });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    
});