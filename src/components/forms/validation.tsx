import { createStore } from "solid-js/store";
import type { SetStoreFunction } from "solid-js/store";
import type {
  CheckValidParams,
  ErrorStore,
  UseFormOptions,
  UseFormReturn,
  ValidateConfig,
  ValidatorFn,
} from "./types";

function checkValid(
  { element, validators = [] }: CheckValidParams,
  setErrors: SetStoreFunction<ErrorStore>,
  errorClass?: string,
): () => Promise<void> {
  return async () => {
    element.setCustomValidity("");
    element.checkValidity();
    let message = element.validationMessage;
    if (!message) {
      for (const validator of validators) {
        const text = await validator(element);
        if (text) {
          element.setCustomValidity(text);
          break;
        }
      }
      message = element.validationMessage;
    }
    if (message) {
      errorClass && element.classList.toggle(errorClass, true);
      setErrors({ [element.name]: message });
    }
  };
}

export function useForm({ errorClass }: UseFormOptions): UseFormReturn {
  const [errors, setErrors] = createStore<ErrorStore>({}),
    fields: Record<string, ValidateConfig> = {};

  const validate = (
    ref:
      | HTMLFormElement
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement,
    accessor: () => ValidatorFn[] | undefined,
  ) => {
    const accessorValue = accessor();
    const validators = Array.isArray(accessorValue) ? accessorValue : [];
    let config;
    fields[ref.name] = config = { element: ref, validators };
    ref.onblur = checkValid(config, setErrors, errorClass);
    ref.oninput = () => {
      if (!errors[ref.name]) return;
      setErrors({ [ref.name]: undefined });
      errorClass && ref.classList.toggle(errorClass, false);
    };
  };

  const formSubmit = (
    ref: HTMLFormElement,
    accessor: () =>
      | ((form: HTMLFormElement) => void | Promise<void>)
      | undefined,
  ) => {
    const callback = accessor() || (() => {});
    ref.setAttribute("novalidate", "");
    ref.onsubmit = async (e: SubmitEvent) => {
      e.preventDefault();
      let errored = false;

      for (const k in fields) {
        const field = fields[k];
        await checkValid(field, setErrors, errorClass)();
        if (!errored && field.element.validationMessage) {
          field.element.focus();
          errored = true;
        }
      }
      !errored && callback(ref);
    };
  };

  return { validate, formSubmit, errors };
}
