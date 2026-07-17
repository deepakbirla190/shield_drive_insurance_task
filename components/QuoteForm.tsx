"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadInput } from "@/lib/validation";
import { SubmitState } from "./type/FormType";
import FieldError from "./common/FieldError";
import Label from "./common/Label";
import { getMakes, getModels, getYears } from "@/lib/services/vehicle.service";
import { createLead } from "@/lib/services/lead.service";
import SuccessCard from "./common/SuccessCard";
import { toast } from "sonner";

export default function QuoteForm() {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      zipCode: "",
      carYear: undefined,
      carMake: "",
      carModel: "",
    },
  });

  const [years, setYears] = useState<number[]>([]);
  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);

  const [yearsLoading, setYearsLoading] = useState(true);
  const [makesLoading, setMakesLoading] = useState(false);
  const [modelsLoading, setModelsLoading] = useState(false);

  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const selectedYear = watch("carYear");
  const selectedMake = watch("carMake");

  const makesRequestId = useRef(0);
  const modelsRequestId = useRef(0);

  useEffect(() => {
    let cancelled = false;

    async function loadYears() {
      try {
        setYearsLoading(true);

        const data = await getYears();

        if (!cancelled) {
          setYears(data.years ?? []);
        }
        toast.success("Years loaded successfully");
      } catch {
        if (!cancelled) {
          setYears([]);
          toast.error("Failed to load years");
        }
      } finally {
        if (!cancelled) {
          setYearsLoading(false);
        }
      }
    }
    loadYears();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
  if (!selectedYear) {
    setMakes([]);
    return;
  }

  async function loadMakes() {
    const requestId = ++makesRequestId.current;

    try {
      setMakesLoading(true);

      setValue("carMake", "");
      setValue("carModel", "");
      setModels([]);

      const data = await getMakes(selectedYear);

      if (makesRequestId.current === requestId) {
        setMakes(data.makes ?? []);
      }
      // toast.success("Makes loaded successfully");
    } catch {
      if (makesRequestId.current === requestId) {
        setMakes([]);
      }
      toast.error("Failed to load makes");
    } finally {
      if (makesRequestId.current === requestId) {
        setMakesLoading(false);
      }
    }
  }

  loadMakes();
}, [selectedYear]);


  useEffect(() => {
  if (!selectedYear || !selectedMake) {
    setModels([]);
    return;
  }

  async function loadModels() {
    const requestId = ++modelsRequestId.current;

    try {
      setModelsLoading(true);
      setValue("carModel", "");

      const data = await getModels(
  selectedYear,
  selectedMake
);

      if (modelsRequestId.current === requestId) {
        setModels(data.models ?? []);
      }
      toast.success("Models loaded successfully");
    } catch {
      if (modelsRequestId.current === requestId) {
        setModels([]);
        toast.error("Failed to load models");
      }
    } finally {
      if (modelsRequestId.current === requestId) {
        setModelsLoading(false);
      }
    }
  }

  loadModels();
}, [selectedYear, selectedMake]);
 

async function onSubmit(values: LeadInput) {
  setSubmitState("submitting");
  setSubmitError(null);

  try {
    await createLead(values);

    setSubmitState("success");
    reset();
    toast.success("Lead created successfully");
    setMakes([]);
    setModels([]);
  } catch (error) {
    toast.error(error instanceof Error ? error.message : "Failed to create lead");
    // setSubmitError(
    //   error instanceof Error
    //     ? error.message
    //     : "Something went wrong."
    // );

    setSubmitState("error");
  }
}

  const inputClass =
    `h-12 w-full rounded-sm border border-line bg-white px-4 text-sm text-ink placeholder:text-ink/50 ` +
    "focus:outline-none focus:ring-1 focus:ring-signal  disabled:bg-paper disabled:text-ink/50";

  if (submitState === "success") {
    return (
      <SuccessCard setSubmitState={setSubmitState} />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl  bg-white p-6 shadow-lg sm:p-8"
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl font-semibold text-ink">
          Get your free quote
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
        <div>
          <Label label="First name" htmlFor="firstName" />
          <input
            id="firstName"
            autoComplete="given-name"
            className={inputClass}
            {...register("firstName")}
          />
          <FieldError message={errors.firstName?.message} />
        </div>
        <div>
          <Label label="Last name" htmlFor="lastName" />
          <input
            id="lastName"
            autoComplete="family-name"
            className={inputClass}
            {...register("lastName")}
          />
          <FieldError message={errors.lastName?.message} />
        </div>

        <div>
          <Label label="Email address" htmlFor="email" />
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <Label label="Phone number" htmlFor="phone" />
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            className={inputClass}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>

        <div>
          <Label label="ZIP code" htmlFor="zipCode" />
          <input
            id="zipCode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="94103"
            className={inputClass}
            {...register("zipCode")}
          />
          <FieldError message={errors.zipCode?.message} />
        </div>
        <div />

        <div>
          <Label label="Car year" htmlFor="carYear" />
          <Controller
            control={control}
            name="carYear"
            render={({ field }) => (
              <select
                id="carYear"
                className={inputClass}
                disabled={yearsLoading}
                value={field.value ?? ""}
                onChange={(e) =>
                  field.onChange(
                    e.target.value ? Number(e.target.value) : undefined,
                  )
                }
              >
                <option value="">
                  {yearsLoading ? "Loading years…" : "Select year"}
                </option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            )}
          />
          <FieldError message={errors.carYear?.message} />
        </div>

        <div>
          <Label label="Car make" htmlFor="carMake" />
          <Controller
            control={control}
            name="carMake"
            render={({ field }) => (
              <select
                id="carMake"
                className={inputClass}
                disabled={!selectedYear || makesLoading}
                {...field}
              >
                <option value="">
                  {!selectedYear
                    ? "Select year first"
                    : makesLoading
                      ? "Loading makes…"
                      : "Select make"}
                </option>
                {makes.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            )}
          />
          <FieldError message={errors.carMake?.message} />
        </div>

        <div className="sm:col-span-2">
          <Label label="Car model" htmlFor="carModel" />
          <Controller
            control={control}
            name="carModel"
            render={({ field }) => (
              <select
                id="carModel"
                className={inputClass}
                disabled={!selectedMake || modelsLoading}
                {...field}
              >
                <option value="">
                  {!selectedMake
                    ? "Select make first"
                    : modelsLoading
                      ? "Loading models…"
                      : "Select model"}
                </option>
                {models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            )}
          />
          <FieldError message={errors.carModel?.message} />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitState === "submitting"}
        className="cursor-pointer mt-4 h-12 w-full rounded-full bg-signal text-lg font-semibold text-white transition hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitState === "submitting" ? "Submitting…" : "Get my free quote"}
      </button>
      <p className="mt-3 text-center text-xs text-ink">
        By submitting, you agree to be contacted about your quote.
      </p>
    </form>
  );
}
