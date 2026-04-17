import { useEffect, useMemo, useState } from 'react';
import useResourceCrud from '../../hooks/useResourceCrud';
import { createEmptyFormData, getItemId, normalizeFormData } from '../../utils/resourceUtils';
import ResourceForm from './ResourceForm';
import ResourceTable from './ResourceTable';

function ResourcePage({ resource }) {
  const emptyForm = useMemo(() => createEmptyFormData(resource.fields), [resource.fields]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const {
    items,
    loading,
    saving,
    error,
    success,
    loadItems,
    createItem,
    updateItem,
    deleteItem,
    clearMessages,
  } = useResourceCrud(resource.endpoint);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  useEffect(() => {
    setFormData(emptyForm);
  }, [emptyForm]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleCreateClick = () => {
    clearMessages();
    setEditingItem(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const handleEditClick = (item) => {
    clearMessages();
    setEditingItem(item);
    setFormData(
      resource.fields.reduce((acc, field) => {
        const rawValue = item[field.name] ?? '';
        acc[field.name] =
          field.type === 'date' && rawValue
            ? String(rawValue).slice(0, 10)
            : rawValue;
        return acc;
      }, {})
    );
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setFormData(emptyForm);
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = normalizeFormData(formData, resource.fields);

    try {
      if (editingItem) {
        await updateItem(getItemId(editingItem), payload);
      } else {
        await createItem(payload);
      }

      handleCancel();
    } catch (err) {
      // El mensaje se gestiona desde el hook.
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(`¿Deseas eliminar este ${resource.singular}?`);

    if (!confirmed) return;

    try {
      await deleteItem(getItemId(item));
    } catch (err) {
      // El mensaje se gestiona desde el hook.
    }
  };

  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="card page-card">
          <div className="card-body p-4 d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
            <div>
              <h1 className="h2 fw-bold mb-2">{resource.title}</h1>
              <p className="text-secondary mb-0">{resource.description}</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={handleCreateClick}>
              Crear {resource.singular}
            </button>
          </div>
        </div>
      </div>

      <div className="col-12">
        {error ? <div className="alert alert-danger">{error}</div> : null}
        {success ? <div className="alert alert-success">{success}</div> : null}
      </div>

      {showForm ? (
        <div className="col-12">
          <ResourceForm
            title={editingItem ? `Editar ${resource.singular}` : `Crear ${resource.singular}`}
            fields={resource.fields}
            values={formData}
            onChange={handleInputChange}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            saving={saving}
            submitLabel={editingItem ? 'Actualizar' : 'Guardar'}
          />
        </div>
      ) : null}

      <div className="col-12">
        <div className="card page-card">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h4 fw-bold mb-0">Listado</h2>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={loadItems}>
                Recargar
              </button>
            </div>

            {loading ? (
              <div className="alert alert-info mb-0">Cargando información...</div>
            ) : (
              <ResourceTable
                columns={resource.columns}
                items={items}
                emptyMessage={resource.emptyMessage}
                onEdit={handleEditClick}
                onDelete={handleDelete}
                saving={saving}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourcePage;
