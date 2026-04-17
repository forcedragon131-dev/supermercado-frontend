function ResourceForm({
  title,
  fields,
  values,
  onChange,
  onSubmit,
  onCancel,
  saving,
  submitLabel,
}) {
  return (
    <div className="card page-card mb-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4 fw-bold mb-0">{title}</h2>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onCancel}>
            Cancelar
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="row g-3">
            {fields.map((field) => (
              <div className={field.type === 'textarea' ? 'col-12' : 'col-12 col-md-6'} key={field.name}>
                <label className="form-label fw-semibold" htmlFor={field.name}>
                  {field.label}
                </label>

                {field.type === 'textarea' ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    className="form-control"
                    rows="3"
                    value={values[field.name] ?? ''}
                    onChange={onChange}
                    required={field.required}
                    placeholder={`Ingrese ${field.label.toLowerCase()}`}
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    className="form-control"
                    value={values[field.name] ?? ''}
                    onChange={onChange}
                    required={field.required}
                    min={field.min}
                    step={field.step}
                    placeholder={`Ingrese ${field.label.toLowerCase()}`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : submitLabel}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              Cerrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ResourceForm;
