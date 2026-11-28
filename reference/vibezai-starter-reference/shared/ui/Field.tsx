interface FieldProps {
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

interface TextAreaProps extends FieldProps {
  rows?: number;
}

export function TextField({ name, label, value, error, onChange }: FieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="text"
        name={name}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
      />
      <FieldError error={error} />
    </label>
  );
}

export function TextArea({ name, label, value, error, onChange, rows = 8 }: TextAreaProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea
        name={name}
        rows={rows}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
      />
      <FieldError error={error} />
    </label>
  );
}

function FieldError({ error }: { error?: string }) {
  return error ? <small className="field-error">{error}</small> : null;
}
