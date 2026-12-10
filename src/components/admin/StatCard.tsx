interface StatCardProps {
  label: string;
  value: number | string;
  icon: string;
  href?: string;
}

export default function StatCard({ label, value, icon, href }: StatCardProps) {
  const Wrapper = href ? "a" : "div";

  return (
    <Wrapper
      href={href}
      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-beige-dark/30"
    >
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl bg-beige flex items-center justify-center text-2xl">
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-brown">{value}</p>
          <p className="text-sm text-muted">{label}</p>
        </div>
      </div>
    </Wrapper>
  );
}
