"use client";

import { useEffect, useRef } from "react";

interface Props {
  acsUrl: string;
  creqPayload: string;
}

export default function ThreeDSChallenge({ acsUrl, creqPayload }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const form = document.createElement("form");
    form.method = "POST";
    form.action = acsUrl;
    form.target = "threeDSChallengeIframe";

    const input = document.createElement("input");
    input.type = "hidden";
    input.name = "creq";
    input.value = creqPayload;

    form.appendChild(input);
    document.body.appendChild(form);

    form.submit();
  }, [acsUrl, creqPayload]);

  return (
    <iframe
      ref={iframeRef}
      name="threeDSChallengeIframe"
      style={{ width: "100%", height: "600px", border: "none" }}
    />
  );
}
