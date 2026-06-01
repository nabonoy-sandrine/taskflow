const Task = require('../models/Task');

// GET - Récupérer toutes les tâches
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", error });
    }
};

// GET - Récupérer une seule tâche par ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        res.status(200).json(task);
    } catch (error) {
        res.status(404).json({ message: "Tâche introuvable", error });
    }
};

// POST - Créer une nouvelle tâche
const createTask = async (req, res) => {
    try {
        const nouvelleTask = new Task(req.body);
        const taskSauvegardee = await nouvelleTask.save();
        res.status(201).json(taskSauvegardee);
    } catch (error) {
        res.status(400).json({ message: "Données invalides", error });
    }
};

// PUT - Modifier le statut d'une tâche
const updateTaskStatus = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({ message: "Erreur mise à jour", error });
    }
};

// DELETE - Supprimer une tâche
const deleteTask = async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Tâche supprimée avec succès !" });
    } catch (error) {
        res.status(500).json({ message: "Erreur suppression", error });
    }
};

module.exports = { getAllTasks, getTaskById, createTask, updateTaskStatus, deleteTask };