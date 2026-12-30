import React, { useState } from 'react';
import { ChevronDown, Utensils, Building2, CheckCircle2 } from 'lucide-react';
import type { ItineraryDay } from '../../types/travel';

export interface ItineraryTimelineProps {
  itinerary: ItineraryDay[];
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ itinerary }) => {
  const [openDays, setOpenDays] = useState<number[]>([1]);

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const expandAll = () => setOpenDays(itinerary.map((d) => d.dayNumber));
  const collapseAll = () => setOpenDays([]);

  return (
    <div className="w-full text-left">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-border-gray">
        <div>
          <h3 className="text-xl font-bold font-heading text-navy-primary">
            Detailed Day-by-Day Itinerary
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            Crafted for balance, cultural immersion, and luxury comfort.
          </p>
        </div>

        <div className="flex items-center gap-1 text-xs font-semibold text-navy-primary">
          <button
            type="button"
            onClick={expandAll}
            className="hover:underline min-h-11 px-2.5 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
          >
            Expand All
          </button>
          <span aria-hidden="true" className="text-text-muted">•</span>
          <button
            type="button"
            onClick={collapseAll}
            className="hover:underline min-h-11 px-2.5 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {itinerary.map((day) => {
          const isOpen = openDays.includes(day.dayNumber);
          const panelId = `itinerary-day-${day.dayNumber}`;

          return (
            <div
              key={day.dayNumber}
              className="border border-border-gray rounded-xl overflow-hidden bg-white shadow-subtle"
            >
              <button
                type="button"
                onClick={() => toggleDay(day.dayNumber)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-canvas-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-primary"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="shrink-0 w-11 h-11 rounded-xl bg-navy-primary text-white font-bold font-heading tabular-nums text-sm flex items-center justify-center">
                    D{day.dayNumber}
                  </span>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-red-brand uppercase tracking-wider block">
                      Day {day.dayNumber}
                    </span>
                    <h4 className="text-base font-bold font-heading text-text-primary leading-snug">
                      {day.title}
                    </h4>
                  </div>
                </div>

                <ChevronDown
                  aria-hidden="true"
                  className={`shrink-0 w-5 h-5 text-text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-navy-primary' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  className="px-5 pb-5 pt-4 text-sm text-text-primary border-t border-border-gray/70 bg-canvas-soft/50 space-y-4 anim-fade-in"
                >
                  <p className="text-sm leading-relaxed text-text-primary">
                    {day.description}
                  </p>

                  {day.activities.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-xs font-bold text-navy-primary uppercase tracking-wider block">
                        Included Experiences
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-primary">
                        {day.activities.map((act) => (
                          <li key={act} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-navy-primary shrink-0" aria-hidden="true" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-border-gray text-xs text-text-muted">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-navy-primary shrink-0" aria-hidden="true" />
                      <span className="font-medium text-text-primary">{day.hotel}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Utensils className="w-4 h-4 text-red-brand shrink-0" aria-hidden="true" />
                      <span>Meals: <strong className="text-text-primary">{day.meals.join(', ')}</strong></span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
