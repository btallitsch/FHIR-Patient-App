// ─────────────────────────────────────────────
// FHIR Code System Constants (HL7 R4)
// ─────────────────────────────────────────────

/** Standard identifier system URIs */
export const IDENTIFIER_SYSTEMS = {
  MRN: 'http://hospital.example.org/identifiers/mrn',
  SSN: 'http://hl7.org/fhir/sid/us-ssn',
  DRIVERS_LICENSE: 'urn:oid:2.16.840.1.113883.4.3',
  PASSPORT: 'http://standardhealthrecord.org/fhir/StructureDefinition/passport-number',
  NPI: 'http://hl7.org/fhir/sid/us-npi',
} as const;

/** Standard terminology system URIs */
export const CODE_SYSTEMS = {
  LOINC: 'http://loinc.org',
  SNOMED: 'http://snomed.info/sct',
  ICD10: 'http://hl7.org/fhir/sid/icd-10',
  CPT: 'http://www.ama-assn.org/go/cpt',
  RXNORM: 'http://www.nlm.nih.gov/research/umls/rxnorm',
  NDC: 'http://hl7.org/fhir/sid/ndc',
  CVX: 'http://hl7.org/fhir/sid/cvx',
  HL7_MARITAL_STATUS: 'http://terminology.hl7.org/CodeSystem/v3-MaritalStatus',
  HL7_CONTACT_ROLE: 'http://terminology.hl7.org/CodeSystem/v2-0131',
  HL7_COVERAGE_CLASS: 'http://terminology.hl7.org/CodeSystem/coverage-class',
  HL7_RELATIONSHIP: 'http://terminology.hl7.org/CodeSystem/subscriber-relationship',
  US_CORE_RACE: 'ombCategory',
  US_CORE_ETHNICITY: 'ombCategory',
  US_CORE_RACE_EXT: 'http://hl7.org/fhir/us/core/StructureDefinition/us-core-race',
  US_CORE_ETHNICITY_EXT: 'http://hl7.org/fhir/us/core/StructureDefinition/us-core-ethnicity',
  US_CORE_BIRTHSEX: 'http://hl7.org/fhir/us/core/StructureDefinition/us-core-birthsex',
  US_CORE_GENDER_IDENTITY: 'http://hl7.org/fhir/us/core/StructureDefinition/us-core-genderIdentity',
  SEXUAL_ORIENTATION: 'http://snomed.info/sct',
} as const;

/** LOINC Vital Signs codes */
export const LOINC_VITALS = {
  HEIGHT: '8302-2',
  WEIGHT: '29463-7',
  BMI: '39156-5',
  BLOOD_PRESSURE_PANEL: '55284-4',
  SYSTOLIC_BP: '8480-6',
  DIASTOLIC_BP: '8462-4',
  HEART_RATE: '8867-4',
  TEMPERATURE: '8310-5',
  OXYGEN_SATURATION: '59408-5',
  RESPIRATORY_RATE: '9279-1',
} as const;

/** HL7 Marital Status codes */
export const MARITAL_STATUS_CODES: Record<string, string> = {
  S: 'Never Married',
  M: 'Married',
  W: 'Widowed',
  D: 'Divorced',
  L: 'Legally Separated',
  UNK: 'Unknown',
};

/** HL7 Contact Relationship codes */
export const CONTACT_RELATIONSHIP_CODES: Record<string, string> = {
  C: 'Emergency Contact',
  E: 'Employer',
  F: 'Federal Agency',
  I: 'Insurance Company',
  N: 'Next-of-Kin',
  S: 'State Agency',
  U: 'Unknown',
};

/** US Core Race OMB Category codes */
export const RACE_CODES: Record<string, string> = {
  '1002-5': 'American Indian or Alaska Native',
  '2028-9': 'Asian',
  '2054-5': 'Black or African American',
  '2076-8': 'Native Hawaiian or Other Pacific Islander',
  '2106-3': 'White',
  '2131-1': 'Other Race',
  'UNK': 'Unknown',
  'ASKU': 'Asked but Unknown',
};

/** US Core Ethnicity OMB Category codes */
export const ETHNICITY_CODES: Record<string, string> = {
  '2135-2': 'Hispanic or Latino',
  '2186-5': 'Non Hispanic or Latino',
  'UNK': 'Unknown',
};

/** BCP-47 language codes (common subset) */
export const LANGUAGE_CODES: Record<string, string> = {
  'en': 'English',
  'es': 'Spanish',
  'fr': 'French',
  'zh': 'Chinese',
  'ar': 'Arabic',
  'pt': 'Portuguese',
  'ru': 'Russian',
  'de': 'German',
  'ja': 'Japanese',
  'ko': 'Korean',
  'vi': 'Vietnamese',
  'tl': 'Tagalog',
  'ht': 'Haitian Creole',
  'pl': 'Polish',
  'it': 'Italian',
};

/** Coverage class types */
export const COVERAGE_CLASS_CODES: Record<string, string> = {
  'group': 'Group',
  'subgroup': 'SubGroup',
  'plan': 'Plan',
  'subplan': 'SubPlan',
  'class': 'Class',
  'subclass': 'SubClass',
  'sequence': 'Sequence',
  'rxbin': 'RX BIN',
  'rxpcn': 'RX PCN',
  'rxid': 'RX Id',
  'rxgroup': 'RX Group',
};

/** Subscriber relationship codes */
export const RELATIONSHIP_CODES: Record<string, string> = {
  'self': 'Self',
  'spouse': 'Spouse',
  'child': 'Child',
  'common': 'Common Law Spouse',
  'other': 'Other',
  'injured': 'Injured Party',
  'parent': 'Parent',
};

/** US State abbreviations */
export const US_STATES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
  CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
  KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri',
  MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey',
  NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio',
  OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
  DC: 'District of Columbia',
};
