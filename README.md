# ClinicalForm — FHIR R4 Patient Intake

A React + TypeScript patient intake form application that fetches data from a mock EHR backend in FHIR R4 format, transforms it through a dedicated mapper layer, and populates a fully editable patient form.

---

## Quick Start

```bash
# Unzip and install
unzip fhir-patient-app.zip
cd fhir-patient-app
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173`, enter `pat-10482` in the Patient ID field, and click **Load from EHR**.

---

## Project Structure

```
src/
├── types/
│   ├── fhir.types.ts          FHIR R4 resource type definitions
│   └── patient.types.ts       UI-ready form types + emptyPatientForm factory
│
├── fhir/
│   ├── fhir.codes.ts          Code system URIs, LOINC codes, OMB categories, state lists
│   ├── fhir.utils.ts          Low-level FHIR extraction helpers
│   └── fhir.mapper.ts         FHIR Bundle → PatientFormData mapper
│
├── api/
│   └── mockFhirApi.ts         Simulated FHIR R4 Bundle (Patient + Observations + Coverage)
│
├── hooks/
│   └── usePatientForm.ts      Orchestration hook: fetch → map → form state
│
├── components/
│   ├── FormFields.tsx          Reusable field primitives (Field, SelectField, Section…)
│   └── PatientForm.tsx         Full sectioned patient intake form
│
└── App.tsx                    Shell: patient lookup, status bar, patient summary strip
```

---

## Architecture

The core principle is **strict separation of concerns**. The UI never touches raw FHIR data.

```
Mock EHR API
    │
    │  FHIRBundle (R4)
    ▼
fhir.mapper.ts          ← sole translation boundary
    │
    │  PatientFormData
    ▼
usePatientForm.ts       ← state management
    │
    ▼
PatientForm.tsx         ← pure UI, no FHIR awareness
```

### Layer Responsibilities

| Layer | File(s) | Responsibility |
|---|---|---|
| **Types** | `fhir.types.ts`, `patient.types.ts` | Define data shapes for both layers |
| **Codes** | `fhir.codes.ts` | All system URIs, LOINC codes, OMB categories |
| **Utils** | `fhir.utils.ts` | Safely extract values from FHIR structures |
| **Mapper** | `fhir.mapper.ts` | Convert FHIR → form data (one function per section) |
| **API** | `mockFhirApi.ts` | Simulate EHR fetch with realistic FHIR R4 Bundle |
| **Hook** | `usePatientForm.ts` | Orchestrate fetch, map, and manage form state |
| **UI** | `PatientForm.tsx`, `FormFields.tsx` | Render and edit form data |

---

## FHIR Resources Covered

The mock bundle includes a complete set of FHIR R4 resources:

### Patient
- Identifiers: MRN, SSN, Driver's License
- Names: official (with prefix/suffix) and nickname
- Telecom: mobile, home phone, email, fax
- Address: home address
- Demographics: gender, birth date, marital status
- Extensions:
  - `us-core-race` (OMB Category coding)
  - `us-core-ethnicity` (OMB Category coding)
  - `us-core-birthsex`
  - `us-core-genderIdentity`
  - `patient-religion`
- Communication: preferred language
- Emergency contact with relationship codes
- General practitioner and managing organization references

### Observations (Vital Signs)
All coded with LOINC and `http://unitsofmeasure.org`:

| LOINC Code | Vital Sign | Unit |
|---|---|---|
| `8302-2` | Height | cm |
| `29463-7` | Weight | kg |
| `39156-5` | BMI | kg/m² |
| `55284-4` | Blood Pressure Panel | — |
| `8480-6` | Systolic BP (component) | mmHg |
| `8462-4` | Diastolic BP (component) | mmHg |
| `8867-4` | Heart Rate | /min |
| `8310-5` | Temperature | °C |
| `59408-5` | Oxygen Saturation | % |
| `9279-1` | Respiratory Rate | /min |

### Coverage (Insurance)
- Primary: Blue Cross Blue Shield PPO (subscriber = self)
- Secondary: Kaiser Permanente HMO (subscriber = spouse)
- Includes: payor, subscriberId, group class, plan class, network, period, relationship

---

## Code Systems Used

| Constant | System URI | Used For |
|---|---|---|
| `LOINC` | `http://loinc.org` | Vital signs coding |
| `SNOMED` | `http://snomed.info/sct` | Clinical concepts |
| `HL7_MARITAL_STATUS` | `http://terminology.hl7.org/...v3-MaritalStatus` | Marital status codes |
| `HL7_CONTACT_ROLE` | `http://terminology.hl7.org/...v2-0131` | Emergency contact roles |
| `HL7_COVERAGE_CLASS` | `http://terminology.hl7.org/...coverage-class` | Insurance class types |
| `HL7_RELATIONSHIP` | `http://terminology.hl7.org/...subscriber-relationship` | Coverage relationship |
| `US_CORE_RACE_EXT` | `http://hl7.org/fhir/us/core/...us-core-race` | OMB race categories |
| `US_CORE_ETHNICITY_EXT` | `http://hl7.org/fhir/us/core/...us-core-ethnicity` | OMB ethnicity categories |
| `US_CORE_GENDER_IDENTITY` | `http://hl7.org/fhir/us/core/...us-core-genderIdentity` | Gender identity |
| `US_CORE_BIRTHSEX` | `http://hl7.org/fhir/us/core/...us-core-birthsex` | Administrative sex |
| `MRN` | `http://hospital.example.org/identifiers/mrn` | Medical record number |
| `SSN` | `http://hl7.org/fhir/sid/us-ssn` | Social security number |

---

## Key Utility Functions (`fhir.utils.ts`)

| Function | Purpose |
|---|---|
| `getCode(concept, system?)` | Extract code from CodeableConcept, optionally filtered by system |
| `getDisplay(concept, system?)` | Extract display text from CodeableConcept |
| `getIdentifierValue(identifiers, system)` | Find identifier value by system URI |
| `getNameByUse(names, use)` | Find HumanName by use (official, nickname…) |
| `getContactValue(telecoms, system, use?)` | Find contact point value by system + use |
| `getAddressByUse(addresses, use)` | Find address by use (home, billing…) |
| `getExtension(extensions, url)` | Find top-level extension by URL |
| `getNestedExtension(extensions, parentUrl, childUrl)` | Find nested sub-extension |
| `extractRaceFromExtension(extensions)` | Pull OMB race display from us-core-race extension |
| `extractEthnicityFromExtension(extensions)` | Pull OMB ethnicity display from us-core-ethnicity extension |
| `formatPhone(raw)` | Normalize to (XXX) XXX-XXXX |
| `formatFHIRDate(dateStr)` | Convert FHIR date to MM/DD/YYYY |
| `toInputDate(dateStr)` | Convert to HTML input[type=date] format (YYYY-MM-DD) |
| `computeBMI(heightCm, weightKg)` | Calculate BMI from height and weight |

---

## Form Sections

The patient form is divided into 8 sections, each as its own card:

1. **Patient Identifiers** — MRN, SSN, driver's license, passport; active status toggle
2. **Legal Name** — prefix, first, middle, last, suffix, preferred name/nickname
3. **Demographics** — DOB, gender, gender identity, race, ethnicity, language, marital status, religion, sexual orientation, deceased flag
4. **Contact Information** — primary/alternate phone with type, email, fax
5. **Home Address** — street, city, state, ZIP; mailing address toggle
6. **Emergency Contact** — name, relationship, phone, email
7. **Care Team** — primary care provider, managing organization
8. **Primary Insurance** — payor, member ID, group, plan, type, relationship, dates, network
9. **Secondary Insurance** — same structure as primary
10. **Vital Signs** — height, weight, BMI, blood pressure (compound), heart rate, temperature, SpO₂, respiratory rate, recorded date

---

## Connecting to a Real FHIR Server

Replace the body of `fetchPatientBundle()` in `src/api/mockFhirApi.ts`:

```typescript
export async function fetchPatientBundle(patientId: string): Promise<FHIRBundle> {
  const res = await fetch(
    `/fhir/r4/Patient/${patientId}/$everything`,
    { headers: { Accept: 'application/fhir+json' } }
  );
  if (!res.ok) throw new Error(`FHIR server error: ${res.status}`);
  return res.json() as Promise<FHIRBundle>;
}
```

No other code needs to change — the mapper and UI are completely decoupled from the data source.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| TypeScript | 5 (strict) | Type safety |
| Vite | 5 | Build tool + dev server |

### TypeScript Strict Mode

The project runs with `"strict": true`, `"noUnusedLocals": true`, and `"noUnusedParameters": true`. All code passes without errors or suppressions.

---

## Scripts

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Type-check + production build → dist/
npm run preview  # Preview the production build locally
```
