// ─────────────────────────────────────────────
// Patient Form Domain Types
// Clean, UI-friendly types derived from FHIR
// ─────────────────────────────────────────────

export type Gender = 'male' | 'female' | 'other' | 'unknown' | '';
export type MaritalStatus = 'S' | 'M' | 'W' | 'D' | 'L' | 'UNK' | '';
export type Race = string;
export type Ethnicity = string;

export interface PatientName {
  prefix: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  preferredName: string;
}

export interface PatientContact {
  phone: string;
  phoneType: 'home' | 'work' | 'mobile' | '';
  alternatePhone: string;
  alternatePhoneType: 'home' | 'work' | 'mobile' | '';
  email: string;
  fax: string;
}

export interface PatientAddress {
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
}

export interface InsuranceInfo {
  payorName: string;
  memberId: string;
  groupNumber: string;
  planName: string;
  planType: string;
  relationshipToInsured: string;
  coverageStart: string;
  coverageEnd: string;
  networkName: string;
}

export interface PatientIdentifiers {
  mrn: string;          // Medical Record Number
  ssn: string;          // Social Security Number
  driversLicense: string;
  passportNumber: string;
}

export interface VitalSigns {
  height: string;           // cm
  weight: string;           // kg
  bmi: string;
  bloodPressureSystolic: string;
  bloodPressureDiastolic: string;
  heartRate: string;        // bpm
  temperature: string;      // °C
  oxygenSaturation: string; // %
  respiratoryRate: string;  // breaths/min
  recordedAt: string;
}

export interface PatientDemographics {
  dateOfBirth: string;
  gender: Gender;
  genderIdentity: string;
  sexualOrientation: string;
  race: Race;
  ethnicity: Ethnicity;
  preferredLanguage: string;
  maritalStatus: MaritalStatus;
  religion: string;
  deceased: boolean;
  deceasedDate: string;
}

export interface PatientFormData {
  // Core identifiers
  id: string;
  identifiers: PatientIdentifiers;

  // Demographics
  name: PatientName;
  demographics: PatientDemographics;

  // Contact
  contact: PatientContact;
  address: PatientAddress;
  mailingAddress: PatientAddress;
  sameAddress: boolean;

  // Emergency & Care
  emergencyContact: EmergencyContact;
  primaryCareProvider: string;
  managingOrganization: string;

  // Insurance
  primaryInsurance: InsuranceInfo;
  secondaryInsurance: InsuranceInfo;

  // Vitals
  vitals: VitalSigns;

  // Metadata
  active: boolean;
  lastUpdated: string;
  profileVersion: string;
}

// ─────────────────────────────────────────────
// Empty / default form state
// ─────────────────────────────────────────────
export const emptyPatientForm = (): PatientFormData => ({
  id: '',
  identifiers: { mrn: '', ssn: '', driversLicense: '', passportNumber: '' },
  name: { prefix: '', firstName: '', middleName: '', lastName: '', suffix: '', preferredName: '' },
  demographics: {
    dateOfBirth: '', gender: '', genderIdentity: '', sexualOrientation: '',
    race: '', ethnicity: '', preferredLanguage: '', maritalStatus: '',
    religion: '', deceased: false, deceasedDate: '',
  },
  contact: { phone: '', phoneType: '', alternatePhone: '', alternatePhoneType: '', email: '', fax: '' },
  address: { line1: '', line2: '', city: '', state: '', postalCode: '', country: 'US' },
  mailingAddress: { line1: '', line2: '', city: '', state: '', postalCode: '', country: 'US' },
  sameAddress: true,
  emergencyContact: { name: '', relationship: '', phone: '', email: '' },
  primaryCareProvider: '',
  managingOrganization: '',
  primaryInsurance: {
    payorName: '', memberId: '', groupNumber: '', planName: '', planType: '',
    relationshipToInsured: '', coverageStart: '', coverageEnd: '', networkName: '',
  },
  secondaryInsurance: {
    payorName: '', memberId: '', groupNumber: '', planName: '', planType: '',
    relationshipToInsured: '', coverageStart: '', coverageEnd: '', networkName: '',
  },
  vitals: {
    height: '', weight: '', bmi: '', bloodPressureSystolic: '', bloodPressureDiastolic: '',
    heartRate: '', temperature: '', oxygenSaturation: '', respiratoryRate: '', recordedAt: '',
  },
  active: true,
  lastUpdated: '',
  profileVersion: '',
});
