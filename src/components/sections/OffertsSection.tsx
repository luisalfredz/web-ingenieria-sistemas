"use client";
import Section from "../Section";
import SectionTitle from "../SectionTitle";
import { SectionProps } from "../../types/section.type";
import PublicationCard from "../PublicationCard";
import { useOffers } from "@/hooks/useOffers";
import SeeAll from "../SeeAll";
import LoadingSection from "../LoadingSections";
import ResponsiveCardGrid from "../ResponsiveCardGrid";

const maxItems = 4;

const OffertsSection = ({
  id,
  bgBackground = false,
  noIcon = false,
}: SectionProps) => {
  const { offers, loading } = useOffers();

  const itemsToShow = offers ? offers.slice(0, maxItems) : [];
  const itemCount = itemsToShow.length;

  if (loading) {
    return <LoadingSection id={id} bgBackground={bgBackground} />;
  }

  return (
    <Section id={id} bgBackground={bgBackground}>
      <SectionTitle>Ofertas académicas</SectionTitle>
      <ResponsiveCardGrid itemCount={itemCount}>
        {itemsToShow.map((data) => (
          <PublicationCard key={`offerts-${data.ofertas_id}`} offer={data} />
        ))}
      </ResponsiveCardGrid>
      {offers && offers.length > maxItems && (
        <SeeAll href="/anuncios/ofertas/" />
      )}
    </Section>
  );
};

export default OffertsSection;
