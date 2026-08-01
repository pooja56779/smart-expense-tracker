import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarRange,
  CarFront,
  Clock3,
  CreditCard,
  Pizza,
  Trash2,
  WalletCards
} from 'lucide-react';
import type { ComponentType } from 'react';
import * as Recharts from 'recharts';
import { get } from '../../shared/api/api.service';
import ENDPOINTS from '../../shared/api/endpoints';
import MetricCard from '../../shared/components/dashboard/MetricCard';
import SectionCard from '../../shared/components/dashboard/SectionCard';
import ExpenseTable from '../expense/components/ExpenseTable/ExpenseTable';

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  spentAt: string;
  createdAt: string;
};

type DashboardSummary = {
  totalAmount: number;
  count: number;
  averageExpense: number;
  byCategory: Record<string, number>;
};

type ChartPoint = {
  month: string;
  amount: number;
};

const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pieColors = ['#6D28D9', '#8B5CF6', '#A855F7', '#C084FC', '#4C1D95', '#DB2777', '#F59E0B', '#22C55E'];
const { BarChart, Bar, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } = Recharts as unknown as {
  BarChart: ComponentType<any>;
  Bar: ComponentType<any>;
  Cell: ComponentType<any>;
  Legend: ComponentType<any>;
  Pie: ComponentType<any>;
  PieChart: ComponentType<any>;
  ResponsiveContainer: ComponentType<any>;
  Tooltip: ComponentType<any>;
  XAxis: ComponentType<any>;
  YAxis: ComponentType<any>;
};

const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

const buildMonthlyData = (expenses: Expense[]): ChartPoint[] => {
  const totals = Array.from({ length: 12 }, (_, index) => ({ month: monthLabels[index], amount: 0 }));

  expenses.forEach((expense) => {
    const monthIndex = new Date(expense.spentAt).getMonth();
    totals[monthIndex].amount += expense.amount;
  });

  return totals;
};

const getActivityLabel = (index: number) => {
  if (index === 0) return 'Expense Added';
  if (index === 1) return 'Category Updated';
  return 'Expense Deleted';
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState<DashboardSummary>({
    totalAmount: 0,
    count: 0,
    averageExpense: 0,
    byCategory: {}
  });
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [summaryData, expensesData] = await Promise.all([
          get<DashboardSummary>(ENDPOINTS.dashboard),
          get<Expense[]>(ENDPOINTS.expenses)
        ]);
        setSummary(summaryData);
        setExpenses(expensesData);
      } catch (error) {
        console.error('Failed to load dashboard data', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const recentExpenses = [...expenses].sort((left, right) => +new Date(right.spentAt) - +new Date(left.spentAt)).slice(0, 6);
  const monthlyData = buildMonthlyData(expenses);
  const categoryEntries = Object.entries(summary.byCategory).sort((left, right) => right[1] - left[1]);
  const pieData = categoryEntries.map(([name, value]) => ({ name, value }));

  const activity = recentExpenses.slice(0, 3).map((expense, index) => ({
    title: expense.title,
    category: expense.category,
    amount: expense.amount,
    timestamp: new Date(expense.createdAt ?? expense.spentAt).toLocaleString(),
    label: getActivityLabel(index)
  }));

  const quickCardData = [
    {
      title: 'Total Expenses',
      value: formatCurrency(summary.totalAmount),
      footer: '↑ 12% from last month',
      subtitle: `${summary.count.toLocaleString()} transactions`,
      icon: WalletCards,
      accent: 'pink' as const
    },
    {
      title: 'Food Expenses',
      value: formatCurrency(summary.byCategory.Food ?? summary.byCategory.food ?? 0),
      footer: `${Math.round((summary.byCategory.Food ?? summary.byCategory.food ?? 0) / Math.max(summary.count || 1, 1))} avg per entry`,
      subtitle: '32 Transactions',
      icon: Pizza,
      accent: 'blue' as const
    },
    {
      title: 'Transport',
      value: formatCurrency(summary.byCategory.Transport ?? summary.byCategory.transport ?? 0),
      footer: '15 Transactions',
      subtitle: 'Daily commute & travel',
      icon: CarFront,
      accent: 'green' as const
    },
    {
      title: 'Entertainment',
      value: formatCurrency(summary.byCategory.Entertainment ?? summary.byCategory.entertainment ?? 0),
      footer: '8 Transactions',
      subtitle: 'Subscriptions and leisure',
      icon: CreditCard,
      accent: 'orange' as const
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-700">Dashboard</p>
          <h2 className="mt-2 text-[42px] font-bold tracking-tight text-slate-900">Dashboard</h2>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">Overview of your expenses and financial activity.</p>
        </div>

        <SectionCard
          title="Date Range"
          subtitle="Review a custom period"
          className="w-full xl:max-w-[430px]"
        >
          <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <label className="grid gap-2 text-sm font-semibold text-slate-600">
              From
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <CalendarRange className="h-4 w-4 text-violet-700" />
                <input type="date" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </label>
            <div className="hidden h-px bg-slate-200 sm:block" />
            <label className="grid gap-2 text-sm font-semibold text-slate-600">
              To
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <CalendarRange className="h-4 w-4 text-violet-700" />
                <input type="date" className="w-full bg-transparent text-sm outline-none" />
              </div>
            </label>
          </div>
        </SectionCard>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {quickCardData.map((card) => (
          <MetricCard
            key={card.title}
            title={card.title}
            value={isLoading ? 'Loading…' : card.value}
            footer={card.footer}
            subtitle={card.subtitle}
            icon={card.icon}
            accent={card.accent}
          />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(360px,1fr)]">
        <SectionCard id="recent-expenses" title="Recent Expenses" subtitle="Latest transactions across your account">
          <ExpenseTable
            expenses={recentExpenses}
            categories={[]}
            categoryFilter=""
            onFilterChange={() => undefined}
            onView={(id) => navigate(`/expenses?view=${id}`)}
            onEdit={(id) => navigate(`/expenses?edit=${id}`)}
            onDelete={(id) => navigate(`/expenses?delete=${id}`)}
            isLoading={isLoading}
            summary={summary}
            showToolbar={false}
            showSummary={false}
            compact
            limit={6}
          />
        </SectionCard>

        <SectionCard id="categories" title="Category Breakdown" subtitle="Where your money is going">
          <div className="flex h-full flex-col gap-4">
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={110}
                    paddingAngle={3}
                    stroke="transparent"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 20px 45px rgba(15,23,42,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid gap-3">
              {categoryEntries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                  No category data yet.
                </div>
              ) : (
                categoryEntries.slice(0, 6).map(([name, value], index) => (
                  <div key={name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: pieColors[index % pieColors.length] }} />
                      <span className="font-medium text-slate-700">{name}</span>
                    </div>
                    <span className="font-semibold text-slate-900">{formatCurrency(value)}</span>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-violet-50 to-fuchsia-50 px-4 py-4 text-sm text-slate-700">
              <div className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Total amount</div>
              <div className="mt-2 text-2xl font-bold text-slate-900">{formatCurrency(summary.totalAmount)}</div>
            </div>
          </div>
        </SectionCard>
      </section>

      <SectionCard id="analytics" title="Monthly Expense Trend" subtitle="January through December" className="overflow-hidden">
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{ borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 20px 45px rgba(15,23,42,0.1)' }}
              />
              <Bar dataKey="amount" radius={[14, 14, 0, 0]} fill="url(#monthlyBarGradient)" />
              <defs>
                <linearGradient id="monthlyBarGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#C084FC" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard id="reports" title="Recent Activity" subtitle="Latest account events and updates">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {(activity.length ? activity : [
            {
              label: 'Expense Added',
              title: 'Office Supplies',
              category: 'Operations',
              amount: 2450,
              timestamp: 'Just now'
            },
            {
              label: 'Category Updated',
              title: 'Travel moved to Transport',
              category: 'Transport',
              amount: 1280,
              timestamp: '18 mins ago'
            },
            {
              label: 'Expense Deleted',
              title: 'Duplicate cab booking removed',
              category: 'Transport',
              amount: 420,
              timestamp: '1 hour ago'
            }
          ]).map((item, index) => {
            const palette = [
              { icon: ArrowUpRight, tone: 'bg-emerald-100 text-emerald-700', ring: 'ring-emerald-200' },
              { icon: ArrowDownLeft, tone: 'bg-sky-100 text-sky-700', ring: 'ring-sky-200' },
              { icon: Trash2, tone: 'bg-rose-100 text-rose-700', ring: 'ring-rose-200' }
            ];
            const current = palette[index % palette.length];
            const Icon = current.icon;

            return (
              <motion.div
                key={`${item.label}-${item.title}`}
                whileHover={{ y: -4 }}
                className="rounded-[20px] border border-slate-200 bg-slate-50 p-5 shadow-sm transition"
              >
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${current.tone} ring-1 ${current.ring}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="truncate font-semibold text-slate-900">{item.label}</h4>
                      <span className="text-sm font-bold text-slate-900">{formatCurrency(item.amount)}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{item.title}</p>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                      <span>{item.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 className="h-3.5 w-3.5" />
                        {item.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </SectionCard>
    </motion.div>
  );
};

export default Dashboard;
