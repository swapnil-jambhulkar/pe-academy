"use client";

import { useMemo, useState } from "react";
import { MASTERCLASS, MASTERCLASS_PARTS, flattenLessons, type MasterclassLesson } from "@/lib/masterclass";

function youtubeSrc(id: string, startSeconds: number): string {
  const params = new URLSearchParams({
    start: String(startSeconds),
    rel: "0",
    modestbranding: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export default function MasterclassPlayer() {
  const lessons = useMemo(() => flattenLessons(), []);
  const [activeId, setActiveId] = useState(lessons[0]?.id ?? "");
  const active = lessons.find((lesson) => lesson.id === activeId) ?? lessons[0];

  if (!active) return null;

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] gap-8 lg:gap-10 items-start">
      <div>
        <LessonStage lesson={active} />
      </div>
      <aside className="lg:sticky lg:top-24 border border-gray-200 bg-white">
        <div className="px-4 py-3 border-b border-gray-200">
          <p className="text-[10px] uppercase tracking-[0.16em] font-semibold text-gray-500">Chapters</p>
          <p className="text-sm text-black font-medium mt-1">{MASTERCLASS.durationLabel}</p>
        </div>
        <nav aria-label="Masterclass chapters" className="max-h-[70vh] overflow-y-auto">
          {MASTERCLASS_PARTS.map((part) => (
            <div key={part.id} className="border-b border-gray-100 last:border-b-0">
              <p className="px-4 pt-3 pb-1 text-[10px] uppercase tracking-[0.14em] font-semibold text-gray-400">
                {part.part} · {part.durationLabel}
              </p>
              <ul>
                {part.lessons.map((lesson) => {
                  const isActive = lesson.id === active.id;
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        onClick={() => setActiveId(lesson.id)}
                        className={`w-full text-left px-4 py-2.5 border-l-2 transition-colors ${
                          isActive
                            ? "border-black bg-gray-50"
                            : "border-transparent hover:bg-gray-50"
                        }`}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="text-sm text-black leading-snug">{lesson.title}</span>
                          <span className="font-mono text-[11px] text-gray-400 tabular-nums shrink-0">
                            {lesson.startLabel}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </div>
  );
}

function LessonStage({ lesson }: { lesson: MasterclassLesson }) {
  const hasVideo = Boolean(MASTERCLASS.youtubeId);

  return (
    <div>
      {hasVideo ? (
        <div className="aspect-video w-full bg-black border border-gray-200 mb-6">
          <iframe
            title={`${lesson.title}. ${MASTERCLASS.name}`}
            src={youtubeSrc(MASTERCLASS.youtubeId, lesson.startSeconds)}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="border border-gray-200 bg-black text-white px-6 py-10 mb-6">
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/50 mb-2">Lecture desk</p>
          <p className="font-heading text-2xl sm:text-3xl leading-tight mb-3">{lesson.title}</p>
          <p className="text-sm text-white/70 max-w-xl">
            Written chapter now. Timestamp {lesson.startLabel} on the recorded lecture when it is published. Runtime
            for this section: {lesson.durationLabel}.
          </p>
        </div>
      )}

      <p className="text-[10px] uppercase tracking-[0.16em] font-semibold text-gray-500 mb-2">
        {lesson.startLabel} · {lesson.durationLabel}
      </p>
      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-black mb-3">{lesson.title}</h2>
      <p className="text-sm text-gray-600 mb-6">{lesson.summary}</p>
      <div className="space-y-4">
        {lesson.teaching.map((paragraph) => (
          <p key={paragraph} className="text-base text-gray-800 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
