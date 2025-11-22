import React from "react";
import { CaretDoubleLeft, CaretDoubleUp } from "phosphor-react";
import { motion } from "framer-motion";
import { currencyFormater } from "@/utils/currencyFormater";

import { CursosDocumentDataCursosItem, Simplify } from "prismicio-types";
import { Button } from "../Button/Button";

interface IProps {
  onClickButton: () => void;
  course: Simplify<CursosDocumentDataCursosItem>;
}

export const SpotlightPriceCta = ({ onClickButton, course }: IProps) => {
  return (
    <motion.div
      className="fixed bottom-4 right-4 left-4 md:left-auto z-50 bg-fundo-cta-flutuante text-texto-cta-flutuante p-4 rounded-lg shadow-lg md:w-max"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.5 }}
    >
      <div className="">
        <strong className="block max-w-md text-xs">{course?.nome}</strong>
        <p>
          <small>
            De{" "}
            <b className="line-through text-destaque-cta-fundo-cta-flutuante">
              {" "}
              {currencyFormater((course?.price || 1) * 1.7)}
            </b>
          </small>
          <br />
          por apenas{" "}
          <b className="text-destaque-cta-flutuante text-xl">
            {" "}
            {currencyFormater(course?.price || 1)}
          </b>
        </p>
      </div>

      <Button
        padding="8px"
        className="mt-3"
        text="Matricule-se"
        onClick={() => onClickButton()}
      />
    </motion.div>
  );
};
