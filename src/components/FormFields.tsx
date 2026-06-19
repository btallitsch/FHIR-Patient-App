// ─────────────────────────────────────────────
// Reusable Form Field Components
// ─────────────────────────────────────────────

import React from 'react';

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  hint?: string;
  type?: string;
}

export const Field: React.FC<FieldProps> = ({
  label, value, onChange, placeholder, required, disabled, hint, type = 'text',
}) => (
  <div className="field-group">
    <label className="field-label">
      {label}
      {required && <span className="required-mark"> *</span>}
    </label>
    <input
      className="field-input"
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
    />
    {hint && <span className="field-hint">{hint}</span>}
  </div>
);

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  label, value, onChange, options, required, disabled, placeholder = 'Select…',
}) => (
  <div className="field-group">
    <label className="field-label">
      {label}
      {required && <span className="required-mark"> *</span>}
    </label>
    <select
      className="field-input field-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      disabled={disabled}
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </div>
);

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}

export const CheckboxField: React.FC<CheckboxFieldProps> = ({ label, checked, onChange, disabled }) => (
  <div className="field-group checkbox-group">
    <label className="checkbox-label">
      <input
        type="checkbox"
        className="checkbox-input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
      />
      <span className="checkbox-text">{label}</span>
    </label>
  </div>
);

interface SectionProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ title, icon, children, className }) => (
  <section className={`form-section ${className ?? ''}`}>
    <div className="section-header">
      <span className="section-icon">{icon}</span>
      <h2 className="section-title">{title}</h2>
    </div>
    <div className="section-body">{children}</div>
  </section>
);

export const FieldGrid: React.FC<{ cols?: 2 | 3 | 4; children: React.ReactNode }> = ({ cols = 2, children }) => (
  <div className={`field-grid cols-${cols}`}>{children}</div>
);

export const FieldRow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="field-row">{children}</div>
);
