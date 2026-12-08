import { AestheticCardBackdrop } from "@/components/shared/aesthetic-card-backdrop";
import { CARD_BACKDROP_ASSETS } from "@/lib/assets";

interface SessionStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

interface SessionStepsProps {
  steps: readonly SessionStep[];
}

export function SessionSteps({ steps }: SessionStepsProps) {
  return (
    <ol className="steps-grid">
      {steps.map((item, idx) => (
        <li
          key={item.step}
          className="surface-card step-card surface-card--aesthetic"
        >
          <AestheticCardBackdrop
            backdrop={CARD_BACKDROP_ASSETS[idx % CARD_BACKDROP_ASSETS.length]}
          />
          <div className="aesthetic-card__body">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
