import { IPagarmeError } from "@/@types/IPagarmeError";
import React from "react";

interface IProps {
  errors: IPagarmeError;
}
export const PagarmeErrors = ({ errors }: IProps) => {
  if (!Boolean(errors.message)) return null;

  return (
    <div className="flex md:flex-row flex-col gap-1">
      {"request.card" in errors.errors &&
        errors.errors["request.card"].map((error, index) => (
          <p
            key={index}
            className="bg-red-600 text-sm p-1 rounded-md text-white"
          >
            {error}
          </p>
        ))}
    </div>
  );
};
