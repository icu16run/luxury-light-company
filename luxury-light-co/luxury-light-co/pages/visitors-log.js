import { useState } from 'react';

export default function VisitorsLog() {
	const [file, setFile] = useState(null);

	async function uploadCard() {
		const form = new FormData();
		form.append('card', file);
		await fetch('/api/upload-card', { method: 'POST', body: form });
		alert('Uploaded!');
	}

	return (
		<div className="p-8 max-w-xl mx-auto">
			<h2 className="text-2xl font-heading text-gold">Visitors Log</h2>
			{file ? (
				<div className="mt-4">
					<p>Ready to upload: {file.name}</p>
					<button onClick={uploadCard} className="mt-2 bg-gold text-black py-2 px-4 rounded">
						Upload
					</button>
				</div>
			) : (
				<input type="file" onChange={e => setFile(e.target.files[0])} className="mt-4" />
			)}
		</div>
	);
}
