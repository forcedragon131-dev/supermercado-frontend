import { getItemId } from '../../utils/resourceUtils';

function ResourceTable({ columns, items, emptyMessage, onEdit, onDelete, saving }) {
  if (!items.length) {
    return <div className="alert alert-light border mb-0">{emptyMessage}</div>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0 bg-white">
        <thead className="table-light">
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const itemId = getItemId(item) ?? `row-${index}`;

            return (
              <tr key={itemId}>
                {columns.map((column) => {
                  const value = column.key === 'id' ? itemId : item[column.key];
                  const content = column.render ? column.render(value, item) : value || '—';
                  return <td key={`${itemId}-${column.key}`}>{content}</td>;
                })}
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onEdit(item)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      disabled={saving}
                      onClick={() => onDelete(item)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ResourceTable;
