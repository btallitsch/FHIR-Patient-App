// ─────────────────────────────────────────────
// App — Root component
// Orchestrates the patient lookup + form flow
// ─────────────────────────────────────────────

import React, { useState } from 'react';
import { PatientForm } from './components/PatientForm';
import { usePatientForm } from './hooks/usePatientForm';

export default function App() {
  const { formData, status, errorMessage, isDirty, loadPatient, updateField, updateTopLevel, resetForm } = usePatientForm();
  const [patientIdInput, setPatientIdInput] = useState('pat-10482');

  const handleLoad = () => {
    if (patientIdInput.trim()) loadPatient(patientIdInput.trim());
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: PUT/POST formData back to FHIR server
    alert('✅ Form saved! (In production, this would write back to the FHIR server.)');
  };

  return (
    <div className="app">
      {/* ─── Header ───────────────────────── */}
      <header className="app-header">
        <div className="header-logo">
          <span className="logo-icon">⚕</span>
          <div>
            <div className="logo-title">ClinicalForm</div>
            <div className="logo-sub">FHIR R4 Patient Intake</div>
          </div>
        </div>

        <div className="header-lookup">
          <div className="lookup-label">Patient ID / MRN Lookup</div>
          <div className="lookup-row">
            <input
              className="lookup-input"
              value={patientIdInput}
              onChange={(e) => setPatientIdInput(e.target.value)}
              placeholder="e.g. pat-10482"
              onKeyDown={(e) => e.key === 'Enter' && handleLoad()}
            />
            <button className="btn btn-primary" onClick={handleLoad} disabled={status === 'loading'}>
              {status === 'loading' ? (
                <span className="spinner">⟳</span>
              ) : (
                '↓ Load from EHR'
              )}
            </button>
            {status === 'success' && (
              <button className="btn btn-ghost" onClick={resetForm}>Clear</button>
            )}
          </div>
        </div>

        <div className="header-status">
          {status === 'idle' && <span className="badge badge-idle">No patient loaded</span>}
          {status === 'loading' && <span className="badge badge-loading">Fetching FHIR…</span>}
          {status === 'success' && (
            <div className="status-success-group">
              <span className="badge badge-success">✓ FHIR data loaded</span>
              {isDirty && <span className="badge badge-dirty">● Unsaved changes</span>}
            </div>
          )}
          {status === 'error' && <span className="badge badge-error">⚠ {errorMessage}</span>}
        </div>
      </header>

      {/* ─── Patient Summary Bar ──────────── */}
      {status === 'success' && (
        <div className="summary-bar">
          <div className="summary-field">
            <span className="summary-label">Patient</span>
            <span className="summary-value">
              {[formData.name.prefix, formData.name.firstName, formData.name.lastName].filter(Boolean).join(' ')}
              {formData.name.preferredName && ` (${formData.name.preferredName})`}
            </span>
          </div>
          <div className="summary-field">
            <span className="summary-label">DOB</span>
            <span className="summary-value">{formData.demographics.dateOfBirth || '—'}</span>
          </div>
          <div className="summary-field">
            <span className="summary-label">MRN</span>
            <span className="summary-value mono">{formData.identifiers.mrn || '—'}</span>
          </div>
          <div className="summary-field">
            <span className="summary-label">Gender</span>
            <span className="summary-value" style={{ textTransform: 'capitalize' }}>
              {formData.demographics.gender || '—'}
            </span>
          </div>
          <div className="summary-field">
            <span className="summary-label">PCP</span>
            <span className="summary-value">{formData.primaryCareProvider || '—'}</span>
          </div>
          <div className="summary-field">
            <span className="summary-label">Last Updated</span>
            <span className="summary-value mono">
              {formData.lastUpdated ? new Date(formData.lastUpdated).toLocaleDateString() : '—'}
            </span>
          </div>
        </div>
      )}

      {/* ─── Main Content ─────────────────── */}
      <main className="app-main">
        {status === 'idle' && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h2>Load a Patient Record</h2>
            <p>Enter a Patient ID above and click <strong>Load from EHR</strong> to fetch FHIR R4 data and populate the form.</p>
            <p className="hint-text">Try the demo: <code>pat-10482</code></p>
          </div>
        )}

        {status === 'loading' && (
          <div className="loading-state">
            <div className="loading-pulse">⟳</div>
            <p>Fetching FHIR R4 bundle from EHR…</p>
          </div>
        )}

        {status === 'error' && (
          <div className="error-state">
            <div className="error-icon">⚠</div>
            <h2>Failed to load patient</h2>
            <p>{errorMessage}</p>
            <button className="btn btn-primary" onClick={() => loadPatient(patientIdInput)}>Retry</button>
          </div>
        )}

        {status === 'success' && (
          <form onSubmit={handleSave} noValidate>
            <PatientForm
              data={formData}
              onFieldChange={updateField}
              onTopLevelChange={updateTopLevel}
            />
            <div className="form-actions">
              <button type="button" className="btn btn-ghost" onClick={resetForm}>
                ✕ Discard
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => loadPatient(patientIdInput)}>
                ↺ Reload from FHIR
              </button>
              <button type="submit" className="btn btn-primary btn-save">
                ✓ Save Patient Record
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
