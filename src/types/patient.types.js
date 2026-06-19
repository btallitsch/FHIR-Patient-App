// ─────────────────────────────────────────────
// Patient Form Domain Types
// Clean, UI-friendly types derived from FHIR
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// Empty / default form state
// ─────────────────────────────────────────────
export const emptyPatientForm = () => ({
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
