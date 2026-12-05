
const tasks = require('../data/tasks');

// Generate unique task IDs
let nextId = Math.max(0, ...tasks.map(task => task.id)) + 1;

// Get all tasks
const getAllTasks = (req, res) => {
    let filteredTasks = tasks;

    const { status, priority, assignee } = req.query;

    if (status) {
        filteredTasks = filteredTasks.filter(
            task => task.status === status
        );
    }

    if (priority) {
        filteredTasks = filteredTasks.filter(
            task => task.priority === priority
        );
    }

    if (assignee) {
        filteredTasks = filteredTasks.filter(
            task => task.assignee.toLowerCase() === assignee.toLowerCase()
        );
    }

    // Pagination
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.max(1, Number(req.query.limit) || 10);

    const startIndex = (page - 1) * limit;

    const paginatedTasks = filteredTasks.slice(
        startIndex,
        startIndex + limit
    );

    res.json({
        totalTasks: filteredTasks.length,
        currentPage: page,
        totalPages: Math.ceil(filteredTasks.length / limit),
        tasks: paginatedTasks
    });
};

// Create a new task
const createTask = (req, res) => {
    const newTask = {
        id: nextId++,
        title: req.body.title,
        description: req.body.description,
        assignee: req.body.assignee,
        priority: req.body.priority,
        status: 'pending'
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

// Get a task by ID
const getTaskById = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.json(task);
};

// Update a task
const updateTask = (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.assignee = req.body.assignee ?? task.assignee;
    task.priority = req.body.priority ?? task.priority;
    task.status = req.body.status ?? task.status;

    res.json(task);
};

// Delete a task
const deleteTask = (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1);

    res.json({
        message: 'Task deleted successfully',
        task: deletedTask[0]
    });
};

module.exports = {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
};
