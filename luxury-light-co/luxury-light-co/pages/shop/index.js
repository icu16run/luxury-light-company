import { fetchProductsLS, fetchProductsSF } from '@/lib/lightspeed';
import { fetchProductsSF as fetchSF } from '@/lib/shopify';
import ProductCard from '@/components/ProductCard';

export async function getServerSideProps() {
	const items = process.env.USE_SHOPIFY === 'true'
		? await fetchSF()
		: await fetchProductsLS();
	return { props: { items } };
}

export default function Shop({ items }) {
	return (
		<div className="p-8 max-w-7xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
			{items.map(item => <ProductCard key={item.itemID} item={item} />)}
		</div>
	);
}
