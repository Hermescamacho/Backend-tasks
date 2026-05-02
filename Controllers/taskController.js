const fs = require('fs');
const path = require('path');

const tasksFile = path.join(__dirname, '../data/tasks.txt');

const readTasks = () => {
    try {
        if (!fs.existsSync(tasksFile)) {
            return [];
        }
        const data = fs.readFileSync(tasksFile, 'utf-8');
        return JSON.parse(data) ;
    }catch (err) {
        return [];
    }


};

const saveTasks = (tasks) => {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
};

exports.createTask = (req, res) => {
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    };
    const tasks = readTasks();  
    tasks.push(newTask);
    saveTasks(tasks);
    res.json(newTask);
}    

exports.getAllTasks = (req,res) => {
    const tasks = readTasks();
    res.json(tasks);
}

exports.deleteTasks = (req,res) =>{
    let tasks = readTasks();
    const id = parseInt(req.params.id);
    taks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    res.json({messsage: 'tarea eliminada con  exito no queda registro de esta tarea y se ha eliminado por siempre de la fas de la tierra.'});
}