import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children, title = 'Luxury Light Co.' }) {
	return (
		<>
			<Head>
				<title>{title}</title>
				<meta name="description" content="High-end lighting fixtures." />
			</Head>
			<Header />
			<main className="bg-midnight">{children}</main>
			<Footer />
		</>
	);
}
