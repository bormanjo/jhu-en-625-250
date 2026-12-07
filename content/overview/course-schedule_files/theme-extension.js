import { getAccount, getFileMetadata } from './theme-services.js?ver=1';

// Vars for building API URL
const jhu_pathname = document.location.pathname;
let jhu_urlOrigin = document.location.origin;

// Make sure there is no trailing slash
if (jhu_urlOrigin[jhu_urlOrigin.length - 1] === '/') {
	jhu_urlOrigin = jhu_urlOrigin.slice(0, -1);
}

// Embedding custom CSS or JS if a specific course page is visited and requires it
// See if the url contains path /courses/
// If it does, proceed
if (jhu_pathname.includes('/courses/')) {
	// Get the course ID
	const jhu_splitPathname = jhu_pathname.split('/');
	// Expect data like ["", "courses", "285554", "grades"]
	const jhu_coursesIndex = jhu_splitPathname.findIndex(path => path.toLowerCase() === 'courses');

	const jhu_courseId = jhu_splitPathname[jhu_coursesIndex + 1];
	// Proceed if jhu_courseId exists
	if (jhu_courseId && jhu_courseId > 0) {
		getAccount(jhu_courseId).done(data => {
			const jhu_accountId = data.account.id;

			if (jhu_accountId) {
				// Get the custom file information from the CDN
				getFileMetadata().then(files => {
					if (files) {
						const head = document.getElementsByTagName('head')[0];
						const body = document.getElementsByTagName('body')[0];

						// Find the files related to the current account, if any, and add them to the page
						files
							.filter(file => file.accountIds.includes(jhu_accountId))
							.forEach(file => {
								if (file.fileType === 'text/javascript') {
									// Create a script element and add it to the page
									const script = document.createElement('script');
									script.src = file.fileUrl;
									script.type = file.fileType;
									script.async = true;
									script.id = file.scriptId;

									body.appendChild(script);
								} else if (file.fileType === 'text/css') {
									// Create a link element and add it to the page
									const style = document.createElement('link');
									style.href = file.fileUrl;
									style.type = file.fileType;
									style.rel = 'stylesheet';

									head.appendChild(style);
								}
							});
					}
				});
			}
		});
	}
}
