import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "text" | "icon";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  inverted?: boolean;
  trailingArrow?: boolean;
  leadingIcon?: React.ReactNode;
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

type AnchorProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    inverted = false,
    trailingArrow = false,
    leadingIcon,
    loading = false,
    loadingLabel = "Sending",
    className = "",
    children,
    ...rest
  } = props;

  const classes = [
    "k-btn",
    `k-btn--${variant}`,
    variant !== "icon" && variant !== "text" ? `k-btn--${size}` : "",
    inverted ? "k-btn--inverted" : "",
    loading ? "k-btn--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading ? (
        <span className="k-btn__loading-wrap">
          <span className="k-spinner" aria-hidden="true" />
          <span className="k-button-label">{loadingLabel}</span>
        </span>
      ) : (
        <>
          {leadingIcon ? (
            <span className="k-btn__icon" aria-hidden="true">
              {leadingIcon}
            </span>
          ) : null}
          {children ? (
            variant === "text" ? (
              <span className="k-btn__text-label">{children}</span>
            ) : (
              <span className="k-button-label">{children}</span>
            )
          ) : null}
          {trailingArrow ? (
            <ArrowRight
              className="k-btn__arrow"
              size={size === "lg" ? 20 : 18}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          ) : null}
        </>
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<AnchorProps, keyof BaseProps>;
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a href={href} className={classes} {...anchorRest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {content}
      </Link>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button
      type={buttonRest.type || "button"}
      className={classes}
      disabled={buttonRest.disabled || loading}
      aria-busy={loading || undefined}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
