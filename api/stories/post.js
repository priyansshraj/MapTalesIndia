import clientPromise from '../db.js';
import admin from 'firebase-admin';

// Initializing Firebase Admin SDK
if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method Not Allowed' });
    }

    try {
        const { authorization } = req.headers;
        if (!authorization || !authorization.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        const idToken = authorization.split('Bearer ')[1];
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        const uid = decodedToken.uid;

        const { title, text, imageUrl, location, address } = req.body;

        if (!title || !text || !location || !location.coordinates || location.coordinates.length !== 2) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const client = await clientPromise;
        const db = client.db('maptalesindia');
        const stories = db.collection('stories');

        const newStory = {
            title,
            text,
            imageUrl,
            location,
            address,
            authorUid: uid,
            createdAt: new Date(),
        };

        const result = await stories.insertOne(newStory);

        res.status(201).json({ message: 'Story created successfully', storyId: result.insertedId });

    } catch (error) {
        console.error('Error creating story:', error);
        if (error.code === 'auth/id-token-expired') {
            return res.status(401).json({ message: 'Token expired, please log in again.' });
        }
        res.status(500).json({ message: 'Internal Server Error' });
    }
    // No client.close() needed here because we are caching the connection
}
