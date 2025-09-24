import { fetchProductsLS, fetchProductsSF } from './lightspeed';

export async function getRecommendations(currentId) {
	const items = process.env.USE_SHOPIFY === 'true'
		? await fetchProductsSF()
		: await fetchProductsLS();

	const current = items.find(i => i.itemID === currentId);
	const cat = current?.CategoryID || items[0]?.CategoryID;

	return items
		.filter(i => i.itemID !== currentId && i.CategoryID === cat)
		.slice(0, 4);
}
