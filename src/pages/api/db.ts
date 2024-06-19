// pages/api/db.ts
import { NextApiRequest, NextApiResponse } from 'next';
const { Client } = require('pg');

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const client = new Client({
        user: process.env.NEXT_PUBLIC_DB_USER,
        password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
        host: process.env.NEXT_PUBLIC_DB_HOST,
        port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
        database: process.env.NEXT_PUBLIC_DB_NAME,
    });

    try {
        await client.connect();
        console.log('Connected to PostgreSQL database');

        const result = await client.query('SELECT * FROM users');
        console.log('Query result:', result.rows);

        res.status(200).json(result.rows);
    } catch (err: any) {
        console.error('Error connecting to PostgreSQL database', err);
        res.status(500).json({ error: 'Error connecting to PostgreSQL database', details: err.message });
    } finally {
        await client.end();
    }
}
