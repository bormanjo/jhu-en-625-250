// WSE Canvas build: 57a34806cc7c559f. Generated from src/live.
var ScaffoldClient = (function (m) {

    // The root JHU theme currently loads this bundle on every Canvas page.
    // Exit before touching the DOM unless the URL is a course surface.
    if (!/^\/courses\/[^/]+(?:\/|$)/.test(window.location.pathname)) {
        return m;
    }

    m.buildId = "57a34806cc7c559f";
    m.modules = [{
        id: 'jhu_welcome_block_510',
        pageload: function () {
            const learner = document.getElementById("cbt-learner");
            if (!learner) {
                return;
            }

            fetch('/api/v1/users/self', {
                method: 'GET',
                credentials: 'same-origin',
                headers: { "Accept": "application/json" }
            })
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error('Canvas user API returned HTTP ' + response.status + '.');
                    }
                    return response.json();
                })
                .then(function (user) {
                    if (Object.prototype.hasOwnProperty.call(user, "short_name")) {
                        const learnerName = ScaffoldClient.createTextElement(
                            'strong',
                            ' ' + user.short_name + ', ',
                            { className: 'capital' }
                        );
                        learner.appendChild(learnerName);
                        ScaffoldClient.debugLog(user.short_name);
                    }
                })
                .catch(function (error) {
                    ScaffoldClient.debugWarn('Unable to fetch Canvas user data for welcome block:', error);
                });
        }
    }];

	m.oninitset = false;
    m.onloadset = false;

    m.debug = false;
    m.setDebug = function (enabled) {
        m.debug = Boolean(enabled);
    };
    m.debugLog = function () {
        if (m.debug && typeof console !== "undefined" && typeof console.log === "function") {
            console.log.apply(console, arguments);
        }
    };
    m.debugWarn = function () {
        if (m.debug && typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn.apply(console, arguments);
        }
    };
    m.warn = function () {
        if (typeof console !== "undefined" && typeof console.warn === "function") {
            console.warn.apply(console, arguments);
        }
    };
    m.error = function () {
        if (typeof console !== "undefined" && typeof console.error === "function") {
            console.error.apply(console, arguments);
        }
    };
    m.replaceChildren = function (element) {
        if (!element) {
            return;
        }

        const children = Array.prototype.slice.call(arguments, 1);
        while (element.firstChild) {
            element.removeChild(element.firstChild);
        }

        children.forEach(function (child) {
            if (child === null || child === undefined) {
                return;
            }

            element.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
        });
    };
    m.createTextElement = function (tagName, text, options) {
        const element = document.createElement(tagName);
        const settings = options || {};

        if (settings.className) {
            element.className = settings.className;
        }

        if (settings.textAlign) {
            element.style.textAlign = settings.textAlign;
        }

        element.textContent = text === null || text === undefined ? '' : String(text);
        return element;
    };
    m.getSameOriginHref = function (value, fallback) {
        const fallbackHref = fallback === undefined ? '' : fallback;

        if (value === null || value === undefined) {
            return fallbackHref;
        }

        const stringValue = String(value).trim();

        if (!stringValue) {
            return fallbackHref;
        }

        if (stringValue.charAt(0) === '#') {
            return stringValue;
        }

        try {
            const parsedUrl = new URL(stringValue, window.location.href);
            if (parsedUrl.origin !== window.location.origin) {
                return fallbackHref;
            }

            return parsedUrl.href;
        } catch (error) {
            ScaffoldClient.debugWarn('Unable to resolve Canvas URL:', error);
            return fallbackHref;
        }
    };
    m.options = {
        origin: document.location.origin,
        afterInit: () => {
/** Variables configuration */
ScaffoldClient.preloadPromiseByKey = {};
ScaffoldClient.moduleAssignmentItemsByModuleId = {};
ScaffoldClient.moduleAssignmentItemPromiseByModuleId = {};
ScaffoldClient.formatDate = function (input, options) {
	const date = input instanceof Date ? input : new Date(input);
	const formatterOptions = options || {};

	if (Number.isNaN(date.getTime())) {
		return 'No due date';
	}

	if (formatterOptions.shortMonthDayTime) {
		return date.toLocaleString('en-US', {
			month: 'short',
			day: 'numeric',
			hour: 'numeric',
			minute: '2-digit',
			hour12: true
		});
	}

	if (formatterOptions.shortMonthDay) {
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric'
		});
	}

	if (formatterOptions.includeTime) {
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const day = String(date.getDate()).padStart(2, '0');
		const year = date.getFullYear();
		const hours = date.getHours();
		const minutes = String(date.getMinutes()).padStart(2, '0');
		const ampm = hours >= 12 ? 'PM' : 'AM';
		const formattedHours = String(hours % 12 || 12).padStart(2, '0');

		return `${month}-${day}-${year} ${formattedHours}:${minutes} ${ampm}`;
	}

	const month = date.getMonth() + 1;
	const day = date.getDate();
	const year = date.getFullYear();
	return `${month}/${day}/${year}`;
};
ScaffoldClient.courseData = {
	currentModule: {},
	saveCurrentModuleSequence: function (data) {
		const itemGroups = Array.isArray(data?.items) ? data.items : [];
		const modules = Array.isArray(data?.modules) ? data.modules : [];
		const currentItem = itemGroups
			.map(function (group) { return group?.current; })
			.find(function (item) { return item && item.module_id !== undefined && item.module_id !== null; });

		if (!currentItem) {
			ScaffoldClient.debugLog("The current page is not in a Canvas module.");
			return Promise.resolve(false);
		}

		const currentModule = modules.find(function (module) {
			return String(module?.id) === String(currentItem.module_id);
		});

		ScaffoldClient.courseData.currentModule = currentModule || { id: currentItem.module_id };
		return Promise.resolve(true);
	}
};

/** End of variables configuration */

/** Pagination Configuration */

/**
 * Canvas API requests use a small local limiter rather than a runtime CDN
 * dependency. Keep this conservative; Canvas applies extra penalties for
 * aggressive parallel requests.
 */

/**
 * minTime specifies the number of milliseconds you must wait between
 * successive API calls. Making them all at the same time imposes a penalty
 * that can quickly deplete the Canvas x-rate-limit-remaining value. This will
 * have a greater impact than maxConcurrent and if your network calls are too
 * excessive, try increasing this first.
 */
ScaffoldClient.minTime = 100;

/**
 * maxConcurrent specifies the maximum number of concurrent requests that can
 * be made.
 */
ScaffoldClient.maxConcurrent = 1;

ScaffoldClient.limiter = null;
ScaffoldClient.requestLimiterReadyPromise = null;

ScaffoldClient.createRequestLimiter = function () {
	var queue = [];
	var activeCount = 0;
	var lastStartTime = 0;

	function scheduleNext() {
		if (activeCount >= ScaffoldClient.maxConcurrent || queue.length === 0) {
			return;
		}

		var elapsed = Date.now() - lastStartTime;
		var delay = Math.max(0, ScaffoldClient.minTime - elapsed);

		window.setTimeout(function () {
			if (activeCount >= ScaffoldClient.maxConcurrent || queue.length === 0) {
				scheduleNext();
				return;
			}

			var task = queue.shift();
			activeCount += 1;
			lastStartTime = Date.now();

			Promise.resolve()
				.then(task.fn)
				.then(task.resolve, task.reject)
				.finally(function () {
					activeCount -= 1;
					scheduleNext();
				});

			scheduleNext();
		}, delay);
	}

	return {
		schedule: function (fn) {
			return new Promise(function (resolve, reject) {
				queue.push({ fn: fn, resolve: resolve, reject: reject });
				scheduleNext();
			});
		}
	};
};

ScaffoldClient.initRequestLimiter = function () {
	if (ScaffoldClient.limiter) {
		return Promise.resolve(true);
	}

	if (ScaffoldClient.requestLimiterReadyPromise) {
		return ScaffoldClient.requestLimiterReadyPromise;
	}

	ScaffoldClient.requestLimiterReadyPromise = new Promise(function (res) {
		ScaffoldClient.limiter = ScaffoldClient.createRequestLimiter();
		ScaffoldClient.debugLog("Canvas API request limiter is ready.");
		res(true);
	});

	return ScaffoldClient.requestLimiterReadyPromise;
};

	ScaffoldClient.getModuleAssignmentContainers = function () {
		const containers = Array.from(document.querySelectorAll('[id="module-assignments-container"], .cbt-module-assignments__container'));
		return containers.filter(function (container, index) {
			return container && containers.indexOf(container) === index;
		});
	};

	ScaffoldClient.hasModuleAssignmentComponent = function () {
		return ScaffoldClient.getModuleAssignmentContainers().length > 0;
	};

	ScaffoldClient.getModuleAssignmentRoot = function (container) {
		return container ? container.closest('.cbt-module-assignments') || container : null;
	};

	ScaffoldClient.getConfiguredModuleAssignmentId = function (container) {
		const root = ScaffoldClient.getModuleAssignmentRoot(container);
		const configuredId = (container && container.dataset.moduleId) ||
			(root && root.dataset.moduleId) ||
			(container && container.getAttribute('data-canvas-module-id')) ||
			(root && root.getAttribute('data-canvas-module-id'));

		return configuredId ? String(configuredId).trim() : '';
	};

	ScaffoldClient.moduleAssignmentNeedsCurrentModule = function () {
		const containers = ScaffoldClient.getModuleAssignmentContainers();
		return containers.some(function (container) {
			return ScaffoldClient.getConfiguredModuleAssignmentId(container) === '';
		});
	};

ScaffoldClient.getApiPreloadRequirements = function () {
	const hasModuleAssignments = ScaffoldClient.hasModuleAssignmentComponent();

	return {
		currentModule: hasModuleAssignments && ScaffoldClient.moduleAssignmentNeedsCurrentModule(),
		moduleAssignments: hasModuleAssignments
	};
};

ScaffoldClient.hasApiBackedComponents = function () {
	const requirements = ScaffoldClient.getApiPreloadRequirements();
	return requirements.currentModule || requirements.moduleAssignments;
};

ScaffoldClient.queuePreload = function (key, url, callback) {
	if (ScaffoldClient.preloadPromiseByKey[key]) {
		return ScaffoldClient.preloadPromiseByKey[key];
	}

	const preloadPromise = ScaffoldClient.fetchResults(url, callback);
	ScaffoldClient.preloadPromiseByKey[key] = preloadPromise;
	return preloadPromise;
};

ScaffoldClient.queueApiPreloads = function (requirements) {
	const courseID = ScaffoldClient.getCourseID();
	if (!courseID) {
		return [];
	}

	const requestedPreloads = [];
	const encodedCourseId = encodeURIComponent(courseID);

	if (requirements.currentModule) {
		const pageMatch = String(window.location.pathname || '').match(/\/courses\/[^/]+\/pages\/([^/?#]+)/);
		if (pageMatch) {
			const currentModuleUrl = ScaffoldClient.getOrigin() +
				"/api/v1/courses/" + encodedCourseId +
				"/module_item_sequence?asset_type=Page&asset_id=" + encodeURIComponent(decodeURIComponent(pageMatch[1]));
			requestedPreloads.push(ScaffoldClient.queuePreload(
				'currentModuleSequence',
				currentModuleUrl,
				ScaffoldClient.courseData.saveCurrentModuleSequence
			));
		}
	}

	return requestedPreloads;
};

ScaffoldClient.ensureApiReady = function (requirements) {
	const preloadRequirements = requirements || ScaffoldClient.getApiPreloadRequirements();
	const needsApi = preloadRequirements.currentModule || preloadRequirements.moduleAssignments;

	if (!ScaffoldClient.getCourseID() || !needsApi) {
		return Promise.resolve(false);
	}

	return ScaffoldClient.initRequestLimiter()
		.then(function () {
			const requestedPreloads = ScaffoldClient.queueApiPreloads(preloadRequirements);
			return requestedPreloads.length > 0 ? Promise.all(requestedPreloads) : Promise.resolve(true);
		});
};

ScaffoldClient.fetchResults = function (url, callback, paginationState) {
	const state = paginationState || {
		visited: new Set(),
		pageCount: 0,
		maxPages: 20
	};

	if (typeof url === 'object') {
		const p = [];
		if (Array.isArray(url)) {
			url.forEach(function (u) {
				p.push(ScaffoldClient.fetchResult(u, callback, state));
			});
		} else {
			const keys = Object.keys(url);
			keys.forEach(function (u) {
				p.push(ScaffoldClient.fetchResult(u, url[u], state));
			});
		}
		return p.length > 0 ? Promise.all(p) : Promise.resolve(false);
	} else {
		return ScaffoldClient.fetchResult(url, callback, state);
	}
}

ScaffoldClient.fetchResult = function (url, callback, paginationState) {
	const state = paginationState || { visited: new Set(), pageCount: 0, maxPages: 20 };
	const requestUrl = new URL(String(url), ScaffoldClient.getOrigin());

	if (requestUrl.origin !== ScaffoldClient.getOrigin()) {
		return Promise.reject(new Error('Canvas API pagination returned a cross-origin URL.'));
	}

	if (state.visited.has(requestUrl.href)) {
		return Promise.reject(new Error('Canvas API pagination repeated a previously fetched URL.'));
	}

	if (state.pageCount >= state.maxPages) {
		return Promise.reject(new Error('Canvas API pagination exceeded the 20-page safety limit.'));
	}

	state.visited.add(requestUrl.href);
	state.pageCount += 1;

	function wait(milliseconds) {
		return new Promise(function (resolve) {
			window.setTimeout(resolve, milliseconds);
		});
	}

	function request(attempt) {
		return ScaffoldClient.limiter.schedule(function () {
			const controller = new AbortController();
			const timeoutId = window.setTimeout(function () {
				controller.abort();
			}, 30000);

			return fetch(requestUrl.href, {
				method: 'GET',
				headers: { accept: 'application/json' },
				credentials: 'same-origin',
				signal: controller.signal
			}).finally(function () {
				window.clearTimeout(timeoutId);
			});
		}).then(function (response) {
			const shouldRetry = response.status === 429 || response.status >= 500;

			if (shouldRetry && attempt === 0) {
				const retryAfterSeconds = Number.parseFloat(response.headers.get('retry-after'));
				const retryDelay = Number.isFinite(retryAfterSeconds)
					? Math.min(3000, Math.max(500, retryAfterSeconds * 1000))
					: 1000;

				return wait(retryDelay).then(function () {
					return request(1);
				});
			}

			if (!response.ok) {
				throw new Error(`Canvas API returned HTTP ${response.status}.`);
			}

			return response;
		});
	}

	let links = null;

	return request(0)
		.then(function (response) {
			links = ScaffoldClient.extractLinks(response.headers.get('link'));
			return response.json();
		})
		.then(function (json) {
			return typeof callback === 'function' ? callback(json, links) : json;
		})
		.then(function () {
			const additionalLinks = ScaffoldClient.nextPage(links);
			return additionalLinks
				? ScaffoldClient.fetchResults(additionalLinks, callback, state)
				: true;
		})
		.catch(function (error) {
			ScaffoldClient.debugWarn(`Canvas API fetch failed: ${error}`);
			throw error;
		});
}

ScaffoldClient.extractLinks = function (hdr) {
	if (!hdr) {
		return {};
	}

	const linkStr = hdr.split(',');
	const links = {};
	for (let i = 0; i < linkStr.length; i++) {
		const linkEntry = linkStr[i].trim();
		const urlMatch = linkEntry.match(/<([^>]+)>/);
		const relationMatch = linkEntry.match(/;\s*rel\s*=\s*"?([^";\s]+)"?/i);
		if (urlMatch && relationMatch) {
			const linkUrl = urlMatch[1];
			const linkType = relationMatch[1].toLowerCase();
			links[linkType] = linkUrl;
		}
	}
	return links;
};

ScaffoldClient.nextPage = function (links) {
	if (!links || typeof links === 'undefined' || typeof links.next === 'undefined') {
		return false;
	}
	return [links.next];
};
/** End of pagination configuration */
ScaffoldClient.interactiveSetup = function () {
	if (typeof ScaffoldClient.syncCanvasRoleClasses === "function") {
		ScaffoldClient.syncCanvasRoleClasses();
	} else if (typeof ScaffoldClient.applyCanvasRoleClasses === "function") {
		ScaffoldClient.applyCanvasRoleClasses();
	}
	if (typeof ScaffoldClient.scheduleNativePageTitleTextTreatment === "function") {
		ScaffoldClient.scheduleNativePageTitleTextTreatment();
	}
	if (typeof ScaffoldClient.prepareCanvasRceEditView === "function") {
		ScaffoldClient.prepareCanvasRceEditView();
	}

	if ("undefined" === typeof tinymce || !tinymce.hasOwnProperty("activeEditor") || !tinymce.activeEditor) {
		if (typeof ScaffoldClient.accordionList === 'function') {
			ScaffoldClient.accordionList();
		}

		if (typeof ScaffoldClient.tabs === 'function') {
			ScaffoldClient.tabs();
		}

		if (typeof ScaffoldClient.setDropdown === 'function' && document.querySelector('.cbt-dropdown')) {
			ScaffoldClient.setDropdown();
		}

		if (ScaffoldClient.hasApiBackedComponents()) {
			ScaffoldClient.ensureApiReady().then(function () {
				ScaffoldClient.apiFunctions();
			}).catch(function (error) {
				ScaffoldClient.debugWarn('Unable to initialize Canvas API-backed components:', error);
				if (ScaffoldClient.hasModuleAssignmentComponent()) {
					ScaffoldClient.syncModuleAssignmentComponent();
				}
			});
		}

	}
};

m.visuallyHideNativePageTitleText = function () {
	const isSupportedPageRoute = /^\/courses\/\d+\/?$/.test(window.location.pathname) ||
		/^\/courses\/\d+\/pages\/[^/]+\/?$/.test(window.location.pathname);

	if (!isSupportedPageRoute) {
		return false;
	}

	const optInBanner = document.querySelector(
		"#wiki_page_show .user_content > .cbt-banner.cbt-banner--replaces-page-title, " +
		"#wiki_page_show .user_content > .cbt-homepage-banner.cbt-homepage-banner--replaces-page-title"
	);
	const nativePageTitle = document.querySelector("h1.page-title");

	if (!optInBanner || !nativePageTitle) {
		return false;
	}

	const titleTextNodes = Array.from(nativePageTitle.childNodes).filter(function (node) {
		return node.nodeType === Node.TEXT_NODE && node.textContent.trim();
	});

	if (!titleTextNodes.length) {
		return false;
	}

	titleTextNodes.forEach(function (titleTextNode) {
		const hiddenText = document.createElement("span");
		hiddenText.className = "screenreader-only";
		hiddenText.dataset.wseNativePageTitleText = "true";
		titleTextNode.replaceWith(hiddenText);
		hiddenText.appendChild(titleTextNode);
	});

	nativePageTitle.dataset.wseTitleTextVisuallyHidden = "true";
	return true;
};

m.scheduleNativePageTitleTextTreatment = function () {
	if (ScaffoldClient._nativePageTitleTextTreatmentScheduled) {
		return ScaffoldClient.visuallyHideNativePageTitleText();
	}

	ScaffoldClient._nativePageTitleTextTreatmentScheduled = true;
	ScaffoldClient.visuallyHideNativePageTitleText();

	[250, 1000, 2500].forEach(function (delay) {
		window.setTimeout(function () {
			ScaffoldClient.visuallyHideNativePageTitleText();
		}, delay);
	});

	return true;
};

m.prepareCanvasRceEditView = function () {
	const iframe = document.getElementById("wiki_page_body_ifr");

	if (!iframe) {
		return false;
	}

	function applyRceEditOverrides() {
		let editorDocument = null;

		try {
			editorDocument = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
		} catch (error) {
			return false;
		}

		if (!editorDocument || !editorDocument.body || !editorDocument.body.classList.contains("mce-content-body")) {
			return false;
		}

		const editorHead = editorDocument.head || editorDocument.documentElement;
		const parentStylesheets = document.head
			? Array.from(document.head.querySelectorAll('link[rel~="stylesheet"][href]'))
			: [];
		const themeStylesheet = parentStylesheets.find(function (link) {
			try {
				return /\/(?:curio|wse)_jhu\.css$/i.test(new URL(link.href, window.location.href).pathname);
			} catch (error) {
				return false;
			}
		});
		let themeStylesheetReady = Boolean(editorDocument.getElementById("wse-rce-theme-stylesheet"));

		if (!themeStylesheetReady && themeStylesheet) {
			const editorThemeStylesheet = editorDocument.createElement("link");
			editorThemeStylesheet.id = "wse-rce-theme-stylesheet";
			editorThemeStylesheet.rel = "stylesheet";
			editorThemeStylesheet.href = themeStylesheet.href;
			editorHead.appendChild(editorThemeStylesheet);
			themeStylesheetReady = true;
		}

		if (editorDocument.getElementById("cbt-rce-edit-overrides")) {
			return themeStylesheetReady;
		}

		const style = editorDocument.createElement("style");
		style.id = "cbt-rce-edit-overrides";
		style.textContent = [
			"#tinymce .cbt-answer,",
			".mce-content-body .cbt-answer {",
			"  display: block !important;",
			"  visibility: visible !important;",
			"  height: auto !important;",
			"  max-height: none !important;",
			"  overflow: visible !important;",
			"  opacity: 1 !important;",
			"}",
			"#tinymce .cbt-image-banner,",
			".mce-content-body .cbt-image-banner {",
			"  display: block !important;",
			"}",
			"#tinymce .cbt-image-banner > .cbt-banner-image,",
			".mce-content-body .cbt-image-banner > .cbt-banner-image {",
			"  display: block !important;",
			"  min-height: 0 !important;",
			"  margin: 0.75rem 0 !important;",
			"  overflow: visible !important;",
			"  outline: 2px dashed var(--cbt-spiritblue, #68ace5);",
			"}",
			"#tinymce .cbt-image-banner > .cbt-banner-image img,",
			".mce-content-body .cbt-image-banner > .cbt-banner-image img {",
			"  position: static !important;",
			"  width: 100% !important;",
			"  height: auto !important;",
			"  object-fit: contain !important;",
			"}"
		].join("\n");

		editorHead.appendChild(style);
		return themeStylesheetReady;
	}

	let applied = applyRceEditOverrides();

	if (iframe.dataset.cbtRceEditHook !== "true") {
		iframe.dataset.cbtRceEditHook = "true";
		iframe.addEventListener("load", applyRceEditOverrides);
		[250, 1000, 2500].forEach(function (delay) {
			window.setTimeout(function () {
				applied = applyRceEditOverrides() || applied;
			}, delay);
		});
	}

	return applied;
};

m.scheduleCanvasRceEditView = function () {
	const isCanvasPageEdit = /\/courses\/\d+\/pages\/[^/]+\/edit/.test(window.location.pathname);

	if (!isCanvasPageEdit && !document.getElementById("wiki_page_body_ifr")) {
		return;
	}

	let attempts = 0;
	const maxAttempts = 40;

	function tryApplyRceEditView() {
		attempts += 1;

		if (ScaffoldClient.prepareCanvasRceEditView() || attempts >= maxAttempts) {
			window.clearInterval(checkRceEditor);
		}
	}

	const checkRceEditor = window.setInterval(tryApplyRceEditView, 250);
	tryApplyRceEditView();
};

m.applyCanvasRoleClasses = function () {
    // Presentation only. Canvas permissions remain the authorization boundary.
    const globalEnv = (typeof window !== "undefined" && window.ENV)
        ? window.ENV
        : (typeof ENV !== "undefined" ? ENV : null);
    const roleClasses = ["role-teacher", "role-designer", "role-ta", "role-grader"];
    const targets = [document.documentElement, document.body].filter(Boolean);

    const roleValues = []
        .concat(Array.isArray(globalEnv?.current_user_roles) ? globalEnv.current_user_roles : [])
        .concat(Array.isArray(globalEnv?.current_user_types) ? globalEnv.current_user_types : [])
        .map((role) => String(role).toLowerCase());

    const roleMatchers = {
        teacher: /(^|[^a-z])teacher([^a-z]|$)|teacherenrollment/,
        designer: /(^|[^a-z])designer([^a-z]|$)|designerenrollment/,
        ta: /(^|[^a-z])ta([^a-z]|$)|taenrollment/,
        grader: /(^|[^a-z])grader([^a-z]|$)|graderenrollment/
    };

    let matchedRole = false;

    if (typeof ScaffoldClient.setCanvasRoleState === "function") {
        ScaffoldClient.setCanvasRoleState("pending");
    }

    targets.forEach(function (target) {
        roleClasses.forEach(function (roleClass) {
            target.classList.remove(roleClass);
        });
    });

    Object.entries(roleMatchers).forEach(function ([roleName, matcher]) {
        if (roleValues.some(function (value) { return matcher.test(value); })) {
            targets.forEach(function (target) {
                target.classList.add("role-" + roleName);
            });
            matchedRole = true;
        }
    });

    const canEditCourseContent = Boolean(
        globalEnv?.WIKI_RIGHTS &&
        (globalEnv.WIKI_RIGHTS.update || globalEnv.WIKI_RIGHTS.create_page)
    );

    if (!matchedRole && canEditCourseContent) {
        targets.forEach(function (target) {
            target.classList.add("role-designer");
        });
    }

    if (typeof ScaffoldClient.setCanvasRoleState === "function") {
        ScaffoldClient.setCanvasRoleState("resolved");
    }

    if (typeof ScaffoldClient.syncCanvasRoleRestrictedContent === "function") {
        ScaffoldClient.syncCanvasRoleRestrictedContent();
    }
};

m.setCanvasRoleState = function (state) {
    [document.documentElement, document.body].filter(Boolean).forEach(function (target) {
        target.setAttribute("data-canvas-role-state", state);
    });
};

m.syncCanvasRoleRestrictedContent = function () {
    const roleTargets = [document.documentElement, document.body].filter(Boolean);
    const hasRoleClass = function (roleClass) {
        return roleTargets.some(function (target) {
            return target.classList.contains(roleClass);
        });
    };

    const visibilityGroups = [
        {
            selectors: [".teacher-designer-ta-only", ".teacher-designer-only"],
            roleClasses: ["role-teacher", "role-designer", "role-ta"]
        },
        {
            selectors: [".grader-access-only", ".grader-access-inline"],
            roleClasses: ["role-teacher", "role-designer", "role-ta", "role-grader"]
        }
    ];

    visibilityGroups.forEach(function (group) {
        const canView = group.roleClasses.some(hasRoleClass);

        document.querySelectorAll(group.selectors.join(",")).forEach(function (element) {
            if (canView) {
                element.removeAttribute("hidden");
                element.removeAttribute("aria-hidden");
            } else {
                element.setAttribute("hidden", "");
                element.setAttribute("aria-hidden", "true");
            }
        });
    });
};

m.syncCanvasRoleClasses = function () {
    if (ScaffoldClient._canvasRoleSyncInitialized) {
        ScaffoldClient.applyCanvasRoleClasses();
        return;
    }

    ScaffoldClient._canvasRoleSyncInitialized = true;

    if (typeof ScaffoldClient.setCanvasRoleState === "function") {
        ScaffoldClient.setCanvasRoleState("pending");
    }

    const applyRoles = function () {
        ScaffoldClient.applyCanvasRoleClasses();
    };

    applyRoles();

    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(applyRoles);
    }

    [150, 500, 1500].forEach(function (delay) {
        window.setTimeout(applyRoles, delay);
    });

    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            applyRoles();
        }
    });
};

ScaffoldClient.apiFunctions = function () {
	ScaffoldClient.debugLog("Canvas API data is ready; starting component API calls.");
	if (ScaffoldClient.hasModuleAssignmentComponent()) {
		return ScaffoldClient.syncModuleAssignmentComponent();
	}
	return Promise.resolve(false);
};


        },
        afterOnLoad: () => {
if (typeof ScaffoldClient.syncCanvasRoleClasses === "function") {
    ScaffoldClient.syncCanvasRoleClasses();
}

if (typeof ScaffoldClient.scheduleCanvasRceEditView === "function") {
    ScaffoldClient.scheduleCanvasRceEditView();
}

// Only start to load the interactivity while the content page or RCE editor is loaded
const scaffoldContentReadySelector = ".user_content, #quiz_show, #wiki_page_body_ifr";
if (!document.querySelector(scaffoldContentReadySelector)) {
    // mobile - if (document.querySelector('#content'))
    const contentLoadInterval = window.setInterval(function () {
        if (document.querySelector(scaffoldContentReadySelector)) {
            // mobile - if (document.querySelector('#content'))
            window.clearInterval(contentLoadInterval);
            ScaffoldClient.interactiveSetup();
        }
    }, 500);
    window.setTimeout(function () {
        window.clearInterval(contentLoadInterval);
    }, 10000);
} else {
    ScaffoldClient.interactiveSetup();
}



		}
	};
	m.init = function(options) {
	    if (ScaffoldClient.oninitset) return false;
	    ScaffoldClient.options = Object.assign({}, ScaffoldClient.options, options || {});

		if (typeof ScaffoldClient.syncCanvasRoleClasses === 'function') {
			ScaffoldClient.syncCanvasRoleClasses();
		}

        if (ScaffoldClient.modules.length) {
            ScaffoldClient.modules.forEach(item => {
                if (item.init !== undefined && typeof item.init === 'function')
                    item.init();
            });
        }

        if (ScaffoldClient.options.afterInit !== undefined && typeof ScaffoldClient.options.afterInit === 'function')
            ScaffoldClient.options.afterInit();

        ScaffoldClient.oninitset = true;

    };

	m.onPageLoad = function() {
	    if (!ScaffoldClient.oninitset || ScaffoldClient.onloadset || document.readyState !== 'complete') {
			return false;
		}

        if (ScaffoldClient.modules.length) {
            ScaffoldClient.modules.forEach(item => {
                if (item.pageload !== undefined && typeof item.pageload === 'function')
                    item.pageload();
            });
        }

        if (ScaffoldClient.options.afterOnLoad !== undefined && typeof ScaffoldClient.options.afterOnLoad === 'function')
            ScaffoldClient.options.afterOnLoad();
        
        ScaffoldClient.onloadset = true;
    };

    m.getCourseID = function() {
        if (ScaffoldClient.options['courseid'] === undefined) {
            if (window?.ENV?.COURSE_ID) {
                ScaffoldClient.options['courseid'] = window.ENV.COURSE_ID;
            } else {
                if (document.getElementById('cbt-courseid')) {
                    ScaffoldClient.options['courseid'] = document.getElementById('cbt-courseid').getAttribute('data-course-id');
                } else if(window.location.pathname.match(/(courses)\/[0-9]{1,}/gi)) {
                    var id = window.location.pathname.match(/(courses)\/[0-9]{1,}/gi)[0].split("courses/");
                    ScaffoldClient.options['courseid'] = id[id.length - 1];
                }
            }
        }
        return ScaffoldClient.options.courseid;
    };

	    m.getOrigin = function() {
	        return ScaffoldClient.options.origin;
	    };

    m.ensureElementId = function (element, prefix, index) {
        if (!element) {
            return '';
        }

        if (!element.id) {
            element.id = prefix + '-' + index;
        }

        return element.id;
    };

    m.getFocusableElements = function (container) {
        if (!container) {
            return [];
        }

        return Array.from(container.querySelectorAll([
            'a[href]',
            'area[href]',
            'button:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            'iframe',
            'object',
            'embed',
            '[contenteditable="true"]',
            '[tabindex]:not([tabindex="-1"])'
        ].join(','))).filter(function (element) {
            return !element.hidden && element.getAttribute('aria-hidden') !== 'true';
        });
    };
    m.getAccordionPanel = function (header) {
        const adjacentPanel = header ? header.nextElementSibling : null;

        if (adjacentPanel && adjacentPanel.classList.contains('cbt-accordion-content')) {
            return adjacentPanel;
        }

        const accordionItem = header ? header.parentNode : null;
        return accordionItem ? accordionItem.querySelector('.cbt-accordion-content') : null;
    };

    m.setAccordionExpanded = function (header, expanded) {
        const accordionItem = header ? header.parentNode : null;
        const panel = ScaffoldClient.getAccordionPanel(header);
        const trigger = header ? header.querySelector('.cbt-accordion-trigger') || header : null;

        if (!accordionItem || !panel || !trigger) {
            return;
        }

        accordionItem.classList.toggle('active', expanded);
        panel.classList.toggle('cbt-answer', !expanded);
        panel.hidden = !expanded;
        panel.setAttribute('aria-hidden', expanded ? 'false' : 'true');
        trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        trigger.removeAttribute('aria-selected');
        trigger.removeAttribute('aria-select');
        if (header !== trigger) {
            header.removeAttribute('aria-selected');
            header.removeAttribute('aria-select');
            header.removeAttribute('aria-expanded');
            header.removeAttribute('aria-controls');
        }

        const icon = trigger.querySelector('i.cbt-accordion-state-icon');
        if (icon) {
            const isCompleted = icon.classList.contains('cbt-accordion-completed');

            icon.classList.toggle('icon-check', isCompleted);
            icon.classList.toggle('icon-plus', !isCompleted);
            icon.classList.remove('icon-collapse', 'icon-expand', 'cbt-accordion-open', 'cbt-accordion-close');
        }

    };

    m.ensureAccordionTrigger = function (header, index) {
        if (!header) {
            return null;
        }

        if (header.tagName && header.tagName.toLowerCase() === 'button') {
            header.type = 'button';
            header.classList.add('cbt-accordion-trigger');
            return header;
        }

        let trigger = header.querySelector('.cbt-accordion-trigger');
        if (trigger) {
            if (trigger.tagName && trigger.tagName.toLowerCase() === 'button') {
                trigger.type = 'button';
            }
            return trigger;
        }

        trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'cbt-accordion-trigger';

        const heading = Array.from(header.children).find(function (child) {
            return /^H[1-6]$/i.test(child.tagName || '');
        });

        if (heading) {
            while (heading.firstChild) {
                trigger.appendChild(heading.firstChild);
            }

            Array.from(header.childNodes).forEach(function (node) {
                if (node !== heading) {
                    trigger.appendChild(node);
                }
            });

            heading.appendChild(trigger);
        } else {
            while (header.firstChild) {
                trigger.appendChild(header.firstChild);
            }

            header.appendChild(trigger);
            header.setAttribute('role', 'heading');
            header.setAttribute('aria-level', header.getAttribute('aria-level') || '3');
        }

        return trigger;
    };

    m.initializeAccordionHeaders = function (accordionHeaders, options) {
        const headers = Array.from(accordionHeaders || []);
        const settings = options || {};
        const prefix = settings.idPrefix || 'cbt-panel';
        const useRegionRole = headers.length > 0 && headers.length <= 6;

        headers.forEach(function (header, index) {
            const accordionItem = header.parentNode;
            const panel = ScaffoldClient.getAccordionPanel(header);
            const trigger = ScaffoldClient.ensureAccordionTrigger(header, index);

            if (!accordionItem || !panel || !trigger) {
                return;
            }

            const triggerId = ScaffoldClient.ensureElementId(trigger, prefix + '-trigger', index + 1);
            const panelId = ScaffoldClient.ensureElementId(panel, prefix + '-content', index + 1);
            const expanded = !panel.classList.contains('cbt-answer');

            let icon = trigger.querySelector(
                'i.cbt-accordion-state-icon, ' +
                'i.cbt-accordion-open, ' +
                'i.cbt-accordion-close, ' +
                'i.cbt-accordion-completed'
            );
            if (!icon) {
                icon = document.createElement('i');
                trigger.appendChild(icon);
            }
            icon.setAttribute('aria-hidden', 'true');
            icon.classList.add('cbt-accordion-state-icon', 'icon-Solid');

            trigger.setAttribute('aria-controls', panelId);
            trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            trigger.removeAttribute('aria-selected');
            trigger.removeAttribute('aria-select');
            trigger.removeAttribute('role');
            if (Array.from(header.children).some(function (child) {
                return /^H[1-6]$/i.test(child.tagName || '');
            })) {
                header.removeAttribute('role');
                header.removeAttribute('aria-level');
            } else if (header !== trigger) {
                header.setAttribute('role', 'heading');
                header.setAttribute('aria-level', header.getAttribute('aria-level') || '3');
            }
            header.removeAttribute('tabindex');
            if (header !== trigger) {
                header.removeAttribute('aria-selected');
                header.removeAttribute('aria-select');
                header.removeAttribute('aria-expanded');
                header.removeAttribute('aria-controls');
            }
            accordionItem.removeAttribute('role');

            panel.setAttribute('aria-labelledby', triggerId);
            panel.removeAttribute('tabindex');
            if (useRegionRole) {
                panel.setAttribute('role', 'region');
            } else {
                panel.removeAttribute('role');
            }

            ScaffoldClient.setAccordionExpanded(header, expanded);
            accordionItem.dataset.cbtAccordionReady = 'true';

            if (trigger.dataset.cbtAccordionInitialized !== 'true') {
                trigger.dataset.cbtAccordionInitialized = 'true';
                trigger.addEventListener('click', function () {
                    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                    ScaffoldClient.setAccordionExpanded(header, !isExpanded);
                });

                trigger.addEventListener('keydown', function (event) {
                    const activeTriggers = headers
                        .map(function (itemHeader, itemIndex) {
                            return ScaffoldClient.ensureAccordionTrigger(itemHeader, itemIndex);
                        })
                        .filter(Boolean);
                    const currentIndex = activeTriggers.indexOf(trigger);
                    let nextIndex = null;

                    if (event.key === 'ArrowDown') {
                        nextIndex = currentIndex === activeTriggers.length - 1 ? 0 : currentIndex + 1;
                    } else if (event.key === 'ArrowUp') {
                        nextIndex = currentIndex <= 0 ? activeTriggers.length - 1 : currentIndex - 1;
                    } else if (event.key === 'Home') {
                        nextIndex = 0;
                    } else if (event.key === 'End') {
                        nextIndex = activeTriggers.length - 1;
                    }

                    if (nextIndex !== null && activeTriggers[nextIndex]) {
                        event.preventDefault();
                        activeTriggers[nextIndex].focus();
                    }
                });
            }
        });
    };

    m.accordionList = function() {
        // Accordion
const acc = document.querySelectorAll('.cbt-accordion-list .cbt-accordion-header');
ScaffoldClient.initializeAccordionHeaders(acc, { idPrefix: 'cbt-accordion' });

    };

    m.tabs = function() {
        // Tab
var tabs = document.querySelectorAll(".cbt-tabs");

function getPanelForTrigger(tabRoot, trigger, index) {
    const panels = Array.from(tabRoot.getElementsByClassName("cbt-tab-content"));
    const contentKey = trigger.dataset.content;

    if (contentKey) {
        const matchedPanel = panels.find(function (panel) {
            return panel.dataset.content === contentKey;
        });

        if (matchedPanel) {
            return matchedPanel;
        }
    }

    return panels[index] || null;
}

function setActiveTab(tabRoot, activeTrigger, moveFocus) {
    const triggers = Array.from(tabRoot.getElementsByClassName("cbt-tab-trigger"));
    const panels = Array.from(tabRoot.getElementsByClassName("cbt-tab-content"));

    triggers.forEach(function (trigger, index) {
        const isActive = trigger === activeTrigger;
        const panel = getPanelForTrigger(tabRoot, trigger, index);

        trigger.classList.toggle("active", isActive);
        trigger.setAttribute('aria-selected', isActive ? 'true' : 'false');
        trigger.setAttribute('tabindex', isActive ? '0' : '-1');
        trigger.removeAttribute('aria-expanded');

        if (panel) {
            panel.hidden = !isActive;
            panel.style.display = isActive ? "block" : "none";
            panel.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        }
    });

    panels.forEach(function (panel) {
        const hasControllingTab = triggers.some(function (trigger, index) {
            return getPanelForTrigger(tabRoot, trigger, index) === panel;
        });

        if (!hasControllingTab) {
            panel.hidden = true;
            panel.style.display = "none";
            panel.setAttribute('aria-hidden', 'true');
        }
    });

    if (moveFocus) {
        activeTrigger.focus();
    }
}

tabs.forEach(function (tabRoot, tabRootIndex) {
    const triggerList = tabRoot.querySelector(".cbt-tab-trigger-list");
    const triggers = Array.from(tabRoot.getElementsByClassName("cbt-tab-trigger"));
    const panels = Array.from(tabRoot.getElementsByClassName("cbt-tab-content"));

    if (!triggerList || triggers.length === 0 || panels.length === 0) {
        return;
    }

    triggerList.setAttribute('role', 'tablist');
    if (!triggerList.hasAttribute('aria-label') && !triggerList.hasAttribute('aria-labelledby')) {
        triggerList.setAttribute('aria-label', 'Course content tabs');
    }

    triggers.forEach(function (trigger, index) {
        const panel = getPanelForTrigger(tabRoot, trigger, index);
        const triggerId = ScaffoldClient.ensureElementId(trigger, 'cbt-tab-' + (tabRootIndex + 1), index + 1);

        trigger.setAttribute('role', 'tab');
        trigger.removeAttribute('aria-expanded');
        trigger.removeAttribute('aria-select');

        if (panel) {
            const panelId = ScaffoldClient.ensureElementId(panel, 'cbt-tabpanel-' + (tabRootIndex + 1), index + 1);
            trigger.setAttribute('aria-controls', panelId);
            panel.setAttribute('role', 'tabpanel');
            panel.setAttribute('aria-labelledby', triggerId);

            if (ScaffoldClient.getFocusableElements(panel).length === 0) {
                panel.setAttribute('tabindex', '0');
            } else {
                panel.removeAttribute('tabindex');
            }
        }

        if (trigger.dataset.cbtTabsInitialized !== 'true') {
            trigger.dataset.cbtTabsInitialized = 'true';
            trigger.addEventListener("click", function () {
                setActiveTab(tabRoot, trigger, false);
            });

            trigger.addEventListener("keydown", function (event) {
                const activeTriggers = Array.from(tabRoot.getElementsByClassName("cbt-tab-trigger"));
                const currentIndex = activeTriggers.indexOf(trigger);
                let nextIndex = null;

                if (event.key === 'ArrowRight') {
                    nextIndex = currentIndex === activeTriggers.length - 1 ? 0 : currentIndex + 1;
                } else if (event.key === 'ArrowLeft') {
                    nextIndex = currentIndex <= 0 ? activeTriggers.length - 1 : currentIndex - 1;
                } else if (event.key === 'Home') {
                    nextIndex = 0;
                } else if (event.key === 'End') {
                    nextIndex = activeTriggers.length - 1;
                } else if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveTab(tabRoot, trigger, false);
                }

                if (nextIndex !== null && activeTriggers[nextIndex]) {
                    event.preventDefault();
                    setActiveTab(tabRoot, activeTriggers[nextIndex], true);
                }
            });
        }
    });

    const initialTrigger = triggers.find(function (trigger) {
        return trigger.classList.contains("active") || trigger.getAttribute('aria-selected') === 'true';
    }) || triggers[0];

    setActiveTab(tabRoot, initialTrigger, false);
});

    };
	    m.prepareModuleAssignmentContainer = function (container) {
	        if (!container) {
	            return;
	        }

	        container.classList.add('cbt-module-assignments__container');
	        if (!container.dataset.cbtModuleAssignmentsHeading) {
	            const existingText = container.textContent ? container.textContent.replace(/\s+/g, ' ').trim() : '';
	            const genericPlaceholders = ['module assignments list', 'module assignment list', 'assignments list'];
	            if (existingText && genericPlaceholders.indexOf(existingText.toLowerCase()) === -1 && existingText.length <= 80) {
	                container.dataset.cbtModuleAssignmentsHeading = existingText;
	            }
	        }
	    };

	    m.getModuleAssignmentHeading = function (container) {
	        const root = ScaffoldClient.getModuleAssignmentRoot(container);
	        return (container && container.dataset.heading) ||
	            (root && root.dataset.heading) ||
	            (container && container.dataset.cbtModuleAssignmentsHeading) ||
	            'Deliverables';
	    };

	    m.setModuleAssignmentMessage = function (container, message, options) {
	        const settings = options || {};
	        const existingHeading = container.querySelector('.cbt-module-assignments__heading');
	        const existingParagraph = container.querySelector('.cbt-module-assignments__message[role="status"]');
	        const hasPersistentMessage = Boolean(
	            existingHeading && existingParagraph &&
	            existingHeading.parentNode === container &&
	            existingParagraph.parentNode === container
	        );
	        const heading = existingHeading || ScaffoldClient.createTextElement('h3', '', {
	            className: 'cbt-module-assignments__heading'
	        });
	        const paragraph = existingParagraph || ScaffoldClient.createTextElement('p', '', {
	            className: 'cbt-module-assignments__message'
	        });

	        heading.textContent = ScaffoldClient.getModuleAssignmentHeading(container);

	        paragraph.setAttribute('role', 'status');
	        paragraph.setAttribute('aria-atomic', 'true');
	        paragraph.dataset.state = settings.error ? 'error' : 'status';

	        if (!hasPersistentMessage) {
	            const fragment = document.createDocumentFragment();
	            fragment.appendChild(heading);
	            fragment.appendChild(paragraph);
	            ScaffoldClient.replaceChildren(container, fragment);
	        }

	        const updateId = String((Number(container.dataset.cbtModuleAssignmentMessageId) || 0) + 1);
	        container.dataset.cbtModuleAssignmentMessageId = updateId;

	        if (hasPersistentMessage) {
	            paragraph.textContent = message;
	            return;
	        }

	        window.setTimeout(function () {
	            if (container.dataset.cbtModuleAssignmentMessageId === updateId && paragraph.isConnected) {
	                paragraph.textContent = message;
	            }
	        }, 0);
	    };

	    m.resolveModuleAssignmentModuleId = function (container) {
	        const configuredModuleId = ScaffoldClient.getConfiguredModuleAssignmentId(container);
	        if (configuredModuleId) {
	            return configuredModuleId;
	        }

	        const currentModuleId = ScaffoldClient?.courseData?.currentModule?.id;
	        return currentModuleId === undefined || currentModuleId === null ? '' : String(currentModuleId);
	    };

	    m.fetchModuleAssignmentItems = function (moduleId) {
	        const normalizedModuleId = moduleId === undefined || moduleId === null ? '' : String(moduleId).trim();
	        const courseId = ScaffoldClient.getCourseID();

	        if (!courseId || !normalizedModuleId) {
	            return Promise.resolve([]);
	        }

	        if (Array.isArray(ScaffoldClient.moduleAssignmentItemsByModuleId[normalizedModuleId])) {
	            return Promise.resolve(ScaffoldClient.moduleAssignmentItemsByModuleId[normalizedModuleId]);
	        }

	        if (ScaffoldClient.moduleAssignmentItemPromiseByModuleId[normalizedModuleId]) {
	            return ScaffoldClient.moduleAssignmentItemPromiseByModuleId[normalizedModuleId];
	        }

	        const moduleItems = [];
	        const moduleItemsUrl = ScaffoldClient.getOrigin() +
	            '/api/v1/courses/' + encodeURIComponent(courseId) +
	            '/modules/' + encodeURIComponent(normalizedModuleId) +
	            '/items?per_page=100&include[]=content_details';

	        ScaffoldClient.moduleAssignmentItemPromiseByModuleId[normalizedModuleId] = ScaffoldClient.initRequestLimiter()
	            .then(function () {
	                return ScaffoldClient.fetchResults(moduleItemsUrl, function (data) {
	                    if (Array.isArray(data)) {
	                        moduleItems.push.apply(moduleItems, data);
	                    } else if (data && typeof data === 'object') {
	                        moduleItems.push(data);
	                    }
	                    return Promise.resolve();
	                });
	            })
	            .then(function () {
	                ScaffoldClient.moduleAssignmentItemsByModuleId[normalizedModuleId] = moduleItems;
	                return moduleItems;
	            })
	            .catch(function (error) {
	                delete ScaffoldClient.moduleAssignmentItemPromiseByModuleId[normalizedModuleId];
	                ScaffoldClient.debugWarn('Unable to fetch module assignment items:', error);
	                throw error;
	            });

	        return ScaffoldClient.moduleAssignmentItemPromiseByModuleId[normalizedModuleId];
	    };

	    m.getModuleAssignmentHref = function (item) {
	        if (item && item.html_url) {
	            return ScaffoldClient.getSameOriginHref(item.html_url, '');
	        }

	        if (item && item.url && item.url.indexOf('/api/v1') >= 0) {
	            const itemPath = item.url.split('/api/v1')[1] || '';
	            const moduleItemSuffix = item.id ? '?module_item_id=' + encodeURIComponent(item.id) : '';
	            return ScaffoldClient.getSameOriginHref(ScaffoldClient.getOrigin() + itemPath + moduleItemSuffix, '');
	        }

	        return '';
	    };

	    m.getModuleAssignmentDueDate = function (item) {
	        const dueAt = item?.content_details?.due_at;
	        return dueAt ? ScaffoldClient.formatDate(dueAt, { shortMonthDayTime: true }) : 'No due date';
	    };

	    m.getModuleAssignmentStatus = function (item) {
	        const requirement = item?.completion_requirement;

	        if (requirement && requirement.completed === true) {
	            return {
	                label: 'Completed',
	                modifier: 'complete'
	            };
	        }

	        if (requirement && requirement.completed === false) {
	            return {
	                label: 'Not completed',
	                modifier: 'incomplete'
	            };
	        }

	        if (item?.content_details?.locked_for_user) {
	            return {
	                label: 'Locked',
	                modifier: 'locked'
	            };
	        }

	        return {
	            label: 'Available',
	            modifier: 'available'
	        };
	    };

	    m.getModuleAssignmentTypeLabel = function (item) {
	        if (item?.type === 'Quiz') {
	            return 'Quiz';
	        }

	        if (item?.type === 'Discussion') {
	            return 'Discussion';
	        }

	        return 'Assignment';
	    };

	    m.getModuleAssignmentDeliverables = function (items, container) {
	        const supportedTypes = ['Assignment', 'Quiz', 'Discussion'];
	        const root = ScaffoldClient.getModuleAssignmentRoot(container);
	        const sortMode = (container && container.dataset.sort) || (root && root.dataset.sort) || 'due';

	        const deliverables = (Array.isArray(items) ? items : [])
	            .filter(function (item) {
	                return item && supportedTypes.indexOf(item.type) >= 0;
	            })
	            .map(function (item) {
	                return {
	                    item: item,
	                    dueTime: item?.content_details?.due_at ? new Date(item.content_details.due_at).getTime() : Number.NaN
	                };
	            });

	        deliverables.sort(function (a, b) {
	            if (sortMode === 'module') {
	                return (a.item.position || 0) - (b.item.position || 0);
	            }

	            const aHasDue = !Number.isNaN(a.dueTime);
	            const bHasDue = !Number.isNaN(b.dueTime);

	            if (aHasDue && bHasDue) {
	                return a.dueTime - b.dueTime;
	            }

	            if (aHasDue) {
	                return -1;
	            }

	            if (bHasDue) {
	                return 1;
	            }

	            return (a.item.position || 0) - (b.item.position || 0);
	        });

	        return deliverables.map(function (deliverable) {
	            return deliverable.item;
	        });
	    };

	    m.renderModuleAssignmentList = function (container, items, index) {
	        const deliverables = ScaffoldClient.getModuleAssignmentDeliverables(items, container);

	        if (deliverables.length === 0) {
	            ScaffoldClient.setModuleAssignmentMessage(container, 'No deliverables found in this module.');
	            return;
	        }

	        const fragment = document.createDocumentFragment();
	        const heading = ScaffoldClient.createTextElement('h3', ScaffoldClient.getModuleAssignmentHeading(container), {
	            className: 'cbt-module-assignments__heading'
	        });
	        const list = document.createElement('ul');
	        const headingId = ScaffoldClient.ensureElementId(heading, 'cbt-module-assignments-heading', index + 1);

	        list.className = 'cbt-module-assignments__list';
	        list.setAttribute('role', 'list');
	        list.setAttribute('aria-labelledby', headingId);

	        deliverables.forEach(function (item) {
	            const status = ScaffoldClient.getModuleAssignmentStatus(item);
	            const itemElement = document.createElement('li');
	            const main = document.createElement('div');
	            const meta = document.createElement('div');
	            const statusElement = ScaffoldClient.createTextElement('span', status.label, {
	                className: 'cbt-module-assignments__status cbt-module-assignments__status--' + status.modifier
	            });
	            const typeElement = ScaffoldClient.createTextElement('span', ScaffoldClient.getModuleAssignmentTypeLabel(item), {
	                className: 'cbt-module-assignments__type'
	            });
	            const dueDateElement = ScaffoldClient.createTextElement('span', ScaffoldClient.getModuleAssignmentDueDate(item), {
	                className: 'cbt-module-assignments__due-date'
	            });
	            const itemHref = ScaffoldClient.getModuleAssignmentHref(item);
	            const itemTitle = item?.title || 'Untitled deliverable';

	            itemElement.className = 'cbt-module-assignments__item';
	            main.className = 'cbt-module-assignments__main';
	            meta.className = 'cbt-module-assignments__meta';

	            meta.appendChild(typeElement);
	            meta.appendChild(statusElement);
	            main.appendChild(meta);

	            if (itemHref) {
	                const link = document.createElement('a');
	                link.href = itemHref;
	                link.textContent = itemTitle;
	                main.appendChild(link);
	            } else {
	                main.appendChild(ScaffoldClient.createTextElement('span', itemTitle, {
	                    className: 'cbt-module-assignments__title'
	                }));
	            }

	            itemElement.appendChild(main);
	            itemElement.appendChild(dueDateElement);
	            list.appendChild(itemElement);
	        });

	        fragment.appendChild(heading);
	        fragment.appendChild(list);
	        ScaffoldClient.replaceChildren(container, fragment);
	    };

	    m.renderModuleAssignmentContainer = function (container, index) {
	        ScaffoldClient.prepareModuleAssignmentContainer(container);

	        const renderKey = window.location.pathname + window.location.search;
	        if (container.dataset.cbtModuleAssignmentsState === 'done' && container.dataset.cbtModuleAssignmentsKey === renderKey) {
	            return Promise.resolve(false);
	        }

	        container.dataset.cbtModuleAssignmentsState = 'loading';
	        container.dataset.cbtModuleAssignmentsKey = renderKey;
	        container.setAttribute('aria-busy', 'true');
	        ScaffoldClient.setModuleAssignmentMessage(container, 'Loading deliverables...');

	        const moduleId = ScaffoldClient.resolveModuleAssignmentModuleId(container);
	        if (!moduleId) {
	            container.dataset.cbtModuleAssignmentsState = 'error';
	            container.removeAttribute('aria-busy');
	            ScaffoldClient.setModuleAssignmentMessage(container, 'Unable to identify the current Canvas module.', { error: true });
	            return Promise.resolve(false);
	        }

	        return ScaffoldClient.fetchModuleAssignmentItems(moduleId)
	            .then(function (items) {
	                ScaffoldClient.renderModuleAssignmentList(container, items, index);
	                container.dataset.cbtModuleAssignmentsState = 'done';
	                container.removeAttribute('aria-busy');
	                return true;
	            })
	            .catch(function (error) {
	                container.dataset.cbtModuleAssignmentsState = 'error';
	                container.removeAttribute('aria-busy');
	                ScaffoldClient.debugWarn('Unable to render module assignments:', error);
	                ScaffoldClient.setModuleAssignmentMessage(container, 'Unable to load deliverables.', { error: true });
	                return false;
	            });
	    };

	    m.syncModuleAssignmentComponent = function () {
	        const containers = ScaffoldClient.getModuleAssignmentContainers();
	        if (containers.length === 0 || !ScaffoldClient.getCourseID()) {
	            return Promise.resolve(false);
	        }

	        return Promise.all(containers.map(function (container, index) {
	            return ScaffoldClient.renderModuleAssignmentContainer(container, index);
	        }));
	    };
	    m.setDropdown = function(dropdownList) {
        ScaffoldClient.debugLog('Starting dropdown setup.');

	let targets = dropdownList ? dropdownList : document.querySelectorAll('.cbt-accordion-list.cbt-dropdown');

Array.from(targets).forEach(function (dropdown) {
    addOverlayEvent(dropdown);
});

function addOverlayEvent(dropdown) {
    let overlays = dropdown.querySelectorAll(`.cbt-dropdown--background-overlay`);

	    if (overlays.length <= 0) {
	        let overlayContainer = document.createElement("div");
	        overlayContainer.className = "cbt-dropdown--background-overlay";
	        let dropdownContent = dropdown.querySelector('.cbt-accordion-content');
	        if(dropdownContent) {
	            dropdownContent.appendChild(overlayContainer);
        }
        overlays = [overlayContainer];
    }

    Array.from(overlays).forEach(function (overlay) {
        overlay.addEventListener("click", function (event) {
            closeHeader(dropdown);
            closeContent(dropdown);
        });
    });
}

ScaffoldClient.debugLog('Dropdown setup complete.');

//helper functions
function closeHeader(dropdown) {
    let headerContainer = dropdown.querySelector('.cbt-accordion-header');
    let trigger = headerContainer ? headerContainer.querySelector('.cbt-accordion-trigger') : null;

    if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
        trigger.removeAttribute("aria-selected");
        trigger.removeAttribute("aria-select");
    }

    if (headerContainer) {
        headerContainer.removeAttribute("aria-expanded");
        headerContainer.removeAttribute("aria-selected");
        headerContainer.removeAttribute("aria-select");
    }

    dropdown.classList.remove("active");
}

function closeContent(dropdown) {
    let contentContainer = dropdown.querySelector('.cbt-accordion-content');
    if (contentContainer) {
        contentContainer.setAttribute("aria-hidden", "true");
        contentContainer.hidden = true;
        contentContainer.classList.add("cbt-answer");
    }
}
    };

    return m;

})(ScaffoldClient || {});

(function registerScaffoldClientInitialization() {
    if (!/^\/courses\/[^/]+(?:\/|$)/.test(window.location.pathname)) {
        return;
    }

    function initializeScaffoldClient() {
        if (!window.ScaffoldClientControlsReady || window.ScaffoldClient === undefined) {
            return;
        }

        if (typeof ScaffoldClient.init === 'function') {
            ScaffoldClient.init();
        }

        if (document.readyState === 'complete' && typeof ScaffoldClient.onPageLoad === 'function') {
            ScaffoldClient.onPageLoad();
        }
    }

    document.addEventListener("scaffoldclientjscontrolsloaded", initializeScaffoldClient);
    window.addEventListener('load', initializeScaffoldClient);
    initializeScaffoldClient();
})();
