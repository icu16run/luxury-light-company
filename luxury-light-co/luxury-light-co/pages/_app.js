import '../styles/globals.css';
import Layout from '@/components/Layout';
import { useEffect } from 'react';
import Script from 'next/script';

function MyApp({ Component, pageProps }) {
	useEffect(() => {
		if (process.env.NEXT_PUBLIC_DOMAIN) {
			window.dataLayer = window.dataLayer || [];
			function gtag(){ dataLayer.push(arguments); }
			gtag('js', new Date());
			gtag('config', process.env.GA_MEASUREMENT_ID);
		}
	}, []);

	return (
		<>
			{/* Tawk.to */}
			{process.env.TAWKTO_WIDGET_ID && (
				<Script id="tawkto" strategy="afterInteractive">
					{`
						var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
						(function(){
							var s1=document.createElement("script"),
									s0=document.getElementsByTagName("script")[0];
							s1.async=true;
							s1.src='https://embed.tawk.to/${process.env.TAWKTO_WIDGET_ID}/default';
							s1.charset='UTF-8';
							s1.setAttribute('crossorigin','*');
							s0.parentNode.insertBefore(s1,s0);
						})();
					`}
				</Script>
			)}

			{/* Hotjar */}
			{process.env.HOTJAR_ID && (
				<Script id="hotjar" strategy="afterInteractive">
					{`
						(function(h,o,t,j,a,r){
							h.hj=h.hj||function(){ (h.hj.q=h.hj.q||[]).push(arguments) };
							h._hjSettings={hjid:${process.env.HOTJAR_ID},hjsv:6};
							a=o.getElementsByTagName('head')[0];
							r=o.createElement('script');r.async=1;
							r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
							a.appendChild(r);
						})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
					`}
				</Script>
			)}

			<Layout>
				<Component {...pageProps} />
			</Layout>
		</>
	);
}

export default MyApp;
