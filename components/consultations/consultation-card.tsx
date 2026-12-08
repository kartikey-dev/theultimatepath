import { ArcanaEmblem } from "@/components/graphics/arcana-emblem";
import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { getCardBackdrop } from "@/lib/assets";

interface ConsultationCardProps {
  number: string;
  title: string;
  summary: string;
  suitableFor: string;
  emblem?: "star" | "moon" | "sun" | "leaf";
  backdropIndex?: number;
}

export function ConsultationCard({
  number,
  title,
  summary,
  suitableFor,
  emblem = "star",
  backdropIndex = 0,
}: ConsultationCardProps) {
  return (
    <article className="surface-card surface-card--aesthetic">
      <AestheticCardBackdrop backdrop={getCardBackdrop(backdropIndex)} />
      <div className="aesthetic-card__body">
        <div className="surface-card__top">
          <span className="surface-card__index">{number}</span>
          <ArcanaEmblem variant={emblem} />
        </div>
        <h3>{title}</h3>
        <p>{summary}</p>
        <p className="surface-card__meta">{suitableFor}</p>
      </div>
    </article>
  );
}
