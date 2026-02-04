require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Task = require('../models/Task');

const seedData = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Task.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Create demo users
        const demoUsers = [
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                bio: 'Full-stack developer passionate about building modern web applications.',
                avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff'
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123',
                bio: 'Frontend developer specializing in React and modern UI/UX design.',
                avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=ec4899&color=fff'
            },
            {
                name: 'Demo User',
                email: 'demo@example.com',
                password: 'demo123',
                bio: 'Demo account for testing purposes.',
                avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=10b981&color=fff'
            }
        ];

        const users = await User.create(demoUsers);
        console.log('👥 Created demo users');

        // Create demo tasks for first user
        const demoTasks = [
            {
                title: 'Complete project documentation',
                description: 'Write comprehensive README and API documentation',
                status: 'in-progress',
                priority: 'high',
                user: users[0]._id
            },
            {
                title: 'Implement user authentication',
                description: 'Set up JWT-based authentication with bcrypt password hashing',
                status: 'completed',
                priority: 'high',
                user: users[0]._id
            },
            {
                title: 'Design responsive UI',
                description: 'Create mobile-first responsive design using TailwindCSS',
                status: 'completed',
                priority: 'medium',
                user: users[0]._id
            },
            {
                title: 'Add search functionality',
                description: 'Implement search and filter features for task list',
                status: 'todo',
                priority: 'medium',
                user: users[0]._id
            },
            {
                title: 'Write unit tests',
                description: 'Add comprehensive test coverage for API endpoints',
                status: 'todo',
                priority: 'low',
                user: users[0]._id
            }
        ];

        await Task.create(demoTasks);
        console.log('📝 Created demo tasks');

        console.log('\n✨ Seed data created successfully!\n');
        console.log('Demo credentials:');
        console.log('1. Email: john@example.com | Password: password123');
        console.log('2. Email: jane@example.com | Password: password123');
        console.log('3. Email: demo@example.com | Password: demo123\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
};

seedData();
