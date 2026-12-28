"use client";

import React, { useEffect, useRef, useState } from "react";

type DeviceMode = "desktop" | "phone" | "laptop";

const PHONE_BASE = { width: 390, height: 844 };
const LAPTOP_BASE = { width: 1280, height: 800 };

export default function DevicePreviewWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mode, setMode] = useState<DeviceMode>("desktop");
  const [isIframePreview, setIsIframePreview] = useState(false);
  const [iframeSrc, setIframeSrc] = useState("");
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const inFrame = params.get("previewFrame") === "1";
    setIsIframePreview(inFrame);

    if (!inFrame) {
      const url = new URL(window.location.href);
      url.searchParams.set("previewFrame", "1");
      setIframeSrc(url.toString());
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const barHeight = isIframePreview ? "0px" : "48px";
    document.documentElement.style.setProperty("--preview-bar-h", barHeight);
    return () => {
      document.documentElement.style.setProperty("--preview-bar-h", "0px");
    };
  }, [isIframePreview]);

  useEffect(() => {
    if (mode === "desktop" || isIframePreview) {
      setScale(1);
      return;
    }

    const updateScale = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const base = mode === "phone" ? PHONE_BASE : LAPTOP_BASE;
      const availableWidth = Math.max(stage.clientWidth - 48, 260);
      const availableHeight = Math.max(stage.clientHeight - 64, 320);
      const nextScale = Math.min(
        1,
        availableWidth / base.width,
        availableHeight / base.height
      );
      setScale(Number(nextScale.toFixed(4)));
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    const observer =
      typeof ResizeObserver !== "undefined" && stageRef.current
        ? new ResizeObserver(updateScale)
        : null;
    if (observer && stageRef.current) {
      observer.observe(stageRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateScale);
      observer?.disconnect();
    };
  }, [mode, isIframePreview]);

  if (isIframePreview) {
    return <div className="min-h-screen w-full bg-[#0b0708]">{children}</div>;
  }

  const activeBase = mode === "phone" ? PHONE_BASE : LAPTOP_BASE;

  return (
    <div className="min-h-screen w-full bg-[#0b0708] flex flex-col">
      {/* Top Preview Bar (h-12 = 48px) */}
      <div className="fixed top-0 left-0 right-0 h-12 z-50 bg-[#120c0e]/95 backdrop-blur-md border-b border-white/10 text-white px-4 md:px-6 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0" />
          <span className="truncate text-white/85">
            Preview by{" "}
            <a
              href="https://web-nestle-xv9n.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-300 font-semibold underline underline-offset-4 hover:text-white"
            >
              web_nestle_studio
            </a>
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setMode("desktop")}
            className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
              mode === "desktop"
                ? "bg-white text-[#0b0708] border-white font-semibold"
                : "bg-transparent text-white/80 border-white/15 hover:border-white/40 hover:text-white"
            }`}
          >
            Desktop
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("laptop");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
              mode === "laptop"
                ? "bg-white text-[#0b0708] border-white font-semibold"
                : "bg-transparent text-white/80 border-white/15 hover:border-white/40 hover:text-white"
            }`}
          >
            Laptop
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("phone");
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
              mode === "phone"
                ? "bg-white text-[#0b0708] border-white font-semibold"
                : "bg-transparent text-white/80 border-white/15 hover:border-white/40 hover:text-white"
            }`}
          >
            Phone
          </button>
        </div>
      </div>

      {/* Main Content Area pushed below the 48px bar */}
      <div className="pt-12 flex-1 flex flex-col">
        {mode === "desktop" ? (
          <div className="flex-1 w-full">{children}</div>
        ) : (
          <div
            ref={stageRef}
            className="flex-1 w-full bg-[radial-gradient(circle_at_top,#211317_0%,#0b0708_75%)] flex items-center justify-center p-6 overflow-auto"
          >
            <div
              style={{
                width: activeBase.width * scale,
                height: activeBase.height * scale,
              }}
              className="relative flex items-center justify-center shrink-0"
            >
              <div
                style={{
                  width: activeBase.width,
                  height: activeBase.height,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
                className={`overflow-hidden bg-[#0b0708] border border-white/20 shadow-2xl ${
                  mode === "phone"
                    ? "rounded-[42px] ring-4 ring-white/10"
                    : "rounded-2xl ring-4 ring-white/10"
                }`}
              >
                {iframeSrc && (
                  <iframe
                    src={iframeSrc}
                    title={`${mode} preview`}
                    className="w-full h-full border-0"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
