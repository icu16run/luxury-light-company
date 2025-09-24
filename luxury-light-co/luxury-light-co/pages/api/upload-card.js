import formidable from 'formidable-serverless';
import fs from 'fs';
import path from 'path';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
	const form = new formidable.IncomingForm({
		uploadDir: path.join(process.cwd(), '/public/cards'),
		keepExtensions: true
	});
	form.parse(req, (err, fields, files) => {
		if (err) return res.status(500).json({ error: err.message });
		res.status(200).json({ file: files.card.newFilename });
	});
}
