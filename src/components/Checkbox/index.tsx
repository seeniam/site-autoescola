import React from "react";
import { CheckboxProps } from "./CheckboxProps.types";
import Link from "next/link";

interface CheckboxWithCourseProps extends CheckboxProps {
  courseName: string;
}

export const Checkbox = ({
  onChange,
  checked,
  courseName,
}: CheckboxWithCourseProps) => {
  return (
    <div className="flex items-center gap-1 text-justify">
      <input
        className="accent-secondary"
        onChange={onChange}
        checked={checked}
        id="termos"
        type="checkbox"
        required
      />
      <label htmlFor="termos" className="text-justify text-sm">
        {`Ao se inscrever no curso `}
        <strong>{courseName}</strong>
        {` você reconhece que a CNH Digital depende da aprovação no DETRAN e aceita os `}
        <Link target="_blank" href="/termos-de-uso" className="text-blue-800">
          {" "}
          Termos de Uso
        </Link>
        ,
        <Link
          target="_blank"
          href="/aviso-de-privacidade"
          className="text-blue-800"
        >
          {" "}
          a Política de Privacidade
        </Link>
        ,
        <Link
          target="_blank"
          href="/politica-de-seguranca-da-informacao"
          className="text-blue-800"
        >
          {" "}
          e a Política de Segurança da Informação{" "}
        </Link>
      </label>
    </div>
  );
};
