import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

export default function RecommendedProducts({ currentId }) {
	const [recs, setRecs] = useState([]);

	useEffect(() => {
		fetch(`/api/recommendations?itemID=${currentId}`)
			.then(r => r.json())
			.then(setRecs);
	}, [currentId]);

	if (!recs.length) return null;

	return (
		<section className="max-w-7xl mx-auto py-12 px-4">
			<h2 className="font-heading text-2xl text-gold mb-6">You May Also Like</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
				{recs.map(i => <ProductCard key={i.itemID} item={i} />)}
			</div>
		</section>
	);
}
