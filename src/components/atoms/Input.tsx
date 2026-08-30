import React from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  kind?: 'default' | 'search';
  error?: boolean;
}

export function Input({ kind = 'default', error, id, ...rest }: InputProps) {
  // Accessibility fix: always provide an id so this form field has an id attribute (issue 1).
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  // Accessibility fix: derive label text from aria-label or placeholder for the hidden label (issue 2).
  const labelText = (rest['aria-label'] as string | undefined) ?? rest.placeholder ?? 'Input';
  return (
    <span
      className={`ev-input${error ? ' ev-input--error' : ''}${
        kind === 'search' ? ' ev-input--search' : ''
      }`}
    >
      {/* Accessibility fix: visually-hidden label associates this field with a label element (issue 2). */}
      <label htmlFor={inputId} style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }}>{labelText}</label>
      {kind === 'search' && (
        <svg viewBox="0 0 24 24" className="ev-input__icon" aria-hidden>
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M15.5 15.5 L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      <input id={inputId} type={kind === 'search' ? 'search' : 'text'} {...rest} />
    </span>
  );
}
