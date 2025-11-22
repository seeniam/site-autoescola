import { CaretDown, CaretUp } from "phosphor-react";
import React, { useState } from "react";

interface DisclosureProps {
  title: string;
  content: string;
}

export function Faq({ title, content }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b border-gray-200 pb-3">
      <button
        onClick={toggleOpen}
        data-open={isOpen}
        className="w-full data-[open=true]:text-primary text-left py-3  gap-5 flex items-center justify-between"
      >
        {title}

        {isOpen ? (
          <CaretUp size={20} weight="light" />
        ) : (
          <CaretDown size={20} weight="light" />
        )}
      </button>

      {isOpen && (
        <div
          style={{ marginTop: "10px" }}
          dangerouslySetInnerHTML={{ __html: content }} // Renderização do HTML
        />
      )}
    </div>
  );
}

export default Faq;
