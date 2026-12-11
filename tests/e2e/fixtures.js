const {
	test: wordpressTest,
	expect,
} = require( '@wordpress/e2e-test-utils-playwright' );

const test = wordpressTest.extend( {
	admin: async ( { admin, editor, page }, runTest ) => {
		admin.createNewPost = async ( { title } ) => {
			await admin.visitAdminPage(
				'post-new.php',
				new URLSearchParams( { post_title: title } ).toString()
			);
			await editor.setPreferences( 'core/edit-post', {
				welcomeGuide: false,
				fullscreenMode: false,
			} );

			// WordPress 6.2 can render the post editor without a canvas iframe.
			await page.waitForFunction( () =>
				window.wp?.data?.select( 'core/editor' )?.getCurrentPostId()
			);
		};

		await runTest( admin );
	},
} );

module.exports = { test, expect };
