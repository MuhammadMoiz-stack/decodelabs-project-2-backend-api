const fs = require('fs');
const path = require('path');

const tasksFilePath = path.join(__dirname, '../data/tasks.json');

const getTasks = () => {
    const data = fs.readFileSync(tasksFilePath);
    return JSON.parse(data);
};

const saveTasks = (tasks) => {
    fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));
};

exports.getAllTasks = (req, res, next) => {
    try {
        const tasks = getTasks();
        res.status(200).json({ success: true, data: tasks });
    } catch (error) {
        next(error);
    }
};

exports.getTaskById = (req, res, next) => {
    try {
        const tasks = getTasks();
        const task = tasks.find(t => t.id === parseInt(req.params.id));
        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

exports.createTask = (req, res, next) => {
    try {
        const tasks = getTasks();
        const newTask = {
            id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            status: req.body.status || 'Pending',
            createdAt: new Date()
        };
        tasks.push(newTask);
        saveTasks(tasks);
        res.status(201).json({ success: true, data: newTask });
    } catch (error) {
        next(error);
    }
};

exports.updateTask = (req, res, next) => {
    try {
        const tasks = getTasks();
        const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
        if (index === -1) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        
        const updatedTask = {
            ...tasks[index],
            title: req.body.title || tasks[index].title,
            description: req.body.description || tasks[index].description,
            priority: req.body.priority || tasks[index].priority,
            status: req.body.status || tasks[index].status,
            updatedAt: new Date()
        };
        
        tasks[index] = updatedTask;
        saveTasks(tasks);
        res.status(200).json({ success: true, data: updatedTask });
    } catch (error) {
        next(error);
    }
};

exports.deleteTask = (req, res, next) => {
    try {
        const tasks = getTasks();
        const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
        if (index === -1) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        
        tasks.splice(index, 1);
        saveTasks(tasks);
        res.status(200).json({ success: true, message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};
