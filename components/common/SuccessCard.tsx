import React from "react";
import { SubmitState } from "../type/FormType";

function SuccessCard({setSubmitState}: { setSubmitState: (state: SubmitState) => void }) {
  return (
    <div
      className="h-fit rounded-2xl bg-white p-8 text-center shadow-lg"
      role="status"
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-guard/10">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 text-guard"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h3 className="font-display text-xl font-semibold text-ink">
        Quote request received
      </h3>
      <p className="mt-2 text-sm text-ink">
        A licensed ShieldDrive agent will reach out within one business day with
        your personalized rate.
      </p>
      <button
        type="button"
        onClick={() => setSubmitState("idle")}
        className="cursor-pointer mt-6 text-lg font-bold bg-guard p-3 rounded-full hover:bg-signal text-white"
      >
        Submit another quote request
      </button>
    </div>
  );
}

export default SuccessCard;
