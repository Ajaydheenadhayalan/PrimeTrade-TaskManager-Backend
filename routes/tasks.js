const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');
const Task = require('../models/Task');

// @route   GET /api/v1/tasks
// @desc    Get all tasks for current user (with search and filter)
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { search, status, priority, sortBy = 'createdAt', order = 'desc' } = req.query;

        // Build query
        const query = { user: req.user._id };

        // Search by title or description
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        // Filter by status
        if (status && ['todo', 'in-progress', 'completed'].includes(status)) {
            query.status = status;
        }

        // Filter by priority
        if (priority && ['low', 'medium', 'high'].includes(priority)) {
            query.priority = priority;
        }

        // Build sort object
        const sortOrder = order === 'asc' ? 1 : -1;
        const sort = { [sortBy]: sortOrder };

        // Execute query
        const tasks = await Task.find(query).sort(sort);

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        console.error('Get tasks error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error while fetching tasks'
        });
    }
});

// @route   POST /api/v1/tasks
// @desc    Create a new task
// @access  Private
router.post('/', protect, [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').optional().trim(),
    body('status').optional().isIn(['todo', 'in-progress', 'completed']).withMessage('Invalid status'),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority')
], async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { title, description, status, priority } = req.body;

        // Create task
        const task = await Task.create({
            title,
            description: description || '',
            status: status || 'todo',
            priority: priority || 'medium',
            user: req.user._id
        });

        res.status(201).json({
            success: true,
            task
        });
    } catch (error) {
        console.error('Create task error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error while creating task'
        });
    }
});

// @route   GET /api/v1/tasks/:id
// @desc    Get single task
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        // Make sure user owns the task
        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                error: 'Not authorized to access this task'
            });
        }

        res.status(200).json({
            success: true,
            task
        });
    } catch (error) {
        console.error('Get task error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        res.status(500).json({
            success: false,
            error: 'Server error while fetching task'
        });
    }
});

// @route   PUT /api/v1/tasks/:id
// @desc    Update task
// @access  Private
router.put('/:id', protect, [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('description').optional().trim(),
    body('status').optional().isIn(['todo', 'in-progress', 'completed']).withMessage('Invalid status'),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority')
], async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        // Make sure user owns the task
        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                error: 'Not authorized to update this task'
            });
        }

        const { title, description, status, priority } = req.body;

        // Build update object
        const updateFields = {};
        if (title !== undefined) updateFields.title = title;
        if (description !== undefined) updateFields.description = description;
        if (status !== undefined) updateFields.status = status;
        if (priority !== undefined) updateFields.priority = priority;
        updateFields.updatedAt = Date.now();

        // Update task
        task = await Task.findByIdAndUpdate(
            req.params.id,
            updateFields,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            task
        });
    } catch (error) {
        console.error('Update task error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        res.status(500).json({
            success: false,
            error: 'Server error while updating task'
        });
    }
});

// @route   DELETE /api/v1/tasks/:id
// @desc    Delete task
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        // Make sure user owns the task
        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                error: 'Not authorized to delete this task'
            });
        }

        await task.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });
    } catch (error) {
        console.error('Delete task error:', error);

        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                error: 'Task not found'
            });
        }

        res.status(500).json({
            success: false,
            error: 'Server error while deleting task'
        });
    }
});

module.exports = router;
