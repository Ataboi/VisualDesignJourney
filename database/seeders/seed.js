const db = require('../../app/models');
const bcrypt = require('bcrypt');

const seed = async () => {
    try {
        await db.sequelize.sync({ force: true }); // Reset DB
        console.log('Database synced');

        // Create Admin
        const adminPassword = await bcrypt.hash('admin123', 10);
        const admin = await db.User.create({
            username: 'admin',
            email: 'admin@visualdesignjourney.com',
            password: adminPassword,
            role: 'admin',
            title: 'Platform Administrator',
            bio: 'Overseeing the community.',
            location: 'Global'
        });
        console.log('Admin created');

        // Create Designer 1
        const pass1 = await bcrypt.hash('password', 10);
        const designer1 = await db.User.create({
            username: 'johndoe',
            email: 'john@example.com',
            password: pass1,
            role: 'designer',
            title: 'Senior UI Designer',
            bio: 'Passionate about minimal interfaces and typography.',
            location: 'Berlin, Germany',
            skills: ['UI Design', 'Figma', 'Typography', 'Swiss Style']
        });

        // Create Designer 2
        const pass2 = await bcrypt.hash('password', 10);
        const designer2 = await db.User.create({
            username: 'janedoe',
            email: 'jane@example.com',
            password: pass2,
            role: 'designer',
            title: 'Brand Strategist',
            bio: 'Helping brands find their voice through visual identity.',
            location: 'New York, USA',
            skills: ['Branding', 'Logo Design', 'Strategy', 'Illustration']
        });

        // Create Project (Portfolio Item)
        await db.Project.create({
            userId: designer1.id,
            title: 'Minimalist Banking App',
            description: 'A concept for a clean, distraction-free banking experience.',
            images: ['https://via.placeholder.com/800x600.png?text=Banking+App+UI'],
            tags: ['App Design', 'Fintech', 'Minimal'],
            visibility: 'public'
        });

        // Create Job Lead
        await db.JobLead.create({
            fromUserId: designer2.id, // Sender
            toUserId: designer1.id,   // Recipient
            description: 'Looking for a specialist to help with a tech startup rebrand. Must have strong typography skills.',
            budget_range: '$1500 - $2500',
            status: 'pending'
        });

        console.log('Seed data created successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seed();
