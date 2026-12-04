"use client";

import { useState } from "react";
import {
  Calendar,
  Check,
  CloudRain,
  CloudSun,
  Droplets,
  Lightbulb,
  MapPin,
  Sparkles,
  SprayCan,
  Sun,
  Wind,
} from "lucide-react";
import {
  AGENDA_OPTIONS,
  computeSimulation,
  ROOM_OPTIONS,
  WEATHER_OPTIONS,
  type AgendaOption,
  type RoomOption,
  type WeatherOption,
} from "@/data/scentara";
import { AromaChip } from "./AromaChip";
import { RevealOnScroll } from "./RevealOnScroll";

export function SimulationSection() {
  const [weatherId, setWeatherId] = useState<WeatherOption["id"]>("cerah");
  const [roomId, setRoomId] = useState<RoomOption["id"]>("ac");
  const [agendaId, setAgendaId] = useState<AgendaOption["id"]>("kuliah");

  const activeWeather =
    WEATHER_OPTIONS.find((w) => w.id === weatherId) ?? WEATHER_OPTIONS[0];
  const activeRoom =
    ROOM_OPTIONS.find((r) => r.id === roomId) ?? ROOM_OPTIONS[0];
  const activeAgenda =
    AGENDA_OPTIONS.find((a) => a.id === agendaId) ?? AGENDA_OPTIONS[0];
  const result = computeSimulation(weatherId, roomId, agendaId);

  return (
    <section id="simulasi" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll className="max-w-[700px]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DBF2F1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[#287778] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#359FA0]" />
            Simulasi Alur Interaktif
          </span>
          <h2 className="mt-4 text-[30px] leading-[1.2] font-extrabold text-[#133838] md:text-[40px]">
            Coba cara Scentara memilihkan parfummu dalam hitungan detik.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] font-medium text-[#4A6A69]">
            Pilih kondisi cuaca Depok/Jakarta, konteks ruangan, dan agenda hari ini untuk
            melihat perubahan rekomendasi parfum, meter SPL, narasi aroma, serta takaran
            semprotnya.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Controls Panel */}
          <RevealOnScroll delayMs={50} className="flex lg:col-span-5">
            <div className="flex h-full w-full flex-col justify-between gap-6 rounded-[24px] border border-[#D3E8E7] bg-[#F3FBFA] p-5 shadow-scentara-card sm:p-6">
              <div className="space-y-6">
                {/* Step 1: Cuaca Lokal */}
              <div>
                <div className="text-[13px] font-bold text-[#133838]">
                  1. Kondisi Cuaca Lokal Depok / Jakarta
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {WEATHER_OPTIONS.map((w) => {
                    const selected = w.id === weatherId;
                    const WeatherIcon =
                      w.id === "terik" ? Sun : w.id === "hujan" ? CloudRain : CloudSun;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setWeatherId(w.id)}
                        className={`rounded-[18px] p-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          selected
                            ? "border-2 border-[#359FA0] bg-[#DBF2F1] shadow-scentara-sm"
                            : "border border-[#D3E8E7] bg-white shadow-scentara-sm hover:bg-[#EBF5F6]"
                        }`}
                      >
                        <WeatherIcon
                          className={`h-4 w-4 ${
                            selected ? "text-[#287778]" : "text-[#4A6A69]"
                          }`}
                        />
                        <div className="mt-1.5 text-[16px] font-extrabold text-[#133838]">
                          {w.temp}
                        </div>
                        <div className="text-[11px] leading-tight font-semibold text-[#4A6A69]">
                          {w.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Konteks Ruangan */}
              <div>
                <div className="text-[13px] font-bold text-[#133838]">
                  2. Konteks Ruangan Aktivitas
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {ROOM_OPTIONS.map((room) => {
                    const selected = room.id === roomId;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setRoomId(room.id)}
                        className={`flex w-full items-center justify-between rounded-[18px] px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          selected
                            ? "border-2 border-[#359FA0] bg-[#DBF2F1]"
                            : "border border-[#D3E8E7] bg-white shadow-scentara-sm hover:bg-[#EBF5F6]"
                        }`}
                      >
                        <div>
                          <div className="text-[14px] font-bold text-[#133838]">
                            {room.label}
                          </div>
                          <div className="text-[12px] text-[#4A6A69]">{room.subtitle}</div>
                        </div>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                            selected
                              ? "border-[#359FA0] bg-[#359FA0] text-white"
                              : "border-[#9FB8B7] bg-white"
                          }`}
                        >
                          {selected && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Agenda Harian */}
              <div>
                <div className="text-[13px] font-bold text-[#133838]">
                  3. Agenda Mahasiswa Hari Ini
                </div>
                <div className="mt-2.5 space-y-2.5">
                  {AGENDA_OPTIONS.map((agenda) => {
                    const selected = agenda.id === agendaId;
                    return (
                      <button
                        key={agenda.id}
                        type="button"
                        onClick={() => setAgendaId(agenda.id)}
                        className={`flex w-full items-center justify-between rounded-[18px] px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          selected
                            ? "border-2 border-[#359FA0] bg-[#DBF2F1]"
                            : "border border-[#D3E8E7] bg-white shadow-scentara-sm hover:bg-[#EBF5F6]"
                        }`}
                      >
                        <div>
                          <div className="text-[14px] font-bold text-[#133838]">
                            {agenda.label}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-[#4A6A69]">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3 w-3" /> {agenda.timeRange}
                            </span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {agenda.location}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                            selected
                              ? "border-[#359FA0] bg-[#359FA0] text-white"
                              : "border-[#9FB8B7] bg-white"
                          }`}
                        >
                          {selected && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              </div>

              {/* Active Scenario Summary Strip so left & right panels stay balanced and aligned */}
              <div className="rounded-[18px] border border-[#D3E8E7] bg-white px-4 py-3">
                <div className="text-[11px] font-bold tracking-[0.06em] text-[#359FA0] uppercase">
                  Skenario Aktif Dipilih
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#133838]">
                  <span className="rounded-full bg-[#DBF2F1] px-2.5 py-0.5 text-[#287778]">
                    {activeWeather.temp} · {activeWeather.label}
                  </span>
                  <span className="rounded-full bg-[#EBF5F6] px-2.5 py-0.5 text-[#287778]">
                    {activeRoom.label}
                  </span>
                  <span className="rounded-full bg-[#FBF0C8] px-2.5 py-0.5 text-[#7A5B0A]">
                    {activeAgenda.label}
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Live Output Panel */}
          <RevealOnScroll delayMs={120} className="flex flex-col justify-between gap-5 lg:col-span-7">
            {/* Hero Recommendation Result Card */}
            <div className="group relative overflow-hidden rounded-[28px] bg-scentara-feature-dark p-6 text-white shadow-scentara-card-hover md:p-7">
              <div
                aria-hidden="true"
                className="animate-float-slow pointer-events-none absolute -top-16 -right-12 h-56 w-56 rounded-full bg-white/10"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#F3FBFA] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Rekomendasi Pasti Hari Ini
                </span>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#DBF2F1]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                    {activeWeather.temp} · {activeWeather.condition}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                    <Droplets className="h-3 w-3" /> {activeWeather.humidity}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                    <Wind className="h-3 w-3" /> {activeWeather.wind}
                  </span>
                </div>
              </div>

              <div className="relative mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div
                  className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[22px] p-2.5 shadow-scentara-base transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: result.thumbBg }}
                >
                  <img
                    src={result.thumb}
                    alt={result.perfumeName}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-[12px] font-semibold text-[#DBF2F1]">
                    {result.brand} · {result.ownership}
                  </div>
                  <h3 className="mt-1 text-[24px] leading-tight font-extrabold text-white md:text-[28px]">
                    {result.perfumeName}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#287778]">
                      {result.concentration}
                    </span>
                    {result.chips.map((c) => (
                      <AromaChip key={c} category={c} />
                    ))}
                  </div>
                </div>
              </div>

              {result.transitionNote && (
                <div className="relative mt-4 rounded-[14px] bg-white/15 px-4 py-2.5 text-[12px] font-semibold text-[#F3FBFA]">
                  Jadwal Transisi: {result.transitionNote}
                </div>
              )}

              {/* Narrative Description & Reasoning */}
              <div className="relative mt-5 rounded-[20px] bg-white p-4 text-[#133838]">
                <div className="text-[11px] font-bold tracking-[0.06em] text-[#359FA0] uppercase">
                  Narasi Suasana Aroma
                </div>
                <p className="mt-1 text-[14px] leading-[1.55] font-semibold text-[#133838]">
                  &ldquo;{result.narrative}&rdquo;
                </p>
                <p className="mt-2 text-[12px] leading-[1.55] text-[#4A6A69]">
                  <strong className="text-[#287778]">
                    Mengapa cocok untuk {activeAgenda.label}:
                  </strong>{" "}
                  {result.reason}
                </p>
              </div>
            </div>

            {/* Bottom Row: Dosage & Placement + SPL Meters */}
            <div className="grid flex-1 gap-5 md:grid-cols-2">
              <div className="flex h-full flex-col justify-between gap-4 rounded-[20px] border border-[#D3E8E7] bg-[#F3FBFA] p-5 shadow-scentara-card-hover hover:border-[#8AD6D1]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#133838]">
                      <SprayCan className="h-4 w-4 text-[#359FA0]" />
                      Takaran &amp; Titik Semprot
                    </span>
                    <span className="rounded-full bg-[#DBF2F1] px-3 py-1 text-[12px] font-extrabold text-[#287778]">
                      {result.sprays}
                    </span>
                  </div>
                  <div className="mt-1 text-[12px] text-[#4A6A69]">
                    Estimasi ketahanan:{" "}
                    <strong className="text-[#133838]">{result.duration}</strong>
                  </div>

                  <div className="mt-3.5 space-y-2">
                    {result.placementPoints.map((pt, idx) => (
                      <div
                        key={pt.spot}
                        className="flex items-center justify-between rounded-[14px] bg-white px-3 py-2 text-[12px] transition-transform duration-200 hover:translate-x-1"
                      >
                        <span className="flex items-center gap-2 font-bold text-[#133838]">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E07A6B] text-[10px] font-bold text-white">
                            {idx + 1}
                          </span>
                          {pt.spot}
                        </span>
                        <span className="font-semibold text-[#C4574A]">{pt.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[14px] bg-[#DBF2F1]/75 px-3 py-2 text-[11px] font-semibold text-[#287778]">
                  Jarak ideal 15–20 cm · Hemat cairan hingga 30–40%
                </div>
              </div>

              <div className="flex h-full flex-col justify-between gap-4 rounded-[20px] border border-[#D3E8E7] bg-white p-5 shadow-scentara-card-hover hover:border-[#8AD6D1]">
                <div className="space-y-3">
                  <div className="text-[14px] font-bold text-[#133838]">
                    Penyesuaian SPL &amp; Notes Utama
                  </div>
                  {[
                    { name: "Sillage", ...result.sillage },
                    { name: "Projection", ...result.projection },
                    { name: "Longevity", ...result.longevity },
                  ].map((meter) => (
                    <div key={meter.name}>
                      <div className="flex justify-between text-[12px]">
                        <span className="font-semibold text-[#4A6A69]">{meter.name}</span>
                        <span className="font-extrabold" style={{ color: meter.color }}>
                          {meter.label}
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-[4px] bg-[#DBF2F1]">
                        <div
                          className="h-2 rounded-[4px] transition-all duration-500 ease-out"
                          style={{ width: `${meter.pct}%`, backgroundColor: meter.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 rounded-[14px] bg-[#F3FBFA] p-3 text-[11px] leading-[1.45] text-[#4A6A69]">
                  <div>
                    <strong className="text-[#133838]">Top:</strong>{" "}
                    {result.notes.top.join(", ")}
                  </div>
                  <div>
                    <strong className="text-[#133838]">Middle:</strong>{" "}
                    {result.notes.middle.join(", ")}
                  </div>
                  <div>
                    <strong className="text-[#133838]">Base:</strong>{" "}
                    {result.notes.base.join(", ")}
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width Usage Tip Banner */}
            <div className="flex items-start gap-3 rounded-[20px] bg-[#FBF0C8] p-4 shadow-scentara-sm">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#E3A93A] text-white">
                <Lightbulb className="h-4 w-4" />
              </span>
              <p className="text-[12.5px] leading-[1.55] font-medium text-[#5B4608]">
                <strong className="text-[#7A5B0A]">Saran Pemakaian:</strong>{" "}
                {result.tip}
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
