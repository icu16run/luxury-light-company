import useTranslation from 'next-translate/useTranslation';

export default function Home() {
	const { t } = useTranslation('common');
	return (
		<section className="h-[calc(100vh-96px)] flex flex-col items-center justify-center px-4 text-center">
			<h1 className="text-5xl font-heading text-gold">{t('home')}</h1>
			<p className="mt-4 max-w-xl">
				Discover over 300 bespoke lighting fixtures. Our Downers Grove showroom opens this month.
			</p>
			<a href="/shop" className="mt-8 inline-block px-8 py-4 bg-gold text-black rounded uppercase">
				{t('shop')}
			</a>
		</section>
	);
}
