"use client";

import { useState } from "react";
import { IconCheck, IconClose, IconDownload, IconQuiz } from "@/components/icons";
import { renderExpeditionPassportDataUrl } from "@/lib/passport-card";
import type { Mountain } from "@/lib/types";

interface SummitQuizProps {
  mountain: Mountain;
}

export function SummitQuiz({ mountain }: SummitQuizProps) {
  const questions = mountain.quizzes;
  const [step, setStep] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [explorerName, setExplorerName] = useState("");
  const [passportUrl, setPassportUrl] = useState<string>("");

  if (questions.length === 0) {
    return (
      <section
        id="kuis-puncak"
        aria-labelledby="judul-kuis-kosong"
        className="rounded-[28px] border border-outline-variant bg-surface-container p-6 sm:p-8"
      >
        <h2 id="judul-kuis-kosong" className="font-display text-3xl text-on-surface">
          Kuis Ekspedisi Belum Tersedia
        </h2>
        <p className="mt-2 text-sm text-on-surface-variant">
          Soal untuk {mountain.name} belum ditambahkan. Pengelola dapat menambahkan pertanyaan melalui halaman Admin CMS.
        </p>
      </section>
    );
  }

  const currentQuestion = questions[step];
  const answered = selectedIndex !== null;
  const isCorrect = answered && selectedIndex === currentQuestion.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (answered) return;
    setSelectedIndex(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 < questions.length) {
      setStep((prev) => prev + 1);
      setSelectedIndex(null);
    } else {
      const finalScore = score;
      setFinished(true);
      const url = renderExpeditionPassportDataUrl({
        mountain,
        score: finalScore,
        total: questions.length,
        explorerName,
      });
      setPassportUrl(url);
    }
  };

  const handleRefreshPassport = (nextName: string) => {
    setExplorerName(nextName);
    if (finished) {
      setPassportUrl(
        renderExpeditionPassportDataUrl({
          mountain,
          score,
          total: questions.length,
          explorerName: nextName,
        })
      );
    }
  };

  const handleDownload = () => {
    const dataUrl =
      passportUrl ||
      renderExpeditionPassportDataUrl({
        mountain,
        score,
        total: questions.length,
        explorerName,
      });
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `paspor-${mountain.slug}-atap-nusantara.png`;
    link.click();
  };

  const handleRestart = () => {
    setStep(0);
    setSelectedIndex(null);
    setScore(0);
    setFinished(false);
    setPassportUrl("");
  };

  return (
    <section
      id="kuis-puncak"
      aria-labelledby="judul-kuis-puncak"
      className="rounded-[28px] border border-outline-variant bg-surface-container p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
            <IconQuiz size={20} />
          </span>
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
              Uji Pemahaman Puncak
            </p>
            <h2
              id="judul-kuis-puncak"
              className="font-display text-3xl leading-tight text-on-surface"
            >
              Kuis {mountain.name}
            </h2>
          </div>
        </div>

        {!finished ? (
          <span className="rounded-full bg-surface-high px-3.5 py-1.5 font-mono-tabular text-xs font-medium text-on-surface">
            Soal {step + 1} dari {questions.length}
          </span>
        ) : null}
      </div>

      {!finished ? (
        <div className="mt-6">
          <p className="text-base font-medium leading-relaxed text-on-surface sm:text-lg">
            {currentQuestion.question}
          </p>

          <div
            role="radiogroup"
            aria-label={`Pilihan jawaban soal ${step + 1}`}
            className="mt-5 grid gap-3"
          >
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedIndex === idx;
              const isOptionCorrect = idx === currentQuestion.correctIndex;

              let tileClass =
                "border-outline-variant bg-surface-low text-on-surface";
              let statusLabel = "";

              if (answered) {
                if (isOptionCorrect) {
                  tileClass = "border-transparent font-medium";
                  statusLabel = "Benar";
                } else if (isSelected) {
                  tileClass = "border-transparent font-medium";
                  statusLabel = "Kurang tepat";
                }
              }

              const statusStyle =
                answered && isOptionCorrect
                  ? {
                      backgroundColor: "var(--md-moss-bg)",
                      color: "var(--md-moss-fg)",
                    }
                  : answered && isSelected && !isOptionCorrect
                    ? {
                        backgroundColor: "var(--md-caldera-bg)",
                        color: "var(--md-caldera-fg)",
                      }
                    : undefined;

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  style={statusStyle}
                  className={`m3-interactive flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm sm:text-base ${tileClass}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current/30 font-mono-tabular text-xs font-semibold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </span>

                  {statusLabel ? (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold">
                      {isOptionCorrect ? (
                        <IconCheck size={16} />
                      ) : (
                        <IconClose size={16} />
                      )}
                      <span>{statusLabel}</span>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {answered ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 rounded-2xl border border-outline-variant bg-surface-low p-4"
            >
              <p className="text-sm font-semibold text-on-surface">
                {isCorrect
                  ? "Jawaban tepat."
                  : "Jawaban belum tepat. Perhatikan ringkasan berikut:"}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                {currentQuestion.explanation}
              </p>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="m3-interactive inline-flex min-h-[46px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
                >
                  {step + 1 < questions.length
                    ? "Lanjut ke Soal Berikutnya"
                    : "Lihat Paspor Ekspedisi"}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
                Hasil Ekspedisi
              </p>
              <p className="mt-1 font-display text-5xl text-on-surface">
                {score} / {questions.length}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                {score === questions.length
                  ? `Seluruh pertanyaan tentang ${mountain.name} terjawab benar. Paspor pendakian Anda siap diunduh.`
                  : `Anda menyelesaikan ekspedisi ${mountain.name}. Cetak paspor pendakian atau ulangi kuis untuk menyempurnakan skor.`}
              </p>

              <div className="mt-5">
                <label
                  htmlFor={`nama-paspor-${mountain.slug}`}
                  className="block text-xs font-medium text-on-surface-variant"
                >
                  Nama pada Paspor Ekspedisi (opsional)
                </label>
                <input
                  id={`nama-paspor-${mountain.slug}`}
                  type="text"
                  value={explorerName}
                  onChange={(e) => handleRefreshPassport(e.target.value)}
                  placeholder="Nama Anda"
                  maxLength={32}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface placeholder:text-on-surface-variant/70"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleDownload}
                className="m3-interactive inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"
              >
                <IconDownload size={18} />
                <span>Unduh Paspor (PNG)</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="m3-interactive inline-flex min-h-[48px] items-center rounded-full border border-outline-variant bg-surface-high px-5 text-sm font-medium text-on-surface"
              >
                Ulangi Kuis
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            {passportUrl ? (
              <div className="w-full max-w-[300px] overflow-hidden rounded-3xl border border-outline-variant bg-surface-low">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={passportUrl}
                  alt={`Pratinjau Paspor Ekspedisi ${mountain.name} dengan skor ${score} dari ${questions.length}`}
                  width={1080}
                  height={1350}
                  className="h-auto w-full block"
                />
              </div>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
