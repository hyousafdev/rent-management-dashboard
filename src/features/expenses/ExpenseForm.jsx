// ─── ExpenseForm ──────────────────────────────────────────────────────────────
// Add aur Edit dono ke liye. Modal band hone par unmount hota hai, is liye har dafa fresh state.
import { memo, useState, useCallback } from 'react';
import FormField from '../../components/common/FormField';
import { CATEGORY_OPTIONS } from './expenseOptions';
import { todayISO } from '../../utils/format';

// Errors ka object wapas karta hai (khali object = sab theek)
const validate = (form) => {
  const errors = {};
  if (form.description.trim().length < 3) errors.description = 'Description kam az kam 3 characters ki ho';
  if (!form.amount || Number(form.amount) <= 0) errors.amount = 'Amount 0 se zyada hona chahiye';
  if (!form.date) errors.date = 'Date chunna zaroori hai';
  return errors;
};

// properties: [{ id, address }] (page se aati hain)
function ExpenseForm({ initial, properties, onSave, onCancel }) {
  // Add mode: category pehli wali, date aaj ki. Edit mode: initial values.
  const [form, setForm] = useState(
    initial ?? {
      category: CATEGORY_OPTIONS[0].value,
      description: '',
      amount: '',
      date: todayISO(),
      propertyId: '',
    }
  );
  const [errors, setErrors] = useState({});

  const propertyOptions = [
    { value: '', label: 'General (no specific property)' },
    ...properties.map((p) => ({ value: p.id, label: p.address })),
  ];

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

    onSave({
      ...form,
      description: form.description.trim(),
      amount: Number(form.amount),
      propertyId: form.propertyId || null, // khali = general expense
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField
        label="Category"
        name="category"
        as="select"
        value={form.category}
        onChange={handleChange}
        options={CATEGORY_OPTIONS}
      />

      <FormField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="e.g. Plumbing repair - Gulberg"
        error={errors.description}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          label="Amount (Rs.)"
          name="amount"
          type="number"
          min="0"
          value={form.amount}
          onChange={handleChange}
          placeholder="15000"
          error={errors.amount}
        />
        <FormField
          label="Date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          error={errors.date}
        />
      </div>

      <FormField
        label="Property (optional)"
        name="propertyId"
        as="select"
        value={form.propertyId}
        onChange={handleChange}
        options={propertyOptions}
      />

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">
          Cancel
        </button>
        <button type="submit" className="btn-primary flex-1">
          {initial ? 'Update Expense' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}

export default memo(ExpenseForm);