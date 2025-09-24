module.exports = {
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}'
	],
	theme: {
		extend: {
			colors: {
				gold: '#D4AF37',
				midnight: '#000',
				ivory: '#F5F5F0'
			},
			fontFamily: {
				heading: ['Merriweather', 'serif'],
				body: ['Open Sans', 'sans-serif']
			}
		}
	},
	plugins: []
};
