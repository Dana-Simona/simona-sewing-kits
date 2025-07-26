import { NextApiRequest, NextApiResponse } from 'next';

const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.NEXT_PUBLIC_DB_USER,
    host: process.env.NEXT_PUBLIC_DB_HOST,
    database: process.env.NEXT_PUBLIC_DB_NAME,
    password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
    port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { table, newRow } = req.body;

    if (!table || !newRow || typeof newRow !== 'object') {
        return res.status(400).json({ error: 'Table name and new data are required' });
    }

    try {
        // Build INSERT query
        const columns = Object.keys(newRow);
        const values = Object.values(newRow);
        const placeholders = columns.map((_, index) => `$${index + 1}`);

        const query = `
            INSERT INTO ${table} (${columns.join(', ')})
            VALUES (${placeholders.join(', ')})
            RETURNING *;
        `;

        const result = await pool.query(query, values);
        
        if (result.rows.length > 0) {
            res.status(201).json({ createdRow: result.rows[0] });
        } else {
            res.status(500).json({ error: 'Failed to create record' });
        }
    } catch (error) {
        console.error('Error creating data:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}