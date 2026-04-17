import { useCallback, useMemo, useState } from 'react';
import { createResourceService } from '../services/resourceService';

export default function useResourceCrud(endpoint) {
  const service = useMemo(() => createResourceService(endpoint), [endpoint]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await service.getAll();
      setItems(data);
    } catch (err) {
      setError(err?.response?.data?.message || 'No se pudo cargar la información.');
    } finally {
      setLoading(false);
    }
  }, [service]);

  const createItem = useCallback(
    async (payload) => {
      setSaving(true);
      setError('');
      setSuccess('');

      try {
        await service.create(payload);
        setSuccess('Registro creado correctamente.');
        await loadItems();
      } catch (err) {
        setError(err?.response?.data?.message || 'No se pudo crear el registro.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [loadItems, service]
  );

  const updateItem = useCallback(
    async (id, payload) => {
      setSaving(true);
      setError('');
      setSuccess('');

      try {
        await service.update(id, payload);
        setSuccess('Registro actualizado correctamente.');
        await loadItems();
      } catch (err) {
        setError(err?.response?.data?.message || 'No se pudo actualizar el registro.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [loadItems, service]
  );

  const deleteItem = useCallback(
    async (id) => {
      setSaving(true);
      setError('');
      setSuccess('');

      try {
        await service.remove(id);
        setSuccess('Registro eliminado correctamente.');
        await loadItems();
      } catch (err) {
        setError(err?.response?.data?.message || 'No se pudo eliminar el registro.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [loadItems, service]
  );

  const clearMessages = useCallback(() => {
    setError('');
    setSuccess('');
  }, []);

  return {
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
  };
}
