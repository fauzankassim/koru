interface BadgeShapeProps {
  shape: "circle" | "star" | "diamond";
  color: string;
  locked?: boolean;
  size?: number;
}

export function BadgeShape({ shape, color, locked = false, size = 56 }: BadgeShapeProps) {
  const baseClasses = `${locked ? "bg-gray-200" : color} transition-colors`;
  const style = { width: size, height: size };

  if (shape === "circle") {
    return <div className={`${baseClasses} rounded-full`} style={style} />;
  }

  if (shape === "diamond") {
    return <div className={`${baseClasses} rotate-45 rounded-md`} style={{ width: size * 0.75, height: size * 0.75 }} />;
  }

  // star: built from a rotated square + clip-path, pure CSS
  return (
    <div
      className={baseClasses}
      style={{
        ...style,
        clipPath:
          "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
      }}
    />
  );
}