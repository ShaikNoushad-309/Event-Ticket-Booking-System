const VARIANTS = {
  primary: "bg-primary text-white border-transparent hover:bg-primary-hover",
  outline: "bg-white text-ink border-line-strong hover:bg-page",
  soft: "bg-primary-soft text-primary-hover border-transparent hover:bg-[#e2e5ff]",
  danger: "bg-white text-danger border-danger-line hover:bg-danger-soft",
  ghost: "bg-transparent text-ink border-transparent hover:bg-page",
};

const SIZES = {
  sm: "h-10 px-3.5 text-sm",
  md: "h-11 px-[18px] text-[15px]",
  lg: "h-12 px-6 text-[15px]",
};

const ICON_SIZES = { sm: "h-10 w-10", md: "h-11 w-11", lg: "h-12 w-12" };

/**
 * Reusable button. Pass `as={Link}` (react-router) or `as="a"` to render a link.
 * `iconOnly` makes it square — remember an aria-label.
 */
export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  iconOnly = false,
  fullWidth = false,
  className = "",
  children,
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border font-semibold",
    "transition-colors duration-150 cursor-pointer",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled disabled:text-muted",
    VARIANTS[variant],
    iconOnly ? `${ICON_SIZES[size]} p-0` : SIZES[size],
    fullWidth ? "w-full" : "",
    className,
  ].join(" ");

  return (
    <Component {...(Component === "button" ? { type: "button" } : {})} className={classes} {...props}>
      {children}
    </Component>
  );
}
