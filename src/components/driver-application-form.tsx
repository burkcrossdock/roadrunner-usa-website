"use client";

import Script from "next/script";

declare global {
  interface Window {
    jotformEmbedHandler: (selector: string, origin: string) => void;
  }
}

const formId = "263400300384040";

export function DriverApplicationForm() {
  return (
    <>
      <iframe
        id={`JotFormIFrame-${formId}`}
        title="Roadrunner Driver Application"
        src={`https://form.jotform.com/${formId}`}
        allow="geolocation; microphone; camera; fullscreen"
        className="min-h-[1200px] w-full border-0"
      />
      <Script
        src="https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js"
        strategy="afterInteractive"
        onLoad={() => {
          window.jotformEmbedHandler(
            `iframe[id='JotFormIFrame-${formId}']`,
            "https://form.jotform.com/",
          );
        }}
      />
    </>
  );
}
