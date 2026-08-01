import { useEffect, useState, type MouseEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays, IndianRupee, PlusCircle, ReceiptText, Users } from 'lucide-react';
import { get, getQuery, post, patch, remove } from '../../shared/api/api.service';
import ENDPOINTS from '../../shared/api/endpoints';
import SectionCard from '../../shared/components/dashboard/SectionCard';
import ExpenseForm, { CreateExpensePayload } from './components/ExpenseForm/ExpenseForm';
import ExpenseTable from './components/ExpenseTable/ExpenseTable';

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  spentAt: string;
  createdAt: string;
};

type ExpenseSummary = {
  totalAmount: number;
  count: number;
  byCategory: Record<string, number>;
};

type ModalType = 'create' | 'edit' | 'view' | 'delete';

const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

const ExpensePage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [summary, setSummary] = useState<ExpenseSummary>({
    totalAmount: 0,
    count: 0,
    byCategory: {}
  });
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [modalType, setModalType] = useState<ModalType>('create');
  const [modalLoading, setModalLoading] = useState(false);

  const loadCategories = async () => {
    try {
      const data = await get<string[]>(ENDPOINTS.expenseCategories);
      setCategories(data);
      if (!categoryFilter && data.length) {
        setCategoryFilter('');
      }
    } catch (error) {
      console.error('Failed to load categories', error);
    }
  };

  const loadSummary = async () => {
    try {
      const data = await get<ExpenseSummary>(ENDPOINTS.expenseSummary);
      setSummary(data);
    } catch (error) {
      console.error('Failed to load summary', error);
    }
  };

  const loadExpenses = async (category?: string) => {
    setIsLoading(true);
    try {
      const params = category ? { category } : {};
      const data = await getQuery<Expense[]>(ENDPOINTS.expenses, params);
      setExpenses(data);
    } catch (error) {
      console.error('Failed to load expenses', error);
    } finally {
      setIsLoading(false);
    }
  };

  const openCreateModal = () => {
    navigate('/expenses?create=1');
  };

  const openExpenseModal = async (type: ModalType, id: string) => {
    setModalLoading(true);
    try {
      const expense = await get<Expense>(`${ENDPOINTS.expenses}/${id}`);
      setSelectedExpense(expense);
      setModalType(type);
      setShowExpenseModal(true);
    } catch (error) {
      console.error('Failed to load expense details', error);
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setShowExpenseModal(false);
    setSelectedExpense(null);
    navigate('/expenses', { replace: true });
  };

  useEffect(() => {
    loadCategories();
    loadSummary();
    loadExpenses(categoryFilter);
  }, []);

  useEffect(() => {
    loadExpenses(categoryFilter);
  }, [categoryFilter]);

  useEffect(() => {
    const create = searchParams.get('create');
    const edit = searchParams.get('edit');
    const view = searchParams.get('view');
    const del = searchParams.get('delete');

    if (create === '1') {
      setSelectedExpense(null);
      setModalType('create');
      setShowExpenseModal(true);
      return;
    }

    const expenseId = edit ?? view ?? del;
    if (!expenseId) {
      setShowExpenseModal(false);
      setSelectedExpense(null);
      return;
    }

    const modal: ModalType = edit ? 'edit' : view ? 'view' : 'delete';
    openExpenseModal(modal, expenseId);
  }, [searchParams]);

  const handleSave = async (expense: CreateExpensePayload) => {
    setIsSaving(true);
    try {
      await post<Expense>(ENDPOINTS.expenses, expense);
      await loadSummary();
      await loadExpenses(categoryFilter);
      closeModal();
    } catch (error) {
      console.error('Failed to save expense', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdate = async (expense: CreateExpensePayload) => {
    if (!selectedExpense) {
      return;
    }

    setIsSaving(true);
    try {
      await patch<Expense>(`${ENDPOINTS.expenses}/${selectedExpense.id}`, expense);
      await loadSummary();
      await loadExpenses(categoryFilter);
      closeModal();
    } catch (error) {
      console.error('Failed to update expense', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await remove(`${ENDPOINTS.expenses}/${id}`);
      await loadSummary();
      await loadExpenses(categoryFilter);
    } catch (error) {
      console.error('Failed to delete expense', error);
    }
  };

  const confirmDelete = async () => {
    if (!selectedExpense) {
      return;
    }

    setIsSaving(true);
    try {
      await handleDelete(selectedExpense.id);
      closeModal();
    } finally {
      setIsSaving(false);
    }
  };

  const handleView = async (id: string) => openExpenseModal('view', id);
  const handleEdit = async (id: string) => openExpenseModal('edit', id);

  const cards = [
    {
      title: 'Total Spent',
      value: formatCurrency(summary.totalAmount),
      icon: IndianRupee,
      tone: 'from-violet-600 to-fuchsia-600',
      subtitle: `${summary.count} transactions`
    },
    {
      title: 'Categories',
      value: String(Object.keys(summary.byCategory).length),
      icon: ReceiptText,
      tone: 'from-sky-500 to-blue-600',
      subtitle: 'Active groups'
    },
    {
      title: 'Top Category',
      value: Object.entries(summary.byCategory).sort((left, right) => right[1] - left[1])[0]?.[0] ?? 'None',
      icon: Users,
      tone: 'from-emerald-500 to-green-600',
      subtitle: 'Highest spend bucket'
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-700">Management</p>
          <h2 className="mt-2 text-[42px] font-bold tracking-tight text-slate-900">All Expenses</h2>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">Manage all expense entries from a clean enterprise view.</p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:scale-[1.01]"
        >
          <PlusCircle className="h-5 w-5" />
          New Expense
        </button>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-[20px] bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.tone} text-white shadow-lg`}>
                <Icon className="h-7 w-7" />
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{card.title}</p>
              <div className="mt-2 text-[36px] font-extrabold tracking-tight text-slate-900">{card.value}</div>
              <p className="mt-2 text-sm text-slate-500">{card.subtitle}</p>
            </motion.div>
          );
        })}
      </section>

      <SectionCard
        title="Expense Management"
        subtitle="Filter, edit, and remove records without leaving the page"
        action={
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <CalendarDays className="h-4 w-4 text-violet-700" />
            Live data from the API
          </div>
        }
      >
        <ExpenseTable
          expenses={expenses}
          categories={categories}
          categoryFilter={categoryFilter}
          onFilterChange={setCategoryFilter}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={isLoading}
          summary={summary}
        />
      </SectionCard>

      {showExpenseModal ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 px-4 py-8 backdrop-blur-sm" onClick={closeModal}>
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event: MouseEvent<HTMLDivElement>) => event.stopPropagation()}
            className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.18)]"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-700">
                  {modalType === 'create' ? 'New' : modalType === 'edit' ? 'Edit' : modalType === 'delete' ? 'Remove' : 'View'}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  {modalType === 'create' && 'Create Expense'}
                  {modalType === 'edit' && 'Edit Expense'}
                  {modalType === 'view' && 'Expense Details'}
                  {modalType === 'delete' && 'Delete Expense'}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            {modalLoading && modalType !== 'create' ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                Loading expense details...
              </div>
            ) : modalType === 'delete' && selectedExpense ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
                  This action will permanently remove <strong>{selectedExpense.title}</strong>.
                </div>
                <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Amount</span>
                    <strong>{formatCurrency(selectedExpense.amount)}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Category</span>
                    <strong>{selectedExpense.category}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Date</span>
                    <strong>{new Date(selectedExpense.spentAt).toLocaleDateString()}</strong>
                  </div>
                </div>
                <div className="flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmDelete}
                    disabled={isSaving}
                    className="rounded-2xl bg-gradient-to-r from-rose-600 to-red-500 px-5 py-3 font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSaving ? 'Deleting...' : 'Delete Expense'}
                  </button>
                </div>
              </div>
            ) : modalType === 'view' && selectedExpense ? (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-slate-600 md:col-span-2">
                  Title
                  <input type="text" value={selectedExpense.title} readOnly className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-600">
                  Amount
                  <input type="text" value={formatCurrency(selectedExpense.amount)} readOnly className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-600">
                  Category
                  <input type="text" value={selectedExpense.category} readOnly className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-600">
                  Date
                  <input type="text" value={new Date(selectedExpense.spentAt).toLocaleDateString()} readOnly className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-600 md:col-span-2">
                  Notes
                  <textarea value={selectedExpense.description ?? ''} readOnly rows={4} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900" />
                </label>
              </div>
            ) : (
              <ExpenseForm
                categories={categories}
                isSaving={isSaving}
                initialValues={
                  modalType === 'edit'
                    ? {
                        title: selectedExpense?.title ?? '',
                        amount: selectedExpense?.amount ?? 0,
                        category: selectedExpense?.category ?? '',
                        description: selectedExpense?.description ?? undefined,
                        spentAt: selectedExpense?.spentAt ?? undefined
                      }
                    : undefined
                }
                onSubmit={modalType === 'edit' ? handleUpdate : handleSave}
                onCancel={closeModal}
              />
            )}
          </motion.div>
        </div>
      ) : null}
    </motion.div>
  );
};

export default ExpensePage;
