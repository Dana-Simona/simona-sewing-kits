import { NextApiRequest, NextApiResponse } from 'next';
const { Pool } = require('pg');

const pool = new Pool({
	user: process.env.NEXT_PUBLIC_DB_USER,
	host: process.env.NEXT_PUBLIC_DB_HOST,
	database: process.env.NEXT_PUBLIC_DB_NAME,
	password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
	port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
});

interface ArrayUpdateOperations {
	$append?: any | any[];
}

function isArrayOperation(obj: any): obj is ArrayUpdateOperations {
	return (
		typeof obj === 'object' &&
		obj !== null &&
		!Array.isArray(obj) &&
		'$append' in obj
	);
}

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
) {
	if (req.method !== 'PUT') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

	const { table, where, updateFields } = req.body;

	if (!table || !updateFields || typeof updateFields !== 'object') {
		return res
			.status(400)
			.json({ error: 'Table name and update fields are required' });
	}

	try {
		const whereClause = Object.keys(where || {})
			.map((key, index) => `${key} = $${index + 1}`)
			.join(' AND ');
		const whereValues = Object.values(where || {});

		const fieldsToFetch = Object.keys(updateFields).filter(
			(field) => typeof updateFields[field] === 'function'
		);

		let currentData: Record<string, any> = {};

		if (fieldsToFetch.length > 0) {
			const fetchQuery = `SELECT ${fieldsToFetch.join(
				', '
			)} FROM ${table} ${whereClause ? `WHERE ${whereClause}` : ''}`;
			const fetchResult = await pool.query(fetchQuery, whereValues);
			if (fetchResult.rows.length > 0) {
				currentData = fetchResult.rows[0];
			}
		}

		const updateClauses: string[] = [];
		const updateValues: any[] = [];
		let paramIndex = whereValues.length;

		for (const [field, updateLogic] of Object.entries(updateFields)) {
			if (
				isArrayOperation(updateLogic) &&
				updateLogic.$append !== undefined
			) {
				updateClauses.push(`${field} = ${field} || $${++paramIndex}`);
				updateValues.push(
					Array.isArray(updateLogic.$append)
						? updateLogic.$append
						: [updateLogic.$append]
				);
				continue;
			}

			if (typeof updateLogic === 'function') {
				if (currentData[field] !== undefined) {
					const newValue = updateLogic(currentData[field]);
					updateClauses.push(`${field} = $${++paramIndex}`);
					updateValues.push(newValue);
				}
			} else {
				updateClauses.push(`${field} = $${++paramIndex}`);
				updateValues.push(updateLogic);
			}
		}

		if (updateClauses.length === 0) {
			return res
				.status(400)
				.json({ error: 'No valid update fields provided' });
		}

		const query = `
      UPDATE ${table}
      SET ${updateClauses.join(', ')}
      ${whereClause ? `WHERE ${whereClause}` : ''}
    `;

		const result = await pool.query(query, [
			...whereValues,
			...updateValues,
		]);
		res.status(200).json({ updatedRows: result.rowCount });
	} catch (error) {
		console.error('Error updating data:', error);
		res.status(500).json({ error: 'Internal Server Error' });
	}
}
