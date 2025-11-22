import React, { useRef, useEffect } from "react";

interface IframeRendererProps {
  htmlContent: string;
}

export const IframeRenderer: React.FC<IframeRendererProps> = ({
  htmlContent,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current) {
      const iframeDoc =
        iframeRef.current.contentDocument ||
        iframeRef.current.contentWindow?.document;

      if (iframeDoc) {
        iframeDoc.open();
        iframeDoc.write(htmlContent);
        iframeDoc.close();
      }
    }
  }, [htmlContent]);

  return (
    <iframe
      ref={iframeRef}
      style={{ width: "100%", height: "600px", border: "1px solid #ccc" }}
      title="Dynamic Content"
    />
  );
};
