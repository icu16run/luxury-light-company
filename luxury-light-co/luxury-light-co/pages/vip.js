import { useState } from 'react';

export default function VIP() {
	const [file, setFile] = useState(null);

	async function uploadCard() {
		const form = new FormData();
		form.append('card', file);
		await fetch('/api/upload-card', { method: 'POST', body: form });
		alert('VIP card received!');
	}

	return (
		<div className="p-8 max-w-xl mx-auto">
			<h2 className="text-2xl font-heading text-gold">Join Our VIP Program</h2>
			{file ? (
				<div className="mt-4">
					<p>File: {file.name}</p>
					<button onClick={uploadCard} className="mt-2 bg-gold text-black py-2 px-4 rounded">
						Sign Up
					</button>
				</div>
			) : (
				<input type="file" onChange={e => setFile(e.target.files[0])} className="mt-4" />
			)}
		</div>
	);
}
