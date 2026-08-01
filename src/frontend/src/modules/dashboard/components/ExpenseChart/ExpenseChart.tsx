import Card from '@/shared/components/Card';

type ExpenseChartProps = {
  byCategory: Record<string, number>;
  isLoading: boolean;
};

const ExpenseChart = ({ byCategory, isLoading }: ExpenseChartProps) => {
  const categories = Object.entries(byCategory).sort(([, a], [, b]) => b - a);
  const maxAmount = Math.max(...categories.map(([, amount]) => amount), 1);

  return (
    <Card className='scroll-card'>
      <div className='chart-header'>
        <h3>Expense Chart</h3>
        <p>Overview of spending across categories.</p>
      </div>

      {isLoading ? (
        <div className='placeholder'>Loading chart…</div>
      ) : categories.length === 0 ? (
        <div className='placeholder'>No expense activity yet.</div>
      ) : (
        <>
          <div className='chart-heading'>
            <div className='chart-meta'>
              <span className='chart-value__label'>Category</span>
              <strong className='chart-value__amount'>Amount</strong>
            </div>
          </div>
          <div className='scroll-content'>
            <div className='chart-list'>
              {categories.map(([category, amount]) => (
                <div key={category} className='chart-row'>
                  <div className='chart-meta'>
                    <span className='chart-value__label'>{category}</span>
                    <strong className='chart-value__amount'>₹${amount.toFixed(2)}</strong>
                  </div>
                  <div className='chart-bar-background'>
                    <div
                      className='chart-bar-fill'
                      style={{ width: `${(amount / maxAmount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </Card>
  );
};

export default ExpenseChart;
