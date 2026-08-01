import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export type CreateExpensePayload = {
  title: string;
  amount: number;
  category: string;
  personalization?: string;
  description?: string;
  spentAt?: string;
};

interface ExpenseFormProps {
  categories: string[];
  isSaving: boolean;
  initialValues?: CreateExpensePayload;
  onSubmit: (expense: CreateExpensePayload) => Promise<void>;
  onCancel?: () => void;
}

const ExpenseForm = ({ categories, isSaving, initialValues, onSubmit, onCancel }: ExpenseFormProps) => {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [amount, setAmount] = useState(initialValues?.amount ? String(initialValues.amount) : '');
  const [category, setCategory] = useState(initialValues?.category ?? '');
  const [personalization, setPersonalization] = useState(initialValues?.personalization ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [spentAt, setSpentAt] = useState(initialValues?.spentAt ?? '');

  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title ?? '');
      setAmount(initialValues.amount ? String(initialValues.amount) : '');
      setCategory(initialValues.category ?? '');
      setPersonalization(initialValues.personalization ?? '');
      setDescription(initialValues.description ?? '');
      setSpentAt(initialValues.spentAt ?? '');
      return;
    }

    if (!category && categories.length) {
      setCategory(categories[0]);
    }
  }, [categories, category, initialValues]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title || !amount || !category) {
      return;
    }

    await onSubmit({
      title,
      amount: Number(amount),
      category,
      personalization: personalization || undefined,
      description: description || undefined,
      spentAt: spentAt || undefined
    });

    if (!initialValues) {
      setTitle('');
      setAmount('');
      setDescription('');
      setSpentAt('');
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="grid gap-5"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-600 md:col-span-2">
          Title
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Expense title"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-600">
          Amount
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0.00"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-600">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          >
            {categories.length === 0 && <option value="">Loading categories...</option>}
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-600">
          Personalization
          <input
            type="text"
            value={personalization}
            onChange={(event) => setPersonalization(event.target.value)}
            placeholder="Example: Work, family, travel"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-600">
          Date
          <input
            type="date"
            value={spentAt}
            onChange={(event) => setSpentAt(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-600 md:col-span-2">
          Notes
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Optional details"
            rows={4}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
          />
        </label>
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        {onCancel ? (
          <button
            type="button"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100"
            onClick={onCancel}
            disabled={isSaving}
          >
            Cancel
          </button>
        ) : null}
        <button
          type="submit"
          disabled={isSaving || !title || !amount || !category}
          className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-5 py-3 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSaving ? 'Saving...' : 'Save Expense'}
        </button>
      </div>
    </motion.form>
  );
};

export default ExpenseForm;
