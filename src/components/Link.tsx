import { cva, type VariantProps } from "class-variance-authority";
import type { JSX } from "solid-js";
const link = cva(
  "inline-flex uppercase items-center justify-center rounded-md font-bold transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        contained: [
          "bg-secondary-dark",
          "text-primary-dark",
          "hover:brightness-110",
          "focus:ring-2",
          "focus:ring-secondary-dark",
          "focus:ring-offset-2",
          "focus:ring-offset-white",
        ],
        outlined: [
          "border-2",
          "font-bold",
          "border-secondary-dark",
          "text-secondary-dark",
          "hover:bg-secondary-dark/10",
          "focus:ring-2",
          "focus:ring-secondary-dark",
          "focus:ring-offset-2",
          "focus:ring-offset-white",
        ],
        text: [
          "text-secondary-dark",
          "underline",
          "underline-offset-2",
          "focus:ring-2",
          "focus:ring-secondary-dark",
          "focus:ring-offset-2",
          "focus:ring-offset-white",
        ],
      },
      size: {
        small: ["py-1", "px-2"],
        medium: ["py-2", "px-6"],
        large: ["py-3", "px-8"],
      },
    },
  },
);

export interface Props
  extends JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof link> {
  text: string;
}

export const Link = (props: Props) => {
  const {
    variant = "outlined",
    size = "large",
    text = "Link",
    class: _class,
    href = "#",
    ...rest
  } = props;

  return (
    <a
      {...rest}
      class={`${_class} ${link({ variant, size })} text-center`}
      href={href}
    >
      {text}
    </a>
  );
};
