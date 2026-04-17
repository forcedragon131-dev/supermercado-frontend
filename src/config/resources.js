const currency = (value) => {
  if (value === null || value === undefined || value === '') return '—';
  return Number(value).toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  });
};

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('es-CO');
};

export const resources = {
  products: {
    key: 'products',
    title: 'Productos',
    singular: 'producto',
    endpoint: '/api/products',
    description: 'Administra el catálogo de productos del supermercado.',
    emptyMessage: 'No hay productos registrados.',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea' },
      { name: 'category', label: 'Categoría', type: 'text' },
      { name: 'price', label: 'Precio', type: 'number', required: true, min: 0, step: '0.01' },
      { name: 'stock', label: 'Stock', type: 'number', required: true, min: 0, step: '1' },
      { name: 'providerId', label: 'ID del proveedor', type: 'number', required: true, min: 1, step: '1' },
    ],
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Nombre' },
      { key: 'category', label: 'Categoría' },
      { key: 'price', label: 'Precio', render: currency },
      { key: 'stock', label: 'Stock' },
      { key: 'providerId', label: 'Proveedor ID' },
    ],
  },
  users: {
    key: 'users',
    title: 'Usuarios',
    singular: 'usuario',
    endpoint: '/api/users',
    description: 'Gestiona los usuarios que interactúan con la plataforma.',
    emptyMessage: 'No hay usuarios registrados.',
    fields: [
      { name: 'name', label: 'Nombre completo', type: 'text', required: true },
      { name: 'email', label: 'Correo', type: 'email', required: true },
      { name: 'role', label: 'Rol', type: 'text', required: true },
      { name: 'phone', label: 'Teléfono', type: 'text' },
    ],
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Nombre' },
      { key: 'email', label: 'Correo' },
      { key: 'role', label: 'Rol' },
      { key: 'phone', label: 'Teléfono' },
    ],
  },
  providers: {
    key: 'providers',
    title: 'Proveedores',
    singular: 'proveedor',
    endpoint: '/api/providers',
    description: 'Controla la información de los proveedores del sistema.',
    emptyMessage: 'No hay proveedores registrados.',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'city', label: 'Ciudad', type: 'text', required: true },
      { name: 'email', label: 'Correo', type: 'email', required: true },
      { name: 'phone', label: 'Teléfono', type: 'text', required: true },
    ],
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Nombre' },
      { key: 'city', label: 'Ciudad' },
      { key: 'email', label: 'Correo' },
      { key: 'phone', label: 'Teléfono' },
    ],
  },
  sales: {
    key: 'sales',
    title: 'Ventas',
    singular: 'venta',
    endpoint: '/api/sales',
    description: 'Registra y consulta las ventas realizadas.',
    emptyMessage: 'No hay ventas registradas.',
    fields: [
      { name: 'userId', label: 'ID del usuario', type: 'number', required: true, min: 1, step: '1' },
      { name: 'date', label: 'Fecha', type: 'date', required: true },
    ],
    columns: [
      { key: 'id', label: 'ID' },
      { key: 'userId', label: 'Usuario ID' },
      { key: 'date', label: 'Fecha', render: formatDate },
      { key: 'total', label: 'Total', render: currency },
    ],
  },
};