// ─────────────────────────────────────────────
// usePatientForm Hook
// Orchestrates FHIR fetch → map → form state
// ─────────────────────────────────────────────
import { useCallback, useState } from 'react';
import { fetchPatientBundle } from '../api/mockFhirApi';
import { mapFHIRBundleToForm } from '../fhir/fhir.mapper';
import { emptyPatientForm } from '../types/patient.types';
export function usePatientForm() {
    const [formData, setFormData] = useState(emptyPatientForm);
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [isDirty, setIsDirty] = useState(false);
    const loadPatient = useCallback(async (patientId) => {
        setStatus('loading');
        setErrorMessage('');
        try {
            const bundle = await fetchPatientBundle(patientId);
            const mapped = mapFHIRBundleToForm(bundle);
            setFormData(mapped);
            setStatus('success');
            setIsDirty(false);
        }
        catch (err) {
            setErrorMessage(err instanceof Error ? err.message : 'Unknown error fetching patient');
            setStatus('error');
        }
    }, []);
    const updateField = useCallback((section, field, value) => {
        setFormData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
        setIsDirty(true);
    }, []);
    const updateTopLevel = useCallback((key, value) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
        setIsDirty(true);
    }, []);
    const resetForm = useCallback(() => {
        setFormData(emptyPatientForm());
        setStatus('idle');
        setErrorMessage('');
        setIsDirty(false);
    }, []);
    return { formData, status, errorMessage, isDirty, loadPatient, updateField, updateTopLevel, resetForm };
}
