const express = require('express')
const router = express.Router();
const taskController = require('../Controllers/taskController');

router.get('/', taskController.getAllTasks);

router.post('/', taskController.createTask);

router.delete('/:id', taskController.deleteTasks);
module.exports = router;