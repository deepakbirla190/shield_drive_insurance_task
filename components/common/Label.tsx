import React from "react";
import { LabelType } from "../type/LabelType";

function Label({label,htmlFor}: LabelType) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block text-xs font-medium text-black"
    >
     {label}
    </label>
  );
}

export default Label;
