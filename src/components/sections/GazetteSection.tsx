"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { GazetteSectionProps } from "../../types/section.type";
import { useGazette } from "@/hooks/useGazette";
import GazetteCard from "../GazzeteCard";
import SeeAll from "../SeeAll";
import ResponsiveCardGrid from "../ResponsiveCardGrid";
import LoadingSection from "../LoadingSections";
import { ROUTES } from "@/lib/routes";

const maxItems = 4;

const GacetaSection = ({
  id,
  bgBackground = false,
  type = "carrera",
}: GazetteSectionProps) => {
  const { gazette, postgrado, investigacion, loading } = useGazette();

  let gazetteData;
  if (type === "postgrado") {
    gazetteData = postgrado;
  } else if (type === "instituto-investigación") {
    gazetteData = investigacion;
  } else if (type === "carrera") {
    gazetteData = gazette;
  }

  if (loading) {
    return <LoadingSection id={id} bgBackground={bgBackground} />;
  }

  const itemsToShow = gazetteData ? gazetteData.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Gaceta de la Carrera</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((data) => (
          <GazetteCard key={`gaseta-${data.gaceta_id}`} data={data} />
        ))}
      </ResponsiveCardGrid>

      {gazetteData && gazetteData.length > maxItems && <SeeAll href={ROUTES.GACETA} />}
    </Section>
  );
};

export default GacetaSection;
