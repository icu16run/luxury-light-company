const nextTranslate = require('next-translate');

module.exports = nextTranslate({
	reactStrictMode: true,
	i18n: {
		locales: ['en', 'es'],
		defaultLocale: 'en'
	},
	images: {
		domains: ['via.placeholder.com', 'cdn.lightspeedapp.com']
	}
});
