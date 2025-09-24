import { useState } from 'react';

export default function Contact() {
	const [sent, setSent] = useState(false);

	async function handleSubmit(e) {
		e.preventDefault();
		const form = new FormData(e.target);
		await fetch('/api/contact', { method: 'POST', body: form });
		setSent(true);
	}

	return (
		<div className="p-8 max-w-xl mx-auto">
			<h2 className="text-2xl font-heading text-gold">Contact Us</h2>
			{sent ? (
				<p className="mt-4">Thanks! We'll be in touch soon.</p>
			) : (
				<form onSubmit={handleSubmit} className="mt-4 space-y-4">
					<input name="name" required placeholder="Name" className="w-full p-2" />
					<input name="email" type="email" required placeholder="Email" className="w-full p-2" />
					<textarea name="message" required placeholder="Message" className="w-full p-2" />
					<button type="submit" className="bg-gold text-black py-2 px-4 rounded">
						Send
					</button>
				</form>
			)}
		</div>
	);
}
