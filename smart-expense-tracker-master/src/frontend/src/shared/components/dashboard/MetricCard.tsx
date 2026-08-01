import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

type MetricCardProps = {
  title: string;
  value: string;
  footer: string;
  icon: LucideIcon;
  accent: 'pink' | 'blue' | 'green' | 'orange' | 'violet';
  subtitle?: string;
};

const accentMap = {
  pink: 'from-pink-500 to-rose-500',
  blue: 'from-sky-500 to-blue-600',
  green: 'from-emerald-500 to-green-600',
  orange: 'from-amber-500 to-orange-500',
  violet: 'from-violet-600 to-fuchsia-600'
};

const MetricCard = ({ title, value, footer, icon: Icon, accent, subtitle }: MetricCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="rounded-[20px] bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70"
    >
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accentMap[accent]} text-white shadow-lg`}>
        <Icon className="h-7 w-7" />
      </div>

      <div className="mt-5 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{title}</p>
        <div className="text-[36px] font-extrabold tracking-tight text-slate-900">{value}</div>
        {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
      </div>

      <div className="mt-5 border-t border-slate-200 pt-4 text-sm font-medium text-slate-600">{footer}</div>
    </motion.div>
  );
};

export default MetricCard;
