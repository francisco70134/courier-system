import { useState, useCallback } from "react";
import api from "../services/api";

export const useFetch = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (method = "get", url, body = null) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api[method](url, body);

      const resultData = response.data?.data || response.data;
      setData(resultData);

      return resultData;
    } catch (err) {
      const mensajeError =
        err.response?.data?.message || "Error de conexión con el servidor";
      setError(mensajeError);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, execute };
};
