exports.validateTask = (req, res, next) => {
    const { title, description, priority } = req.body;
    const errors = [];

    if (!title || title.trim() === '') {
        errors.push('Title is required');
    }
    if (!description || description.trim() === '') {
        errors.push('Description is required');
    }
    if (!priority || !['Low', 'Medium', 'High'].includes(priority)) {
        errors.push('Valid priority is required (Low, Medium, High)');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors
        });
    }

    next();
};
