type ValidatorFn = (
  element:
    | HTMLFormElement
    | HTMLInputElement
    | HTMLTextAreaElement
    | HTMLSelectElement,
) => Promise<string | undefined>;

interface ValidateConfig {
  element:
    | HTMLFormElement
    | HTMLInputElement
    | HTMLTextAreaElement
    | HTMLSelectElement;
  validators: ValidatorFn[];
}

interface CheckValidParams {
  element:
    | HTMLFormElement
    | HTMLInputElement
    | HTMLTextAreaElement
    | HTMLSelectElement;
  validators?: ValidatorFn[];
}

type ErrorStore = Record<string, string | undefined>;

interface UseFormOptions {
  errorClass?: string;
}

interface UseFormReturn {
  validate: (
    ref:
      | HTMLFormElement
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement,
    accessor: () => ValidatorFn[] | undefined,
  ) => void;
  formSubmit: (
    ref: HTMLFormElement,
    accessor: () =>
      | ((form: HTMLFormElement) => void | Promise<void>)
      | undefined,
  ) => void;
  errors: ErrorStore;
}

export type {
  ValidatorFn,
  ValidateConfig,
  CheckValidParams,
  ErrorStore,
  UseFormOptions,
  UseFormReturn,
};
