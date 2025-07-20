import { Publication } from "@/types/publication";
import { institutionApi } from "@/utils/api";
import { useState, useEffect } from "react";

export const usePublication = () => {
  const [publication, setPublication] = useState<Publication[]>();
  const [postgrado, setPostgrado] = useState<Publication[]>();
  const [investigacion, setInvestigacion] = useState<Publication[]>();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        setLoading(true);
        const result = await institutionApi.getPublication();
        setPublication(result);
        setPostgrado(
          result.filter(
            (data) => data.publicaciones_tipo === "POSTGRADO",
          ),
        );
        setInvestigacion(
          result.filter(
            (data) => data.publicaciones_tipo === "INSTITUTO DE INVESTIGACION",
          ),
        );

      } catch (error) {
        setError("Error al cargar las publicaciones");
        console.error("Error fetching:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstitution();
  }, []);

  return { publication, postgrado, investigacion, error, loading };
};
