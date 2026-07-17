import type { LeadInput } from "@/lib/validation";
import { api } from "../api";

export async function createLead(values: LeadInput) {
  return api("/api/leads", {
    method: "POST",
    body: values,
  });
}