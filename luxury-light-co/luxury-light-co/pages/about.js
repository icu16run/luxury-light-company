import useTranslation from 'next-translate/useTranslation';

export default function About() {
	const { t } = useTranslation('common');
	return (
		<div className="p-8 max-w-3xl mx-auto">
			<h2 className="text-3xl font-heading text-gold">{t('about')}</h2>
			<p className="mt-4">
				Born from a love of sculptural illumination, we curate bespoke fixtures crafted for elegance and endurance.
			</p>
		</div>
	);
}
