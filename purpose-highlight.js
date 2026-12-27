(() => {
	const PURPOSE_SIMILARITY_THRESHOLD = 0.62;
	const NO_IBAN_KEY = '__NO_IBAN__';
	const LEGAL_SUFFIX_TOKENS = new Set([
		'llc', 'inc', 'ltd', 'gmbh', 'ug', 'ag', 'kg', 'ohg', 'gbr',
		'sa', 'sarl', 'bv', 'nv', 'plc', 'corp', 'corporation', 'co', 'cie'
	]);

	const purposeHighlights = new Map();
	let purposeVectors = [];
	let purposeSignatures = [];
	let indexedPointsRef = null;
	let purposeDrag = { active: false, moved: false, startX: 0, startY: 0 };

	function injectPurposeStyles() {
		if (document.getElementById('purpose-highlight-styles')) return;
		const style = document.createElement('style');
		style.id = 'purpose-highlight-styles';
		style.textContent = `
			.legend-dot--purpose {
				background: var(--bg) !important;
				border: 2px solid var(--dot-color, #ffffff);
				box-shadow: none;
			}
			.legend-tag {
				font-size: 0.68rem;
				color: var(--text-muted);
				text-transform: uppercase;
				letter-spacing: 0.04em;
			}
		`;
		document.head.appendChild(style);
	}

	function getPointIbanKey(point) {
		if (!point) return '';
		return point.iban ? point.iban : NO_IBAN_KEY;
	}

	function extractFallbackPurposeText(purpose) {
		if (!purpose) return '';
		const stripped = purpose
			.replace(/\b[A-Z]{2}\d{2}[A-Z0-9]{10,30}\b/gi, ' ')
			.replace(/\b\d{6,}\/[A-Z0-9.]+\/\.?/gi, ' ')
			.replace(/\b[A-Z]{2,6}[-_:]?[A-Z0-9]{4,}\b/gi, ' ')
			.replace(/\b\d{5,}\b/g, ' ');

		const segments = stripped
			.split(/[/|;,]+/)
			.map(s => s.trim())
			.filter(Boolean);

		if (segments.length === 0) return purpose.toLowerCase();
		return segments.slice(-2).join(' ').toLowerCase();
	}

	function extractMerchantFocus(purpose) {
		if (!purpose) return '';
		const raw = String(purpose);

		const purchaseMatch = raw.match(/(?:ihr\s+einkauf\s+bei|your\s+purchase\s+(?:at|from)|zahlung\s+an|lastschrift\s+von)\s+([^,;/]+)$/i);
		if (purchaseMatch && purchaseMatch[1]) {
			return purchaseMatch[1].trim().toLowerCase();
		}

		const afterPpMatch = raw.match(/\/PP\.[A-Z0-9.]+\/\.?\s*([^,;]+)/i);
		if (afterPpMatch && afterPpMatch[1]) {
			return afterPpMatch[1].trim().toLowerCase();
		}

		return extractFallbackPurposeText(raw);
	}

	function tokenizePurpose(purpose) {
		const focus = extractMerchantFocus(purpose);
		const tokens = focus.match(/[a-z0-9äöüß]{2,}/g) || [];
		const filtered = tokens.filter(t => !LEGAL_SUFFIX_TOKENS.has(t));
		return filtered.length > 0 ? filtered : tokens;
	}

	function buildCharNgrams(text, n = 3) {
		const cleaned = (text || '').replace(/[^a-z0-9äöüß]+/g, ' ').trim();
		const grams = new Set();
		if (cleaned.length < n) {
			if (cleaned) grams.add(cleaned);
			return grams;
		}
		for (let i = 0; i <= cleaned.length - n; i++) {
			grams.add(cleaned.slice(i, i + n));
		}
		return grams;
	}

	function ensurePurposeIndex() {
		if (!Array.isArray(points) || points.length === 0) {
			purposeVectors = [];
			purposeSignatures = [];
			indexedPointsRef = points;
			return;
		}
		if (indexedPointsRef === points && purposeVectors.length === points.length) return;

		indexedPointsRef = points;
		purposeHighlights.clear();

		const docs = points.map((p, idx) => (idx === 0 ? [] : tokenizePurpose(p.purpose)));
		const df = new Map();

		for (const tokens of docs) {
			for (const t of new Set(tokens)) {
				df.set(t, (df.get(t) || 0) + 1);
			}
		}

		const docCount = Math.max(points.length - 1, 1);
		purposeVectors = points.map((p, idx) => {
			if (idx === 0 || docs[idx].length === 0) return new Map();
			const tf = new Map();
			for (const t of docs[idx]) tf.set(t, (tf.get(t) || 0) + 1);

			const vec = new Map();
			for (const [term, count] of tf) {
				const idf = Math.log((docCount + 1) / ((df.get(term) || 0) + 1)) + 1;
				vec.set(term, (count / docs[idx].length) * idf);
			}
			return vec;
		});

		purposeSignatures = points.map((p, idx) => {
			if (idx === 0) return '';
			const focus = extractMerchantFocus(p.purpose);
			const tokens = (focus.match(/[a-z0-9äöüß]{2,}/g) || [])
				.filter(t => !LEGAL_SUFFIX_TOKENS.has(t));
			if (tokens.length === 0) return '';
			const scored = [...new Set(tokens)].sort((a, b) =>
				(df.get(a) || 0) - (df.get(b) || 0) || b.length - a.length
			);
			return scored.slice(0, 3).join(' ');
		});
	}

	function cosineSimilarity(vecA, vecB) {
		if (!vecA || !vecB || !vecA.size || !vecB.size) return 0;
		let dot = 0;
		let normA = 0;
		let normB = 0;

		for (const v of vecA.values()) normA += v * v;
		for (const v of vecB.values()) normB += v * v;
		for (const [k, v] of vecA) {
			if (vecB.has(k)) dot += v * vecB.get(k);
		}

		const denom = Math.sqrt(normA) * Math.sqrt(normB);
		return denom === 0 ? 0 : dot / denom;
	}

	function ngramSimilarity(gramsA, gramsB) {
		if (!gramsA.size || !gramsB.size) return 0;
		let inter = 0;
		for (const g of gramsA) {
			if (gramsB.has(g)) inter++;
		}
		const union = new Set([...gramsA, ...gramsB]).size;
		return union === 0 ? 0 : inter / union;
	}

	function computePurposeSimilarity(idxA, idxB) {
		if (idxA === idxB) return 1;
		const pA = points[idxA];
		const pB = points[idxB];
		if (!pA || !pB) return 0;
		if (getPointIbanKey(pA) !== getPointIbanKey(pB)) return 0;

		const focusA = extractMerchantFocus(pA.purpose);
		const focusB = extractMerchantFocus(pB.purpose);
		if (!focusA || !focusB) return 0;
		if (focusA === focusB) return 1;

		const tokensA = new Set(tokenizePurpose(pA.purpose));
		const tokensB = new Set(tokenizePurpose(pB.purpose));
		let sharedTokens = 0;
		for (const t of tokensA) {
			if (tokensB.has(t)) sharedTokens++;
		}

		const cos = cosineSimilarity(purposeVectors[idxA], purposeVectors[idxB]);
		const gramSim = ngramSimilarity(buildCharNgrams(focusA), buildCharNgrams(focusB));

		if (sharedTokens === 0 && gramSim < 0.72) return 0;
		return cos * 0.65 + gramSim * 0.35;
	}

	function findPurposeGroupForPoint(point) {
		if (!point || purposeHighlights.size === 0) return null;
		let matched = null;
		for (const entry of purposeHighlights.values()) {
			if (entry.pointSet.has(point)) matched = entry;
		}
		return matched;
	}

	function togglePurposeHighlight(pointIndex) {
		if (pointIndex <= 0 || pointIndex >= points.length) return;
		ensurePurposeIndex();

		const p = points[pointIndex];
		const ibanKey = getPointIbanKey(p);
		if (!ibanKey) return;

		const matchedPoints = new Set([p]);
		for (let i = 1; i < points.length; i++) {
			if (i === pointIndex) continue;
			if (getPointIbanKey(points[i]) !== ibanKey) continue;
			if (computePurposeSimilarity(pointIndex, i) >= PURPOSE_SIMILARITY_THRESHOLD) {
				matchedPoints.add(points[i]);
			}
		}

		const focus = extractMerchantFocus(p.purpose);
		const signature = purposeSignatures[pointIndex] || focus || `idx-${pointIndex}`;
		const groupKey = `PURPOSE:${ibanKey}:${signature}`;

		if (purposeHighlights.has(groupKey)) {
			purposeHighlights.delete(groupKey);
			renderCombinedLegend();
			draw();
			return;
		}

		const color = HIGHLIGHT_COLORS[nextColorIndex % HIGHLIGHT_COLORS.length];
		nextColorIndex++;
		const ibanLabel = p.iban ? (p.payee || formatIbanDisplay(p.iban)) : (window.i18nT ? window.i18nT('noIban') : 'Ohne IBAN');

		purposeHighlights.set(groupKey, {
			key: groupKey,
			ibanKey,
			ibanLabel,
			label: (focus || signature).slice(0, 32),
			pointSet: matchedPoints,
			color
		});

		renderCombinedLegend();
		draw();
	}

	let lastLegendSignature = '';

	function getCombinedLegendSignature() {
		if (monthOverviewActive || (highlightedIbans.size === 0 && purposeHighlights.size === 0)) {
			return 'EMPTY';
		}
		const mode = legendDetailsActive ? 'MATRIX' : 'CHIPS';
		const ibanSig = [...highlightedIbans.entries()]
			.map(([k, v]) => `${k}:${v?.payee || ''}`)
			.join(',');
		const purposeSig = [...purposeHighlights.entries()]
			.map(([k, v]) => `${k}:${v.pointSet.size}`)
			.join(',');
		return `${mode}:${points.length}:${ibanSig}|${purposeSig}`;
	}

	function renderCombinedLegend() {
		const sig = getCombinedLegendSignature();
		if (sig === lastLegendSignature && highlightLegend.innerHTML !== '') {
			return;
		}
		lastLegendSignature = sig;

		if (monthOverviewActive || (highlightedIbans.size === 0 && purposeHighlights.size === 0)) {
			highlightLegend.style.display = 'flex';
			highlightLegend.classList.remove('is-matrix');
			highlightLegend.innerHTML = '';
			if (typeof syncTopbarHeight === 'function') syncTopbarHeight();
			if (typeof syncToggleCompactMode === 'function') syncToggleCompactMode();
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

			for (const [key, entry] of purposeHighlights.entries()) {
				groups.push({
					id: `purpose:${key}`,
					rawKey: key,
					isPurpose: true,
					label: `${entry.label} (${entry.pointSet.size})`,
					color: entry.color.fill,
					matcher: (p) => entry.pointSet.has(p)
				});
			}

			highlightLegend.innerHTML = buildHighlightMatrixHtml(groups);
			highlightLegend.classList.add('is-matrix');
			highlightLegend.style.display = 'block';
			if (typeof window.finalizeHighlightLegendLayout === 'function') {
				window.finalizeHighlightLegendLayout();
			}
			if (typeof syncTopbarHeight === 'function') syncTopbarHeight();
			if (typeof syncToggleCompactMode === 'function') syncToggleCompactMode();
			return;
		}

		highlightLegend.classList.remove('is-matrix');
		const chips = [];

		const tr = window.i18nT || ((k) => k);
		for (const [iban, entry] of highlightedIbans.entries()) {
			const label = entry.payee ? escapeHtml(entry.payee) : escapeHtml(iban);
			chips.push(`
				<button type="button" class="legend-chip" data-iban="${escapeHtml(iban)}" title="${escapeHtml(tr('ibanGroupTitle'))}">
					<span class="legend-dot" style="background:${entry.color.fill};"></span>
					<span>${label}</span>
				</button>
			`);
		}

		for (const [key, entry] of purposeHighlights.entries()) {
			const title = tr('purposeGroupTitle', entry.ibanLabel);
			chips.push(`
				<button type="button" class="legend-chip" data-purpose-key="${escapeHtml(key)}" title="${escapeHtml(title)}">
					<span class="legend-dot legend-dot--purpose" style="--dot-color:${entry.color.fill};"></span>
					<span>${escapeHtml(entry.label)} (${entry.pointSet.size})</span>
					<span class="legend-tag">${escapeHtml(tr('purposeTag'))}</span>
				</button>
			`);
		}

		chips.push(`<button type="button" class="legend-chip legend-clear" data-clear="1">${escapeHtml(tr('clearAll'))}</button>`);
		chips.push(`<button type="button" class="legend-chip legend-details-on" data-details-on="1">${escapeHtml(tr('details'))}</button>`);
		highlightLegend.innerHTML = chips.join('');
		highlightLegend.style.display = 'flex';
		if (typeof syncTopbarHeight === 'function') {
			syncTopbarHeight();
		}
	}

	window.renderPurposeCombinedLegend = renderCombinedLegend;
	window.resetPurposeLegendSignature = function () {
		lastLegendSignature = '';
	};

	function collectPurposeCoords() {
		const width = container.clientWidth;
		const height = container.clientHeight;
		const bounds = getBounds();
		const coords = [];

		for (const entry of purposeHighlights.values()) {
			for (let i = 1; i < points.length; i++) {
				if (!entry.pointSet.has(points[i])) continue;
				const pt = getScreenCoords(i, width, height, bounds);
				coords.push({ x: pt.x, y: pt.y, color: entry.color.fill });
			}
		}
		return coords;
	}

	function findPurposeCoordMatch(x, y, coords) {
		for (const c of coords) {
			if (Math.hypot(c.x - x, c.y - y) < 1.5) return c;
		}
		return null;
	}

	function installIntegration() {
		injectPurposeStyles();

		const origGetHighlightKey = window.getHighlightKey;
		window.getHighlightKey = function (point) {
			ensurePurposeIndex();
			const purposeGroup = findPurposeGroupForPoint(point);
			if (purposeGroup) {
				highlightedIbans.set(purposeGroup.key, {
					color: purposeGroup.color,
					payee: purposeGroup.label,
					__isPurposeProxy: true
				});
				return purposeGroup.key;
			}
			return origGetHighlightKey(point);
		};

		const origDraw = window.draw;
		const origBeginPath = ctx.beginPath.bind(ctx);
		const origArc = ctx.arc.bind(ctx);
		const origFill = ctx.fill.bind(ctx);
		const origStroke = ctx.stroke.bind(ctx);

		window.draw = function () {
			ensurePurposeIndex();
			const purposeCoords = purposeHighlights.size > 0 ? collectPurposeCoords() : [];
			let currentArcMatch = null;
			let lastFilledPurposeMatch = null;

			ctx.beginPath = function () {
				currentArcMatch = null;
				return origBeginPath();
			};

			ctx.arc = function (x, y, radius, startAngle, endAngle, counterclockwise) {
				currentArcMatch = purposeCoords.length > 0 ? findPurposeCoordMatch(x, y, purposeCoords) : null;
				return origArc(x, y, radius, startAngle, endAngle, counterclockwise);
			};

			ctx.fill = function (...args) {
				if (!currentArcMatch) return origFill(...args);
				const prevFill = ctx.fillStyle;
				ctx.fillStyle = typeof window.getChartBgColor === 'function' ? window.getChartBgColor() : '#292929';
				const res = origFill(...args);
				ctx.fillStyle = prevFill;
				lastFilledPurposeMatch = currentArcMatch;
				return res;
			};

			ctx.stroke = function (...args) {
				if (!lastFilledPurposeMatch) return origStroke(...args);
				const prevStroke = ctx.strokeStyle;
				const prevWidth = ctx.lineWidth;
				ctx.strokeStyle = lastFilledPurposeMatch.color;
				ctx.lineWidth = 2.5;
				const res = origStroke(...args);
				ctx.strokeStyle = prevStroke;
				ctx.lineWidth = prevWidth;
				lastFilledPurposeMatch = null;
				return res;
			};

			try {
				origDraw();
			} finally {
				ctx.beginPath = origBeginPath;
				ctx.arc = origArc;
				ctx.fill = origFill;
				ctx.stroke = origStroke;
				for (const [k, v] of [...highlightedIbans.entries()]) {
					if (v && v.__isPurposeProxy) highlightedIbans.delete(k);
				}
				if (getCombinedLegendSignature() !== lastLegendSignature) {
					renderCombinedLegend();
				}
			}
		};

		highlightLegend.addEventListener('click', (e) => {
			const btn = e.target.closest('button');
			if (!btn) return;
			if (btn.dataset.clear) {
				purposeHighlights.clear();
				lastLegendSignature = '';
				legendDetailsActive = false;
				return;
			}
			const purposeKey = btn.dataset.purposeKey;
			if (!purposeKey) return;
			e.stopImmediatePropagation();
			purposeHighlights.delete(purposeKey);
			lastLegendSignature = '';
			renderCombinedLegend();
			draw();
		}, true);

		canvas.addEventListener('mousedown', (e) => {
			if (e.button !== 0) return;
			purposeDrag = { active: true, moved: false, startX: e.clientX, startY: e.clientY };
		});

		window.addEventListener('mousemove', (e) => {
			if (!purposeDrag.active) return;
			if (Math.hypot(e.clientX - purposeDrag.startX, e.clientY - purposeDrag.startY) > 4) {
				purposeDrag.moved = true;
			}
		});

		window.addEventListener('mouseup', (e) => {
			const wasShiftClick = purposeDrag.active && !purposeDrag.moved && e.button === 0 && e.shiftKey;
			purposeDrag.active = false;
			if (!wasShiftClick || monthOverviewActive) return;

			const rect = canvas.getBoundingClientRect();
			const idx = findNearestPoint(e.clientX - rect.left, e.clientY - rect.top);
			if (idx <= 0) return;

			drag.active = false;
			togglePurposeHighlight(idx);
		}, true);
	}

	installIntegration();
})();