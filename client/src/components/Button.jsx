const VARIANTS = {
  primary:
    "bg-primary text-white hover:bg-primary-hover active:bg-primary-hover shadow-sm shadow-primary/20 disabled:bg-primary/50",
  secondary:
    "bg-white text-primary border border-primary/30 hover:bg-primary-light active:bg-primary-light disabled:opacity-50",
  ghost:
    "bg-transparent text-ink hover:bg-black/5 active:bg-black/10 disabled:opacity-50",
  danger:
    "bg-danger text-white hover:bg-red-500 active:bg-red-600 disabled:bg-danger/50",
  "danger-ghost":
    "bg-transparent text-danger hover:bg-danger-light active:bg-danger-light disabled:opacity-50",
};

const SIZES = {
  sm: "text-xs px-3 py-1.5 rounded-lg gap-1.5",
  md: "text-sm px-4 py-2.5 rounded-xl gap-2",
  lg: "text-base px-5 py-3 rounded-xl gap-2",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  icon,
  disabled,
  ...props
}) {
  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center font-semibold transition-colors duration-150 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
