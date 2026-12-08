"use client";

import { useState } from "react";

interface StoryExpandableProps {
  paragraphs: readonly string[];
  initialCount?: number;
}

export function StoryExpandable({
  paragraphs,
  initialCount = 3,
}: StoryExpandableProps) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = paragraphs.length > initialCount;
  const visible = expanded ? paragraphs : paragraphs.slice(0, initialCount);

  return (
    <div className="prose-column story-expandable">
      {visible.map((paragraph, idx) => {
        const isLastVisible = idx === visible.length - 1;
        return (
          <p key={paragraph}>
            {paragraph}
            {canExpand && isLastVisible ? (
              <>
                {" "}
                <button
                  type="button"
                  className="inline-link story-expandable__inline"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((prev) => !prev)}
                >
                  {expanded ? "Show less" : "Read more"}
                </button>
              </>
            ) : null}
          </p>
        );
      })}
    </div>
  );
}
