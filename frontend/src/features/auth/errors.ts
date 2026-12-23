import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { toApiError } from "@/lib/api-error";

/** 422 hiện dưới đúng ô; còn lại hiện một lần ở `errors.root`. */
export function showFormError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
) {
  const { message, errors } = toApiError(error);
  const seen = new Set<string>();
  const unknown: string[] = [];

  for (const item of errors) {
    const field = fields.find((name) => name === item.field);
    if (!field) unknown.push(item.message);
    else if (!seen.has(field)) {
      setError(field, { message: item.message }, { shouldFocus: seen.size === 0 });
      seen.add(field);
    }
  }
  if (unknown.length || !seen.size) setError("root", { message: unknown.join(" ") || message });
}
