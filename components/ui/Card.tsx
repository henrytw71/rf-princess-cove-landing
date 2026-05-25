type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-sm bg-white p-6 shadow-soft md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
