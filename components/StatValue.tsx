import Counter from "./Counter";

/** Renders "30+" / "1+" / "2" as an animated count-up, or plain text (e.g. "ICU"). */
export default function StatValue({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const match = /^(\d+)(.*)$/.exec(value);
  if (!match) return <span className={className}>{value}</span>;
  return (
    <Counter
      value={Number(match[1])}
      suffix={match[2]}
      className={className}
    />
  );
}
