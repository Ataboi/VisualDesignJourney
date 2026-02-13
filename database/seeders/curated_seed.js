const db = require('../../app/models');
const bcrypt = require('bcryptjs');

async function seedCurated() {
    try {
        console.log('🌱 Starting Curated Seed...');

        // 1. Sync DB to ensure schema is up to date (Fix for missing columns)
        await db.sequelize.sync({ alter: true });

        const passwordHash = await bcrypt.hash('password', 10);

        // --- DESIGNERS ---
        const designers = [
            {
                username: 'elias_mono',
                email: 'elias@vdj.com',
                password: passwordHash,
                role: 'designer',
                title: 'Typography Specialist',
                bio: 'Obsessed with Swiss Style and variable fonts. Less is more.',
                location: 'Berlin, DE',
                avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=EM&backgroundColor=000000&textColor=ffffff',
                skills: ['Typography', 'Editorial', 'Print']
            },
            {
                username: 'sarah_ux',
                email: 'sarah@vdj.com',
                password: passwordHash,
                role: 'designer',
                title: 'Product Designer',
                bio: 'Building systems that scale. Currently into complex fintech interfaces.',
                location: 'London, UK',
                avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SU&backgroundColor=f0f0f0&textColor=000000',
                skills: ['Figma', 'Design Systems', 'Prototyping']
            },
            {
                username: 'kai_brutal',
                email: 'kai@vdj.com',
                password: passwordHash,
                role: 'designer',
                title: 'Creative Developer',
                bio: 'Code as material. WebGL, Three.js, and raw HTML.',
                location: 'Remote / Tokyo',
                avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=KB&backgroundColor=ff0000&textColor=ffffff',
                skills: ['WebGL', 'Creative Coding', 'Brutalism']
            },
            {
                username: 'lena_brand',
                email: 'lena@vdj.com',
                password: passwordHash,
                role: 'designer',
                title: 'Brand Strategist',
                bio: 'Helping startups find their visual voice. Minimalist approach.',
                location: 'New York, US',
                avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=LB&backgroundColor=0000ff&textColor=ffffff',
                skills: ['Branding', 'Strategy', 'Identity']
            }
        ];

        const createdUsers = [];
        for (const d of designers) {
            const user = await db.User.create(d);
            createdUsers.push(user);
            console.log(`Created user: ${user.username}`);
        }

        // --- PROJECTS ---
        const projects = [
            {
                userId: createdUsers[0].id, // Elias
                title: 'Helvetica Now Specimen',
                description: 'A study on the modern application of Helvetica.',
                images: ['https://placehold.co/600x400/000000/ffffff?text=Typography'],
                tags: ['Typography', 'Print'],
                visibility: 'public'
            },
            {
                userId: createdUsers[1].id, // Sarah
                title: 'CoinBase Dashboard Redesign',
                description: 'Concept for a cleaner crypto trading experience.',
                images: ['https://placehold.co/600x400/f0f0f0/000000?text=UI+Design'],
                tags: ['UI', 'Fintech'],
                visibility: 'public'
            },
            {
                userId: createdUsers[2].id, // Kai
                title: 'Raw Web Experiment',
                description: 'A website that decays over time based on visitor count.',
                images: ['https://placehold.co/600x400/ff0000/ffffff?text=WebGL'],
                tags: ['Code', 'Art'],
                visibility: 'public'
            }
        ];

        for (const p of projects) {
            await db.Project.create(p);
        }
        console.log('Projects created.');

        // --- JOB LEADS & CHATS ---

        // 1. Lena passes a job to Elias (Brand -> Type)
        const job1 = await db.JobLead.create({
            fromUserId: createdUsers[3].id, // Lena
            toUserId: createdUsers[0].id,   // Elias
            description: '**Custom Typeface Needed**\n\nHey Elias, client needs a bespoke display font for their rebrand. Budget is healthy.',
            budget_range: '$3k - $5k',
            status: 'pending'
        });

        // Chat logic
        const chat1 = await db.ChatRoom.create({
            participants: [createdUsers[3].id, createdUsers[0].id].sort((a, b) => a - b),
            type: 'job',
            last_message: 'Custom Typeface Needed...',
            last_message_at: new Date()
        });

        await db.Message.create({
            chatRoomId: chat1.id,
            senderId: createdUsers[3].id,
            content: `✨ **New Opportunity Shared**\n\nTitle: Custom Typeface Needed\nBudget: $3k - $5k\n\n[View Job Details](/jobs/${job1.id})`,
            is_system_message: true,
            seen_by: []
        });

        await db.Message.create({
            chatRoomId: chat1.id,
            senderId: createdUsers[3].id,
            content: "Think this is perfect for you. Let me know if you have capacity.",
            seen_by: []
        });

        // 2. Sarah passes job to Kai (Product -> Dev)
        const job2 = await db.JobLead.create({
            fromUserId: createdUsers[1].id, // Sarah
            toUserId: createdUsers[2].id,   // Kai
            description: '**Landing Page Animation**\n\nNeed some crazy WebGL scroll effects for this fintech landing page.',
            budget_range: '$2k',
            status: 'pending'
        });

        const chat2 = await db.ChatRoom.create({
            participants: [createdUsers[1].id, createdUsers[2].id].sort((a, b) => a - b),
            type: 'job',
            last_message: 'Landing Page Animation...',
            last_message_at: new Date()
        });

        await db.Message.create({
            chatRoomId: chat2.id,
            senderId: createdUsers[1].id,
            content: `✨ **New Opportunity Shared**\n\nTitle: Landing Page Animation\nBudget: $2k\n\n[View Job Details](/jobs/${job2.id})`,
            is_system_message: true,
            seen_by: []
        });

        console.log('✅ Curated Seed Complete. The Vibe is set.');

    } catch (error) {
        console.error('Seed Error:', error);
    }
}

seedCurated();
