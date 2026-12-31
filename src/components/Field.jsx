/** Champ de formulaire réutilisable (input / textarea / select). */
export default function Field({
  label,
  name,
  type = "text",
  as = "input",
  options = [],
  required = true,
  value,
  onChange,
  placeholder,
  rows = 4,
  autoComplete,
}) {
  const common = {
    id: name,
    name,
    required,
    value,
    onChange,
    placeholder,
    autoComplete,
    className: "field-input",
  };

  return (
    <label className="block" htmlFor={name}>
      <span className="field-label">
        {label} {required && <span className="text-eco-600">*</span>}
      </span>

      {as === "textarea" && <textarea {...common} rows={rows} />}

      {as === "select" && (
        <select {...common}>
          <option value="" disabled>
            {placeholder || "Sélectionner…"}
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )}

      {as === "input" && <input {...common} type={type} />}
    </label>
  );
}
