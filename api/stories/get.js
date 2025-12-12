import clientPromise from '../db.js';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    try {
        const client = await clientPromise;
        const db = client.db('maptalesindia');
        const stories = db.collection('stories');

        // Ensure geospatial index exists. In a real app, you'd do this once.
        await stories.createIndex({ location: "2dsphere" });

        let query = {};
        const { bbox } = req.query;

        if (bbox) {
            const [minLng, minLat, maxLng, maxLat] = bbox.split(',').map(parseFloat);
            query = {
                location: {
                    $geoWithin: {
                        $box: [
                            [minLng, minLat],
                            [maxLng, maxLat]
                        ]
                    }
                }
            };
        }

        const storyList = await stories.find(query).sort({ createdAt: -1 }).limit(50).toArray();

        res.status(200).json(storyList);

    } catch (error) {
        console.error('Error fetching stories:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
    // No client.close() needed here
}
