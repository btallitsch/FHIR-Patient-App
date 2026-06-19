// ─────────────────────────────────────────────
// Mock FHIR EHR Data
// Realistic FHIR R4 Bundle simulating a backend EHR response
// ─────────────────────────────────────────────
import { CODE_SYSTEMS, IDENTIFIER_SYSTEMS, LOINC_VITALS } from '../fhir/fhir.codes';
export const MOCK_PATIENT_BUNDLE = {
    resourceType: 'Bundle',
    id: 'patient-bundle-001',
    type: 'searchset',
    total: 1,
    entry: [
        // ── Patient Resource ──────────────────────────────────────────
        {
            fullUrl: 'https://fhir.example.org/Patient/pat-10482',
            resource: {
                resourceType: 'Patient',
                id: 'pat-10482',
                meta: {
                    versionId: '3',
                    lastUpdated: '2024-11-15T09:32:00Z',
                    source: '#ehr-source-abc',
                    profile: ['http://hl7.org/fhir/us/core/StructureDefinition/us-core-patient'],
                },
                extension: [
                    // US Core Race Extension
                    {
                        url: CODE_SYSTEMS.US_CORE_RACE_EXT,
                        extension: [
                            {
                                url: 'ombCategory',
                                valueCoding: {
                                    system: 'urn:oid:2.16.840.1.113883.6.238',
                                    code: '2106-3',
                                    display: 'White',
                                },
                            },
                            {
                                url: 'text',
                                valueString: 'White',
                            },
                        ],
                    },
                    // US Core Ethnicity Extension
                    {
                        url: CODE_SYSTEMS.US_CORE_ETHNICITY_EXT,
                        extension: [
                            {
                                url: 'ombCategory',
                                valueCoding: {
                                    system: 'urn:oid:2.16.840.1.113883.6.238',
                                    code: '2186-5',
                                    display: 'Non Hispanic or Latino',
                                },
                            },
                            {
                                url: 'text',
                                valueString: 'Non Hispanic or Latino',
                            },
                        ],
                    },
                    // Birth Sex Extension
                    {
                        url: CODE_SYSTEMS.US_CORE_BIRTHSEX,
                        valueCode: 'F',
                    },
                    // Gender Identity Extension
                    {
                        url: CODE_SYSTEMS.US_CORE_GENDER_IDENTITY,
                        valueCodeableConcept: {
                            coding: [
                                {
                                    system: 'http://snomed.info/sct',
                                    code: '446141000124107',
                                    display: 'Identifies as female gender',
                                },
                            ],
                            text: 'Female',
                        },
                    },
                    // Religion Extension
                    {
                        url: 'http://hl7.org/fhir/StructureDefinition/patient-religion',
                        valueCodeableConcept: {
                            coding: [
                                {
                                    system: 'http://terminology.hl7.org/CodeSystem/v3-ReligiousAffiliation',
                                    code: '1013',
                                    display: 'Christian (non-Catholic, non-specific)',
                                },
                            ],
                            text: 'Christian',
                        },
                    },
                ],
                identifier: [
                    {
                        use: 'official',
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/v2-0203', code: 'MR', display: 'Medical Record Number' }],
                            text: 'Medical Record Number',
                        },
                        system: IDENTIFIER_SYSTEMS.MRN,
                        value: 'MRN-2024-78391',
                    },
                    {
                        use: 'official',
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/v2-0203', code: 'SS', display: 'Social Security Number' }],
                        },
                        system: IDENTIFIER_SYSTEMS.SSN,
                        value: '555-12-7843',
                    },
                    {
                        use: 'secondary',
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/v2-0203', code: 'DL', display: 'Driver\'s License' }],
                        },
                        system: IDENTIFIER_SYSTEMS.DRIVERS_LICENSE,
                        value: 'CA-D9872341',
                    },
                ],
                active: true,
                name: [
                    {
                        use: 'official',
                        prefix: ['Ms.'],
                        family: 'Ramirez-Whitfield',
                        given: ['Eleanor', 'Grace'],
                        suffix: ['MSN'],
                    },
                    {
                        use: 'nickname',
                        given: ['Ellie'],
                    },
                ],
                telecom: [
                    { system: 'phone', value: '4155550192', use: 'mobile', rank: 1 },
                    { system: 'phone', value: '4155550108', use: 'home', rank: 2 },
                    { system: 'email', value: 'e.ramirez@personalmail.com', use: 'home' },
                    { system: 'fax', value: '4155550199', use: 'work' },
                ],
                gender: 'female',
                birthDate: '1988-03-14',
                address: [
                    {
                        use: 'home',
                        type: 'both',
                        line: ['742 Evergreen Terrace', 'Apt 3B'],
                        city: 'San Francisco',
                        state: 'CA',
                        postalCode: '94102',
                        country: 'US',
                        period: { start: '2021-06-01' },
                    },
                ],
                maritalStatus: {
                    coding: [
                        {
                            system: 'http://terminology.hl7.org/CodeSystem/v3-MaritalStatus',
                            code: 'M',
                            display: 'Married',
                        },
                    ],
                    text: 'Married',
                },
                contact: [
                    {
                        relationship: [
                            {
                                coding: [
                                    {
                                        system: 'http://terminology.hl7.org/CodeSystem/v2-0131',
                                        code: 'N',
                                        display: 'Next-of-Kin',
                                    },
                                ],
                                text: 'Spouse',
                            },
                        ],
                        name: {
                            family: 'Whitfield',
                            given: ['Marcus', 'J.'],
                        },
                        telecom: [
                            { system: 'phone', value: '4155550234', use: 'mobile' },
                            { system: 'email', value: 'm.whitfield@email.com' },
                        ],
                    },
                ],
                communication: [
                    {
                        language: {
                            coding: [{ system: 'urn:ietf:bcp:47', code: 'en', display: 'English' }],
                            text: 'English',
                        },
                        preferred: true,
                    },
                    {
                        language: {
                            coding: [{ system: 'urn:ietf:bcp:47', code: 'es', display: 'Spanish' }],
                            text: 'Spanish',
                        },
                        preferred: false,
                    },
                ],
                generalPractitioner: [
                    { reference: 'Practitioner/prac-8821', display: 'Dr. Priya Patel, MD' },
                ],
                managingOrganization: {
                    reference: 'Organization/org-101',
                    display: 'Bay Area General Hospital',
                },
            },
        },
        // ── Vital Signs Observations ──────────────────────────────────
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-height-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-height-001',
                status: 'final',
                category: [
                    {
                        coding: [
                            {
                                system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                                code: 'vital-signs',
                                display: 'Vital Signs',
                            },
                        ],
                    },
                ],
                code: {
                    coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.HEIGHT, display: 'Body height' }],
                    text: 'Height',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                valueQuantity: { value: 165.1, unit: 'cm', system: 'http://unitsofmeasure.org', code: 'cm' },
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-weight-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-weight-001',
                status: 'final',
                category: [
                    {
                        coding: [
                            {
                                system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                                code: 'vital-signs',
                            },
                        ],
                    },
                ],
                code: {
                    coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.WEIGHT, display: 'Body weight' }],
                    text: 'Weight',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                valueQuantity: { value: 62.3, unit: 'kg', system: 'http://unitsofmeasure.org', code: 'kg' },
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-bp-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-bp-001',
                status: 'final',
                category: [
                    {
                        coding: [
                            {
                                system: 'http://terminology.hl7.org/CodeSystem/observation-category',
                                code: 'vital-signs',
                            },
                        ],
                    },
                ],
                code: {
                    coding: [
                        { system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.BLOOD_PRESSURE_PANEL, display: 'Blood pressure panel' },
                    ],
                    text: 'Blood Pressure',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                component: [
                    {
                        resourceType: 'Observation',
                        status: 'final',
                        code: {
                            coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.SYSTOLIC_BP, display: 'Systolic blood pressure' }],
                        },
                        valueQuantity: { value: 118, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' },
                    },
                    {
                        resourceType: 'Observation',
                        status: 'final',
                        code: {
                            coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.DIASTOLIC_BP, display: 'Diastolic blood pressure' }],
                        },
                        valueQuantity: { value: 76, unit: 'mmHg', system: 'http://unitsofmeasure.org', code: 'mm[Hg]' },
                    },
                ],
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-hr-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-hr-001',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs' }] }],
                code: {
                    coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.HEART_RATE, display: 'Heart rate' }],
                    text: 'Heart Rate',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                valueQuantity: { value: 72, unit: 'beats/minute', system: 'http://unitsofmeasure.org', code: '/min' },
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-temp-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-temp-001',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs' }] }],
                code: {
                    coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.TEMPERATURE, display: 'Body temperature' }],
                    text: 'Temperature',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                valueQuantity: { value: 37.1, unit: 'Cel', system: 'http://unitsofmeasure.org', code: 'Cel' },
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-spo2-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-spo2-001',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs' }] }],
                code: {
                    coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.OXYGEN_SATURATION, display: 'Oxygen saturation in Arterial blood Pulse oximetry' }],
                    text: 'Oxygen Saturation',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                valueQuantity: { value: 98.5, unit: '%', system: 'http://unitsofmeasure.org', code: '%' },
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Observation/obs-rr-001',
            resource: {
                resourceType: 'Observation',
                id: 'obs-rr-001',
                status: 'final',
                category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs' }] }],
                code: {
                    coding: [{ system: CODE_SYSTEMS.LOINC, code: LOINC_VITALS.RESPIRATORY_RATE, display: 'Respiratory rate' }],
                    text: 'Respiratory Rate',
                },
                subject: { reference: 'Patient/pat-10482' },
                effectiveDateTime: '2024-11-10T08:15:00Z',
                valueQuantity: { value: 16, unit: 'breaths/minute', system: 'http://unitsofmeasure.org', code: '/min' },
            },
        },
        // ── Coverage (Insurance) Resources ────────────────────────────
        {
            fullUrl: 'https://fhir.example.org/Coverage/cov-001',
            resource: {
                resourceType: 'Coverage',
                id: 'cov-001',
                status: 'active',
                order: 1,
                type: {
                    coding: [
                        {
                            system: 'http://terminology.hl7.org/CodeSystem/v3-ActCode',
                            code: 'PPO',
                            display: 'Preferred Provider Organization',
                        },
                    ],
                    text: 'PPO',
                },
                subscriber: { reference: 'Patient/pat-10482', display: 'Eleanor Ramirez-Whitfield' },
                subscriberId: 'BCB-99234871',
                beneficiary: { reference: 'Patient/pat-10482' },
                relationship: {
                    coding: [
                        {
                            system: 'http://terminology.hl7.org/CodeSystem/subscriber-relationship',
                            code: 'self',
                            display: 'Self',
                        },
                    ],
                },
                period: { start: '2024-01-01', end: '2024-12-31' },
                payor: [{ reference: 'Organization/ins-001', display: 'Blue Cross Blue Shield of California' }],
                class: [
                    {
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/coverage-class', code: 'group', display: 'Group' }],
                        },
                        value: 'GRP-442200',
                        name: 'Bay Area General Employees Group',
                    },
                    {
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/coverage-class', code: 'plan', display: 'Plan' }],
                        },
                        value: 'PLAN-BCBS-PPO-GOLD',
                        name: 'BCBS Gold PPO Plan',
                    },
                ],
                network: 'Blue Access PPO Network',
            },
        },
        {
            fullUrl: 'https://fhir.example.org/Coverage/cov-002',
            resource: {
                resourceType: 'Coverage',
                id: 'cov-002',
                status: 'active',
                order: 2,
                type: {
                    coding: [
                        {
                            system: 'http://terminology.hl7.org/CodeSystem/v3-ActCode',
                            code: 'HMO',
                            display: 'Health Maintenance Organization',
                        },
                    ],
                    text: 'HMO',
                },
                subscriber: { reference: 'RelatedPerson/rp-marcus', display: 'Marcus Whitfield' },
                subscriberId: 'KAI-77813920',
                beneficiary: { reference: 'Patient/pat-10482' },
                relationship: {
                    coding: [
                        {
                            system: 'http://terminology.hl7.org/CodeSystem/subscriber-relationship',
                            code: 'spouse',
                            display: 'Spouse',
                        },
                    ],
                },
                period: { start: '2024-01-01', end: '2024-12-31' },
                payor: [{ reference: 'Organization/ins-002', display: 'Kaiser Permanente' }],
                class: [
                    {
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/coverage-class', code: 'group', display: 'Group' }],
                        },
                        value: 'GRP-KAI-55001',
                        name: 'Whitfield Employer Group',
                    },
                    {
                        type: {
                            coding: [{ system: 'http://terminology.hl7.org/CodeSystem/coverage-class', code: 'plan', display: 'Plan' }],
                        },
                        value: 'PLAN-KAI-SILVER',
                        name: 'Kaiser Silver HMO Plan',
                    },
                ],
                network: 'Kaiser Permanente HMO Network',
            },
        },
    ],
};
// ─────────────────────────────────────────────
// Simulated async API fetch
// ─────────────────────────────────────────────
export async function fetchPatientBundle(patientId) {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 900));
    // In production, this would be:
    //   const res = await fetch(`/fhir/r4/Patient/${patientId}/$everything`);
    //   return res.json();
    if (patientId !== 'pat-10482') {
        throw new Error(`Patient ${patientId} not found`);
    }
    return MOCK_PATIENT_BUNDLE;
}
