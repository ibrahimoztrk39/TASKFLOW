const express = require('express');
const logger = require('./src/middleware/logger');
const app = express();
const PORT = 3000;

const taskRoutes = require('./src/routes/taskRoutes');

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('Welcome to TASKFLOW API!');
});

app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});