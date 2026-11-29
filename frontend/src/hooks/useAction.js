// Ejecuta una llamada al backend manejando busy, error y mensaje de éxito.
// run(fn, { success, onSuccess }) devuelve true si salió bien y false si falló.
import { useCallback, useState } from 'react';

export function useAction() {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [success, setSuccess] = useState('');

  const run = useCallback(async (fn, { success: message = '', onSuccess } = {}) => {
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await fn();
      setSuccess(message);
      onSuccess?.();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  return { busy, error, success, run };
}
