type SparkleProps = {
  className?: string;
  title?: string;
};

export function Sparkle({ className = "size-4", title }: SparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={className}
    >
      {title ? <title>{title}</title> : null}
      <path d="M12 1.2 13.7 9.1 21.5 12 13.7 14.9 12 22.8 10.3 14.9 2.5 12l7.8-2.9L12 1.2Z" />
    </svg>
  );
}
