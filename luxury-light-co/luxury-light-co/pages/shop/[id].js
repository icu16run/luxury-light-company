import { fetchProductLS } from '@/lib/lightspeed';
import { fetchProductSF, createCheckoutSF } from '@/lib/shopify';
import RecommendedProducts from '@/components/RecommendedProducts';

export async function getServerSideProps({ params }) {
	const item = process.env.USE_SHOPIFY === 'true'
		? await fetchProductSF(params.id)
		: await fetchProductLS(params.id);
	return { props: { item } };
}

export default function ProductPage({ item }) {
	const handleCheckout = async () => {
		if (process.env.USE_SHOPIFY === 'true') {
			const url = await createCheckoutSF(item.variantId);
			window.location.href = url;
		} else {
			const res = await fetch('/api/checkout_sessions', {
				method: 'POST',
				headers: { 'Content-Type':'application/json' },
				body: JSON.stringify({ price: item.retailPrice * 100, name: item.description })
			});
			const { url } = await res.json();
			window.location.href = url;
		}
	};

	return (
		<div className="p-8 max-w-3xl mx-auto">
			<img src={item.imageUrl || item.images[0]} alt={item.description} className="w-full h-60 object-cover rounded"/>
			<h1 className="mt-6 text-3xl font-heading text-gold">{item.description}</h1>
			<p className="mt-2 text-xl">${item.retailPrice.toFixed(2)}</p>
			<button onClick={handleCheckout} className="mt-4 bg-gold text-black py-2 px-6 rounded uppercase">
				Buy Now
			</button>
			<RecommendedProducts currentId={item.itemID} />
		</div>
	);
}
