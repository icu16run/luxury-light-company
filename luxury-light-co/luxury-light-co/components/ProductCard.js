import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ item }) {
	return (
		<div className="bg-black border border-gray-800 p-4 rounded-lg">
			<Image
				src={item.imageUrl}
				alt={item.description}
				width={300}
				height={200}
				objectFit="cover"
			/>
			<h3 className="mt-4 font-heading text-gold">{item.description}</h3>
			<p className="mt-1">${item.retailPrice.toFixed(2)}</p>
			<Link href={`/shop/${item.itemID}`}>
				<a className="mt-3 block px-4 py-2 bg-gold text-midnight rounded text-center">
					View
				</a>
			</Link>
		</div>
	);
}
