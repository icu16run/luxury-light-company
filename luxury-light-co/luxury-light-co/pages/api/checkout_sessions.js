import { stripe } from '@/lib/stripe';

export default async function handler(req, res) {
	if (req.method === 'POST') {
		const { price, name } = req.body;
		const session = await stripe.checkout.sessions.create({
			payment_method_types: ['card'],
			line_items: [{ price_data: {
				currency: 'usd',
				product_data: { name },
				unit_amount: price
			}, quantity: 1 }],
			mode: 'payment',
			success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/account/orders`,
			cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN}/shop`
		});
		return res.status(200).json({ url: session.url });
	}
	res.setHeader('Allow', 'POST');
	res.status(405).end('Method Not Allowed');
}
