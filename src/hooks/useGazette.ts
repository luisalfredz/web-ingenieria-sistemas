import { Gazette } from "@/types/gazette";
import { institutionApi } from "@/utils/api";
import { useState, useEffect } from "react";

export const useGazette = () => {
  const [gazette, setGazette] = useState<Gazette[]>();
  const [postgrado, setPostgrado] = useState<Gazette[]>();
  const [investigacion, setInvestigacion] = useState<Gazette[]>();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        setLoading(true);
        const result = await institutionApi.getGazette();
        setGazette(result);
        setPostgrado(
          result.filter(
            (data) => data.gaceta_tipo === "POSTGRADO",
          ),
        );
        setInvestigacion(
          result.filter(
            (data) => data.gaceta_tipo === "INSTITUTO DE INVESTIGACION",
          ),
        );
      } catch (error) {
        setError("Error al cargar las gacetas");
        console.error("Error fetching:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstitution();
  }, []);

  return { gazette, postgrado, investigacion, error, loading };
};
