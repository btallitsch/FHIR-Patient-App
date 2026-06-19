// ─────────────────────────────────────────────
// usePatientForm Hook
// Orchestrates FHIR fetch → map → form state
// ─────────────────────────────────────────────

import { useCallback, useState } from 'react';
import { fetchPatientBundle } from '../api/mockFhirApi';
import { mapFHIRBundleToForm } from '../fhir/fhir.mapper';
import type { PatientFormData } from '../types/patient.types';
import { emptyPatientForm } from '../types/patient.types';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

export interface UsePatientFormReturn {
  formData: PatientFormData;
  status: LoadStatus;
  errorMessage: string;
  isDirty: boolean;
  loadPatient: (patientId: string) => Promise<void>;
  updateField: <S extends keyof PatientFormData>(section: S, field: keyof PatientFormData[S], value: unknown) => void;
  updateTopLevel: <K extends keyof PatientFormData>(key: K, value: PatientFormData[K]) => void;
  resetForm: () => void;
}

export function usePatientForm(): UsePatientFormReturn {
  const [formData, setFormData] = useState<PatientFormData>(emptyPatientForm);
  const [status, setStatus] = useState<LoadStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isDirty, setIsDirty] = useState(false);

  const loadPatient = useCallback(async (patientId: string) => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const bundle = await fetchPatientBundle(patientId);
      const mapped = mapFHIRBundleToForm(bundle);
      setFormData(mapped);
      setStatus('success');
      setIsDirty(false);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unknown error fetching patient');
      setStatus('error');
    }
  }, []);

  const updateField = useCallback(
    <S extends keyof PatientFormData>(section: S, field: keyof PatientFormData[S], value: unknown) => {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...(prev[section] as object),
          [field]: value,
        },
      }));
      setIsDirty(true);
    },
    []
  );

  const updateTopLevel = useCallback(
    <K extends keyof PatientFormData>(key: K, value: PatientFormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
      setIsDirty(true);
    },
    []
  );

  const resetForm = useCallback(() => {
    setFormData(emptyPatientForm());
    setStatus('idle');
    setErrorMessage('');
    setIsDirty(false);
  }, []);

  return { formData, status, errorMessage, isDirty, loadPatient, updateField, updateTopLevel, resetForm };
}
