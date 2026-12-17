const PALETTE = [
  "#6C5CE7",
  "#00B894",
  "#FF6B6B",
  "#0984E3",
  "#E17055",
  "#00CEC9",
  "#FD79A8",
  "#FDCB6E",
  "#6AB04C",
  "#A29BFE",
];

function colorForId(id) {
  const n =
    typeof id === "number"
      ? id
      : String(id)
          .split("")
          .reduce((a, c) => a + c.charCodeAt(0), 0);
  return PALETTE[Math.abs(n) % PALETTE.length];
}

function initials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const SIZES = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

export default function Avatar({
  user,
  size = "md",
  ring = false,
  className = "",
}) {
  const color = colorForId(user?.id ?? user?.name ?? 0);
  return (
    <div
      className={`${SIZES[size]} ${className} rounded-full flex items-center justify-center font-semibold text-white shrink-0 ${
        ring ? "ring-2 ring-white" : ""
      }`}
      style={{ backgroundColor: color }}
      title={user?.name}
    >
      {initials(user?.name)}
    </div>
  );
}

export function AvatarStack({ users, max = 4, size = "sm" }) {
  const shown = users.slice(0, max);
  const extra = users.length - shown.length;
  return (
    <div className="flex items-center -space-x-2">
      {shown.map((u) => (
        <Avatar key={u.id} user={u} size={size} ring />
      ))}
      {extra > 0 && (
        <div
          className={`${SIZES[size]} rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-semibold ring-2 ring-white`}
        >
          +{extra}
        </div>
      )}
    </div>
  );
}
