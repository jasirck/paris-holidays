import React, { useState } from 'react';
import { ChevronDown, Utensils, Building2, CheckCircle2 } from 'lucide-react';
import type { ItineraryDay } from '../../types/travel';

export interface ItineraryTimelineProps {
  itinerary: ItineraryDay[];
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({ itinerary }) => {
  const [openDays, setOpenDays] = useState<number[]>([1]); // Day 1 open by default

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const expandAll = () => setOpenDays(itinerary.map((d) => d.dayNumber));
  const collapseAll = () => setOpenDays([]);

  return (
    <div className="w-full text-left">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E1E7EF]">
        <div>
          <h3 className="text-xl font-bold font-heading text-[#002050]">
            Detailed Day-by-Day Itinerary
          </h3>
          <p className="text-xs text-[#637187] mt-0.5">
            Crafted for balance, cultural immersion, and luxury comfort.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#002050]">
          <button
            type="button"
            onClick={expandAll}
            className="hover:underline py-1 px-2"
          >
            Expand All
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={collapseAll}
            className="hover:underline py-1 px-2"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {itinerary.map((day) => {
          const isOpen = openDays.includes(day.dayNumber);

          return (
            <div
              key={day.dayNumber}
              className="border border-[#E1E7EF] rounded-xl overflow-hidden bg-white shadow-xs transition-all duration-200"
            >
              {/* Day Header Trigger */}
              <button
                type="button"
                onClick={() => toggleDay(day.dayNumber)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-[#F7F9FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3.5">
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-[#002050] text-white font-bold font-mono text-sm flex items-center justify-center shadow-xs">
                    D{day.dayNumber}
                  </span>
                  <div>
                    <span className="text-[11px] font-bold text-[#C80818] uppercase tracking-wider block">
                      Day {day.dayNumber}
                    </span>
                    <h4 className="text-base font-bold font-heading text-[#17243A]">
                      {day.title}
                    </h4>
                  </div>
                </div>

                <div className="shrink-0 p-1 text-[#637187]">
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#002050]' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Day Details Body */}
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm text-[#17243A] border-t border-[#E1E7EF]/60 bg-[#F7F9FC]/40 space-y-4 animate-in fade-in duration-200">
                  <p className="text-sm leading-relaxed text-[#17243A]">
                    {day.description}
                  </p>

                  {/* Highlights / Activities */}
                  {day.activities.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <span className="text-xs font-bold text-[#002050] uppercase tracking-wider block">
                        Included Experiences:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#17243A]">
                        {day.activities.map((act, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Accommodations & Meals Pills */}
                  <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#E1E7EF] text-xs text-[#637187]">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-[#002050]" />
                      <span className="font-medium text-[#17243A]">{day.hotel}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Utensils className="w-4 h-4 text-[#C80818]" />
                      <span>Meals: <strong className="text-[#17243A]">{day.meals.join(', ')}</strong></span>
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
