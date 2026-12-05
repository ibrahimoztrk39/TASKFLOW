const express = require('express');
const router = express.Router();
const validateTask = require('../middleware/validateTask');
const {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

// GET all tasks
router.get('/', getAllTasks);

// POST a new task and validate
router.post('/', validateTask, createTask);
// GET a task by ID
router.get('/:id', getTaskById);

// PUT update a task
router.put('/:id', updateTask);

// DELETE a task
router.delete('/:id', deleteTask);

module.exports = router;