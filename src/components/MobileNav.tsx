import React from "react";
import { headerLinks } from "../consts";
import clsx from "clsx";

type Props = {
  currentPath: string;
};

const MobileNav = (props: Props) => {
  const { currentPath } = props;

  const [open, setOpen] = React.useState(false);

  return (
    <div>
      {/* Hamburger menu button */}
      <div className="flex justify-end">
        <button
          className="p-4 text-primary-dark transition-colors duration-300 ease-in-out hover:text-secondary-dark focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 "
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 "
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="fixed left-0 top-20 flex w-full flex-col items-center gap-4 rounded-b-xl bg-fog py-10 text-lg shadow-md "
        >
          {headerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={clsx([
                "underline-offset-8 hover:underline",
                link.href === currentPath &&
                  "border-secondary-dark text-secondary-dark underline",
              ])}
            >
              {link.text}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default MobileNav;
