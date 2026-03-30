const express = require('express');
const router = express.Router();
const Goal = require('../models/Goal');

// Get all goals
router.get('/', async (req, res) => {
    try {
        const goals = await Goal.find().sort({ createdAt: -1 });
        res.json(goals);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a goal
router.post('/', async (req, res) => {
    const goal = new Goal(req.body);
    try {
        const newGoal = await goal.save();
        res.status(201).json(newGoal);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update a goal
router.patch('/:id', async (req, res) => {
    try {
        const goal = await Goal.findById(req.params.id);
        if (!goal) return res.status(404).json({ message: 'Goal not found' });

        if (req.body.title) goal.title = req.body.title;
        if (req.body.subtasks) goal.subtasks = req.body.subtasks;
        if (req.body.completed !== undefined) goal.completed = req.body.completed;

        // Auto calculate progress
        if (goal.subtasks && goal.subtasks.length > 0) {
            const completedSubtasks = goal.subtasks.filter(s => s.completed).length;
            goal.progress = Math.round((completedSubtasks / goal.subtasks.length) * 100);
            if (goal.progress === 100) goal.completed = true;
        }

        const updatedGoal = await goal.save();
        res.json(updatedGoal);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete a goal
router.delete('/:id', async (req, res) => {
    try {
        await Goal.findByIdAndDelete(req.params.id);
        res.json({ message: 'Goal deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
