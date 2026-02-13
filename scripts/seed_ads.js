const db = require('../app/models');

async function seedAds() {
    try {
        await db.AdPlacement.bulkCreate([
            {
                location: 'landing_hero',
                enabled: true,
                code_snippet: '<div style="background:#eee; padding:20px;">Horizontal Ad Banner (728x90)</div>'
            },
            {
                location: 'feed_interstitial',
                enabled: true,
                code_snippet: '<div style="background:#eee; padding:20px;">Feed Ad (Native Style)</div>'
            },
            {
                location: 'profile_footer',
                enabled: true,
                code_snippet: '<div style="background:#eee; padding:20px;">Footer Ad (Responsive)</div>'
            }
        ]);
        console.log('Ads seeded');
    } catch (error) {
        console.error('Seed error:', error);
    }
}

seedAds();
