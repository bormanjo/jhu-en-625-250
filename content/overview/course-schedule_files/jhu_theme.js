////////////////////////////////////////////////////
// ISIS-82725 JHU Theme Handler
////////////////////////////////////////////////////

let primaryEnvironment, secondaryEnvironment

let jhu_urlOrigin = document.location.origin.toLowerCase()

// Check which environment we are in based on the location origin
if (jhu_urlOrigin.includes('jhudemo')) {
  primaryEnvironment = 'jhudemo'
} else {
  primaryEnvironment = 'jhu'
}
  
if (jhu_urlOrigin.includes('beta.instructure.com')) {
  secondaryEnvironment = 'beta'
} else if (jhu_urlOrigin.includes('test.instructure.com')) {
  secondaryEnvironment = 'test'
} else {
  secondaryEnvironment = 'prod'
}

// Connect to appropriate environment
const jhu_themeExtensionCdnUrl = `https://jhuis.azureedge.net/assets/canvas/${primaryEnvironment}/${secondaryEnvironment}/theme-extension.js?time=${new Date().valueOf()}`
const script = document.createElement('script')
script.src = jhu_themeExtensionCdnUrl
script.async = true
script.id = 'jhu-theme-extension'
script.type = 'module' // allow imports and exports
document.getElementsByTagName('head')[0].appendChild(script)

// CANVAS-4880 switch back to hosting in UIS CDN
var cdn_jshosted = document.createElement('script');
cdn_jshosted.setAttribute('defer', 'defer');
cdn_jshosted.setAttribute('type', 'text/javascript');
cdn_jshosted.setAttribute('src', `https://jhuis.azureedge.net/assets/canvas/${primaryEnvironment}/${secondaryEnvironment}/files/WSE/wse_jhu_basecode.js`);
document.getElementsByTagName('head')[0].appendChild(cdn_jshosted);


/* CANVAS-87 Ally */

window.ALLY_CFG = {
    'baseUrl': 'https://prod.ally.ac',
    'clientId': 12660,
    'lti13Id': '130440000000000114'
};
$.getScript(ALLY_CFG.baseUrl + '/integration/canvas/ally.js');


/* CANVAS-480 EvaluationKIT */

/*EvaluationKIT START*/
var evalkit_jshosted = document.createElement('script');evalkit_jshosted.setAttribute('defer', 'defer');evalkit_jshosted.setAttribute('type', 'text/javascript');evalkit_jshosted.setAttribute('src', 'https://jhu.evaluationkit.com/canvas/js');document.getElementsByTagName('head')[0].appendChild(evalkit_jshosted);
/*EvaluationKIT END*/

/* CANVAS-65, CANVAS-2083 CidiLabs */

////////////////////////////////////////////////////
// DESIGN TOOLS CONFIG                            //
////////////////////////////////////////////////////
// Copyright (C) 2017  Utah State University

// Legacy
var DT_variables = {
        iframeID: '',
        // Path to the hosted USU Design Tools
        path: 'https://designtools.ciditools.com/',
        templateCourse: '7973',
        // OPTIONAL: Button will be hidden from view until launched using shortcut keys
        hideButton: true,
    	 // OPTIONAL: Limit by course format
	     limitByFormat: false, // Change to true to limit by format
	     // adjust the formats as needed. Format must be set for the course and in this array for tools to load
	     formatArray: [
            'online',
            'on-campus',
            'blended'
        ],
        // OPTIONAL: Limit tools loading by users role
        limitByRole: false, // set to true to limit to roles in the roleArray
        // adjust roles as needed
        roleArray: [
            'student',
            'teacher',
            'admin'
        ],
        // OPTIONAL: Limit tools to an array of Canvas user IDs
        limitByUser: false, // Change to true to limit by user
        // add users to array (Canvas user ID not SIS user ID)
        userArray: [
            '1234',
            '987654'
        ],
		 // OPTIONAL: Relocate Ally alternative formats dropdown and hide heading
		 overrideAllyHeadings: true, // CANVAS-170
		 // OPTIONAL: Make assignment rubrics sortable
		 sortableRubrics: true, // CANVAS-907
		 // OPTIONAL: Transform people page ina course to show student cards
		 showStudentCards: false,
		 // OPTIONAL: The following takes the place of adding JS at a sub-account level to make the tools available to multiple sub-accounts
        specifiedAccounts: [
        {
            identifier: 'SOE',
            accounts: ['109','144','145','146','147','148','176','182','183','184','185','186','390','391','392','393','394','395','396','397','398','399','400','401','402','403','404','405','406','407','490','499','608','609'],
            customizationsType: 'Primary',
            customizationsCourseId: '7973',
        },
        {
            identifier: 'AAP',
            accounts: ['106','119','120','121','122','123','171','188','189','207','209','210','247','248','249','250','251','252','253','254','255','256','257','258','259','260','261','262','263','264','265','266','267','268','269','270','271','272','273','274','275','276','277','278','279','280','333','481'],
            customizationsType: 'Primary',
            customizationsCourseId: '7974',
        },
        {
            identifier: 'BU',
            accounts: ['108','124','125','126','127','128','172','190','191','211','213','214','281','282','482','494'],
            customizationsType: 'Primary',
            customizationsCourseId: '42610',
        },		
    ]

};

// New
DpPrimary = {
    lms: 'canvas',
    templateCourse: '58944',	
    hideButton: true,
    hideLti: false,
    extendedCourse: '', // added in sub-account theme
    sharedCourse: '', // added from localStorage
    courseFormats: [],
    canvasRoles: [],
    canvasUsers: [],
    canvasCourseIds: [],
    plugins: [],
    excludedModules: [],
    includedModules: [],
    lang: 'en',
    defaultToLegacy: false, // CANVAS-2348 Make new CidiLABS DesignPLUS tool bar the default
    enableVersionSwitching: true,
    hideSwitching: false,
	accountSettingsAdminOnly: true, // root admins only can make changes on the Account Settings in the customization course
	// OPTIONAL: Relocate Ally alternative formats dropdown and hide heading
	overrideAllyHeadings: true, // CANVAS-170
	allyRelocate: true, // CANVAS-170 (new DP)
	// OPTIONAL: Make assignment rubrics sortable
	sortableRubrics: true, // CANVAS-907
	specifiedAccounts: [
        {
            identifier: 'SOE',
            accounts: ['109','144','145','146','147','148','176','182','183','184','185','186','390','391','392','393','394','395','396','397','398','399','400','401','402','403','404','405','406','407','490','499','608','609'],
            customizationsType: 'Primary',
            customizationsCourseId: '58944',
			legacyDefault: false,
        },
        {
            identifier: 'AAP',
            accounts: ['106','119','120','121','122','123','171','188','189','207','209','210','247','248','249','250','251','252','253','254','255','256','257','258','259','260','261','262','263','264','265','266','267','268','269','270','271','272','273','274','275','276','277','278','279','280','333','481'],
            customizationsType: 'Primary',
            customizationsCourseId: '58945',
			legacyDefault: false,
        },
        {
            identifier: 'BU',
            accounts: ['108','124','125','126','127','128','172','190','191','211','213','214','281','282','482','494'],
            customizationsType: 'Primary',
            customizationsCourseId: '58946',
			legacyDefault: false,
        },
        {
            identifier: 'PY',
            accounts: ['114','139','140','141','142','143','175','196','197','223','225','226','353','354','355','356','357','358','359','360','361','362','363','364','365','366','367','368','369','370','371','372','373','374','375','376','377','378','379','380','381','382','383','384','385','386','387','388','389','485','497','611'],
            customizationsType: 'Primary',
            customizationsCourseId: '69345',
			legacyDefault: false,
            enableVersionSwitching: false,
        },	
        {
            identifier: 'UW',
            accounts: ['493','606','607'],
            customizationsType: 'Primary',
            customizationsCourseId: '111404',
			legacyDefault: false,
            enableVersionSwitching: false,
        },
		{
            identifier: 'Edge',
            accounts: ['650','651','652','653','654','655','656','657','658','659','660','661'],
            customizationsType: 'Primary',
            customizationsCourseId: '136874',
			legacyDefault: false,
            enableVersionSwitching: false,
        },
    ]
}

// merge with extended/shared customizations config
DpConfig = { ...DpPrimary, ...(window.DpConfig ?? {}) }

$(function () {
    const uriPrefix = (location.href.includes('.beta.')) ? 'beta.' : '';
    const toolsUri = (DpConfig.toolsUri) ? DpConfig.toolsUri : `https://${uriPrefix}designplus.ciditools.com/`;
    $.getScript(`${toolsUri}js/controller.js`);
});
////////////////////////////////////////////////////
// END DESIGNPLUS CONFIG                        //
////////////////////////////////////////////////////