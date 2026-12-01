// ─── PropertyForm ─────────────────────────────────────────────────────────────
// Add aur Edit dono ke liye. Modal band hone par ye unmount ho jata hai,
// is liye har dafa fresh state se shuru hota hai.
import { memo, useState, useCallback } from 'react';
import FormField from '../../components/common/FormField';
import { TYPE_OPTIONS, STATUS_OPTIONS } from './propertyOptions';

const EMPTY_FORM = { type: 'house', address: '', rent: '', status: 'vacant' };

// Errors ka object wapas karta hai (khali object = sab theek)
const validate = (form) => {
  const errors = {};
  if (form.address.trim().length < 5) errors.address = 'Address kam az kam 5 characters ka ho';
  if (!form.rent || Number(form.rent) <= 0) errors.rent = 'Rent 0 se zyada hona chahiye';
  return errors;
};

function PropertyForm({ initial, onSave, onCancel }) {
  // Edit mode mein initial aata hai, add mode mein khali form
  const [form, setForm] = useState(initial ?? EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Input name ke hisaab se sahi field update hoti hai
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // typing shuru ho to error hata do
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({ ...form, address: form.address.trim(), rent: Number(form.rent) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField
        label="Property Type"
        name="type"
        as="select"
        value={form.type}
        onChange={handleChange}
        options={TYPE_OPTIONS}
      />

      <FormField
        label="Address"
        name="address"
        value={form.address}
        onChange={handleChange}
        placeholder="e.g. 12-A, Gulberg III, Lahore"
        error={errors.address}
      />

      <FormField
        label="Monthly Rent (Rs.)"
        name="rent"
        type="number"
        min="0"
        value={form.rent}
        onChange={handleChange}
        placeholder="50000"
        error={errors.rent}
      />

      <FormField
        label="Status"
        name="status"
        as="select"
        value={form.status}
        onChange={handleChange}
        options={STATUS_OPTIONS}
      />

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">
          Cancel
        </button>
        <button type="submit" className="btn-primary flex-1">
          {initial ? 'Update Property' : 'Add Property'}
        </button>
      </div>
    </form>
  );
}

export default memo(PropertyForm);