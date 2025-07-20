interface ResponsiveCardGridProps {
  children: React.ReactNode;
  itemCount: number;
  className?: string;
  limit?: number;
}

const ResponsiveCardGrid = ({
  children,
  itemCount,
  className = "",
  limit = 4,
}: ResponsiveCardGridProps) => {
  return (
    <div className="flex justify-center">
      <div
        className={`
          grid gap-6
          ${itemCount <= 1 ? "grid-cols-1 w-full md:max-w-sm" : ""}
          ${itemCount === 2 ? "grid-cols-1 sm:grid-cols-2 w-full lg:max-w-2xl" : ""}
          ${itemCount === 3 ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full md:max-w-7xl" : ""}
          ${itemCount >= 4 && limit === 4 ? "grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 w-full md:max-w-7xl" : ""}
          ${className}
        `}
      >
        {children}
      </div>
    </div>
  );
};

export default ResponsiveCardGrid;
