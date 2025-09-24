export default function handler(req, res) {
	// stub: you'd look up real order status here
	res.status(200).json({ order: '12345', status: 'Processing', total: 299.99 });
}
