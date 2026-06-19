// ─────────────────────────────────────────────
// FHIR Utility Functions
// Low-level helpers for safely extracting FHIR values
// ─────────────────────────────────────────────
import { CODE_SYSTEMS } from './fhir.codes';
// ─── Coding & CodeableConcept ─────────────────
/**
 * Extract the first code from a CodeableConcept matching a given system.
 * Falls back to the first coding if no system match found.
 */
export function getCode(concept, system) {
    if (!concept?.coding?.length)
        return concept?.text ?? '';
    const match = system
        ? concept.coding.find((c) => c.system === system)
        : concept.coding[0];
    return match?.code ?? concept.coding[0]?.code ?? concept.text ?? '';
}
/**
 * Extract the display text from a CodeableConcept,
 * preferring the system-matched coding display over text.
 */
export function getDisplay(concept, system) {
    if (!concept)
        return '';
    if (system) {
        const match = concept.coding?.find((c) => c.system === system);
        if (match?.display)
            return match.display;
    }
    return concept.coding?.[0]?.display ?? concept.text ?? '';
}
/**
 * Find a specific coding within a CodeableConcept by system URI.
 */
export function getCoding(concept, system) {
    return concept?.coding?.find((c) => c.system === system);
}
// ─── Identifiers ─────────────────────────────
/**
 * Extract the value of an identifier matching a given system URI.
 */
export function getIdentifierValue(identifiers, system) {
    return identifiers?.find((id) => id.system === system)?.value ?? '';
}
/**
 * Extract an identifier by its `use` field (e.g., 'official', 'usual').
 */
export function getIdentifierByUse(identifiers, use) {
    return identifiers?.find((id) => id.use === use);
}
// ─── Human Name ──────────────────────────────
/**
 * Extract a HumanName by its `use` field. Falls back to the first name available.
 */
export function getNameByUse(names, use) {
    return names?.find((n) => n.use === use) ?? names?.[0];
}
/**
 * Assemble a full display name string from a HumanName resource.
 */
export function formatHumanName(name) {
    if (!name)
        return '';
    if (name.text)
        return name.text;
    const parts = [
        ...(name.prefix ?? []),
        ...(name.given ?? []),
        name.family ?? '',
        ...(name.suffix ?? []),
    ].filter(Boolean);
    return parts.join(' ');
}
// ─── Contact Points ───────────────────────────
/**
 * Get the first ContactPoint matching the given system and optional use.
 */
export function getContactPoint(telecoms, system, use) {
    return telecoms?.find((t) => t.system === system && (use ? t.use === use : true));
}
/**
 * Get the value of the first ContactPoint matching system + optional use.
 */
export function getContactValue(telecoms, system, use) {
    return getContactPoint(telecoms, system, use)?.value ?? '';
}
/**
 * Return all contact points of a given system.
 */
export function getAllContacts(telecoms, system) {
    return telecoms?.filter((t) => t.system === system) ?? [];
}
// ─── Address ─────────────────────────────────
/**
 * Extract an address by its `use` field. Falls back to first available.
 */
export function getAddressByUse(addresses, use) {
    return addresses?.find((a) => a.use === use) ?? addresses?.[0];
}
/**
 * Assemble the first address line from an address resource.
 */
export function getAddressLine(address, index = 0) {
    return address?.line?.[index] ?? '';
}
// ─── Extensions ──────────────────────────────
/**
 * Find a top-level extension by URL.
 */
export function getExtension(extensions, url) {
    return extensions?.find((e) => e.url === url);
}
/**
 * Find a nested (sub-)extension by parent URL and child URL.
 */
export function getNestedExtension(extensions, parentUrl, childUrl) {
    const parent = getExtension(extensions, parentUrl);
    return parent?.extension?.find((e) => e.url === childUrl);
}
/**
 * Extract a string value from an extension by URL.
 */
export function getExtensionString(extensions, url) {
    const ext = getExtension(extensions, url);
    return ext?.valueString ?? ext?.valueCode ?? '';
}
/**
 * Extract a Coding from a nested extension within a parent extension.
 */
export function getExtensionCoding(extensions, parentUrl, childUrl) {
    const child = getNestedExtension(extensions, parentUrl, childUrl);
    return child?.valueCoding;
}
// ─── Date / Time ─────────────────────────────
/**
 * Format a FHIR date string (YYYY-MM-DD or ISO) to MM/DD/YYYY.
 * Returns empty string if invalid.
 */
export function formatFHIRDate(dateStr) {
    if (!dateStr)
        return '';
    const d = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
    if (isNaN(d.getTime()))
        return dateStr;
    return d.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
}
/**
 * Convert a FHIR date string to HTML input[type=date] format (YYYY-MM-DD).
 */
export function toInputDate(dateStr) {
    if (!dateStr)
        return '';
    return dateStr.substring(0, 10);
}
/**
 * Mask a value to show only last N characters (for SSN, etc.).
 */
export function maskValue(value, visibleChars = 4) {
    if (value.length <= visibleChars)
        return value;
    return '*'.repeat(value.length - visibleChars) + value.slice(-visibleChars);
}
/**
 * Safely parse a numeric string to a fixed-decimal string or empty.
 */
export function safeNumeric(value, decimals = 1) {
    if (value === undefined || value === null || value === '')
        return '';
    const n = Number(value);
    return isNaN(n) ? '' : n.toFixed(decimals);
}
/**
 * Compute BMI from height (cm) and weight (kg).
 */
export function computeBMI(heightCm, weightKg) {
    if (!heightCm || !weightKg)
        return '';
    const heightM = heightCm / 100;
    return (weightKg / (heightM * heightM)).toFixed(1);
}
/**
 * Normalize a phone number to (XXX) XXX-XXXX format.
 */
export function formatPhone(raw) {
    if (!raw)
        return '';
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 10) {
        return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    if (digits.length === 11 && digits[0] === '1') {
        return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    return raw;
}
/**
 * Extract the race display text from US Core Race extension.
 */
export function extractRaceFromExtension(extensions) {
    const raceCoding = getExtensionCoding(extensions, CODE_SYSTEMS.US_CORE_RACE_EXT, 'ombCategory');
    if (raceCoding?.display)
        return raceCoding.display;
    const textExt = getNestedExtension(extensions, CODE_SYSTEMS.US_CORE_RACE_EXT, 'text');
    return textExt?.valueString ?? '';
}
/**
 * Extract the ethnicity display text from US Core Ethnicity extension.
 */
export function extractEthnicityFromExtension(extensions) {
    const ethCoding = getExtensionCoding(extensions, CODE_SYSTEMS.US_CORE_ETHNICITY_EXT, 'ombCategory');
    if (ethCoding?.display)
        return ethCoding.display;
    const textExt = getNestedExtension(extensions, CODE_SYSTEMS.US_CORE_ETHNICITY_EXT, 'text');
    return textExt?.valueString ?? '';
}
