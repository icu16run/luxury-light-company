import Client from 'shopify-buy';

const client = Client.buildClient({
	domain: process.env.SHOPIFY_STORE_DOMAIN,
	storefrontAccessToken: process.env.SHOPIFY_STOREFRONT_TOKEN
});

export async function fetchProductsSF() {
	const products = await client.product.fetchAll();
	return products.map(p => ({
		itemID: p.id.split('/').pop(),
		description: p.title,
		retailPrice: parseFloat(p.variants[0].price),
		imageUrl: p.images[0]?.src
	}));
}

export async function fetchProductSF(id) {
	const raw = await client.product.fetch(id);
	return {
		itemID: raw.id.split('/').pop(),
		description: raw.title,
		retailPrice: parseFloat(raw.variants[0].price),
		images: raw.images.map(i => i.src),
		variantId: raw.variants[0].id
	};
}

export async function createCheckoutSF(variantId, qty = 1) {
	const checkout = await client.checkout.create();
	await client.checkout.addLineItems(checkout.id, [{ variantId, quantity: qty }]);
	return checkout.webUrl;
}
