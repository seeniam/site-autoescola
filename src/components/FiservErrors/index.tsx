import { IFiservError } from "@/@types/IFiservError";
import React from "react";

interface IProps {
  errors: IFiservError[];
}
export const FiservErrors = ({ errors }: IProps) => {
  if (!Boolean(errors)) return null;

  return (
    <div className="flex md:flex-row flex-col gap-1">
      {errors.map((error, index) => (
        <p key={index} className="bg-red-600 text-sm p-1 rounded-md text-white">
          {error.field} {error.cause}
        </p>
      ))}
    </div>
  );
};
