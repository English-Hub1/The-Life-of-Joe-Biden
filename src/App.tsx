/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, Headphones, FileText, Image as ImageIcon, CheckCircle2, Layers } from 'lucide-react';

interface PartSummary {
  part: number;
  title: string;
  words: string;
  coverSrc: string;
  chapters: string[];
}

const AUDIOBOOK_PARTS: PartSummary[] = [
  {
    part: 1,
    title: 'The Life of Joe Biden Audiobook-part 1',
    words: '13,128 words',
    coverSrc: '/src/assets/images/audiobook_part_1_1797591343389.jpg',
    chapters: [
      'Brief CC BY-ND 4.0 & Non-Endorsement Notice',
      'A Note on How This Book Was Written',
      'Preface to the Expanded Edition: Why Scranton Speaks to the World',
      'Part I: Roots in Scranton and the Making of a Senator',
      'Chapter 1: The Boy From Scranton',
      'Chapter 2: The Single Father Senator',
      'Chapter 3: The Senator Who Wanted to Be President',
      'Part II: The Vice Presidency, Loss, and the White House',
      'Chapter 4: The Vice President for Obama (Part 1)',
    ],
  },
  {
    part: 2,
    title: 'The Life of Joe Biden Audiobook-part 2',
    words: '13,462 words',
    coverSrc: '/src/assets/images/audiobook_part_2_1797591342495.jpg',
    chapters: [
      'Chapter 4: The Vice President for Obama (Part 2)',
      'Chapter 5: The Long Goodbye to Beau',
      'Chapter 6: The 2020 Campaign and Beating Trump',
      'Chapter 7: The President at 78',
      'Part III: Character, Service, and the World',
      'Chapter 8: The Lessons of a Lifetime',
    ],
  },
  {
    part: 3,
    title: 'The Life of Joe Biden Audiobook-part 3',
    words: '12,767 words',
    coverSrc: '/src/assets/images/audiobook_part_3_1797591344245.jpg',
    chapters: [
      'Chapter 9: The Senator from Delaware',
      'Chapter 10: The Father and the Train',
      'Chapter 11: The Foreign Policy Man',
      'Part IV: Trials, Faith, and Family',
      'Chapter 12: The Battles He Lost',
      'Chapter 13: Faith and Grief',
      'Chapter 14: The Biden Family Today',
    ],
  },
  {
    part: 4,
    title: 'The Life of Joe Biden Audiobook-part 4',
    words: '13,143 words',
    coverSrc: '/src/assets/images/audiobook_part_4_1797591345224.jpg',
    chapters: [
      'Part V: Pillars of Governance, People, and Purpose',
      'Chapters 15–22: Economy, Courts, Cancer Moonshot, 2024, Climate, White House, Speeches & Women',
      'Part VI: From Scranton to History and Beyond',
      'Chapter 23: Scranton to History',
      'Chapter 24: The Unfinished Promise — A Global Guide to Resilience',
    ],
  },
];

export default function App() {
  const [selectedPart, setSelectedPart] = useState<number>(1);
  const activePart = AUDIOBOOK_PARTS.find((p) => p.part === selectedPart) ?? AUDIOBOOK_PARTS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-white">
                The Life of Joe Biden — Expanded Edition
              </h1>
              <p className="text-sm text-slate-400">By Walusimbi Leon · 53,056 Words · 6 Parts · 24 Chapters</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-1.5">
              <Headphones className="h-4 w-4 text-amber-400" />
              Kokoro TTS: <strong className="text-white">af_heart</strong> (0.85x, 128k)
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-2xl">
              <img
                src="/src/assets/images/marketing_cover_1797591342117.jpg"
                alt="The Life of Joe Biden Expanded Edition Marketing Cover by Walusimbi Leon"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Complete Book &amp; Audiobook Package
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Expanded Edition Manuscript &amp; 4-Part YouTube Audiobook Pipeline
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                Expanded from the original 35,644-word draft to 53,056 words across 6 parts and 24 chapters,
                including complete CC BY-ND 4.0 front and back matter, balanced 4-part Kokoro TTS scripts,
                static 16:9 covers, YouTube metadata, and a ready-to-run GitHub Actions video workflow.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400">
                  <FileText className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Manuscript</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-white">53,056</p>
                <p className="text-xs text-slate-400">manuscript.txt &amp; YouTube/manuscript.txt</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400">
                  <Layers className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Audiobook Split</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-white">4 Parts</p>
                <p className="text-xs text-slate-400">~13,125 words per part, TTS-cleaned</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-amber-400">
                  <ImageIcon className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Cover Assets</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-white">5 Covers</p>
                <p className="text-xs text-slate-400">Marketing cover + 4 static part covers</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
              <h3 className="text-sm font-semibold text-white">Repository Deliverables Ready</h3>
              <ul className="mt-2 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>/manuscript.txt &amp; /Marketing cover.jpg</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>/YouTube/manuscript.txt &amp; 4 part splits</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>/YouTube/Audiobooks/parts (Kokoro-cleaned)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>/YouTube/Audiobooks/Photos (4 part covers)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>/YouTube/YouTube metadata.txt (13 tags/part)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>/.github/workflows/audiobook-video-text-overlay.yml</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white">4-Part Audiobook Breakdown &amp; Static Covers</h3>
              <p className="text-sm text-slate-400">
                Select a part to inspect its static 16:9 YouTube cover and chapter lineup.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {AUDIOBOOK_PARTS.map((item) => (
                <button
                  key={item.part}
                  type="button"
                  onClick={() => setSelectedPart(item.part)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    selectedPart === item.part
                      ? 'bg-amber-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  Part {item.part}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-slate-800">
                <img
                  src={activePart.coverSrc}
                  alt={activePart.title}
                  referrerPolicy="no-referrer"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {activePart.words} · Kokoro af_heart · 0.85x
                </p>
                <h4 className="mt-1 text-xl font-bold text-white">{activePart.title}</h4>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {activePart.chapters.map((chap) => (
                    <li key={chap} className="border-l-2 border-amber-500/50 pl-3">
                      {chap}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-slate-400">
                Cleaned script: YouTube/Audiobooks/parts/{activePart.title}.txt
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
