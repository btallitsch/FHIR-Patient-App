// ─────────────────────────────────────────────
// FHIR → PatientFormData Mapper
// Transforms raw FHIR R4 resources into clean, UI-ready form data
// ─────────────────────────────────────────────

import type { FHIRBundle, FHIRCoverage, FHIRObservation, FHIRPatient } from '../types/fhir.types';
import type { InsuranceInfo, PatientFormData, VitalSigns } from '../types/patient.types';
import { emptyPatientForm } from '../types/patient.types';
import { CODE_SYSTEMS, IDENTIFIER_SYSTEMS, LOINC_VITALS } from './fhir.codes';
import {
  computeBMI,
  extractEthnicityFromExtension,
  extractRaceFromExtension,
  formatPhone,
  getAddressByUse,
  getAddressLine,
  getCode,
  getContactValue,
  getDisplay,
  getExtensionString,
  getIdentifierValue,
  getNameByUse,
  safeNumeric,
  toInputDate,
} from './fhir.utils';

// ─────────────────────────────────────────────
// Sub-mappers — each maps one FHIR section
// ─────────────────────────────────────────────

function mapIdentifiers(patient: FHIRPatient): PatientFormData['identifiers'] {
  return {
    mrn: getIdentifierValue(patient.identifier, IDENTIFIER_SYSTEMS.MRN),
    ssn: getIdentifierValue(patient.identifier, IDENTIFIER_SYSTEMS.SSN),
    driversLicense: getIdentifierValue(patient.identifier, IDENTIFIER_SYSTEMS.DRIVERS_LICENSE),
    passportNumber: getIdentifierValue(patient.identifier, IDENTIFIER_SYSTEMS.PASSPORT),
  };
}

function mapName(patient: FHIRPatient): PatientFormData['name'] {
  const official = getNameByUse(patient.name, 'official') ?? patient.name?.[0];
  const nickname = getNameByUse(patient.name, 'nickname');

  return {
    prefix: official?.prefix?.[0] ?? '',
    firstName: official?.given?.[0] ?? '',
    middleName: official?.given?.[1] ?? '',
    lastName: official?.family ?? '',
    suffix: official?.suffix?.[0] ?? '',
    preferredName: nickname?.given?.[0] ?? '',
  };
}

function mapDemographics(patient: FHIRPatient): PatientFormData['demographics'] {
  const maritalCode = getCode(patient.maritalStatus, CODE_SYSTEMS.HL7_MARITAL_STATUS) as PatientFormData['demographics']['maritalStatus'];
  const genderIdentityConcept = patient.extension?.find(
    (e) => e.url === CODE_SYSTEMS.US_CORE_GENDER_IDENTITY
  )?.valueCodeableConcept;

  return {
    dateOfBirth: toInputDate(patient.birthDate),
    gender: (patient.gender ?? '') as PatientFormData['demographics']['gender'],
    genderIdentity: getDisplay(genderIdentityConcept) || getExtensionString(patient.extension, CODE_SYSTEMS.US_CORE_GENDER_IDENTITY),
    sexualOrientation: getExtensionString(patient.extension, `${CODE_SYSTEMS.SNOMED}/sexual-orientation`),
    race: extractRaceFromExtension(patient.extension),
    ethnicity: extractEthnicityFromExtension(patient.extension),
    preferredLanguage:
      patient.communication?.find((c) => c.preferred)?.language?.coding?.[0]?.display
      ?? patient.communication?.[0]?.language?.text
      ?? '',
    maritalStatus: maritalCode || '',
    religion: getExtensionString(patient.extension, 'http://hl7.org/fhir/StructureDefinition/patient-religion'),
    deceased: patient.deceasedBoolean ?? (patient.deceasedDateTime !== undefined && patient.deceasedDateTime !== ''),
    deceasedDate: toInputDate(patient.deceasedDateTime),
  };
}

function mapContact(patient: FHIRPatient): PatientFormData['contact'] {
  const phones = patient.telecom?.filter((t) => t.system === 'phone') ?? [];
  const primary = phones[0];
  const alternate = phones[1];

  return {
    phone: formatPhone(primary?.value),
    phoneType: (primary?.use as PatientFormData['contact']['phoneType']) ?? '',
    alternatePhone: formatPhone(alternate?.value),
    alternatePhoneType: (alternate?.use as PatientFormData['contact']['alternatePhoneType']) ?? '',
    email: getContactValue(patient.telecom, 'email'),
    fax: getContactValue(patient.telecom, 'fax'),
  };
}

function mapAddress(patient: FHIRPatient): { address: PatientFormData['address']; mailingAddress: PatientFormData['mailingAddress']; sameAddress: boolean } {
  const home = getAddressByUse(patient.address, 'home');
  const mailing = getAddressByUse(patient.address, 'billing') ?? home;

  const buildAddress = (addr: typeof home): PatientFormData['address'] => ({
    line1: getAddressLine(addr, 0),
    line2: getAddressLine(addr, 1),
    city: addr?.city ?? '',
    state: addr?.state ?? '',
    postalCode: addr?.postalCode ?? '',
    country: addr?.country ?? 'US',
  });

  const primary = buildAddress(home);
  const postal = buildAddress(mailing);
  const sameAddress = JSON.stringify(primary) === JSON.stringify(postal);

  return { address: primary, mailingAddress: postal, sameAddress };
}

function mapEmergencyContact(patient: FHIRPatient): PatientFormData['emergencyContact'] {
  const ec = patient.contact?.[0];
  if (!ec) return { name: '', relationship: '', phone: '', email: '' };

  const name = ec.name
    ? `${ec.name.given?.join(' ') ?? ''} ${ec.name.family ?? ''}`.trim()
    : '';

  return {
    name,
    relationship: getDisplay(ec.relationship?.[0]) || getCode(ec.relationship?.[0]),
    phone: formatPhone(ec.telecom?.find((t) => t.system === 'phone')?.value),
    email: ec.telecom?.find((t) => t.system === 'email')?.value ?? '',
  };
}

function mapCoverage(coverage: FHIRCoverage | undefined): InsuranceInfo {
  if (!coverage) {
    return {
      payorName: '', memberId: '', groupNumber: '', planName: '', planType: '',
      relationshipToInsured: '', coverageStart: '', coverageEnd: '', networkName: '',
    };
  }

  const groupClass = coverage.class?.find(
    (c) => getCode(c.type, CODE_SYSTEMS.HL7_COVERAGE_CLASS) === 'group'
  );
  const planClass = coverage.class?.find(
    (c) => getCode(c.type, CODE_SYSTEMS.HL7_COVERAGE_CLASS) === 'plan'
  );

  return {
    payorName: coverage.payor?.[0]?.display ?? '',
    memberId: coverage.subscriberId ?? '',
    groupNumber: groupClass?.value ?? '',
    planName: planClass?.name ?? planClass?.value ?? '',
    planType: getDisplay(coverage.type),
    relationshipToInsured: getDisplay(coverage.relationship, CODE_SYSTEMS.HL7_RELATIONSHIP),
    coverageStart: toInputDate(coverage.period?.start),
    coverageEnd: toInputDate(coverage.period?.end),
    networkName: coverage.network ?? '',
  };
}

function mapVitals(observations: FHIRObservation[]): VitalSigns {
  const findObs = (loincCode: string) =>
    observations.find((o) =>
      o.code?.coding?.some(
        (c) => c.system === CODE_SYSTEMS.LOINC && c.code === loincCode
      )
    );

  const heightObs = findObs(LOINC_VITALS.HEIGHT);
  const weightObs = findObs(LOINC_VITALS.WEIGHT);
  const bpPanel = findObs(LOINC_VITALS.BLOOD_PRESSURE_PANEL);

  const heightVal = heightObs?.valueQuantity?.value;
  const weightVal = weightObs?.valueQuantity?.value;

  // BP may be a panel with components
  const systolicComp = bpPanel?.component?.find((c) =>
    c.code?.coding?.some(
      (coding) => coding.system === CODE_SYSTEMS.LOINC && coding.code === LOINC_VITALS.SYSTOLIC_BP
    )
  );
  const diastolicComp = bpPanel?.component?.find((c) =>
    c.code?.coding?.some(
      (coding) => coding.system === CODE_SYSTEMS.LOINC && coding.code === LOINC_VITALS.DIASTOLIC_BP
    )
  );

  const mostRecentDate =
    heightObs?.effectiveDateTime
    ?? weightObs?.effectiveDateTime
    ?? bpPanel?.effectiveDateTime
    ?? '';

  return {
    height: safeNumeric(heightVal, 1),
    weight: safeNumeric(weightVal, 1),
    bmi:
      findObs(LOINC_VITALS.BMI)?.valueQuantity?.value !== undefined
        ? safeNumeric(findObs(LOINC_VITALS.BMI)?.valueQuantity?.value, 1)
        : heightVal && weightVal
        ? computeBMI(heightVal, weightVal)
        : '',
    bloodPressureSystolic: safeNumeric(systolicComp?.valueQuantity?.value, 0),
    bloodPressureDiastolic: safeNumeric(diastolicComp?.valueQuantity?.value, 0),
    heartRate: safeNumeric(findObs(LOINC_VITALS.HEART_RATE)?.valueQuantity?.value, 0),
    temperature: safeNumeric(findObs(LOINC_VITALS.TEMPERATURE)?.valueQuantity?.value, 1),
    oxygenSaturation: safeNumeric(findObs(LOINC_VITALS.OXYGEN_SATURATION)?.valueQuantity?.value, 1),
    respiratoryRate: safeNumeric(findObs(LOINC_VITALS.RESPIRATORY_RATE)?.valueQuantity?.value, 0),
    recordedAt: toInputDate(mostRecentDate),
  };
}

// ─────────────────────────────────────────────
// Main mapper — accepts a FHIR Bundle
// ─────────────────────────────────────────────

export function mapFHIRBundleToForm(bundle: FHIRBundle): PatientFormData {
  const entries = bundle.entry ?? [];

  const patient = entries.find((e) => e.resource?.resourceType === 'Patient')?.resource as FHIRPatient | undefined;
  if (!patient) return emptyPatientForm();

  const observations = entries
    .filter((e) => e.resource?.resourceType === 'Observation')
    .map((e) => e.resource as FHIRObservation);

  const coverages = entries
    .filter((e) => e.resource?.resourceType === 'Coverage')
    .map((e) => e.resource as FHIRCoverage)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

  const addressData = mapAddress(patient);

  return {
    id: patient.id ?? '',
    identifiers: mapIdentifiers(patient),
    name: mapName(patient),
    demographics: mapDemographics(patient),
    contact: mapContact(patient),
    ...addressData,
    emergencyContact: mapEmergencyContact(patient),
    primaryCareProvider: patient.generalPractitioner?.[0]?.display ?? '',
    managingOrganization: patient.managingOrganization?.display ?? '',
    primaryInsurance: mapCoverage(coverages[0]),
    secondaryInsurance: mapCoverage(coverages[1]),
    vitals: mapVitals(observations),
    active: patient.active ?? true,
    lastUpdated: patient.meta?.lastUpdated ?? '',
    profileVersion: patient.meta?.versionId ?? '',
  };
}

/**
 * Convenience: map a raw patient resource (not wrapped in a Bundle).
 */
export function mapFHIRPatientToForm(
  patient: FHIRPatient,
  observations: FHIRObservation[] = [],
  coverages: FHIRCoverage[] = []
): PatientFormData {
  const fakeBundle: FHIRBundle = {
    resourceType: 'Bundle',
    type: 'collection',
    entry: [
      { resource: patient },
      ...observations.map((o) => ({ resource: o })),
      ...coverages.map((c) => ({ resource: c })),
    ],
  };
  return mapFHIRBundleToForm(fakeBundle);
}
