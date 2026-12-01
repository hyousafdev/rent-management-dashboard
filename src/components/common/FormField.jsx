// ─── FormField ────────────────────────────────────────────────────────────────
// Label + input/select + error message ek jagah. Forms mein baar baar use hoga.
// Usage:
//   <FormField label="Name" name="name" value={v} onChange={fn} required />
//   <FormField label="Type" name="type" as="select" options={[{ value: 'house', label: 'House' }]} ... />
import { memo, useId } from 'react';

function FormField({
  label,
  name,
  value,
  onChange,
  as = 'input', // 'input' | 'select'
  type = 'text',
  options = [], // select ke liye: [{ value, label }]
  error,
  ...rest
}) {
  const id = useId();
  const errorClass = error ? 'border-danger focus:ring-danger' : '';

  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>

      {as === 'select' ? (
        <select id={id} name={name} value={value} onChange={onChange} className={`input ${errorClass}`} {...rest}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={`input ${errorClass}`}
          {...rest}
        />
      )}

      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}

export default memo(FormField);