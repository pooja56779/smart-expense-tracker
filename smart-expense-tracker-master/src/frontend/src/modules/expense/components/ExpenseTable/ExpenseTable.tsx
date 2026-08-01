import { createPortal } from 'react-dom';
import { useEffect, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Eye, MoreHorizontal, PencilLine, Trash2 } from 'lucide-react';

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  personalization?: string;
  description?: string;
  spentAt: string;
  createdAt: string;
};

type ExpenseSummary = {
  totalAmount: number;
  count: number;
  byCategory: Record<string, number>;
};

interface ExpenseTableProps {
  expenses: Expense[];
  categories: string[];
  categoryFilter: string;
  onFilterChange: (category: string) => void;
  onView?: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
  summary: ExpenseSummary;
  compact?: boolean;
  limit?: number;
  showToolbar?: boolean;
  showSummary?: boolean;
}

const badgeTones = [
  'border-violet-200 bg-violet-50 text-violet-700',
  'border-sky-200 bg-sky-50 text-sky-700',
  'border-emerald-200 bg-emerald-50 text-emerald-700',
  'border-amber-200 bg-amber-50 text-amber-700',
  'border-rose-200 bg-rose-50 text-rose-700',
  'border-indigo-200 bg-indigo-50 text-indigo-700'
];

const getBadgeTone = (category: string) => {
  const hash = category.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return badgeTones[hash % badgeTones.length];
};

const ExpenseTable = ({
  expenses,
  categories,
  categoryFilter,
  onFilterChange,
  onView,
  onEdit,
  onDelete,
  isLoading,
  summary,
  compact = false,
  limit,
  showToolbar = true,
  showSummary = true
}: ExpenseTableProps) => {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [dropdownStyles, setDropdownStyles] = useState<CSSProperties>({});
  const visibleExpenses = limit ? expenses.slice(0, limit) : expenses;

  const toggleMenu = (id: string, button?: HTMLElement) => {
    if (activeMenuId === id) {
      setActiveMenuId(null);
      return;
    }

    if (button) {
      const rect = button.getBoundingClientRect();
      const dropdownWidth = 220;
      const left = Math.max(12, Math.min(rect.left, window.innerWidth - dropdownWidth - 12));
      const aboveTop = rect.top - 8 - 160;

      setDropdownStyles({
        position: 'fixed',
        left,
        top: aboveTop > 12 ? aboveTop : rect.bottom + 8,
        minWidth: dropdownWidth,
        zIndex: 1000
      });
    }

    setActiveMenuId(id);
  };

  useEffect(() => {
    const handleClick = (event: globalThis.MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.expense-table__actions-menu') && !target.closest('.expense-table__actions-dropdown')) {
        setActiveMenuId(null);
      }
    };

    const closeMenu = () => setActiveMenuId(null);

    window.addEventListener('mousedown', handleClick);
    window.addEventListener('resize', closeMenu);
    window.addEventListener('scroll', closeMenu, true);

    return () => {
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('resize', closeMenu);
      window.removeEventListener('scroll', closeMenu, true);
    };
  }, []);

  return (
    <div className="space-y-4">
      {showToolbar ? (
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Expense List</h3>
            <p className="mt-1 text-sm text-slate-500">Browse, filter, and manage your transactions.</p>
          </div>

          <div className="w-full max-w-sm">
            <label className="block text-sm font-semibold text-slate-600">
              Category Filter
              <select
                value={categoryFilter}
                onChange={(event) => onFilterChange(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      ) : null}

      {showSummary ? (
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 sm:grid-cols-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Total</div>
            <div className="mt-1 text-lg font-bold text-slate-900">₹{summary.totalAmount.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Count</div>
            <div className="mt-1 text-lg font-bold text-slate-900">{summary.count}</div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Categories</div>
            <div className="mt-1 text-lg font-bold text-slate-900">{Object.keys(summary.byCategory).length}</div>
          </div>
        </div>
      ) : null}

      {Object.keys(summary.byCategory).length > 0 && showSummary ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <strong className="text-slate-900">By category</strong>
          <div className="mt-3 flex flex-wrap gap-2">
            {Object.entries(summary.byCategory).map(([category, amount]) => (
              <span key={category} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                <span className={`h-2.5 w-2.5 rounded-full ${getBadgeTone(category).split(' ')[1] ?? 'bg-violet-500'}`} />
                {category} · ₹{amount.toFixed(2)}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      <div className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Title</th>
                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Category</th>
                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Amount</th>
                <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Date</th>
                <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-[0.22em] text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td className="px-5 py-10 text-center text-sm text-slate-500" colSpan={5}>
                    Loading expenses...
                  </td>
                </tr>
              ) : visibleExpenses.length === 0 ? (
                <tr>
                  <td className="px-5 py-10 text-center text-sm text-slate-500" colSpan={5}>
                    No expenses found.
                  </td>
                </tr>
              ) : (
                visibleExpenses.map((expense) => (
                  <motion.tr
                    key={expense.id}
                    whileHover={{ scale: compact ? 1 : 1.01 }}
                    transition={{ duration: 0.15 }}
                    className="border-t border-slate-100 bg-white transition-colors hover:bg-violet-50/60"
                  >
                    <td className="px-5 py-4">
                      <div className="font-semibold text-slate-900">{expense.title}</div>
                      <div className="mt-1 text-xs text-slate-500">{expense.description ?? 'No notes added'}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-2">
                        <span className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold ${getBadgeTone(expense.category)}`}>
                          {expense.category}
                        </span>
                        {expense.personalization ? (
                          <span className="inline-flex w-fit rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {expense.personalization}
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-900">₹{expense.amount.toFixed(2)}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{new Date(expense.spentAt).toLocaleDateString()}</td>
                    <td className="px-5 py-4">
                      <div className="expense-table__actions-menu relative flex justify-end gap-2">
                        {onView ? (
                          <button
                            type="button"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                            onClick={() => onView(expense.id)}
                            aria-label="View expense"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        ) : null}
                        <button
                          type="button"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                          onClick={(event: ReactMouseEvent<HTMLButtonElement>) => toggleMenu(expense.id, event.currentTarget)}
                          aria-expanded={activeMenuId === expense.id}
                          aria-haspopup="menu"
                          aria-label="Expense actions"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {activeMenuId ? (
        createPortal(
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.15 }}
            className="expense-table__actions-dropdown overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
            style={dropdownStyles}
            onClick={(event: ReactMouseEvent<HTMLDivElement>) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                const id = activeMenuId;
                setActiveMenuId(null);
                if (id) {
                  onEdit(id);
                }
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-700"
            >
              <PencilLine className="h-4 w-4" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                const id = activeMenuId;
                setActiveMenuId(null);
                if (id) {
                  onDelete(id);
                }
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </motion.div>,
          document.body
        )
      ) : null}
    </div>
  );
};

export default ExpenseTable;
