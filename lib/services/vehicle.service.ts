import { api } from "../api";
import { MAKES_API_ENDPOINT, MODELS_API_ENDPOINT, YEARS_API_ENDPOINT } from "../constants/api-endpoints";

export async function getYears() {
  return api<{ years: number[] }>(`${YEARS_API_ENDPOINT}`);
}

export async function getMakes(year: number) {
  return api<{ makes: string[] }>(
    `${MAKES_API_ENDPOINT}?year=${year}`
  );
}

export async function getModels(
  year: number,
  make: string
) {
  return api<{ models: string[] }>(
    `${MODELS_API_ENDPOINT}?year=${year}&make=${encodeURIComponent(make)}`
  );
}