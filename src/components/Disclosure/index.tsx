import React, { Component, useState } from "react";
import { Button } from "../Button/Button";
import { PrismicRichText } from "@prismicio/react";
import { RichTextField } from "@prismicio/types";
import { Heading } from "../Heading/Heading";

interface DisclosureProps {
  title: string;
  content: RichTextField;
}

const richTextComponents = {
  heading1: ({ children }: any) => (
    <Heading
      as="h2"
      size="3xl"
      className="mb-10 mt-12 text-center first:mt-0 last:mb-0"
    >
      {children}
    </Heading>
  ),
  heading2: ({ children }: any) => (
    <Heading as="h3" size="2xl" className="mb-3 last:mb-0">
      {children}
    </Heading>
  ),
  heading3: ({ children }: any) => (
    <Heading as="h4" size="xl" className="mb-3 last:mb-0">
      {children}
    </Heading>
  ),
  paragraph: ({ children }: any) => (
    <p className="mb-4 last:mb-0">{children}</p>
  ),
  list: ({ children }: any) => <ul className="mb-4 last:mb-0">{children}</ul>,
  listItem: ({ children }: any) => (
    <li className="mb-2 last:mb-0 list-disc">{children}</li>
  ),
  // ...adicione outros componentes se necessário
};

export function Disclosure({ title, content }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="">
      <Button
        className="mb-5"
        onClick={toggleOpen}
        text={title}
        variant="secondary"
      />

      {isOpen && (
        <PrismicRichText components={richTextComponents} field={content} />
      )}
    </div>
  );
}

export default Disclosure;
