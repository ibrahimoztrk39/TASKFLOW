const validateTask = (req, res, next) => {
    const { title, assignee, priority } = req.body;

    // Check required fields
    if (!title || !assignee || !priority) {
        return res.status(400).json({
            message: 'Title, assignee and priority are required.'
        });
    }

    // Check priority values
    const validPriorities = ['low', 'medium', 'high'];

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({
            message: 'Priority must be low, medium or high.'
        });
    }

    next();
};

module.exports = validateTask;