import type { ParentComponent } from "solid-js";
import { createEffect, createSignal, mergeProps, untrack } from "solid-js";

type CollapseProps = {
  /** Reactive boolean to trigger collapse. */
  value: boolean;
  /** Class with a transition (height) property. */
  class?: string;
  /** Callback on expand transition completed. */
  onExpanded?: () => void;
  id?: string;
  "aria-labelledby"?: string;
};

const fixedStyles = {
  padding: "0",
  border: "0",
  margin: "0",
};

const collapsedStyles = {
  display: "none",
  ...fixedStyles,
};

const performanceStyles = {
  "will-change": "height",
};

const hiddenStyles = {
  overflow: "hidden",
  height: "0px",
};

const nextFrame =
  typeof window !== "undefined" ? requestAnimationFrame : () => {};

export const Collapse: ParentComponent<CollapseProps> = (props) => {
  let collapseElem: HTMLElement;

  const mergedProps = mergeProps(
    {
      class: "",
      value: true,
      onExpanded: () => {},
    },
    props,
  );

  const [style, setStyle] = createSignal(
    !mergedProps.value ? collapsedStyles : fixedStyles,
  );

  createEffect((prevValue) => {
    const isExpanding = mergedProps.value;
    const isUpdate =
      typeof prevValue !== "undefined" && prevValue !== isExpanding;

    untrack(() => {
      if (isUpdate) {
        requestAnimationFrame(() => {
          if (isExpanding) {
            setStyle({
              ...fixedStyles,
              ...performanceStyles,
              ...hiddenStyles,
            });
            nextFrame(() => {
              setStyle((prevStyle) => ({
                ...prevStyle,
                ...getHeightStyles(collapseElem.scrollHeight),
              }));
            });
          } else {
            setStyle((prevStyle) => ({
              ...prevStyle,
              ...performanceStyles,
              ...getHeightStyles(collapseElem.scrollHeight),
            }));
            nextFrame(() => {
              setStyle((prevStyle) => ({
                ...prevStyle,
                ...hiddenStyles,
              }));
            });
          }
        });
      }
    });

    return isExpanding;
  });

  function onTransitionEnd(event: TransitionEvent) {
    if (event.target === collapseElem && event.propertyName === "height") {
      if (mergedProps.value) {
        if (
          collapseElem?.scrollHeight ===
          parseFloat((event.target as HTMLElement).style.height)
        ) {
          setStyle(fixedStyles);
          mergedProps.onExpanded();
        }
      } else {
        if (collapseElem?.style.height === "0px") {
          setStyle(collapsedStyles);
        }
      }
    }
  }

  return (
    <div
      style={style()}
      id={mergedProps.id}
      ref={(ref: HTMLElement) => (collapseElem = ref)}
      aria-labelledby={mergedProps["aria-labelledby"]}
      role="region"
      class={mergedProps.class}
      onTransitionEnd={onTransitionEnd}
    >
      {mergedProps.children}
    </div>
  );
};

function getHeightStyles(height = 0) {
  return { height: `${height}px` };
}
