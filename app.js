const canvas = document.getElementById('chart');
const ctx = canvas.getContext('2d');
const container = document.getElementById('canvas-container');
const placeholder = document.getElementById('placeholder');
const tooltip = document.getElementById('tooltip');
const topbar = document.getElementById('topbar');
const startBalanceInput = document.getElementById('start-balance');
const thresholdInput = document.getElementById('threshold-amount');
const pointSpacingInput = document.getElementById('point-spacing');
const verticalSpacingInput = document.getElementById('vertical-spacing');
const monthViewToggle = document.getElementById('month-view-toggle');
const salaryCycleToggle = document.getElementById('salary-cycle-toggle');
const salaryShiftToggle = document.getElementById('salary-shift-toggle');
const salarySourcesBtn = document.getElementById('salary-sources-btn');
const salarySourcesCount = document.getElementById('salary-sources-count');
const salaryPopover = document.getElementById('salary-popover');
const salaryPopoverClose = document.getElementById('salary-popover-close');
const salaryIbanSearch = document.getElementById('salary-iban-search');
const salaryIbanList = document.getElementById('salary-iban-list');
const salaryStatusHint = document.getElementById('salary-status-hint');
const salaryHintToast = document.getElementById('salary-hint-toast');
const dropOverlay = document.getElementById('drop-overlay');
const dropOverlayText = document.getElementById('drop-overlay-text');
const csvReplaceDialog = document.getElementById('csv-replace-dialog');
const csvReplaceText = document.getElementById('csv-replace-text');
const csvReplaceCancel = document.getElementById('csv-replace-cancel');
const csvReplaceConfirm = document.getElementById('csv-replace-confirm');
const csvFileInput = document.getElementById('csv-file');
const csvFileName = document.getElementById('csv-file-name');
const statsBar = document.getElementById('stats');
const highlightLegend = document.getElementById('highlight-legend');
const menuToggle = document.getElementById('menu-toggle');
const menuDrawer = document.getElementById('menu-drawer');
const csvFilePicker = document.getElementById('csv-file-picker');
const menuFileSlot = document.getElementById('menu-file-slot');
const placeholderFileSlot = document.getElementById('placeholder-file-slot');

const salaryCycleIcon = document.getElementById('salary-cycle-icon');
const salaryCycleLabel = document.getElementById('salary-cycle-label');
const monthViewIcon = document.getElementById('month-view-icon');
const monthViewLabel = document.getElementById('month-view-label');

const thresholdGroup = document.getElementById('threshold-group');
const thresholdExpandBtn = document.getElementById('threshold-expand-btn');
const thresholdBackBtn = document.getElementById('threshold-back-btn');
const searchGroup = document.getElementById('search-group');
const searchExpandBtn = document.getElementById('search-expand-btn');
const searchInput = document.getElementById('search-input');
const searchClearBtn = document.getElementById('search-clear-btn');
const themeToggles = document.querySelectorAll('.theme-toggle');
const langToggle = document.getElementById('lang-toggle');

const CYCLE_ICON_MONTH_SVG = `
	<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
		<path d="M 4.5 9.6 A 10.5 10.5 0 0 1 24.0 12.7" />
		<polyline points="20.4 10.5 24.0 12.7 25.0 8.6" />
		<path d="M 23.5 18.4 A 10.5 10.5 0 0 1 4.0 15.3" />
		<polyline points="7.6 17.5 4.0 15.3 3.0 19.4" />
		<text
			x="14"
			y="16.9"
			text-anchor="middle"
			textLength="7.4"
			lengthAdjust="spacingAndGlyphs"
			fill="currentColor"
			font-size="8.2"
			font-weight="700"
			font-family="system-ui, sans-serif"
		>M</text>
	</svg>
`;

const CYCLE_ICON_EURO_SVG = `
	<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
		<path d="M 4.5 9.6 A 10.5 10.5 0 0 1 24.0 12.7" />
		<polyline points="20.4 10.5 24.0 12.7 25.0 8.6" />
		<path d="M 23.5 18.4 A 10.5 10.5 0 0 1 4.0 15.3" />
		<polyline points="7.6 17.5 4.0 15.3 3.0 19.4" />
		<text
			x="14"
			y="17.0"
			text-anchor="middle"
			textLength="7.0"
			lengthAdjust="spacingAndGlyphs"
			fill="currentColor"
			font-size="8.4"
			font-weight="700"
			font-family="system-ui, sans-serif"
		>€</text>
	</svg>
`;

const MONTH_VIEW_ICON_SVG = `
	<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
		<rect x="3.5" y="6" width="21" height="18.5" rx="3" />
		<line x1="3.5" y1="11.2" x2="24.5" y2="11.2" />
		<rect x="7.5" y="2.8" width="2.8" height="5.2" rx="1.4" />
		<rect x="17.7" y="2.8" width="2.8" height="5.2" rx="1.4" />
		<line x1="8.2" y1="20.4" x2="20" y2="14.6" />
		<circle cx="8.2" cy="20.4" r="2.1" fill="currentColor" stroke="none" />
		<circle cx="20" cy="14.6" r="2.1" fill="currentColor" stroke="none" />
	</svg>
`;

const DAY_VIEW_ICON_SVG = `
	<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
		<rect x="3.5" y="6" width="21" height="18.5" rx="3" />
		<line x1="3.5" y1="11.2" x2="24.5" y2="11.2" />
		<rect x="7.5" y="2.8" width="2.8" height="5.2" rx="1.4" />
		<rect x="17.7" y="2.8" width="2.8" height="5.2" rx="1.4" />
		<polyline points="6.8 20.5 9.4 16.2 11.8 19.2 14.3 13.4 16.6 18.8 18.8 14.8 20.8 17.6 22.3 14.2" />
		<circle cx="6.8" cy="20.5" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="9.4" cy="16.2" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="11.8" cy="19.2" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="14.3" cy="13.4" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="16.6" cy="18.8" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="18.8" cy="14.8" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="20.8" cy="17.6" r="1.35" fill="currentColor" stroke="none" />
		<circle cx="22.3" cy="14.2" r="1.35" fill="currentColor" stroke="none" />
	</svg>
`;

const MONTH_NAMES_BY_LANG = {
	de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};
let MONTH_NAMES = MONTH_NAMES_BY_LANG.de;
const MIN_DAY_LINE_SPACING = 14;
const DEFAULT_POINT_SPACING = 2;
const DEFAULT_VERTICAL_SPACING = 1;
const SALARY_THRESHOLD = 1500;
const SALARY_STORAGE_KEY = 'umsatz_visualizer_salary_ibans_v1';
const SALARY_SHIFT_STORAGE_KEY = 'umsatz_visualizer_salary_shift_v1';
const SPACING_STORAGE_KEY = 'umsatz_visualizer_spacing_v1';
const THEME_STORAGE_KEY = 'umsatz_visualizer_theme_v1';
const LANG_STORAGE_KEY = 'umsatz_visualizer_lang_v1';

const I18N = {
	de: {
		pageTitle: 'Ausgaben-Visualizer',
		menuOpenAria: 'Menü öffnen',
		moreSettingsAria: 'Weitere Einstellungen',
		browse: 'Durchsuchen…',
		noFileSelected: 'Keine Datei ausgewählt',
		startBalance: 'Startbetrag (€):',
		salarySources: 'Gehaltsquellen',
		salaryLabelPrefix: 'Gehalt-Label:',
		back: 'Zurück',
		statEnd: 'Endsaldo',
		statNet: 'Netto',
		statIn: 'Einnahmen',
		statOut: 'Ausgaben',
		thresholdOpenAria: 'Anzeige ab Betrag öffnen',
		thresholdTitle: 'Anzeige ab Betrag',
		thresholdLabel: 'Anzeige ab Betrag (€):',
		searchOpenAria: 'Suche öffnen',
		searchTitle: 'Suche',
		searchPlaceholder: 'Suchen…',
		searchAria: 'Bewegungen suchen',
		searchClearAria: 'Suche leeren',
		clear: 'Leeren',
		salaryCycleOff: 'Gehaltszyklus Aus',
		salaryCycleOn: 'Gehaltszyklus An',
		monthViewOff: 'Monatsansicht Aus',
		monthViewOn: 'Monatsansicht An',
		legendAria: 'Hervorhebungen und Matrix',
		salaryPopoverAria: 'Gehaltsquellen verwalten',
		salaryPopoverTitle: 'Gehaltsquellen (IBAN)',
		close: 'Schließen',
		salaryFilterPlaceholder: 'Nach IBAN oder Name filtern...',
		salaryHintToast: 'Keine Gehaltsquelle ausgewählt',
		dropFile: 'CSV-Datei hier ablegen',
		dropNewFile: 'Neue CSV-Datei hier ablegen',
		replaceTitle: 'CSV-Datei ersetzen?',
		replaceConfirmText: (name) => `Möchtest du die aktuelle Ansicht durch „${name}“ ersetzen?`,
		cancel: 'Abbrechen',
		replace: 'Ersetzen',
		sliderVTitle: 'Vertikaler Abstand (V)',
		sliderVAria: 'Vertikaler Abstand (px)',
		sliderHTitle: 'Horizontaler Abstand (H)',
		sliderHAria: 'Horizontaler Abstand (px)',
		placeholderText: 'Bitte eine CSV-Datei mit deinen Umsätzen laden.',
		csvHintTitle: 'CSV-Format: UTF-8, Trennzeichen <code>;</code> · Spalten nach Überschrift (Reihenfolge egal)',
		csvHintRequired: '<strong>Pflicht:</strong> <code>Betrag</code> (z.&nbsp;B. <code>-49,99</code> oder <code>1.234,56</code>)',
		csvHintOptional: '<strong>Optional:</strong> <code>Buchungstag</code> (<code>TT.MM.JJJJ</code>), <code>Beguenstigter/Zahlungspflichtiger</code>, <code>Kontonummer/IBAN</code>, <code>Verwendungszweck</code>',
		footerNote: 'Mausrad: <span class="footer-note-value">Zoomen</span> · Mausrad-Klick: <span class="footer-note-value">Ansicht zurücksetzen</span> · Linke Maustaste ziehen: <span class="footer-note-value">Verschieben</span> · Hover über Punkt: <span class="footer-note-value">Details</span> · Klick auf Punkt: <span class="footer-note-value">IBAN hervorheben</span> · Shift + Klick: <span class="footer-note-value">Verwendungszweck ähnlich hervorheben</span>',
		themeToDark: 'Zu Dark Mode wechseln',
		themeToLight: 'Zu Light Mode wechseln',
		langToggleAria: 'Sprache wechseln (DE / EN)',
		salaryFallbackActive: 'Fallback (> 1.500 €) aktiv',
		salaryActiveCount: (n) => `${n} Gehaltsquelle${n === 1 ? '' : 'n'} aktiv`,
		salaryEmptyNoCsv: 'Noch keine IBANs vorhanden. Bitte zuerst eine CSV-Datei laden.',
		salaryEmptyNoMatch: 'Keine passenden IBANs oder Namen gefunden.',
		clickToRemove: 'Klicken zum Entfernen',
		clearAll: 'Alle aus',
		total: 'Gesamt',
		details: 'Details',
		detailsOff: 'Details aus',
		noTransactions: 'Keine Buchungen vorhanden',
		noIban: 'Ohne IBAN',
		startValue: 'Startwert',
		balanceAfter: 'Saldo danach:',
		ttPayee: 'Beguenstigter / Zahlungspflichtiger',
		ttIban: 'Kontonummer / IBAN',
		ttPurpose: 'Verwendungszweck',
		missingAmountCol: 'Spalte "Betrag" wurde in der CSV-Datei nicht gefunden.',
		invalidDropFile: 'Bitte eine CSV-Datei (.csv) ablegen.',
		purposeTag: 'Zweck',
		ibanGroupTitle: 'IBAN-Gruppe – Klicken zum Entfernen',
		purposeGroupTitle: (ibanLabel) => `Verwendungszweck-Gruppe (${ibanLabel}) – Klicken zum Entfernen`
	},
	en: {
		pageTitle: 'Expense Visualizer',
		menuOpenAria: 'Open menu',
		moreSettingsAria: 'More settings',
		browse: 'Browse…',
		noFileSelected: 'No file selected',
		startBalance: 'Starting balance (€):',
		salarySources: 'Salary sources',
		salaryLabelPrefix: 'Salary label:',
		back: 'Back',
		statEnd: 'End balance',
		statNet: 'Net',
		statIn: 'Income',
		statOut: 'Expenses',
		thresholdOpenAria: 'Open amount threshold',
		thresholdTitle: 'Amount threshold',
		thresholdLabel: 'Show from amount (€):',
		searchOpenAria: 'Open search',
		searchTitle: 'Search',
		searchPlaceholder: 'Search…',
		searchAria: 'Search transactions',
		searchClearAria: 'Clear search',
		clear: 'Clear',
		salaryCycleOff: 'Salary cycle Off',
		salaryCycleOn: 'Salary cycle On',
		monthViewOff: 'Month view Off',
		monthViewOn: 'Month view On',
		legendAria: 'Highlights and matrix',
		salaryPopoverAria: 'Manage salary sources',
		salaryPopoverTitle: 'Salary sources (IBAN)',
		close: 'Close',
		salaryFilterPlaceholder: 'Filter by IBAN or name...',
		salaryHintToast: 'No salary source selected',
		dropFile: 'Drop CSV file here',
		dropNewFile: 'Drop new CSV file here',
		replaceTitle: 'Replace CSV file?',
		replaceConfirmText: (name) => `Do you want to replace the current view with “${name}”?`,
		cancel: 'Cancel',
		replace: 'Replace',
		sliderVTitle: 'Vertical spacing (V)',
		sliderVAria: 'Vertical spacing (px)',
		sliderHTitle: 'Horizontal spacing (H)',
		sliderHAria: 'Horizontal spacing (px)',
		placeholderText: 'Please load a CSV file with your transactions.',
		csvHintTitle: 'CSV format: UTF-8, delimiter <code>;</code> · Columns matched by header (any order)',
		csvHintRequired: '<strong>Required:</strong> <code>Betrag</code> (e.g. <code>-49,99</code> or <code>1.234,56</code>)',
		csvHintOptional: '<strong>Optional:</strong> <code>Buchungstag</code> (<code>TT.MM.JJJJ</code>), <code>Beguenstigter/Zahlungspflichtiger</code>, <code>Kontonummer/IBAN</code>, <code>Verwendungszweck</code>',
		footerNote: 'Mouse wheel: <span class="footer-note-value">Zoom</span> · Middle click: <span class="footer-note-value">Reset view</span> · Left drag: <span class="footer-note-value">Pan</span> · Hover point: <span class="footer-note-value">Details</span> · Click point: <span class="footer-note-value">Highlight IBAN</span> · Shift + click: <span class="footer-note-value">Highlight similar purpose</span>',
		themeToDark: 'Switch to dark mode',
		themeToLight: 'Switch to light mode',
		langToggleAria: 'Switch language (DE / EN)',
		salaryFallbackActive: 'Fallback (> €1,500) active',
		salaryActiveCount: (n) => `${n} salary source${n === 1 ? '' : 's'} active`,
		salaryEmptyNoCsv: 'No IBANs available yet. Please load a CSV file first.',
		salaryEmptyNoMatch: 'No matching IBANs or names found.',
		clickToRemove: 'Click to remove',
		clearAll: 'Clear all',
		total: 'Total',
		details: 'Details',
		detailsOff: 'Hide details',
		noTransactions: 'No transactions available',
		noIban: 'No IBAN',
		startValue: 'Starting value',
		balanceAfter: 'Balance after:',
		ttPayee: 'Payee / Payer',
		ttIban: 'Account / IBAN',
		ttPurpose: 'Purpose',
		missingAmountCol: 'Column "Betrag" was not found in the CSV file.',
		invalidDropFile: 'Please drop a CSV file (.csv).',
		purposeTag: 'Purpose',
		ibanGroupTitle: 'IBAN group – Click to remove',
		purposeGroupTitle: (ibanLabel) => `Purpose group (${ibanLabel}) – Click to remove`,
		csvHintRequired: '<strong>Required:</strong> <code>Amount</code> (e.g. <code>-49.99</code> or <code>1,234.56</code>)',
		csvHintOptional: '<strong>Optional:</strong> <code>Booking Date</code> (<code>TT.MM.JJJJ</code>), <code>Payee/Payer</code>, <code>Account/IBAN</code>, <code>Purpose</code>',
		missingAmountCol: 'Column "Amount" (or "Betrag") was not found in the CSV file.'
	}
};

let currentLang = 'de';

function t(key, ...args) {
	const dict = I18N[currentLang] || I18N.de;
	const value = dict[key] !== undefined ? dict[key] : I18N.de[key];
	if (typeof value === 'function') return value(...args);
	return value !== undefined ? value : key;
}

window.i18nT = t;

function detectBrowserLanguage() {
	const raw = (navigator.languages && navigator.languages[0]) || navigator.language || '';
	return raw.toLowerCase().startsWith('de') ? 'de' : 'en';
}

function loadLanguage() {
	try {
		const saved = localStorage.getItem(LANG_STORAGE_KEY);
		if (saved === 'de' || saved === 'en') return saved;
	} catch {
		// Ignore storage errors
	}
	return detectBrowserLanguage();
}

function saveLanguage(lang) {
	try {
		localStorage.setItem(LANG_STORAGE_KEY, lang);
	} catch {
		// Ignore storage errors
	}
}

function applyLanguage(lang) {
	currentLang = lang === 'en' ? 'en' : 'de';
	MONTH_NAMES = MONTH_NAMES_BY_LANG[currentLang];
	document.documentElement.lang = currentLang;

	document.querySelectorAll('[data-i18n]').forEach((el) => {
		el.textContent = t(el.dataset.i18n);
	});
	document.querySelectorAll('[data-i18n-html]').forEach((el) => {
		el.innerHTML = t(el.dataset.i18nHtml);
	});
	document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
		el.placeholder = t(el.dataset.i18nPlaceholder);
	});
	document.querySelectorAll('[data-i18n-title]').forEach((el) => {
		el.title = t(el.dataset.i18nTitle);
	});
	document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
		el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
	});

	if (csvFileName && csvFileName.classList.contains('is-empty')) {
		csvFileName.textContent = t('noFileSelected');
	}

	if (langToggle) {
		langToggle.setAttribute('aria-checked', String(currentLang === 'en'));
		langToggle.setAttribute('aria-label', t('langToggleAria'));
	}

	applyTheme(currentTheme);
	syncSalaryShiftUi();
	syncSalaryUi();
	lastLegendSignature = '';
	if (typeof window.resetPurposeLegendSignature === 'function') {
		window.resetPurposeLegendSignature();
	}
	renderHighlightLegend();
	if (typeof window.renderPurposeCombinedLegend === 'function') {
		window.renderPurposeCombinedLegend();
	}
	syncToggleCompactMode();
	draw();
}
const HIGHLIGHT_COLORS = [
	{ fill: '#facc15', stroke: 'rgba(250, 204, 21, 0.95)', text: '#3b2f00', outlineText: '#facc15' },
	{ fill: '#22d3ee', stroke: 'rgba(34, 211, 238, 0.95)', text: '#042f3a', outlineText: '#22d3ee' },
	{ fill: '#f472b6', stroke: 'rgba(244, 114, 182, 0.95)', text: '#4a0d2c', outlineText: '#f472b6' },
	{ fill: '#34d399', stroke: 'rgba(52, 211, 153, 0.95)', text: '#063626', outlineText: '#34d399' },
	{ fill: '#e7d3b0', stroke: 'rgba(231, 211, 176, 0.95)', text: '#2e2415', outlineText: '#e7d3b0' },
	{ fill: '#7cb8ff', stroke: 'rgba(59, 130, 246, 0.95)', text: '#eff6ff', outlineText: '#7cb8ff' }
];

let transactions = [];
let points = [];
let hoveredIndex = -1;
let monthOverviewActive = false;
let salaryCycleActive = false;
let salaryCycleShift = loadSalaryCycleShift();
let salaryIbans = loadSalaryIbans();
let highlightedIbans = new Map();
let nextColorIndex = 0;
let pointSpacing = DEFAULT_POINT_SPACING;
let verticalSpacing = DEFAULT_VERTICAL_SPACING;
let legendDetailsActive = false;
let lastLegendSignature = '';

let view = {
	offsetX: 0,
	offsetY: 0,
	scaleX: 1,
	scaleY: 1
};

let drag = {
	active: false,
	moved: false,
	startX: 0,
	startY: 0,
	origOffsetX: 0,
	origOffsetY: 0
};

const PADDING = { top: 0, right: 0, bottom: 62, left: 85 };

const euroFormatter = new Intl.NumberFormat('de-DE', {
	style: 'currency',
	currency: 'EUR'
});

const NO_IBAN_KEY = '__NO_IBAN__';

let thresholdExpanded = false;
let searchExpanded = false;

function setThresholdExpanded(expanded) {
	thresholdExpanded = Boolean(expanded);
	if (thresholdExpanded) searchExpanded = false;
	if (controlsMain) {
		controlsMain.classList.toggle('is-threshold-expanded', thresholdExpanded);
		controlsMain.classList.toggle('is-search-expanded', searchExpanded);
	}

	if (thresholdExpanded) {
		if (thresholdGroup) thresholdGroup.classList.remove('is-icon-only');
		syncTopbarHeight();
		requestAnimationFrame(() => {
			thresholdInput.focus({ preventScroll: true });
			thresholdInput.select();
		});
		return;
	}

	syncToggleCompactMode();
}

function setSearchExpanded(expanded) {
	searchExpanded = Boolean(expanded);
	if (searchExpanded) thresholdExpanded = false;
	if (controlsMain) {
		controlsMain.classList.toggle('is-search-expanded', searchExpanded);
		controlsMain.classList.toggle('is-threshold-expanded', thresholdExpanded);
	}

	if (searchExpanded) {
		if (searchGroup) searchGroup.classList.remove('is-icon-only');
		syncTopbarHeight();
		requestAnimationFrame(() => {
			if (!searchInput) return;
			searchInput.focus({ preventScroll: true });
		});
		return;
	}

	syncToggleCompactMode();
}

function syncSearchClearButton() {
	if (!searchClearBtn || !searchInput) return;
	searchClearBtn.hidden = searchInput.value.length === 0;
}

let cachedSearchQuery = '';
let cachedSearchPointsRef = null;
let cachedSearchMatches = null;

function getActiveSearchQuery() {
	if (monthOverviewActive || !searchInput) return '';
	return searchInput.value.trim().toLowerCase();
}

function pointMatchesSearch(point, query) {
	if (!point || !query) return false;

	const amountText = euroFormatter.format(point.amount).replace(/\u00a0/g, ' ').toLowerCase();
	const amountComma = point.amount.toFixed(2).replace('.', ',');
	const amountRaw = String(point.amount).toLowerCase();
	if (amountText.includes(query) || amountComma.includes(query) || amountRaw.includes(query)) {
		return true;
	}

	const iban = (point.iban || '').toLowerCase();
	const ibanDisplay = iban ? formatIbanDisplay(point.iban).toLowerCase() : '';
	if (iban.includes(query) || ibanDisplay.includes(query)) return true;

	const purpose = (point.purpose || '').toLowerCase();
	if (purpose.includes(query)) return true;

	const payee = (point.payee || '').toLowerCase();
	return payee.includes(query);
}

function getSearchMatchMask(query = getActiveSearchQuery()) {
	if (!query) return null;
	if (cachedSearchQuery === query && cachedSearchPointsRef === points && cachedSearchMatches) {
		return cachedSearchMatches;
	}

	const mask = new Uint8Array(points.length);
	for (let i = 0; i < points.length; i++) {
		mask[i] = pointMatchesSearch(points[i], query) ? 1 : 0;
	}

	cachedSearchQuery = query;
	cachedSearchPointsRef = points;
	cachedSearchMatches = mask;
	return mask;
}

function isPointVisible(index, matchMask = getSearchMatchMask()) {
	if (!matchMask) return true;
	return matchMask[index] === 1;
}

function handleSearchInputChange() {
	syncSearchClearButton();
	hoveredIndex = -1;
	tooltip.style.display = 'none';
	canvas.style.cursor = 'grab';
	draw();
}

const controlsMain = document.querySelector('.controls-main');
const compactToggleButtons = [salaryCycleToggle, monthViewToggle];

function setElementCompact(el, compact) {
	if (!el) return;
	el.classList.toggle('is-icon-only', compact);
}

function setCompactStage(stage) {
	const compactToggles = stage >= 1;
	const compactThreshold = stage >= 2;
	const compactSearch = stage >= 3;

	for (const btn of compactToggleButtons) {
		setElementCompact(btn, compactToggles);
	}
	setElementCompact(thresholdGroup, compactThreshold);
	setElementCompact(searchGroup, compactSearch);
}

function needsCompactButtons() {
	if (!controlsMain || thresholdExpanded || searchExpanded) return false;
	return controlsMain.scrollWidth > controlsMain.clientWidth + 1;
}

function getToggleLabelText(labelEl, active) {
	if (!labelEl) return '';
	const target = labelEl.querySelector(active ? '.label-on' : '.label-off');
	return (target ? target.textContent : labelEl.textContent || '').trim();
}

function syncToggleCompactMode() {
	if (!controlsMain) return;

	if (monthViewLabel) monthViewToggle.title = getToggleLabelText(monthViewLabel, monthOverviewActive);
	if (salaryCycleLabel) salaryCycleToggle.title = getToggleLabelText(salaryCycleLabel, salaryCycleActive);

											 
								

	if (thresholdExpanded || searchExpanded) {
		syncTopbarHeight();
		return;
	}

	setCompactStage(0);
	if (needsCompactButtons()) setCompactStage(1);
	if (needsCompactButtons()) setCompactStage(2);
	if (needsCompactButtons()) setCompactStage(3);

	syncTopbarHeight();
}

function syncFilePickerPlacement() {
	const hasFile = transactions.length > 0;
	document.body.classList.toggle('is-empty-state', !hasFile);

	if (!hasFile) {
		if (csvFilePicker.parentElement !== placeholderFileSlot) {
			placeholderFileSlot.appendChild(csvFilePicker);
		}
		if (typeof setMenuOpen === 'function') setMenuOpen(false);
		return;
	}

	if (csvFilePicker.parentElement !== menuFileSlot) {
		menuFileSlot.appendChild(csvFilePicker);
	}
}

function setMenuOpen(open) {
	menuDrawer.classList.toggle('open', open);
	menuToggle.setAttribute('aria-expanded', String(open));
	if (!open && salaryPopover.classList.contains('open')) {
		setSalaryPopoverOpen(false);
	}
	if (salaryPopover.classList.contains('open')) {
		positionSalaryPopover();
	}
}

let ignoreMenuCloseUntil = 0;

function openMenuAndFocusStartBalance() {
	ignoreMenuCloseUntil = performance.now() + 250;
	setMenuOpen(true);
	requestAnimationFrame(() => {
		startBalanceInput.focus({ preventScroll: true });
		startBalanceInput.select();
	});
}

function getHighlightKey(point) {
	if (!point) return '';
	return point.iban ? point.iban : NO_IBAN_KEY;
}

let lastTopbarHeight = -1;

function syncTopbarHeight() {
	const h = Math.round(topbar.getBoundingClientRect().height);
	if (h === lastTopbarHeight) return;
	lastTopbarHeight = h;
	document.documentElement.style.setProperty('--topbar-height', `${h}px`);
}

function escapeHtml(str) {
	if (!str) return '';
	return str
		.replace(/&/g, '&')
		.replace(/</g, '<')
		.replace(/>/g, '>')
		.replace(/"/g, '"');
}

function normalizeIban(iban) {
	if (!iban) return '';
	return iban.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function parseGermanNumber(str) {
	if (!str) return 0;
	const cleaned = str.trim().replace(/"/g, '').replace(/\./g, '').replace(',', '.');
	const val = parseFloat(cleaned);
	return isNaN(val) ? 0 : val;
}

function parseDateParts(dateStr) {
	if (!dateStr) return null;
	const parts = dateStr.trim().replace(/"/g, '').split('.');
	if (parts.length !== 3) return null;
	let year = parseInt(parts[2], 10);
	const month = parseInt(parts[1], 10) - 1;
	const day = parseInt(parts[0], 10);
	if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
	if (year < 100) year += 2000;
	return { year, month, day };
}

function parseGermanDate(dateStr) {
	const p = parseDateParts(dateStr);
	if (!p) return 0;
	return Date.UTC(p.year, p.month, p.day);
}

function formatDayOnly(dateStr) {
	const p = parseDateParts(dateStr);
	if (p) return `${String(p.day).padStart(2, '0')}.`;
	return dateStr || '';
}

function getMonthInfo(dateStr) {
	const p = parseDateParts(dateStr);
	if (!p || p.month < 0 || p.month > 11) return null;
	return {
		key: `${p.year}-${String(p.month + 1).padStart(2, '0')}`,
		label: `${MONTH_NAMES[p.month]} ${p.year}`,
		year: p.year
	};
}

function shiftMonthInfo(key, deltaMonths) {
	const [yStr, mStr] = key.split('-');
	const year = parseInt(yStr, 10);
	const monthIndex = parseInt(mStr, 10) - 1;
	if (isNaN(year) || isNaN(monthIndex)) return { label: key, year: NaN };

	const shifted = new Date(Date.UTC(year, monthIndex + deltaMonths, 1));
	const sy = shifted.getUTCFullYear();
	const sm = shifted.getUTCMonth();
	return {
		label: `${MONTH_NAMES[sm]} ${sy}`,
		year: sy
	};
}

function loadSalaryCycleShift() {
	try {
		const raw = localStorage.getItem(SALARY_SHIFT_STORAGE_KEY);
		const val = parseInt(raw, 10);
		return (val === -1 || val === 0 || val === 1) ? val : 0;
	} catch {
		return 0;
	}
}

function saveSalaryCycleShift() {
	try {
		localStorage.setItem(SALARY_SHIFT_STORAGE_KEY, String(salaryCycleShift));
	} catch {
		// Ignore storage errors
	}
}

function syncSalaryShiftUi() {
	const active = salaryCycleShift !== 0;
	salaryShiftToggle.setAttribute('aria-pressed', String(active));
	const sign = salaryCycleShift > 0 ? `+${salaryCycleShift}` : `${salaryCycleShift}`;
	salaryShiftToggle.textContent = `${t('salaryLabelPrefix')} ${sign}M`;
}

function splitCsvLine(line, delimiter) {
	const result = [];
	let current = '';
	let inQuotes = false;

	for (let i = 0; i < line.length; i++) {
		const char = line[i];

		if (char === '"') {
			if (inQuotes && line[i + 1] === '"') {
				current += '"';
				i++;
				continue;
			}
			inQuotes = !inQuotes;
			continue;
		}

		if (char === delimiter && !inQuotes) {
			result.push(current.trim());
			current = '';
			continue;
		}

		current += char;
	}
	result.push(current.trim());
	return result;
}

const CSV_HEADER_ALIASES = {
	date: ['buchungstag', 'booking date', 'date', 'valuta', 'value date'],
	purpose: ['verwendungszweck', 'purpose', 'reference', 'remittance information', 'description'],
	payee: [
		'beguenstigter/zahlungspflichtiger',
		'begünstigter/zahlungspflichtiger',
		'payee/payer',
		'payee',
		'payer',
		'counterparty'
	],
	iban: ['kontonummer/iban', 'account number/iban', 'account/iban', 'iban', 'account number', 'account'],
	amount: ['betrag', 'amount'],
	category: ['kategorie', 'category']
};

function normalizeCsvHeader(header) {
	return header
		.replace(/^\uFEFF/, '')
		.trim()
		.toLowerCase()
		.replace(/\s*\/\s*/g, '/')
		.replace(/\s+/g, ' ');
}

function findHeaderIndex(headers, aliases) {
	for (const alias of aliases) {
		const idx = headers.indexOf(alias);
		if (idx !== -1) return idx;
	}
	return -1;
}

function parseCsvNumber(str) {
	if (!str) return 0;
	const cleaned = str.trim().replace(/"/g, '').replace(/\s+/g, '');
	const hasComma = cleaned.includes(',');
	const hasDot = cleaned.includes('.');

	let normalized = cleaned;
	if (hasComma && hasDot) {
		normalized = cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.')
			? cleaned.replace(/\./g, '').replace(',', '.')
			: cleaned.replace(/,/g, '');
	} else if (hasComma) {
		normalized = cleaned.replace(',', '.');
	}

	const val = parseFloat(normalized);
	return isNaN(val) ? 0 : val;
}

function parseCsv(text) {
	const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
	if (lines.length < 2) return [];

	const headers = splitCsvLine(lines[0], ';').map(normalizeCsvHeader);
	const idx = {
		date: findHeaderIndex(headers, CSV_HEADER_ALIASES.date),
		purpose: findHeaderIndex(headers, CSV_HEADER_ALIASES.purpose),
		payee: findHeaderIndex(headers, CSV_HEADER_ALIASES.payee),
		iban: findHeaderIndex(headers, CSV_HEADER_ALIASES.iban),
		amount: findHeaderIndex(headers, CSV_HEADER_ALIASES.amount),
		category: findHeaderIndex(headers, CSV_HEADER_ALIASES.category)
	};

	if (idx.amount === -1) {
		setTimeout(() => alert(t('missingAmountCol')), 0);
		return [];
	}

	const parsed = [];
	for (let i = 1; i < lines.length; i++) {
		const cols = splitCsvLine(lines[i], ';');
		if (cols.length <= idx.amount) continue;

		const dateRaw = idx.date >= 0 ? cols[idx.date] : '';
		const ibanRaw = idx.iban >= 0 ? cols[idx.iban] : '';

		parsed.push({
			date: dateRaw,
			timestamp: parseGermanDate(dateRaw),
			amount: parseCsvNumber(cols[idx.amount]),
			payee: idx.payee >= 0 ? cols[idx.payee] : '',
			iban: normalizeIban(ibanRaw),
			purpose: idx.purpose >= 0 ? cols[idx.purpose] : '',
			category: idx.category >= 0 ? cols[idx.category] : ''
		});
	}

	if (parsed.length > 1 && parsed[0].timestamp > parsed[parsed.length - 1].timestamp) {
		parsed.reverse();
	}

	return parsed;
}

function recalculateBalances() {
	if (transactions.length === 0) {
		points = [];
		updateStats(0, 0, 0);
		return;
	}

	const startBalance = parseFloat(startBalanceInput.value) || 0;
	let running = startBalance;
	let totalIn = 0;
	let totalOut = 0;

	points = [{
		date: 'Start',
		timestamp: 0,
		amount: 0,
		balance: startBalance,
		payee: 'Startbetrag',
		iban: '',
		purpose: 'Anfangssaldo',
		category: ''
	}];

	for (const tx of transactions) {
		running += tx.amount;
		if (tx.amount > 0) totalIn += tx.amount;
		if (tx.amount < 0) totalOut += tx.amount;

		points.push({
			date: tx.date,
			timestamp: tx.timestamp,
			amount: tx.amount,
			balance: running,
			payee: tx.payee,
			iban: tx.iban,
			purpose: tx.purpose,
			category: tx.category
		});
	}

	updateStats(running, totalIn, totalOut);
}

function updateStats(endBalance, totalIn, totalOut) {
	if (transactions.length === 0) {
		statsBar.style.display = 'none';
		syncTopbarHeight();
		return;
	}
	statsBar.style.display = '';
	const net = totalIn + totalOut;

	const endEl = document.getElementById('stat-end');
	endEl.textContent = euroFormatter.format(endBalance);
	endEl.className = 'stat-value ' + (endBalance >= 0 ? 'positive' : 'negative');

	document.getElementById('stat-in').textContent = euroFormatter.format(totalIn);
	document.getElementById('stat-out').textContent = euroFormatter.format(totalOut);

	const netEl = document.getElementById('stat-net');
	netEl.textContent = euroFormatter.format(net);
	netEl.className = 'stat-value ' + (net >= 0 ? 'positive' : 'negative');
	syncTopbarHeight();
}

function buildHighlightMatrixHtml(groups) {
	const monthMap = new Map();
	const yearTotalsMap = new Map();

	for (const group of groups) {
		group.total = 0;
		for (let i = 1; i < points.length; i++) {
			const p = points[i];
			if (!group.matcher(p)) continue;

			const parts = parseDateParts(p.date);
			if (!parts || parts.month < 0 || parts.month > 11) continue;

			const key = `${parts.year}-${String(parts.month + 1).padStart(2, '0')}`;
			let row = monthMap.get(key);
			if (!row) {
				row = {
					key,
					year: parts.year,
					label: `${MONTH_NAMES[parts.month]} ${parts.year}`,
					values: new Map()
				};
				monthMap.set(key, row);
			}

			row.values.set(group.id, (row.values.get(group.id) || 0) + p.amount);
			group.total += p.amount;

			let yearTotals = yearTotalsMap.get(parts.year);
			if (!yearTotals) {
				yearTotals = new Map();
				yearTotalsMap.set(parts.year, yearTotals);
			}
			yearTotals.set(group.id, (yearTotals.get(group.id) || 0) + p.amount);
		}
	}

	const rows = [...monthMap.values()].sort((a, b) => a.key.localeCompare(b.key));

	const headerCols = groups.map((g) => {
		const dotClass = g.isPurpose ? 'legend-dot legend-dot--purpose' : 'legend-dot';
		const dotStyle = g.isPurpose
			? `--dot-color:${g.color};`
			: `background:${g.color};`;
		const attr = g.isPurpose
			? `data-purpose-key="${escapeHtml(g.rawKey)}"`
			: `data-iban="${escapeHtml(g.rawKey)}"`;
		const title = `${g.label} – ${t('clickToRemove')}`;

		return `
			<th>
				<button type="button" class="legend-matrix-col-btn" ${attr} title="${escapeHtml(title)}">
					<span class="${dotClass}" style="${dotStyle}"></span>
					<span class="legend-matrix-col-title">${escapeHtml(g.label)}</span>
				</button>
			</th>
		`;
	}).join('');

	function buildYearSubtotalRow(year) {
		const yearTotals = yearTotalsMap.get(year) || new Map();
		const cells = groups.map((g) => {
			if (!yearTotals.has(g.id)) {
				return `<td class="legend-matrix-val is-empty">–</td>`;
			}
			const val = yearTotals.get(g.id);
			const cls = val >= 0 ? 'is-pos' : 'is-neg';
			const sign = val > 0 ? '+' : '';
			return `<td class="legend-matrix-val ${cls}">${sign}${euroFormatter.format(val)}</td>`;
		}).join('');

		return `
			<tr class="is-year-subtotal">
				<td>Σ ${year}</td>
				${cells}
			</tr>
		`;
	}

	let prevYear = null;
	const bodyParts = [];

	for (const row of rows) {
		if (prevYear !== null && row.year !== prevYear) {
			bodyParts.push(buildYearSubtotalRow(prevYear));
		}

		const isNewYear = prevYear !== null && row.year !== prevYear;
		prevYear = row.year;

		const cells = groups.map((g) => {
			if (!row.values.has(g.id)) {
				return `<td class="legend-matrix-val is-empty">–</td>`;
			}
			const val = row.values.get(g.id);
			const cls = val >= 0 ? 'is-pos' : 'is-neg';
			const sign = val > 0 ? '+' : '';
			return `<td class="legend-matrix-val ${cls}">${sign}${euroFormatter.format(val)}</td>`;
		}).join('');

		bodyParts.push(`
			<tr class="${isNewYear ? 'is-new-year' : ''}">
				<td>${escapeHtml(row.label)}</td>
				${cells}
			</tr>
		`);
	}

	if (prevYear !== null) {
		bodyParts.push(buildYearSubtotalRow(prevYear));
	}

	const bodyRows = bodyParts.length === 0
		? `<tr><td colspan="${groups.length + 1}" class="legend-matrix-val is-empty" style="text-align:center;">${escapeHtml(t('noTransactions'))}</td></tr>`
		: bodyParts.join('');

	const footerCells = groups.map((g) => {
		const cls = g.total >= 0 ? 'is-pos' : 'is-neg';
		const sign = g.total > 0 ? '+' : '';
		return `<td class="legend-matrix-val ${cls}">${sign}${euroFormatter.format(g.total)}</td>`;
	}).join('');

	return `
		<div class="legend-matrix-panel">
			<div class="legend-matrix-scroll">
				<table class="legend-matrix-table">
					<thead>
						<tr>
							<th class="legend-matrix-clear-th">
								<button type="button" class="legend-matrix-clear-btn" data-clear="1">${escapeHtml(t('clearAll'))}</button>
							</th>
							${headerCols}
						</tr>
					</thead>
					<tbody>${bodyRows}</tbody>
					<tfoot>
						<tr>
							<td>${escapeHtml(t('total'))}</td>
							${footerCells}
						</tr>
					</tfoot>
				</table>
			</div>
			<div class="legend-matrix-footer">
				<button type="button" class="legend-chip legend-details-off" data-details-off="1">${escapeHtml(t('detailsOff'))}</button>
			</div>
		</div>
	`;
}

function getHighlightLegendSignature() {
	if (monthOverviewActive || highlightedIbans.size === 0) return 'EMPTY';
	const mode = legendDetailsActive ? 'MATRIX' : 'CHIPS';
	const entries = [...highlightedIbans.entries()]
		.map(([k, v]) => `${k}:${v?.payee || ''}`)
		.join(',');
	return `${mode}:${points.length}:${entries}`;
}

function syncMatrixScrollbarGutter() {
	const scrollEl = highlightLegend.querySelector('.legend-matrix-scroll');
	if (!scrollEl) return;
	const needsGutter = scrollEl.scrollHeight > scrollEl.clientHeight + 1;
	scrollEl.style.scrollbarGutter = needsGutter ? 'stable' : 'auto';
}

function finalizeMatrixLayout() {
	syncMatrixScrollbarGutter();
	void highlightLegend.offsetWidth;
	requestAnimationFrame(() => {
		syncMatrixScrollbarGutter();
		syncToggleCompactMode();
	});
}

window.syncMatrixScrollbarGutter = syncMatrixScrollbarGutter;
window.finalizeHighlightLegendLayout = finalizeMatrixLayout;

function renderHighlightLegend() {
	const sig = getHighlightLegendSignature();
	if (sig === lastLegendSignature && highlightLegend.innerHTML !== '') {
		return;
	}
	lastLegendSignature = sig;

	if (monthOverviewActive || highlightedIbans.size === 0) {
		highlightLegend.style.display = 'flex';
		highlightLegend.classList.remove('is-matrix');
		highlightLegend.innerHTML = '';
		syncTopbarHeight();
		syncToggleCompactMode();
		return;
	}

	if (legendDetailsActive) {
		const groups = [];
		for (const [iban, entry] of highlightedIbans.entries()) {
			groups.push({
				id: `iban:${iban}`,
				rawKey: iban,
				isPurpose: false,
				label: entry.payee || iban,
				color: entry.color.fill,
				matcher: (p) => getHighlightKey(p) === iban
			});
		}

		highlightLegend.innerHTML = buildHighlightMatrixHtml(groups);
		highlightLegend.classList.add('is-matrix');
		highlightLegend.style.display = 'block';
		finalizeMatrixLayout();
		syncTopbarHeight();
		syncToggleCompactMode();
		return;
	}

	highlightLegend.classList.remove('is-matrix');
	const chips = [];
	for (const [iban, entry] of highlightedIbans.entries()) {
		const label = entry.payee ? escapeHtml(entry.payee) : escapeHtml(iban);
		chips.push(`
			<button type="button" class="legend-chip" data-iban="${escapeHtml(iban)}" title="${escapeHtml(t('clickToRemove'))}">
				<span class="legend-dot" style="background:${entry.color.fill}; --dot-color:${entry.color.fill};"></span>
				<span>${label}</span>
			</button>
		`);
	}

	chips.push(`<button type="button" class="legend-chip legend-clear" data-clear="1">${escapeHtml(t('clearAll'))}</button>`);
	chips.push(`<button type="button" class="legend-chip legend-details-on" data-details-on="1">${escapeHtml(t('details'))}</button>`);
	highlightLegend.innerHTML = chips.join('');
	highlightLegend.style.display = 'flex';
	syncTopbarHeight();
	syncToggleCompactMode();
}

function setLegendDetails(active) {
	legendDetailsActive = Boolean(active);
	lastLegendSignature = '';
	if (typeof window.resetPurposeLegendSignature === 'function') {
		window.resetPurposeLegendSignature();
	}
	renderHighlightLegend();
	if (typeof window.renderPurposeCombinedLegend === 'function') {
		window.renderPurposeCombinedLegend();
	}
}
window.setLegendDetails = setLegendDetails;

function toggleIbanHighlight(pointIndex) {
	if (pointIndex <= 0 || pointIndex >= points.length) return;
	const p = points[pointIndex];
	const key = getHighlightKey(p);
	if (!key) return;

	if (highlightedIbans.has(key)) {
		highlightedIbans.delete(key);
		renderHighlightLegend();
		draw();
		return;
	}

	const color = HIGHLIGHT_COLORS[nextColorIndex % HIGHLIGHT_COLORS.length];
	nextColorIndex++;
	const label = p.iban ? (p.payee || p.iban) : t('noIban');
	highlightedIbans.set(key, { color, payee: label });
	renderHighlightLegend();
	draw();
}

function saveSpacing() {
	try {
		localStorage.setItem(SPACING_STORAGE_KEY, JSON.stringify({
			h: pointSpacing,
			v: verticalSpacing
		}));
	} catch {
		// Ignore storage errors
	}
}

function loadSpacing() {
	try {
		const raw = localStorage.getItem(SPACING_STORAGE_KEY);
		if (!raw) return;
		const data = JSON.parse(raw);
		if (typeof data.h === 'number' && !isNaN(data.h)) {
			pointSpacing = Math.max(2, Math.min(100, data.h));
			pointSpacingInput.value = String(pointSpacing);
		}
		if (typeof data.v === 'number' && !isNaN(data.v)) {
			verticalSpacing = Math.max(0.1, Math.min(15, data.v));
			verticalSpacingInput.value = String(verticalSpacing);
		}
	} catch {
		// Ignore storage errors
	}
}

function updatePointSpacing() {
	const parsed = parseFloat(pointSpacingInput.value);
	if (isNaN(parsed) || parsed < 2) {
		pointSpacing = 2;
	} else {
		pointSpacing = Math.min(100, parsed);
	}
	saveSpacing();
}

function updateVerticalSpacing() {
	const parsed = parseFloat(verticalSpacingInput.value);
	if (isNaN(parsed) || parsed < 0.1) {
		verticalSpacing = 0.1;
	} else {
		verticalSpacing = Math.min(15, parsed);
	}
	saveSpacing();
}

function resetView() {
	view = { offsetX: 0, offsetY: 0, scaleX: 1, scaleY: 1 };
	draw();
}

function setMonthOverview(active) {
	monthOverviewActive = active;
	monthViewToggle.setAttribute('aria-pressed', String(active));
	if (monthViewIcon) {
		monthViewIcon.innerHTML = active ? MONTH_VIEW_ICON_SVG : DAY_VIEW_ICON_SVG;
	}
	if (!monthViewLabel) {
		monthViewToggle.textContent = active ? 'Monatsansicht An' : 'Monatsansicht Aus';
	}
	document.body.classList.toggle('is-month-overview', active);

	syncToggleCompactMode();

	if (!active) {
		renderHighlightLegend();
		draw();
		return;
	}

	hoveredIndex = -1;
	tooltip.style.display = 'none';
	canvas.style.cursor = 'grab';
	renderHighlightLegend();
	draw();
}

let salaryHintTimer = null;

function hasActiveSalarySource() {
	if (salaryIbans.size === 0) return false;
	return transactions.some(tx => tx.iban && salaryIbans.has(tx.iban));
}

function positionSalaryHintToast() {
	if (!salaryHintToast || !salaryCycleToggle) return;
	const btnRect = salaryCycleToggle.getBoundingClientRect();
	const toastRect = salaryHintToast.getBoundingClientRect();
	const margin = 12;
	const top = Math.round(btnRect.bottom + 8);
	const rawLeft = btnRect.left + btnRect.width / 2 - toastRect.width / 2;
	const maxLeft = window.innerWidth - toastRect.width - margin;
	const left = Math.round(Math.max(margin, Math.min(maxLeft, rawLeft)));

	salaryHintToast.style.top = `${top}px`;
	salaryHintToast.style.left = `${left}px`;
}

function clearSalaryHintTimer() {
	if (salaryHintTimer === null) return;
	clearTimeout(salaryHintTimer);
	salaryHintTimer = null;
}

function startSalaryHintTimer() {
	clearSalaryHintTimer();
	salaryHintTimer = setTimeout(hideSalaryHintToast, 5000);
}

function hideSalaryHintToast() {
	clearSalaryHintTimer();
	if (!salaryHintToast || salaryHintToast.hidden) return;
	salaryHintToast.classList.remove('is-visible');
	salaryHintToast.hidden = true;
}

function showSalaryHintToast() {
	if (!salaryHintToast || !salaryCycleToggle) return;
	salaryHintToast.hidden = false;
	positionSalaryHintToast();
	requestAnimationFrame(() => {
		if (!salaryHintToast || salaryHintToast.hidden) return;
		salaryHintToast.classList.add('is-visible');
	});
	startSalaryHintTimer();
}

function setSalaryCycle(active) {
	salaryCycleActive = active;
	salaryCycleToggle.setAttribute('aria-pressed', String(active));
	if (salaryCycleIcon) {
		salaryCycleIcon.innerHTML = active ? CYCLE_ICON_EURO_SVG : CYCLE_ICON_MONTH_SVG;
	}
	if (!salaryCycleLabel) {
		salaryCycleToggle.textContent = active ? 'Gehaltszyklus An' : 'Gehaltszyklus Aus';
	}

	syncToggleCompactMode();
	draw();

	if (!active) {
		hideSalaryHintToast();
		return;
	}
	if (hasActiveSalarySource()) {
		hideSalaryHintToast();
		return;
	}
	showSalaryHintToast();
}

function getBounds() {
	if (points.length === 0) return { minY: 0, maxY: 100 };
	let minY = Infinity;
	let maxY = -Infinity;
	for (const p of points) {
		if (p.balance < minY) minY = p.balance;
		if (p.balance > maxY) maxY = p.balance;
	}
	if (minY === maxY) {
		minY -= 50;
		maxY += 50;
	}
	const pad = (maxY - minY) * 0.1;
	return { minY: minY - pad, maxY: maxY + pad };
}

function getBaseX(index) {
	return PADDING.left + index * pointSpacing;
}

function getEffectiveScaleY() {
	return view.scaleY * verticalSpacing;
}

function getScreenCoords(index, width, height, bounds) {
	const plotH = height - PADDING.top - PADDING.bottom;
	const normY = (points[index].balance - bounds.minY) / (bounds.maxY - bounds.minY);
	const effectiveScaleY = getEffectiveScaleY();

	const baseX = getBaseX(index);
	const baseY = PADDING.top + plotH - normY * plotH;

	return {
		x: (baseX - PADDING.left) * view.scaleX + PADDING.left + view.offsetX,
		y: baseY * effectiveScaleY + view.offsetY
	};
}

function yToValue(screenY, height, bounds) {
	const plotH = height - PADDING.top - PADDING.bottom;
	const effectiveScaleY = getEffectiveScaleY();
	const baseY = (screenY - view.offsetY) / effectiveScaleY;
	const normY = (PADDING.top + plotH - baseY) / plotH;
	return bounds.minY + normY * (bounds.maxY - bounds.minY);
}

function positionSalaryPopover() {
	const margin = 20;
	const anchor = menuDrawer.classList.contains('open') ? menuDrawer : salarySourcesBtn;
	const anchorRect = anchor.getBoundingClientRect();
	const popRect = salaryPopover.getBoundingClientRect();
	const popWidth = popRect.width || Math.min(360, window.innerWidth - margin * 2);

	const top = Math.max(margin, anchorRect.top);
	let left = menuDrawer.classList.contains('open')
		? anchorRect.right + 10
		: anchorRect.right - popWidth;

	if (left + popWidth > window.innerWidth - margin) {
		left = Math.max(margin, anchorRect.left - popWidth - 10);
	}
	left = Math.max(margin, Math.min(window.innerWidth - popWidth - margin, left));

	salaryPopover.style.top = `${Math.round(top)}px`;
	salaryPopover.style.left = `${Math.round(left)}px`;
}

function resizeCanvas() {
	syncTopbarHeight();
	const rect = container.getBoundingClientRect();
	const dpr = window.devicePixelRatio || 1;
	canvas.width = rect.width * dpr;
	canvas.height = rect.height * dpr;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	if (salaryPopover.classList.contains('open')) positionSalaryPopover();
	if (salaryHintToast && !salaryHintToast.hidden) positionSalaryHintToast();
	requestAnimationFrame(() => syncToggleCompactMode());
	draw();
}

function loadSalaryIbans() {
	try {
		const raw = localStorage.getItem(SALARY_STORAGE_KEY);
		if (!raw) return new Set();
		const arr = JSON.parse(raw);
		if (!Array.isArray(arr)) return new Set();
		return new Set(arr.map(normalizeIban).filter(Boolean));
	} catch {
		return new Set();
	}
}

function saveSalaryIbans() {
	try {
		localStorage.setItem(SALARY_STORAGE_KEY, JSON.stringify([...salaryIbans]));
	} catch {
		// Ignore storage quota / privacy mode errors
	}
}

function formatIbanDisplay(iban) {
	return iban.replace(/(.{4})/g, '$1 ').trim();
}

function isSalaryTransaction(point) {
	if (!point || point.amount <= 0) return false;
	if (salaryIbans.size > 0) {
		return Boolean(point.iban && salaryIbans.has(point.iban));
	}
	return point.amount > SALARY_THRESHOLD;
}

function collectKnownIbans() {
	const map = new Map();
	for (const tx of transactions) {
		if (!tx.iban) continue;
		let entry = map.get(tx.iban);
		if (!entry) {
			entry = { iban: tx.iban, payee: tx.payee || '', count: 0, totalIn: 0 };
			map.set(tx.iban, entry);
		}
		if (!entry.payee && tx.payee) entry.payee = tx.payee;
		entry.count++;
		if (tx.amount > 0) entry.totalIn += tx.amount;
	}

	return [...map.values()].sort((a, b) => {
		const aSel = salaryIbans.has(a.iban) ? 1 : 0;
		const bSel = salaryIbans.has(b.iban) ? 1 : 0;
		if (aSel !== bSel) return bSel - aSel;
		return b.totalIn - a.totalIn;
	});
}

function syncSalaryUi() {
	const knownItems = collectKnownIbans();
	const knownSet = new Set(knownItems.map(item => item.iban));
	const activeCount = [...salaryIbans].filter(iban => knownSet.has(iban)).length;

	salarySourcesCount.textContent = String(activeCount);
	salarySourcesBtn.classList.toggle('has-sources', activeCount > 0);
	salaryStatusHint.textContent = activeCount > 0
		? t('salaryActiveCount', activeCount)
		: t('salaryFallbackActive');

	const query = (salaryIbanSearch.value || '').trim().toLowerCase();
	const normalizedQuery = normalizeIban(query);
	const items = collectKnownIbans().filter(item => {
		if (!query) return true;
		const nameMatch = item.payee.toLowerCase().includes(query);
		const ibanMatch = normalizedQuery && item.iban.toLowerCase().includes(normalizedQuery.toLowerCase());
		return nameMatch || ibanMatch;
	});

	if (items.length === 0) {
		const emptyText = collectKnownIbans().length === 0
			? t('salaryEmptyNoCsv')
			: t('salaryEmptyNoMatch');
		salaryIbanList.innerHTML = `<div class="salary-hint">${emptyText}</div>`;
		return;
	}

	salaryIbanList.innerHTML = items.map(item => {
		const checked = salaryIbans.has(item.iban) ? 'checked' : '';
		const titleText = item.payee || formatIbanDisplay(item.iban);
		return `
			<label class="salary-item">
				<input type="checkbox" data-salary-iban="${escapeHtml(item.iban)}" ${checked}>
				<span class="salary-item-meta">
					<span class="salary-item-row">
						<span class="salary-item-iban">${escapeHtml(titleText)}</span>
						<span class="salary-item-count">${item.count}×</span>
					</span>
					<span class="salary-item-sub">${escapeHtml(formatIbanDisplay(item.iban))}</span>
				</span>
			</label>
		`;
	}).join('');
}

function setSalaryPopoverOpen(open) {
	salaryPopover.classList.toggle('open', open);
	salarySourcesBtn.setAttribute('aria-expanded', String(open));
	if (open) {
		hideSalaryHintToast();
		syncSalaryUi();
		positionSalaryPopover();
		salaryIbanSearch.focus();
	}
}

function getMonthGroups() {
	const groups = [];
	let current = null;

	for (let i = 0; i < points.length; i++) {
		const info = getMonthInfo(points[i].date);
		if (!info) continue;

		if (!current || current.key !== info.key) {
			current = {
				key: info.key,
				label: info.label,
				year: info.year,
				startIndex: i,
				salaryIndex: -1
			};
			groups.push(current);
		}

		if (current.salaryIndex === -1 && i > 0 && isSalaryTransaction(points[i])) {
			current.salaryIndex = i;
		}
	}

	return groups;
}

function getMonthBoundaries(width, height, bounds, useSalaryAnchor = false) {
	const groups = getMonthGroups();
	const boundaries = [];
	let prevYear = null;

	for (let i = 0; i < groups.length; i++) {
		const g = groups[i];
		if (useSalaryAnchor && g.salaryIndex === -1) continue;

		const anchorIndex = useSalaryAnchor ? g.salaryIndex : g.startIndex;
		const pt = getScreenCoords(anchorIndex, width, height, bounds);
		const shifted = (useSalaryAnchor && salaryCycleShift !== 0)
			? shiftMonthInfo(g.key, salaryCycleShift)
			: { label: g.label, year: g.year };
		const isNewYear = prevYear !== null && !isNaN(shifted.year) && shifted.year !== prevYear;
		prevYear = shifted.year;

		boundaries.push({
			index: anchorIndex,
			x: pt.x,
			y: pt.y,
			balance: points[anchorIndex].balance,
			label: shifted.label,
			year: shifted.year,
			isNewMonth: boundaries.length > 0,
			isNewYear
		});
	}

	return boundaries;
}

let currentTheme = 'dark';

function detectBrowserTheme() {
	if (!window.matchMedia) return 'dark';
	return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function loadTheme() {
	try {
		const saved = localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		// Ignore storage errors
	}
	return detectBrowserTheme();
}

function saveTheme(theme) {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Ignore storage errors
	}
}

function applyTheme(theme) {
	currentTheme = theme === 'light' ? 'light' : 'dark';
	document.documentElement.dataset.theme = currentTheme;
	const isLight = currentTheme === 'light';
	const title = isLight ? t('themeToDark') : t('themeToLight');
	if (salaryHintToast) {
	salaryHintToast.addEventListener('click', (e) => {
		e.stopPropagation();
		hideSalaryHintToast();
		ignoreMenuCloseUntil = performance.now() + 250;
		setMenuOpen(true);
		setSalaryPopoverOpen(true);
	});
	salaryHintToast.addEventListener('mouseenter', clearSalaryHintTimer);
	salaryHintToast.addEventListener('mouseleave', () => {
		if (salaryHintToast.hidden) return;
		startSalaryHintTimer();
	});
}

for (const toggle of themeToggles) {
		toggle.setAttribute('aria-checked', String(isLight));
		toggle.title = title;
	}
}

function getChartPalette() {
	if (currentTheme === 'light') {
		return {
			bg: '#ffffff',
			monthBand: 'rgba(0, 0, 0, 0.035)',
			dayLine: 'rgba(0, 0, 0, 0.10)',
			gridLine: 'rgba(0, 0, 0, 0.09)',
			axisText: '#5a5a5a',
			yearLine: 'rgba(60, 60, 68, 0.65)',
			zeroLine: 'rgba(0, 0, 0, 0.62)',
			zeroText: '#111111',
			monthLabel: '#111111',
			monthLabelSalary: '#98b575',
			dayLabel: '#5a5a5a',
			yearBadgeBg: '#f6f6f6',
			yearBadgeStroke: 'rgba(0, 0, 0, 0.22)',
			yearBadgeText: '#111111',
			pointRing: '#111111',
			monthBalanceBg: '#e8ecef',
			monthBalanceStroke: 'rgba(0, 0, 0, 0.2)',
			monthBalanceText: '#1f2428',
			highlightBadgeBg: '#ffffff',
			highlightBadgeText: '#111111'
		};
	}

	return {
		bg: '#292929',
		monthBand: 'rgba(255, 255, 255, 0.03)',
		dayLine: 'rgba(255, 255, 255, 0.14)',
		gridLine: 'rgba(255, 255, 255, 0.12)',
		axisText: '#b8b8b8',
		yearLine: 'rgba(212, 212, 216, 0.85)',
		zeroLine: 'rgba(255, 255, 255, 0.75)',
		zeroText: '#ffffff',
		monthLabel: '#ffffff',
		monthLabelSalary: '#98b575',
		dayLabel: '#b8b8b8',
		yearBadgeBg: '#444444',
		yearBadgeStroke: 'rgba(161, 161, 170, 0.9)',
		yearBadgeText: '#ffffff',
		pointRing: '#ffffff',
		monthBalanceBg: '#c7ccd1',
		monthBalanceStroke: 'rgba(255, 255, 255, 0.55)',
		monthBalanceText: '#1f2428',
		highlightBadgeBg: 'rgba(41, 41, 41, 0.96)',
		highlightBadgeText: null
	};
}

window.getChartBgColor = () => getChartPalette().bg;

function drawMonthBands(width, height, monthBoundaries) {
	if (monthBoundaries.length === 0) return;

	const plotLeft = PADDING.left;
	const plotRight = width - PADDING.right;
	const bandTop = 0;
	const bandBottom = height - PADDING.bottom;

	ctx.fillStyle = getChartPalette().monthBand;

	for (let i = 0; i < monthBoundaries.length; i++) {
		if (i % 2 === 1) continue;

		const startX = i === 0 ? plotLeft : Math.max(plotLeft, monthBoundaries[i].x);
		const endX = i + 1 < monthBoundaries.length
			? Math.min(plotRight, monthBoundaries[i + 1].x)
			: plotRight;

		if (endX <= startX) continue;
		ctx.fillRect(startX, bandTop, endX - startX, bandBottom - bandTop);
	}
}

function drawDayLines(width, height, bounds, monthBoundaryIndices) {
	const dayLines = [];
	const sameDayLines = [];
	let lastDayKey = null;

	for (let i = 1; i < points.length; i++) {
		const p = parseDateParts(points[i].date);
		if (!p) continue;
		const dayKey = `${p.year}-${p.month}-${p.day}`;
		const isNewDay = dayKey !== lastDayKey;
		lastDayKey = dayKey;

		if (monthBoundaryIndices.has(i)) continue;

		const pt = getScreenCoords(i, width, height, bounds);
		if (pt.x < PADDING.left || pt.x > width - PADDING.right) continue;

		if (isNewDay) dayLines.push(pt.x);
		else sameDayLines.push(pt.x);
	}

	ctx.strokeStyle = getChartPalette().dayLine;
	ctx.lineWidth = 1;
	ctx.setLineDash([]);
	let lastDayX = -Infinity;

	for (const x of dayLines) {
		if (x - lastDayX < MIN_DAY_LINE_SPACING) continue;
		ctx.beginPath();
		ctx.moveTo(x, PADDING.top);
		ctx.lineTo(x, height - PADDING.bottom);
		ctx.stroke();
		lastDayX = x;
	}

	ctx.setLineDash([3, 4]);
	let lastSameDayX = -Infinity;

	for (const x of sameDayLines) {
		if (x - lastSameDayX < MIN_DAY_LINE_SPACING) continue;
		ctx.beginPath();
		ctx.moveTo(x, PADDING.top);
		ctx.lineTo(x, height - PADDING.bottom);
		ctx.stroke();
		lastSameDayX = x;
	}

	ctx.setLineDash([]);
}

function drawMonthDeltaLines(width, height, monthBoundaries) {
	if (monthBoundaries.length < 2) return;

	for (let i = 1; i < monthBoundaries.length; i++) {
		const prev = monthBoundaries[i - 1];
		const curr = monthBoundaries[i];
		const delta = curr.balance - prev.balance;
		const isPositive = delta >= 0;
		const color = isPositive ? '#98b575' : '#ef4444';

		ctx.strokeStyle = color;
		ctx.lineWidth = 2.5;
		ctx.beginPath();
		ctx.moveTo(prev.x, prev.y);
		ctx.lineTo(curr.x, curr.y);
		ctx.stroke();

		ctx.fillStyle = color;
		ctx.beginPath();
		ctx.arc(curr.x, curr.y, 4.5, 0, Math.PI * 2);
		ctx.fill();

		const midX = (prev.x + curr.x) / 2;
		const midY = (prev.y + curr.y) / 2;
		if (midX < PADDING.left || midX > width - PADDING.right) continue;

		const deltaText = (isPositive ? '+' : '') + euroFormatter.format(delta);
		ctx.font = '600 10.5px system-ui, sans-serif';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'bottom';
		drawBadge(
			midX,
			midY,
			deltaText,
			null,
			isPositive ? '#27400c' : '#3d0c0a',
			width,
			height,
			!isPositive,
			isPositive ? '#98b575' : '#e0827d'
		);
	}
}

function drawBadge(x, y, text, strokeColor, textColor, width, height, preferBelow, bgColor = 'rgba(68, 68, 68, 0.94)') {
	const textWidth = ctx.measureText(text).width;
	const boxH = 20;
	const boxW = textWidth + 14;
	const radius = boxH / 2;

	let drawX = x;
	if (drawX - boxW / 2 < PADDING.left) drawX = PADDING.left + boxW / 2;
	if (drawX + boxW / 2 > width - PADDING.right) drawX = width - PADDING.right - boxW / 2;

	let boxY = preferBelow ? y + 10 : y - 10 - boxH;
	if (!preferBelow && boxY < PADDING.top) {
		boxY = Math.min(height - PADDING.bottom - boxH, y + 10);
	}
	if (preferBelow && boxY + boxH > height - PADDING.bottom) {
		boxY = Math.max(PADDING.top, y - 10 - boxH);
	}

	ctx.fillStyle = bgColor;
	ctx.beginPath();
	ctx.roundRect(drawX - boxW / 2, boxY, boxW, boxH, radius);
	ctx.fill();

	if (strokeColor && strokeColor !== 'none') {
		ctx.strokeStyle = strokeColor;
		ctx.lineWidth = 1.25;
		ctx.stroke();
	}

	const prevBaseline = ctx.textBaseline;
	ctx.textBaseline = 'middle';
	ctx.fillStyle = textColor;
	ctx.fillText(text, drawX, boxY + boxH / 2 + 0.5);
	ctx.textBaseline = prevBaseline;
}

function drawMonthStartBalances(width, height, monthBoundaries) {
	if (!monthOverviewActive && getActiveSearchQuery()) return;

	const palette = getChartPalette();
	ctx.font = '600 11px system-ui, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'bottom';

	for (const m of monthBoundaries) {
		if (m.x < PADDING.left || m.x > width - PADDING.right) continue;
		const text = euroFormatter.format(m.balance);
		drawBadge(m.x, m.y, text, palette.monthBalanceStroke, palette.monthBalanceText, width, height, false, palette.monthBalanceBg);
	}
}

function drawThresholdAmounts(width, height, bounds, monthBoundaryIndices, searchMatchMask = null) {
	const threshold = parseFloat(thresholdInput.value);
	if (isNaN(threshold) || threshold < 0) return;

	ctx.font = '600 11px system-ui, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'bottom';

	for (let i = 1; i < points.length; i++) {
		if (!isPointVisible(i, searchMatchMask)) continue;
		const p = points[i];
		if (highlightedIbans.has(getHighlightKey(p))) continue;
		if (Math.abs(p.amount) <= threshold) continue;

		const pt = getScreenCoords(i, width, height, bounds);
		if (pt.x < PADDING.left || pt.x > width - PADDING.right) continue;

		const isPositive = p.amount >= 0;
		const textColor = isPositive ? '#27400c' : '#3d0c0a';
		const bgColor = isPositive ? '#98b575' : '#e0827d';
		const text = (isPositive ? '+' : '') + euroFormatter.format(p.amount);
		const preferBelow = monthBoundaryIndices.has(i);

		drawBadge(pt.x, pt.y, text, null, textColor, width, height, preferBelow, bgColor);
	}
}

function drawHighlightedAmounts(width, height, bounds, monthBoundaryIndices, searchMatchMask = null) {
	if (highlightedIbans.size === 0) return;

	ctx.font = '700 11px system-ui, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'bottom';

	for (let i = 1; i < points.length; i++) {
		if (!isPointVisible(i, searchMatchMask)) continue;
		const p = points[i];
		const highlight = highlightedIbans.get(getHighlightKey(p));
		if (!highlight) continue;

		const pt = getScreenCoords(i, width, height, bounds);
		if (pt.x < PADDING.left || pt.x > width - PADDING.right) continue;

		const text = (p.amount >= 0 ? '+' : '') + euroFormatter.format(p.amount);
		const isMonthBoundary = monthBoundaryIndices.has(i);
		const preferBelow = isMonthBoundary || p.amount < 0;
		const badgeY = isMonthBoundary ? pt.y + 18 : pt.y;
		const palette = getChartPalette();
		drawBadge(
			pt.x,
			badgeY,
			text,
			highlight.color.stroke,
			palette.highlightBadgeText || highlight.color.fill,
			width,
			height,
			preferBelow,
			palette.highlightBadgeBg
		);
	}
}

function draw() {
	const width = container.clientWidth;
	const height = container.clientHeight;
	ctx.clearRect(0, 0, width, height);

	if (points.length === 0) {
		placeholder.style.display = 'flex';
		syncFilePickerPlacement();
		return;
	}
	syncFilePickerPlacement();
	placeholder.style.display = 'none';

	const palette = getChartPalette();
	const bounds = getBounds();
	const plotW = width - PADDING.left - PADDING.right;
	const plotH = height - PADDING.top - PADDING.bottom;
	const monthBoundaries = getMonthBoundaries(width, height, bounds, salaryCycleActive);
	const calendarBoundaryIndices = new Set(
		getMonthBoundaries(width, height, bounds, false).map(m => m.index)
	);
	const activeBoundaryIndices = new Set(monthBoundaries.map(m => m.index));

	const topVal = yToValue(PADDING.top, height, bounds);
	const botVal = yToValue(height - PADDING.bottom, height, bounds);
	const steps = 6;
	ctx.font = '12px system-ui, sans-serif';
	ctx.textAlign = 'right';
	ctx.textBaseline = 'middle';

	for (let i = 1; i <= steps; i++) {
		const y = PADDING.top + (plotH / steps) * i;
		const val = topVal - ((topVal - botVal) / steps) * i;

		ctx.strokeStyle = palette.gridLine;
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(PADDING.left, y);
		ctx.lineTo(width - PADDING.right, y);
		ctx.stroke();

		ctx.fillStyle = palette.axisText;
		ctx.fillText(euroFormatter.format(val), PADDING.left - 10, y);
	}

	ctx.strokeStyle = palette.gridLine;
	ctx.lineWidth = 1;
	ctx.beginPath();
	ctx.moveTo(PADDING.left, 0);
	ctx.lineTo(PADDING.left, height - PADDING.bottom);
	ctx.stroke();

	ctx.save();
	ctx.beginPath();
	ctx.rect(PADDING.left, 0, plotW, height - PADDING.bottom);
	ctx.clip();

	drawMonthBands(width, height, monthBoundaries);

	if (!monthOverviewActive) {
		const boundarySkipIndices = salaryCycleActive ? activeBoundaryIndices : calendarBoundaryIndices;
		drawDayLines(width, height, bounds, boundarySkipIndices);
	}

	for (const m of monthBoundaries) {
		if (!m.isNewMonth) continue;
		if (m.x < PADDING.left || m.x > width - PADDING.right) continue;

		if (m.isNewYear) {
			ctx.strokeStyle = palette.yearLine;
			ctx.setLineDash([]);
			ctx.lineWidth = 2.5;
		} else {
			ctx.strokeStyle = salaryCycleActive ? 'rgba(152, 181, 117, 0.42)' : 'rgba(234, 51, 35, 0.36)';
			ctx.setLineDash([]);
			ctx.lineWidth = 1.25;
		}

		ctx.beginPath();
		ctx.moveTo(m.x, 0);
		ctx.lineTo(m.x, height - PADDING.bottom);
		ctx.stroke();
		ctx.setLineDash([]);
	}

	const zeroBaseY = PADDING.top + plotH - ((0 - bounds.minY) / (bounds.maxY - bounds.minY)) * plotH;
	const zeroY = zeroBaseY * getEffectiveScaleY() + view.offsetY;
	if (zeroY >= 0 && zeroY <= height - PADDING.bottom) {
		ctx.strokeStyle = palette.zeroLine;
		ctx.setLineDash([6, 4]);
		ctx.lineWidth = 1.6;
		ctx.beginPath();
		ctx.moveTo(PADDING.left, zeroY);
		ctx.lineTo(width - PADDING.right, zeroY);
		ctx.stroke();
		ctx.setLineDash([]);

		ctx.font = '600 11px system-ui, sans-serif';
		ctx.textAlign = 'left';
		ctx.textBaseline = 'bottom';
		const zeroLabelY = Math.max(14, zeroY - 3);
		ctx.fillStyle = palette.zeroText;
		ctx.fillText('0,00 €', PADDING.left + 8, zeroLabelY);
	}

	if (monthOverviewActive) {
		drawMonthDeltaLines(width, height, monthBoundaries);
	} else {
		const searchMatchMask = getSearchMatchMask();
		ctx.lineWidth = 2;
		let prevPt = null;
		for (let i = 0; i < points.length; i++) {
			if (!isPointVisible(i, searchMatchMask)) continue;
			const pt = getScreenCoords(i, width, height, bounds);
			if (prevPt) {
				ctx.strokeStyle = points[i].amount >= 0 ? '#98b575' : '#ef4444';
				ctx.beginPath();
				ctx.moveTo(prevPt.x, prevPt.y);
				ctx.lineTo(pt.x, pt.y);
				ctx.stroke();
			}
			prevPt = pt;
		}

		for (let i = 0; i < points.length; i++) {
			if (!isPointVisible(i, searchMatchMask)) continue;
			const pt = getScreenCoords(i, width, height, bounds);
			if (pt.x < PADDING.left - 10 || pt.x > width - PADDING.right + 10) continue;

			const p = points[i];
			const highlight = highlightedIbans.get(getHighlightKey(p));
			const isHovered = i === hoveredIndex;
			const radius = highlight ? 6.5 : (isHovered ? 6 : 4);

			ctx.beginPath();
			ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);

			if (highlight) ctx.fillStyle = highlight.color.fill;
			else if (i === 0) ctx.fillStyle = '#5cc8ff';
			else if (p.amount >= 0) ctx.fillStyle = '#98b575';
			else ctx.fillStyle = '#ef4444';

			ctx.fill();

			if (highlight || isHovered) {
				ctx.strokeStyle = palette.pointRing;
				ctx.lineWidth = 2;
				ctx.stroke();
			}
		}

		drawThresholdAmounts(width, height, bounds, activeBoundaryIndices, searchMatchMask);
		drawHighlightedAmounts(width, height, bounds, activeBoundaryIndices, searchMatchMask);
	}

	drawMonthStartBalances(width, height, monthBoundaries);
	if (!monthOverviewActive) {
		const searchMatchMask = getSearchMatchMask();
		drawThresholdAmounts(width, height, bounds, activeBoundaryIndices, searchMatchMask);
		drawHighlightedAmounts(width, height, bounds, activeBoundaryIndices, searchMatchMask);
	}

	ctx.restore();

	ctx.font = '600 12px system-ui, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'top';
	ctx.fillStyle = salaryCycleActive ? palette.monthLabelSalary : palette.monthLabel;

	let lastMonthLabelRight = -Infinity;
	for (let i = 0; i < monthBoundaries.length; i++) {
		const m = monthBoundaries[i];
		const startX = i === 0 ? PADDING.left : Math.max(PADDING.left, m.x);
		const endX = i + 1 < monthBoundaries.length
			? Math.min(width - PADDING.right, monthBoundaries[i + 1].x)
			: width - PADDING.right;

		if (endX <= startX) continue;
		const centerX = (startX + endX) / 2;

		const labelW = ctx.measureText(m.label).width;
		const leftEdge = centerX - labelW / 2 - 6;
		if (leftEdge < lastMonthLabelRight) continue;
		ctx.fillText(m.label, centerX, height - PADDING.bottom + 8);
		lastMonthLabelRight = centerX + labelW / 2 + 6;
	}

	ctx.font = '700 11px system-ui, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	for (const m of monthBoundaries) {
		if (!m.isNewYear) continue;
		if (m.x < PADDING.left || m.x > width - PADDING.right) continue;

		const yearText = String(m.year);
		const boxW = ctx.measureText(yearText).width + 12;
		const boxH = 18;
		const boxY = height - PADDING.bottom + 42;
		const drawX = Math.max(PADDING.left + boxW / 2, Math.min(width - PADDING.right - boxW / 2, m.x));

		ctx.fillStyle = palette.yearBadgeBg;
		ctx.strokeStyle = palette.yearBadgeStroke;
		ctx.lineWidth = 1.25;
		ctx.beginPath();
		ctx.roundRect(drawX - boxW / 2, boxY, boxW, boxH, boxH / 2);
		ctx.fill();
		ctx.stroke();

		ctx.fillStyle = palette.yearBadgeText;
		ctx.fillText(yearText, drawX, boxY + boxH / 2 + 0.5);
	}

	if (!monthOverviewActive) {
		ctx.font = '11px system-ui, sans-serif';
		ctx.fillStyle = palette.dayLabel;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'top';
		const minLabelSpacing = 36;
		let lastDayLabelX = -Infinity;

		for (let i = 1; i < points.length; i++) {
			const pt = getScreenCoords(i, width, height, bounds);
			if (pt.x < PADDING.left || pt.x > width - PADDING.right) continue;
			if (pt.x - lastDayLabelX < minLabelSpacing) continue;
			ctx.fillText(formatDayOnly(points[i].date), pt.x, height - PADDING.bottom + 26);
			lastDayLabelX = pt.x;
		}
	}
}

function findNearestPoint(mouseX, mouseY) {
	if (points.length === 0 || monthOverviewActive) return -1;
	const width = container.clientWidth;
	const height = container.clientHeight;
	const bounds = getBounds();
	const searchMatchMask = getSearchMatchMask();

	let bestIdx = -1;
	let bestDist = 14;

	for (let i = 0; i < points.length; i++) {
		if (!isPointVisible(i, searchMatchMask)) continue;
		const pt = getScreenCoords(i, width, height, bounds);
		const dist = Math.hypot(pt.x - mouseX, pt.y - mouseY);
		if (dist >= bestDist) continue;
		bestDist = dist;
		bestIdx = i;
	}
	return bestIdx;
}

function renderTooltipContent(index) {
	const p = points[index];
	const isStart = index === 0;
	const amountClass = isStart ? 'neutral' : (p.amount >= 0 ? 'positive' : 'negative');
	const amountText = isStart ? t('startValue') : ((p.amount >= 0 ? '+' : '') + euroFormatter.format(p.amount));
	const payeeText = escapeHtml(p.payee || '-');
	const ibanText = escapeHtml(p.iban || '-');
	const purposeText = escapeHtml(p.purpose || '-');

	return `
		<div class="tt-top">
			<span class="tt-date">${escapeHtml(p.date || '-')}</span>
			<span class="tt-amount ${amountClass}">${amountText}</span>
		</div>
		<div class="tt-balance">${escapeHtml(t('balanceAfter'))} ${euroFormatter.format(p.balance)}</div>
		<div class="tt-section">
			<div class="tt-row">
				<span class="tt-label">${escapeHtml(t('ttPayee'))}</span>
				<span class="tt-text">${payeeText}</span>
			</div>
			<div class="tt-row">
				<span class="tt-label">${escapeHtml(t('ttIban'))}</span>
				<span class="tt-text">${ibanText}</span>
			</div>
			<div class="tt-row">
				<span class="tt-label">${escapeHtml(t('ttPurpose'))}</span>
				<span class="tt-text">${purposeText}</span>
			</div>
		</div>
	`;
}

function positionTooltip(mouseX, mouseY, rect) {
	const offset = 14;
	const tipW = tooltip.offsetWidth || 260;
	const tipH = tooltip.offsetHeight || 120;

	let left = mouseX + offset;
	if (left + tipW > rect.width - 10) {
		left = mouseX - tipW - offset;
	}
	left = Math.max(10, Math.min(rect.width - tipW - 10, left));

	let top = mouseY - tipH / 2;
	top = Math.max(10, Math.min(rect.height - tipH - 10, top));

	tooltip.style.left = left + 'px';
	tooltip.style.top = top + 'px';
}

menuToggle.addEventListener('click', (e) => {
	e.stopPropagation();
	setMenuOpen(!menuDrawer.classList.contains('open'));
});

highlightLegend.addEventListener('click', (e) => {
	const target = e.target.closest('button');
	if (!target) return;

	if (target.dataset.detailsOn) {
		setLegendDetails(true);
		return;
	}

	if (target.dataset.detailsOff) {
		setLegendDetails(false);
		return;
	}

	if (target.dataset.clear) {
		highlightedIbans.clear();
		legendDetailsActive = false;
		lastLegendSignature = '';
		renderHighlightLegend();
		draw();
		return;
	}

	const iban = target.dataset.iban;
	if (!iban) return;
	highlightedIbans.delete(iban);
	lastLegendSignature = '';
	renderHighlightLegend();
	draw();
});

function loadCsvFile(file) {
	if (!file) return;

	const reader = new FileReader();
	reader.onload = (ev) => {
		const parsed = parseCsv(ev.target.result);
		if (parsed.length === 0) {
			csvFileInput.value = '';
			return;
		}

		transactions = parsed;
		csvFileName.textContent = file.name;
		csvFileName.title = file.name;
		csvFileName.classList.remove('is-empty');
		syncFilePickerPlacement();

		const availableIbans = new Set(transactions.map(tx => tx.iban).filter(Boolean));
		salaryIbans = new Set([...salaryIbans].filter(iban => availableIbans.has(iban)));
		saveSalaryIbans();

		highlightedIbans.clear();
		lastLegendSignature = '';
		if (typeof window.resetPurposeLegendSignature === 'function') {
			window.resetPurposeLegendSignature();
		}
		nextColorIndex = 0;
		renderHighlightLegend();
		recalculateBalances();
		syncSalaryUi();
		resetView();
	};
	reader.readAsText(file, 'utf-8');
}

function isCsvFile(file) {
	if (!file) return false;
	const name = (file.name || '').toLowerCase();
	const type = (file.type || '').toLowerCase();
	return name.endsWith('.csv') || type === 'text/csv';
}

let pendingDropFile = null;
let dragDepth = 0;

function hasDraggedFiles(e) {
	if (!e.dataTransfer || !e.dataTransfer.types) return false;
	return [...e.dataTransfer.types].includes('Files');
}

function setDropOverlayVisible(visible) {
	if (!dropOverlay) return;
	if (dropOverlayText) {
		dropOverlayText.textContent = transactions.length > 0
			? t('dropNewFile')
			: t('dropFile');
	}
	dropOverlay.hidden = !visible;
}

function openReplaceDialog(file) {
	if (!csvReplaceDialog || !csvReplaceText) {
		if (confirm(t('replaceConfirmText', file.name))) {
			loadCsvFile(file);
		}
		return;
	}
	pendingDropFile = file;
	csvReplaceText.textContent = t('replaceConfirmText', file.name);
	csvReplaceDialog.showModal();
}

function closeReplaceDialog() {
	pendingDropFile = null;
	if (!csvReplaceDialog || !csvReplaceDialog.open) return;
	csvReplaceDialog.close();
}

csvFileInput.addEventListener('change', (e) => {
	loadCsvFile(e.target.files[0]);
});

window.addEventListener('dragenter', (e) => {
	if (!hasDraggedFiles(e)) return;
	e.preventDefault();
	dragDepth++;
	setDropOverlayVisible(true);
});

window.addEventListener('dragover', (e) => {
	if (!hasDraggedFiles(e)) return;
	e.preventDefault();
	e.dataTransfer.dropEffect = 'copy';
});

window.addEventListener('dragleave', (e) => {
	if (!hasDraggedFiles(e)) return;
	dragDepth = Math.max(0, dragDepth - 1);
	if (dragDepth === 0) setDropOverlayVisible(false);
});

window.addEventListener('drop', (e) => {
	if (!hasDraggedFiles(e)) return;
	e.preventDefault();
	dragDepth = 0;
	setDropOverlayVisible(false);

	const file = e.dataTransfer.files[0];
	if (!isCsvFile(file)) {
		alert(t('invalidDropFile'));
		return;
	}

	if (transactions.length === 0) {
		loadCsvFile(file);
		return;
	}

	openReplaceDialog(file);
});

if (csvReplaceCancel) {
	csvReplaceCancel.addEventListener('click', closeReplaceDialog);
}

if (csvReplaceConfirm) {
	csvReplaceConfirm.addEventListener('click', () => {
		const file = pendingDropFile;
		closeReplaceDialog();
		loadCsvFile(file);
	});
}

if (csvReplaceDialog) {
	csvReplaceDialog.addEventListener('cancel', () => {
		pendingDropFile = null;
	});
}

startBalanceInput.addEventListener('input', () => {
	if (transactions.length === 0) return;
	recalculateBalances();
	draw();
});

thresholdInput.addEventListener('input', draw);

pointSpacingInput.addEventListener('input', () => {
	updatePointSpacing();
	draw();
});

verticalSpacingInput.addEventListener('input', () => {
	updateVerticalSpacing();
	draw();
});

monthViewToggle.addEventListener('click', () => {
	setMonthOverview(!monthOverviewActive);
});

salaryCycleToggle.addEventListener('click', () => {
	setSalaryCycle(!salaryCycleActive);
});

salaryShiftToggle.addEventListener('click', () => {
	salaryCycleShift = salaryCycleShift === 0 ? 1 : (salaryCycleShift === 1 ? -1 : 0);
	saveSalaryCycleShift();
	syncSalaryShiftUi();

	if (menuDrawer.contains(salaryShiftToggle) && !salaryCycleActive) {
		setSalaryCycle(true);
		return;
	}

	draw();
});

salarySourcesBtn.addEventListener('click', (e) => {
	e.stopPropagation();
	setSalaryPopoverOpen(!salaryPopover.classList.contains('open'));
});

salaryPopoverClose.addEventListener('click', () => {
	setSalaryPopoverOpen(false);
});

salaryIbanSearch.addEventListener('input', syncSalaryUi);

salaryIbanList.addEventListener('change', (e) => {
	const cb = e.target.closest('input[type="checkbox"][data-salary-iban]');
	if (!cb) return;
	const iban = cb.dataset.salaryIban;
	if (cb.checked) salaryIbans.add(iban);
	else salaryIbans.delete(iban);
	saveSalaryIbans();
	syncSalaryUi();
	draw();
});

document.addEventListener('click', (e) => {
	if (salaryPopover.classList.contains('open')) {
		const insidePopover = salaryPopover.contains(e.target) || salarySourcesBtn.contains(e.target);
		if (!insidePopover) setSalaryPopoverOpen(false);
	}

	if (!menuDrawer.classList.contains('open')) return;
	if (performance.now() < ignoreMenuCloseUntil) return;
	const insideMenu = menuDrawer.contains(e.target) || menuToggle.contains(e.target) || salaryPopover.contains(e.target);
	if (insideMenu) return;
	setMenuOpen(false);
});

document.addEventListener('keydown', (e) => {
	if (e.key !== 'Escape') return;
	if (salaryPopover.classList.contains('open')) {
		setSalaryPopoverOpen(false);
		return;
	}
	if (menuDrawer.classList.contains('open')) {
		setMenuOpen(false);
	}
});

canvas.addEventListener('wheel', (e) => {
	if (points.length === 0) return;
	e.preventDefault();

	const rect = canvas.getBoundingClientRect();
	const mouseX = e.clientX - rect.left;
	const mouseY = e.clientY - rect.top;

	const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
	const newScaleX = Math.max(0.25, Math.min(50, view.scaleX * factor));
	const newScaleY = Math.max(0.25, Math.min(50, view.scaleY * factor));

	view.offsetX = mouseX - (mouseX - view.offsetX) * (newScaleX / view.scaleX);
	view.offsetY = mouseY - (mouseY - view.offsetY) * (newScaleY / view.scaleY);
	view.scaleX = newScaleX;
	view.scaleY = newScaleY;

	draw();
}, { passive: false });

canvas.addEventListener('mousedown', (e) => {
	if (e.button === 1) {
		e.preventDefault();
		resetView();
		return;
	}
	if (e.button !== 0) return;
	drag.active = true;
	drag.moved = false;
	drag.startX = e.clientX;
	drag.startY = e.clientY;
	drag.origOffsetX = view.offsetX;
	drag.origOffsetY = view.offsetY;
});

window.addEventListener('mousemove', (e) => {
	const rect = canvas.getBoundingClientRect();
	const mouseX = e.clientX - rect.left;
	const mouseY = e.clientY - rect.top;

	if (drag.active) {
		const dx = e.clientX - drag.startX;
		const dy = e.clientY - drag.startY;
		if (Math.hypot(dx, dy) > 4) drag.moved = true;
		view.offsetX = drag.origOffsetX + dx;
		view.offsetY = drag.origOffsetY + dy;
		tooltip.style.display = 'none';
		draw();
		return;
	}

	if (points.length === 0) return;
	const idx = findNearestPoint(mouseX, mouseY);
	if (idx !== hoveredIndex) {
		hoveredIndex = idx;
		draw();
	}

	if (idx < 0) {
		tooltip.style.display = 'none';
		canvas.style.cursor = 'grab';
		return;
	}

	tooltip.innerHTML = renderTooltipContent(idx);
	tooltip.style.display = 'block';
	positionTooltip(mouseX, mouseY, rect);
	canvas.style.cursor = 'pointer';
});

window.addEventListener('mouseup', (e) => {
	const wasClick = drag.active && !drag.moved && e.button === 0;
	drag.active = false;
	if (!wasClick || monthOverviewActive) return;

	const rect = canvas.getBoundingClientRect();
	const mouseX = e.clientX - rect.left;
	const mouseY = e.clientY - rect.top;
	const idx = findNearestPoint(mouseX, mouseY);
	if (idx < 0) return;

	if (idx === 0) {
		openMenuAndFocusStartBalance();
		return;
	}

	toggleIbanHighlight(idx);
});

const topbarObserver = new ResizeObserver(resizeCanvas);
topbarObserver.observe(topbar);

window.addEventListener('resize', resizeCanvas);

if (thresholdExpandBtn) {
	thresholdExpandBtn.addEventListener('click', () => {
		setThresholdExpanded(true);
	});
}

if (searchExpandBtn) {
	searchExpandBtn.addEventListener('click', () => {
		setSearchExpanded(true);
	});
}

if (thresholdBackBtn) {
	thresholdBackBtn.addEventListener('click', () => {
		setThresholdExpanded(false);
		setSearchExpanded(false);
	});
}

if (searchInput) {
	searchInput.addEventListener('input', handleSearchInputChange);
}

if (searchClearBtn) {
	searchClearBtn.addEventListener('click', () => {
		if (!searchInput) return;
		searchInput.value = '';
		handleSearchInputChange();
		searchInput.focus({ preventScroll: true });
	});
}

if (salaryHintToast) {
	salaryHintToast.addEventListener('click', (e) => {
		e.stopPropagation();
		hideSalaryHintToast();
		ignoreMenuCloseUntil = performance.now() + 250;
		setMenuOpen(true);
		setSalaryPopoverOpen(true);
	});
	salaryHintToast.addEventListener('mouseenter', clearSalaryHintTimer);
	salaryHintToast.addEventListener('mouseleave', () => {
		if (salaryHintToast.hidden) return;
		startSalaryHintTimer();
	});
}

for (const toggle of themeToggles) {
	toggle.addEventListener('click', () => {
		const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
		applyTheme(nextTheme);
		saveTheme(nextTheme);
		draw();
	});
}

if (langToggle) {
	langToggle.addEventListener('click', () => {
		const nextLang = currentLang === 'de' ? 'en' : 'de';
		applyLanguage(nextLang);
		saveLanguage(nextLang);
	});
}

currentLang = loadLanguage();
applyTheme(loadTheme());
applyLanguage(currentLang);
loadSpacing();
syncSearchClearButton();
syncSalaryShiftUi();
setSalaryCycle(false);
setMonthOverview(false);
syncSalaryUi();
resizeCanvas();
syncFilePickerPlacement();
