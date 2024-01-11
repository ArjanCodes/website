import React from "react";
import * as RadixDialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";

const DownloadGuideDialog = () => {
  React.useEffect(() => {
    // Load script for Parsley
    const script = document.createElement("script");
    script.src =
      "https://kajabi-app-assets.kajabi-cdn.com/assets/form_embed-fd7a5360fe56f0a332f934492d89f18c2202d65871804504adca6fd4b6e78ceb.js";
  }, []);

  return (
    <RadixDialog.Root>
      <RadixDialog.Trigger asChild>
        <button className="h-12 w-full rounded bg-secondary-dark text-gray-800 hover:bg-secondary-dark/90 sm:h-16 sm:w-1/3">
          Download the guide
        </button>
      </RadixDialog.Trigger>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="data-[state=open]:animate-overlayShow fixed inset-0 bg-black/90" />
        <RadixDialog.Content className="data-[state=open]:animate-contentShow fixed left-[50%] top-[50%]  w-[90vw] translate-x-[-50%] translate-y-[-50%] rounded-sm bg-primary-dark px-16 py-20 text-center text-fog focus:outline-none sm:w-[60vw] ">
          <div className="space-y-6">
            <RadixDialog.Title className="text-xl">
              FREE Code Diagnosis Workshop
            </RadixDialog.Title>
            <RadixDialog.Description className="mb-5 mt-3">
              Quickly detect problems in your code and review code more
              effectively with the 3-Part Code Diagnosis Framework.
            </RadixDialog.Description>
            <form
              className="mb-2 flex flex-wrap items-center gap-3 sm:flex-nowrap"
              method="POST"
              action="https://www.arjancodes.com/forms/2148380190/form_submissions"
              accept-charset="UTF-8"
              data-parsley-validate="true"
              data-kjb-disable-on-submit="true"
            >
              <input name="utf8" type="hidden" value="✓" />
              <input
                type="hidden"
                name="authenticity_token"
                value="YtvIQXt5LjI8EwDLsJITm11dbNmOAPXlREeKmf+GdUhleMVlL+/ru6M6T+IhL1m67thuOe8b7sTX8WC/CS6gwA=="
              />
              <input
                className="focus:ring-offset-3 h-12 w-full rounded-md bg-fog px-4 text-base text-primary-dark focus:outline-none focus:ring-2 focus:ring-secondary-dark/55 focus:ring-offset-primary-dark"
                name="form_submission[email]"
                id="form_submission_email"
                type="email"
                data-parsley-remote="true"
                data-parsley-remote-validator="kjb_email_validator"
                placeholder="Your email"
                required
              />

              <button
                type="submit"
                className="inline-block h-12 whitespace-nowrap rounded-md bg-secondary-dark px-4 font-semibold uppercase text-primary-dark focus:outline-none focus:ring-2 focus:ring-fog focus:ring-offset-1 focus:ring-offset-primary-dark"
              >
                Watch Now
              </button>
            </form>

            <div className="text-base font-light">
              When you sign up, you'll get an email from me regularly with
              additional free content. You can unsubscribe at any time.
            </div>
          </div>
          <RadixDialog.Close asChild>
            <button
              className="absolute right-[10px] top-[10px] inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full bg-fog text-primary-dark hover:bg-fog/75"
              aria-label="Close"
            >
              <Cross2Icon />
            </button>
          </RadixDialog.Close>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
};

export default DownloadGuideDialog;
