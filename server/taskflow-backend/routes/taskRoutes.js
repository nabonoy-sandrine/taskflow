const express = require('express');
const router = express.Router();

// Importer les contrôleurs
const { 
    getAllTasks, 
    createTask, 
    updateTaskStatus, 
    deleteTask,
    getTaskById
} = require('../controllers/taskController');

// Définir les routes
router.get('/', getAllTasks);
router.post('/', createTask);
router.put('/:id', updateTaskStatus);
router.delete('/:id', deleteTask);
router.get('/:id', getTaskById);

module.exports = router;