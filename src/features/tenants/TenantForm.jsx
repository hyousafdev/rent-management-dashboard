// ─── TenantForm ───────────────────────────────────────────────────────────────
// Add aur Edit dono ke liye. Modal band hone par unmount hota hai, is liye har dafa fresh state.
import { memo, useState, useCallback } from 'react';
import FormField from '../../components/common/FormField';

const EMPTY_FORM = {
  name: '',
  phone: '',
  cnic: '',
  propertyId: '',
  rentAmount: '',
  advance: '',
};

// Phone: 0321-1234567 ya 03211234567
const PHONE_REGEX = /^03\d{2}-?\d{7}$/;
// CNIC: 35202-1234567-1 ya 3520212345671
const CNIC_REGEX = /^\d{5}-?\d{7}-?\d$/;

// Errors ka object wapas karta hai (khali object = sab theek)
const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 3) errors.name = 'Naam kam az kam 3 characters ka ho';
  if (!PHONE_REGEX.test(form.phone.trim())) errors.phone = 'Format: 0321-1234567';
  if (!CNIC_REGEX.test(form.cnic.trim())) errors.cnic = 'Format: 35202-1234567-1';
  if (!form.rentAmount || Number(form.rentAmount) <= 0) errors.rentAmount = 'Rent 0 se zyada hona chahiye';
  if (form.advance !== '' && Number(form.advance) < 0) errors.advance = 'Advance negative nahi ho sakta';
  return errors;
};

// properties: [{ id, address, rent }] (page se aati hain)
function TenantForm({ initial, properties, onSave, onCancel }) {
  const [form, setForm] = useState(initial ?? EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const propertyOptions = [
    { value: '', label: '— Not assigned —' },
    ...properties.map((p) => ({ value: p.id, label: p.address })),
  ];

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // typing shuru ho to error hata do
  }, []);

  // Property chunne par agar rent khali hai to property ka rent khud bhar do
  const handlePropertyChange = useCallback(
    (e) => {
      const propertyId = e.target.value;
      const property = properties.find((p) => p.id === propertyId);
      setForm((prev) => ({
        ...prev,
        propertyId,
        rentAmount: prev.rentAmount === '' && property ? String(property.rent) : prev.rentAmount,
      }));
    },
    [properties]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave({
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      cnic: form.cnic.trim(),
      rentAmount: Number(form.rentAmount),
      advance: Number(form.advance || 0),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Ahmed Raza"
          error={errors.name}
        />
        <FormField
          label="Phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="0321-1234567"
          error={errors.phone}
        />
        <FormField
          label="CNIC"
          name="cnic"
          value={form.cnic}
          onChange={handleChange}
          placeholder="35202-1234567-1"
          error={errors.cnic}
        />
        <FormField
          label="Assigned Property"
          name="propertyId"
          as="select"
          value={form.propertyId}
          onChange={handlePropertyChange}
          options={propertyOptions}
        />
        <FormField
          label="Monthly Rent (Rs.)"
          name="rentAmount"
          type="number"
          min="0"
          value={form.rentAmount}
          onChange={handleChange}
          placeholder="50000"
          error={errors.rentAmount}
        />
        <FormField
          label="Advance (Rs.)"
          name="advance"
          type="number"
          min="0"
          value={form.advance}
          onChange={handleChange}
          placeholder="100000"
          error={errors.advance}
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1">
          Cancel
        </button>
        <button type="submit" className="btn-primary flex-1">
          {initial ? 'Update Tenant' : 'Add Tenant'}
        </button>
      </div>
    </form>
  );
}

export default memo(TenantForm);