import Link from 'next/link';
import useTranslation from 'next-translate/useTranslation';
import Image from 'next/image';

export default function Header() {
	const { t, lang } = useTranslation('common');
	return (
		<header className="bg-midnight py-4 px-8 flex items-center justify-between">
			<Link href="/" locale={lang}>
				<a><Image src="/logo.png" width={180} height={50} alt="Logo" /></a>
			</Link>
			<nav className="space-x-6 font-heading text-gold uppercase">
				{['home','shop','about','visitors','vip','account','contact'].map(key => (
					<Link key={key} href={key==='home'?'/':`/${key}`} locale={lang}>
						<a>{t(key)}</a>
					</Link>
				))}
			</nav>
		</header>
	);
}
