/**
 * Variable Template: Redact Numeric IDs in URL Path
 * This reads a chosen input URL, removes numeric path segments (PII)
 * following user-defined keywords, and returns a clean URL.
 */

// APIs
const decodeUriComponent = require('decodeUriComponent');
const encodeUriComponent = require('encodeUriComponent');
const makeString = require('makeString');
const getEventData = require('getEventData');

// Redaction constant
const REDACTED_STRING = '[*redacted*]';

// Input options
const INPUT_PAGE_LOCATION = 'pageLocation';
const INPUT_PAGE_REFERRER = 'pageReferrer';
const INPUT_CUSTOM = 'custom';

/**
 * Main execution
 */
const main = function (data) {
	// Get the raw URL based on selected source
	const rawUrl = getUrlInput(data);
	if (!rawUrl) return '';

	// Check if URL is encoded (starts with encoded http/https)
	const fullyEncoded = isUrlFullyEncoded(rawUrl);

	// Decode if fully encoded
	const decodedUrl = fullyEncoded ? decodeUriComponent(rawUrl) : rawUrl;

	// Get user-defined keywords
	const keywords = extractKeywords(data);

	// Sanitize the path
	const redactedUrl = redactUrlPath(decodedUrl, keywords);

	// Re-encode back if needed
	return fullyEncoded ? encodeUriComponent(redactedUrl) : redactedUrl;
};

/**
 * Chooses the URL field based on user input
 */
function getUrlInput(data) {
	switch (data.urlInputRadioButtonGroup) {
		case INPUT_PAGE_LOCATION:
			return getEventData('page_location') || '';
		case INPUT_PAGE_REFERRER:
			return getEventData('page_referrer') || '';
		case INPUT_CUSTOM:
			return data.customUrl || '';
	}
	return '';
}

/**
 * Detects if URL is fully encoded
 */
function isUrlFullyEncoded(url) {
	// Checks for percent-encoded http/https
	return url.indexOf('http%3A') === 0 || url.indexOf('https%3A') === 0;
}

/**
 * Extracts keywords from the user's configuration
 */
function extractKeywords(data) {
	const keywords = [];
	const keywordList = data.keywordList || [];

	for (let i = 0; i < keywordList.length; i++) {
		const row = keywordList[i];
		if (row.keyword) {
			keywords.push(makeString(row.keyword).trim());
		}
	}

	return keywords;
}

/**
 * Redacts numeric IDs in path segments of the URL
 * Only redacts if the segment follows specific keywords
 */
function redactUrlPath(url, keywords) {
	// If no keywords defined, return original URL
	if (!keywords || keywords.length === 0) {
		return url;
	}

	// Split main path from query/hash
	let mainEndIndex = url.indexOf('?');
	if (mainEndIndex === -1) {
		mainEndIndex = url.indexOf('#');
	}
	if (mainEndIndex === -1) {
		mainEndIndex = url.length;
	}

	const pathOnly = url.substring(0, mainEndIndex);
	const rest = url.substring(mainEndIndex);

	// Split path into segments
	const parts = pathOnly.split('/');
	const redactedParts = [];

	for (let i = 0; i < parts.length; i++) {
		const seg = parts[i];
		const prevSeg = i > 0 ? parts[i - 1] : '';

		// Check if previous segment is a redact keyword
		const shouldRedact =
			isRedactKeyword(prevSeg, keywords) && isNumericSegment(seg);

		redactedParts.push(shouldRedact ? REDACTED_STRING : seg);
	}

	return redactedParts.join('/') + rest;
}

/**
 * Checks if a segment matches one of the redact keywords
 */
function isRedactKeyword(segment, keywords) {
	if (!segment) return false;

	for (let i = 0; i < keywords.length; i++) {
		if (segment === keywords[i]) {
			return true;
		}
	}
	return false;
}

/**
 * Numeric check - Using regex and makeString for GTM Sandbox compatibility
 */
function isNumericSegment(seg) {
	if (!seg) return false;

	// Convert to string explicitly for GTM sandbox compatibility
	const segStr = makeString(seg);

	// Check if it's all digits using regex-like logic
	if (segStr.length === 0) return false;

	// Use a safer approach: try to check each character
	for (let i = 0; i < segStr.length; i++) {
		const char = segStr.charAt(i);
		// Check if character is between '0' and '9'
		if (char < '0' || char > '9') {
			return false;
		}
	}
	return true;
}

// Run
return main(data);
