import { NextApiRequest, NextApiResponse } from 'next';
import { TableNames } from '@/models/interfaces/tableNames';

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

	const { table, where } = req.body;

	if (!table) {
		return res.status(400).json({ error: 'Table name is required' });
	}

	try {
		// Security: Validate table name against whitelist
		const validTables: string[] = Object.values(TableNames);
		if (!validTables.includes(table)) {
			return res.status(400).json({ error: 'Invalid table name' });
		}

		let query = `SELECT COUNT(*) FROM ${table}`;
		const params: any[] = [];
		let paramIndex = 1;

		// WHERE clause handling
		if (where && Object.keys(where).length > 0) {
			const conditions = Object.keys(where)
				.map((key) => {
					const value = where[key];
					if (Array.isArray(value)) {
						params.push(value);
						const condition = `${key} = ANY($${paramIndex})`;
						paramIndex++;
						return condition;
					} else {
						params.push(value);
						const condition = `${key} = $${paramIndex}`;
						paramIndex++;
						return condition;
					}
				})
				.join(' AND ');

			query += ` WHERE ${conditions}`;
		}

		const result = await pool.query(query, params);
		const count = parseInt(result.rows[0].count, 10);

		res.status(200).json({ count });
	} catch (error) {
		console.error('Error counting rows:', error);
		res.status(500).json({ error: 'Internal Server Error' });
	}
}
