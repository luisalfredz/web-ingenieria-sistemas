import { Video } from "@/types/videos";
import { institutionApi } from "@/utils/api";
import { useState, useEffect } from "react";

export const useVideos = () => {
  const [videos, setVideos] = useState<Video[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        setLoading(true);
        const result = await institutionApi.getVideos();
        setVideos(result);
      } catch (error) {
        setError("Error al cargar los videos");
        console.error("Error fetching videos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstitution();
  }, []);

  return { videos, error, loading };
};
