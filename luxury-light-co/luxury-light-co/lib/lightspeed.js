import axios from 'axios';

const BASE = `${process.env.NEXT_PUBLIC_LIGHTSPEED_BASE_URL}/${process.env.LIGHTSPEED_ACCOUNT_ID}`;

export async function fetchProductsLS() {
	const res = await axios.get(`${BASE}/Item.json`, {
		headers: { Authorization: `Bearer ${process.env.LIGHTSPEED_API_TOKEN}` },
		params: { showVariants: true }
	});
	return res.data.Items;
}

export async function fetchProductLS(id) {
	const res = await axios.get(`${BASE}/Item/${id}.json`, {
		headers: { Authorization: `Bearer ${process.env.LIGHTSPEED_API_TOKEN}` }
	});
	return res.data.Item;
}
