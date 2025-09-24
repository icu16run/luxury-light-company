import nodemailer from 'nodemailer';

export default async function handler(req, res) {
	if (req.method === 'POST') {
		const { name, email, message } = req.body || Object.fromEntries(req.body);
		// configure transporter (e.g. SendGrid SMTP)
		const transporter = nodemailer.createTransport({ /* your SMTP creds */ });
		await transporter.sendMail({
			from: email,
			to: 'your@luxurylightco.com',
			subject: `Contact form: ${name}`,
			text: message
		});
		return res.status(200).json({ success: true });
	}
	res.status(405).end();
}
