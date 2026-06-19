// ─────────────────────────────────────────────
// PatientForm Component
// Full patient intake form driven by FHIR data
// ─────────────────────────────────────────────

import React from 'react';
import type { PatientFormData } from '../types/patient.types';
import {
  MARITAL_STATUS_CODES,
  US_STATES,
  RACE_CODES,
  ETHNICITY_CODES,
  LANGUAGE_CODES,
  RELATIONSHIP_CODES,
} from '../fhir/fhir.codes';
import { CheckboxField, Field, FieldGrid, FieldRow, Section, SelectField } from './FormFields';

interface PatientFormProps {
  data: PatientFormData;
  onFieldChange: <S extends keyof PatientFormData>(section: S, field: keyof PatientFormData[S], value: unknown) => void;
  onTopLevelChange: <K extends keyof PatientFormData>(key: K, value: PatientFormData[K]) => void;
  readOnly?: boolean;
}

// ─── Option lists built from FHIR code maps ─
const maritalOptions = Object.entries(MARITAL_STATUS_CODES).map(([code, label]) => ({ value: code, label }));
const stateOptions = Object.entries(US_STATES).map(([abbr, name]) => ({ value: abbr, label: `${abbr} – ${name}` }));
const raceOptions = Object.entries(RACE_CODES).map(([, label]) => ({ value: label, label }));
const ethnicityOptions = Object.entries(ETHNICITY_CODES).map(([, label]) => ({ value: label, label }));
const languageOptions = Object.entries(LANGUAGE_CODES).map(([, label]) => ({ value: label, label }));
const relationshipOptions = Object.entries(RELATIONSHIP_CODES).map(([, label]) => ({ value: label, label }));

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'unknown', label: 'Unknown / Prefer not to say' },
];

const phoneTypeOptions = [
  { value: 'mobile', label: 'Mobile' },
  { value: 'home', label: 'Home' },
  { value: 'work', label: 'Work' },
];

const planTypeOptions = [
  { value: 'PPO', label: 'PPO (Preferred Provider Organization)' },
  { value: 'HMO', label: 'HMO (Health Maintenance Organization)' },
  { value: 'EPO', label: 'EPO (Exclusive Provider Organization)' },
  { value: 'POS', label: 'POS (Point of Service)' },
  { value: 'HDHP', label: 'HDHP (High Deductible Health Plan)' },
];

// ─────────────────────────────────────────────

export const PatientForm: React.FC<PatientFormProps> = ({ data, onFieldChange, onTopLevelChange, readOnly }) => {
  const f = <S extends keyof PatientFormData>(section: S) =>
    (field: keyof PatientFormData[S]) =>
    (value: string | boolean) =>
      onFieldChange(section, field, value);

  return (
    <div className="patient-form">

      {/* ── Patient Identifiers ─────────────────── */}
      <Section title="Patient Identifiers" icon="🪪">
        <FieldGrid cols={2}>
          <Field label="Medical Record Number (MRN)" value={data.identifiers.mrn}
            onChange={f('identifiers')('mrn')} placeholder="MRN-XXXX" disabled={readOnly} />
          <Field label="Social Security Number" value={data.identifiers.ssn}
            onChange={f('identifiers')('ssn')} placeholder="XXX-XX-XXXX" disabled={readOnly} />
          <Field label="Driver's License" value={data.identifiers.driversLicense}
            onChange={f('identifiers')('driversLicense')} disabled={readOnly} />
          <Field label="Passport Number" value={data.identifiers.passportNumber}
            onChange={f('identifiers')('passportNumber')} disabled={readOnly} />
        </FieldGrid>
        <div style={{ marginTop: '0.75rem' }}>
          <CheckboxField label="Patient record is active"
            checked={data.active} onChange={(v) => onTopLevelChange('active', v)} disabled={readOnly} />
        </div>
      </Section>

      {/* ── Name ────────────────────────────────── */}
      <Section title="Legal Name" icon="👤">
        <FieldGrid cols={3}>
          <Field label="Prefix" value={data.name.prefix}
            onChange={f('name')('prefix')} placeholder="Ms. / Mr. / Dr." disabled={readOnly} />
          <Field label="First Name" value={data.name.firstName}
            onChange={f('name')('firstName')} required placeholder="First" disabled={readOnly} />
          <Field label="Middle Name" value={data.name.middleName}
            onChange={f('name')('middleName')} placeholder="Middle" disabled={readOnly} />
          <Field label="Last Name" value={data.name.lastName}
            onChange={f('name')('lastName')} required placeholder="Last" disabled={readOnly} />
          <Field label="Suffix" value={data.name.suffix}
            onChange={f('name')('suffix')} placeholder="Jr. / III / RN" disabled={readOnly} />
          <Field label="Preferred Name / Nickname" value={data.name.preferredName}
            onChange={f('name')('preferredName')} placeholder="What patient likes to be called" disabled={readOnly} />
        </FieldGrid>
      </Section>

      {/* ── Demographics ────────────────────────── */}
      <Section title="Demographics" icon="📋">
        <FieldGrid cols={3}>
          <Field label="Date of Birth" value={data.demographics.dateOfBirth}
            onChange={f('demographics')('dateOfBirth')} type="date" required disabled={readOnly} />
          <SelectField label="Biological Sex / Gender" value={data.demographics.gender}
            onChange={f('demographics')('gender')} options={genderOptions} required disabled={readOnly} />
          <Field label="Gender Identity" value={data.demographics.genderIdentity}
            onChange={f('demographics')('genderIdentity')} placeholder="As self-identified" disabled={readOnly} />
          <SelectField label="Race (OMB Category)" value={data.demographics.race}
            onChange={f('demographics')('race')} options={raceOptions} disabled={readOnly} />
          <SelectField label="Ethnicity (OMB Category)" value={data.demographics.ethnicity}
            onChange={f('demographics')('ethnicity')} options={ethnicityOptions} disabled={readOnly} />
          <SelectField label="Preferred Language" value={data.demographics.preferredLanguage}
            onChange={f('demographics')('preferredLanguage')} options={languageOptions} disabled={readOnly} />
          <SelectField label="Marital Status" value={data.demographics.maritalStatus}
            onChange={f('demographics')('maritalStatus')} options={maritalOptions} disabled={readOnly} />
          <Field label="Religion" value={data.demographics.religion}
            onChange={f('demographics')('religion')} disabled={readOnly} />
          <Field label="Sexual Orientation" value={data.demographics.sexualOrientation}
            onChange={f('demographics')('sexualOrientation')} placeholder="As self-identified" disabled={readOnly} />
        </FieldGrid>
        <FieldRow>
          <CheckboxField label="Patient is deceased" checked={data.demographics.deceased}
            onChange={f('demographics')('deceased') as (v: boolean) => void} disabled={readOnly} />
          {data.demographics.deceased && (
            <Field label="Date of Death" value={data.demographics.deceasedDate}
              onChange={f('demographics')('deceasedDate')} type="date" disabled={readOnly} />
          )}
        </FieldRow>
      </Section>

      {/* ── Contact Information ─────────────────── */}
      <Section title="Contact Information" icon="📞">
        <FieldGrid cols={3}>
          <Field label="Primary Phone" value={data.contact.phone}
            onChange={f('contact')('phone')} placeholder="(XXX) XXX-XXXX" required type="tel" disabled={readOnly} />
          <SelectField label="Primary Phone Type" value={data.contact.phoneType}
            onChange={f('contact')('phoneType')} options={phoneTypeOptions} disabled={readOnly} />
          <Field label="Email Address" value={data.contact.email}
            onChange={f('contact')('email')} placeholder="name@email.com" type="email" disabled={readOnly} />
          <Field label="Alternate Phone" value={data.contact.alternatePhone}
            onChange={f('contact')('alternatePhone')} placeholder="(XXX) XXX-XXXX" type="tel" disabled={readOnly} />
          <SelectField label="Alternate Phone Type" value={data.contact.alternatePhoneType}
            onChange={f('contact')('alternatePhoneType')} options={phoneTypeOptions} disabled={readOnly} />
          <Field label="Fax Number" value={data.contact.fax}
            onChange={f('contact')('fax')} placeholder="(XXX) XXX-XXXX" type="tel" disabled={readOnly} />
        </FieldGrid>
      </Section>

      {/* ── Address ─────────────────────────────── */}
      <Section title="Home Address" icon="🏠">
        <FieldGrid cols={2}>
          <Field label="Street Address" value={data.address.line1}
            onChange={f('address')('line1')} placeholder="123 Main St" required disabled={readOnly} />
          <Field label="Apt / Suite / Unit" value={data.address.line2}
            onChange={f('address')('line2')} placeholder="Apt 4B" disabled={readOnly} />
          <Field label="City" value={data.address.city}
            onChange={f('address')('city')} required disabled={readOnly} />
          <SelectField label="State" value={data.address.state}
            onChange={f('address')('state')} options={stateOptions} required disabled={readOnly} />
          <Field label="ZIP Code" value={data.address.postalCode}
            onChange={f('address')('postalCode')} placeholder="XXXXX" disabled={readOnly} />
          <Field label="Country" value={data.address.country}
            onChange={f('address')('country')} disabled={readOnly} />
        </FieldGrid>

        <div style={{ margin: '1rem 0' }}>
          <CheckboxField label="Mailing address same as home address"
            checked={data.sameAddress} onChange={(v) => onTopLevelChange('sameAddress', v)} disabled={readOnly} />
        </div>

        {!data.sameAddress && (
          <div className="mailing-address">
            <h3 className="subsection-title">Mailing / Billing Address</h3>
            <FieldGrid cols={2}>
              <Field label="Street Address" value={data.mailingAddress.line1}
                onChange={f('mailingAddress')('line1')} required disabled={readOnly} />
              <Field label="Apt / Suite / Unit" value={data.mailingAddress.line2}
                onChange={f('mailingAddress')('line2')} disabled={readOnly} />
              <Field label="City" value={data.mailingAddress.city}
                onChange={f('mailingAddress')('city')} required disabled={readOnly} />
              <SelectField label="State" value={data.mailingAddress.state}
                onChange={f('mailingAddress')('state')} options={stateOptions} required disabled={readOnly} />
              <Field label="ZIP Code" value={data.mailingAddress.postalCode}
                onChange={f('mailingAddress')('postalCode')} disabled={readOnly} />
              <Field label="Country" value={data.mailingAddress.country}
                onChange={f('mailingAddress')('country')} disabled={readOnly} />
            </FieldGrid>
          </div>
        )}
      </Section>

      {/* ── Emergency Contact ───────────────────── */}
      <Section title="Emergency Contact" icon="🆘">
        <FieldGrid cols={2}>
          <Field label="Full Name" value={data.emergencyContact.name}
            onChange={f('emergencyContact')('name')} required disabled={readOnly} />
          <SelectField label="Relationship to Patient" value={data.emergencyContact.relationship}
            onChange={f('emergencyContact')('relationship')} options={relationshipOptions} required disabled={readOnly} />
          <Field label="Phone Number" value={data.emergencyContact.phone}
            onChange={f('emergencyContact')('phone')} type="tel" required disabled={readOnly} />
          <Field label="Email Address" value={data.emergencyContact.email}
            onChange={f('emergencyContact')('email')} type="email" disabled={readOnly} />
        </FieldGrid>
      </Section>

      {/* ── Care Team ───────────────────────────── */}
      <Section title="Care Team" icon="🩺">
        <FieldGrid cols={2}>
          <Field label="Primary Care Provider" value={data.primaryCareProvider}
            onChange={(v) => onTopLevelChange('primaryCareProvider', v)} disabled={readOnly} />
          <Field label="Managing Organization / Facility" value={data.managingOrganization}
            onChange={(v) => onTopLevelChange('managingOrganization', v)} disabled={readOnly} />
        </FieldGrid>
      </Section>

      {/* ── Insurance ───────────────────────────── */}
      <Section title="Primary Insurance" icon="🏥">
        <FieldGrid cols={3}>
          <Field label="Insurance Company / Payor" value={data.primaryInsurance.payorName}
            onChange={f('primaryInsurance')('payorName')} required disabled={readOnly} />
          <Field label="Member ID" value={data.primaryInsurance.memberId}
            onChange={f('primaryInsurance')('memberId')} required disabled={readOnly} />
          <Field label="Group Number" value={data.primaryInsurance.groupNumber}
            onChange={f('primaryInsurance')('groupNumber')} disabled={readOnly} />
          <Field label="Plan Name" value={data.primaryInsurance.planName}
            onChange={f('primaryInsurance')('planName')} disabled={readOnly} />
          <SelectField label="Plan Type" value={data.primaryInsurance.planType}
            onChange={f('primaryInsurance')('planType')} options={planTypeOptions} disabled={readOnly} />
          <SelectField label="Patient's Relationship to Insured" value={data.primaryInsurance.relationshipToInsured}
            onChange={f('primaryInsurance')('relationshipToInsured')} options={relationshipOptions} disabled={readOnly} />
          <Field label="Coverage Start" value={data.primaryInsurance.coverageStart}
            onChange={f('primaryInsurance')('coverageStart')} type="date" disabled={readOnly} />
          <Field label="Coverage End" value={data.primaryInsurance.coverageEnd}
            onChange={f('primaryInsurance')('coverageEnd')} type="date" disabled={readOnly} />
          <Field label="Network Name" value={data.primaryInsurance.networkName}
            onChange={f('primaryInsurance')('networkName')} disabled={readOnly} />
        </FieldGrid>
      </Section>

      <Section title="Secondary Insurance" icon="🏥" className="secondary-insurance">
        <FieldGrid cols={3}>
          <Field label="Insurance Company / Payor" value={data.secondaryInsurance.payorName}
            onChange={f('secondaryInsurance')('payorName')} disabled={readOnly} />
          <Field label="Member ID" value={data.secondaryInsurance.memberId}
            onChange={f('secondaryInsurance')('memberId')} disabled={readOnly} />
          <Field label="Group Number" value={data.secondaryInsurance.groupNumber}
            onChange={f('secondaryInsurance')('groupNumber')} disabled={readOnly} />
          <Field label="Plan Name" value={data.secondaryInsurance.planName}
            onChange={f('secondaryInsurance')('planName')} disabled={readOnly} />
          <SelectField label="Plan Type" value={data.secondaryInsurance.planType}
            onChange={f('secondaryInsurance')('planType')} options={planTypeOptions} disabled={readOnly} />
          <SelectField label="Patient's Relationship to Insured" value={data.secondaryInsurance.relationshipToInsured}
            onChange={f('secondaryInsurance')('relationshipToInsured')} options={relationshipOptions} disabled={readOnly} />
          <Field label="Coverage Start" value={data.secondaryInsurance.coverageStart}
            onChange={f('secondaryInsurance')('coverageStart')} type="date" disabled={readOnly} />
          <Field label="Coverage End" value={data.secondaryInsurance.coverageEnd}
            onChange={f('secondaryInsurance')('coverageEnd')} type="date" disabled={readOnly} />
          <Field label="Network Name" value={data.secondaryInsurance.networkName}
            onChange={f('secondaryInsurance')('networkName')} disabled={readOnly} />
        </FieldGrid>
      </Section>

      {/* ── Vital Signs ─────────────────────────── */}
      <Section title="Vital Signs" icon="💓">
        <div className="vitals-date-row">
          <Field label="Recorded Date" value={data.vitals.recordedAt}
            onChange={f('vitals')('recordedAt')} type="date" disabled={readOnly} />
        </div>
        <FieldGrid cols={3}>
          <Field label="Height (cm)" value={data.vitals.height}
            onChange={f('vitals')('height')} placeholder="165.0" hint="centimeters" disabled={readOnly} />
          <Field label="Weight (kg)" value={data.vitals.weight}
            onChange={f('vitals')('weight')} placeholder="70.0" hint="kilograms" disabled={readOnly} />
          <Field label="BMI" value={data.vitals.bmi}
            onChange={f('vitals')('bmi')} hint="kg/m²" disabled={readOnly} />
          <div className="bp-compound">
            <label className="field-label">Blood Pressure (mmHg)</label>
            <div className="bp-inputs">
              <input className="field-input bp-input" type="number"
                value={data.vitals.bloodPressureSystolic}
                onChange={(e) => f('vitals')('bloodPressureSystolic')(e.target.value)}
                placeholder="Systolic" disabled={readOnly} />
              <span className="bp-slash">/</span>
              <input className="field-input bp-input" type="number"
                value={data.vitals.bloodPressureDiastolic}
                onChange={(e) => f('vitals')('bloodPressureDiastolic')(e.target.value)}
                placeholder="Diastolic" disabled={readOnly} />
            </div>
          </div>
          <Field label="Heart Rate (bpm)" value={data.vitals.heartRate}
            onChange={f('vitals')('heartRate')} placeholder="72" hint="beats per minute" disabled={readOnly} />
          <Field label="Temperature (°C)" value={data.vitals.temperature}
            onChange={f('vitals')('temperature')} placeholder="37.0" hint="Celsius" disabled={readOnly} />
          <Field label="Oxygen Saturation (%)" value={data.vitals.oxygenSaturation}
            onChange={f('vitals')('oxygenSaturation')} placeholder="98.0" hint="SpO₂ %" disabled={readOnly} />
          <Field label="Respiratory Rate" value={data.vitals.respiratoryRate}
            onChange={f('vitals')('respiratoryRate')} placeholder="16" hint="breaths per minute" disabled={readOnly} />
        </FieldGrid>
      </Section>

    </div>
  );
};
