import { NextApiRequest, NextApiResponse } from 'next';
const { Client } = require('pg');

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
	const client = new Client({
		user: process.env.NEXT_PUBLIC_DB_USER,
		password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
		host: process.env.NEXT_PUBLIC_DB_HOST,
		port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
		database: process.env.NEXT_PUBLIC_DB_NAME,
	});

	const { table, id } = req.query;

	try {
		await client.connect();

		let query;
		if (id) {
			query = `SELECT * FROM ${table} WHERE id = $1`;
		} else {
			query = `SELECT * FROM ${table}`;
		}

		const values = id ? [id] : [];
		const result = await client.query(query, values);

		res.status(200).json(result.rows);
	} catch (err: any) {
		console.error('Error connecting to PostgreSQL database', err);
		res.status(500).json({ error: 'Error connecting to PostgreSQL database', details: err.message });
	} finally {
		await client.end();
	}
};

export default handler;
