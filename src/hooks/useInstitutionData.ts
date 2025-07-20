import { Institution } from "@/types/institution";
import { institutionApi } from "@/utils/api";
import { useState, useEffect } from "react";

export const useInstitutionData = () => {
  const [institutionData, setInstitutionData] = useState<Institution | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        setLoading(true);
        const result = await institutionApi.getInstitution();
        setInstitutionData(result);
      } catch (error) {
        setError("Error al cargar los datos de la institución");
        console.error("Error fetching insitutions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstitution();
  }, []);

  return { institutionData, error, loading };
};
