interface BadgeProps {
    children: React.ReactNode;
  }
  
  export default function Badge({ children }: BadgeProps) {
    return (
      <span
        className="
        inline-flex
        items-center
        rounded-full
        bg-green-500/20
        px-3
        py-1
        text-xs
        font-semibold
        text-green-300
        "
      >
        {children}
      </span>
    );
  }