const wordpressConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [
	...wordpressConfig,
	{
		settings: { 'import/internal-regex': '^@wordpress/' },
		rules: {
			// WordPress provides these as externals
			'import/no-unresolved': [
				'error',
				{
					ignore: [ '^@wordpress/' ],
				},
			],
		},
	},
];
