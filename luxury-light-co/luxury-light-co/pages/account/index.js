import useTranslation from 'next-translate/useTranslation';
import Link from 'next/link';

export default function Account() {
	const { t } = useTranslation('common');
	return (
		<div className="p-8 max-w-xl mx-auto">
			<h2 className="text-2xl font-heading text-gold">{t('account')}</h2>
			<ul className="mt-4 space-y-2">
				<li><Link href="/account/orders"><a className="text-gold">Order Tracking</a></Link></li>
				<li><Link href="/account/profile"><a className="text-gold">Profile</a></Link></li>
			</ul>
		</div>
	);
}
