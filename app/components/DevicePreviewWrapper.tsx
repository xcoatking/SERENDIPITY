"use client";

import { useEffect, useRef, useState } from "react";

type PreviewMode = "none" | "phone" | "laptop";

const PHONE_BASE = { width: 390, height: 844 };
const LAPTOP_BASE = { width: 1280, height: 720 };
const PREVIEW_BAR_PX = 44;

function buildPreviewUrl(): string {
  try {
    const url = new URL(window.location.href);
    url.hash = "";
    url.searchParams.set("previewFrame", "1");
    return url.toString();
  } catch {
    return "/?previewFrame=1";
  }
}

export default function DevicePreviewWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [isInsideIframe, setIsInsideIframe] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [previewMode, setPreviewMode] = useState<PreviewMode>("none");
  const [previewUrl, setPreviewUrl] = useState("");
  const [frameScale, setFrameScale] = useState(1);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    setMounted(true);

    let embedded = false;
    try {
      const params = new URLSearchParams(window.location.search);
      embedded =
        params.get("previewFrame") === "1" || window.self !== window.top;
    } catch {
      embedded = false;
    }

    if (embedded) {
      setIsInsideIframe(true);
      document.documentElement.style.setProperty("--preview-bar-h", "0px");
      document.documentElement.style.paddingTop = "0px";
      return;
    }

    document.documentElement.style.setProperty(
      "--preview-bar-h",
      `${PREVIEW_BAR_PX}px`
    );
    document.documentElement.style.paddingTop = `${PREVIEW_BAR_PX}px`;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const updateDevice = () => {
      setIsMobileDevice(window.innerWidth < 768);
    };

    updateDevice();
    setPreviewUrl(buildPreviewUrl());

    window.addEventListener("resize", updateDevice);
    return () => {
      window.removeEventListener("resize", updateDevice);
      document.documentElement.style.setProperty("--preview-bar-h", "0px");
      document.documentElement.style.paddingTop = "0px";
    };
  }, []);

  useEffect(() => {
    if (previewMode === "none") return;

    const computeScale = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const base = previewMode === "phone" ? PHONE_BASE : LAPTOP_BASE;

      const allowanceX = previewMode === "phone" ? 24 : 32;
      const allowanceY = previewMode === "phone" ? 36 : 56;

      const availW = Math.max(240, rect.width - allowanceX);
      const availH = Math.max(320, rect.height - allowanceY);

      const scale = Math.min(availW / base.width, availH / base.height);
      const clamped = Math.max(0.2, Math.min(1.5, scale));
      setFrameScale(Number(clamped.toFixed(4)));
    };

    computeScale();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && stageRef.current) {
      observer = new ResizeObserver(computeScale);
      observer.observe(stageRef.current);
    }

    window.addEventListener("resize", computeScale);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", computeScale);
    };
  }, [previewMode]);

  useEffect(() => {
    if (previewMode === "none") return;

    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => {
      try {
        iframeRef.current?.contentWindow?.scrollTo(0, 0);
      } catch {
        // Ignore frame scroll restrictions
      }
    }, 50);

    return () => window.clearTimeout(timer);
  }, [previewMode, previewUrl]);

  if (!mounted || isInsideIframe) {
    return <div className="min-h-dvh w-full">{children}</div>;
  }

  const handleTogglePreview = () => {
    if (previewMode === "none") {
      setPreviewUrl(buildPreviewUrl());
      setPreviewMode(isMobileDevice ? "laptop" : "phone");
    } else {
      setPreviewMode("none");
    }
  };

  const phoneScaledW = Math.round(PHONE_BASE.width * frameScale);
  const phoneScaledH = Math.round(PHONE_BASE.height * frameScale);
  const laptopScaledW = Math.round(LAPTOP_BASE.width * frameScale);
  const laptopScaledH = Math.round(LAPTOP_BASE.height * frameScale);

  return (
    <div className="min-h-[calc(100dvh-44px)] flex flex-col bg-[#140304]">
      {/* Always-pinned Top Demo Bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: `${PREVIEW_BAR_PX}px`,
          zIndex: 2147483647,
        }}
        className="bg-[#240607] border-b border-[#D4AF37]/50 px-4 flex items-center justify-between text-[#FAF4E8] text-xs shadow-md"
      >
        <div className="flex items-center gap-2 truncate">
          <span className="inline-block w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
          <span className="font-semibold tracking-[1.5px] uppercase text-[10px] sm:text-xs truncate">
            Demo by{" "}
            <a
              href="https://web-nestle-xv9n.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] hover:underline"
            >
              web_nestle_studio
            </a>
          </span>
        </div>

        <button
          type="button"
          onClick={handleTogglePreview}
          className="shrink-0 bg-[#FAF4E8] text-[#560D0E] hover:bg-[#D4AF37] border border-[#D4AF37] px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[1.5px] cursor-pointer shadow-sm"
        >
          {previewMode === "none"
            ? isMobileDevice
              ? "Preview on Laptop"
              : "Preview on Phone"
            : "Exit Preview"}
        </button>
      </div>

      {/* Normal Website */}
      {previewMode === "none" && <div className="flex-1">{children}</div>}

      {/* Direct Device Frame Stage */}
      {previewMode !== "none" && (
        <div
          ref={stageRef}
          style={{ top: `${PREVIEW_BAR_PX}px`, zIndex: 2147483640 }}
          className="fixed left-0 right-0 bottom-0 bg-[radial-gradient(circle_at_top,#2c080b_0%,#120203_75%)] flex items-center justify-center px-2 py-2 overflow-hidden"
        >
          {previewMode === "phone" ? (
            <div className="relative rounded-[34px] p-[5px] bg-gradient-to-b from-[#D4AF37]/80 via-[#2a2a2e] to-[#D4AF37]/50 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
              <div className="relative rounded-[30px] bg-[#0b0b0d] p-[3px] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-20 h-[14px] w-[68px] rounded-full bg-[#0b0b0d] border border-white/10 flex items-center justify-end pr-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1e3a5f]" />
                </div>

                <div
                  style={{ width: `${phoneScaledW}px`, height: `${phoneScaledH}px` }}
                  className="relative rounded-[27px] overflow-hidden bg-[#FAF4E8]"
                >
                  <iframe
                    ref={iframeRef}
                    key={`phone-${previewUrl}`}
                    src={previewUrl || "/?previewFrame=1"}
                    title="Phone Preview"
                    scrolling="yes"
                    onLoad={() => {
                      try {
                        iframeRef.current?.contentWindow?.scrollTo(0, 0);
                      } catch {
                        // Ignore
                      }
                    }}
                    style={{
                      width: `${PHONE_BASE.width}px`,
                      height: `${PHONE_BASE.height}px`,
                      transform: `scale(${frameScale})`,
                      transformOrigin: "top left",
                    }}
                    className="border-0 block"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 h-[3px] w-24 rounded-full bg-black/35"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center max-w-full">
              <div className="relative rounded-t-[18px] p-[6px] bg-gradient-to-b from-[#D4AF37]/75 via-[#26262a] to-[#1a1a1d] shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-neutral-600"
                />
                <div
                  style={{ width: `${laptopScaledW}px`, height: `${laptopScaledH}px` }}
                  className="relative rounded-[10px] overflow-hidden bg-[#FAF4E8]"
                >
                  <iframe
                    ref={iframeRef}
                    key={`laptop-${previewUrl}`}
                    src={previewUrl || "/?previewFrame=1"}
                    title="Laptop Preview"
                    scrolling="yes"
                    onLoad={() => {
                      try {
                        iframeRef.current?.contentWindow?.scrollTo(0, 0);
                      } catch {
                        // Ignore
                      }
                    }}
                    style={{
                      width: `${LAPTOP_BASE.width}px`,
                      height: `${LAPTOP_BASE.height}px`,
                      transform: `scale(${frameScale})`,
                      transformOrigin: "top left",
                    }}
                    className="border-0 block"
                  />
                </div>
              </div>

              <div className="w-[104%] h-2.5 rounded-b-xl bg-gradient-to-b from-[#52525b] via-[#27272a] to-[#18181b] border-x border-b border-[#D4AF37]/40 flex items-start justify-center">
                <div className="h-1 w-16 rounded-b bg-black/60" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
