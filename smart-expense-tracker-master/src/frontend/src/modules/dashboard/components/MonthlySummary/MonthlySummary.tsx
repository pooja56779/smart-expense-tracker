import Card from '@/shared/components/Card';

type MonthlySummaryProps = {
  byCategory: Record<string, number>;
  isLoading: boolean;
};

const MonthlySummary = ({ byCategory, isLoading }: MonthlySummaryProps) => {
  const categories = Object.entries(byCategory).sort(([, a], [, b]) => b - a);

  return (
    <Card className='scroll-card'>
      <h3>Monthly Summary</h3>
      {isLoading ? (
        <div className='placeholder'>Loading summary…</div>
      ) : categories.length === 0 ? (
        <div className='placeholder'>No data available yet.</div>
      ) : (
        <>
          <div className='summary-heading summary-heading--fixed'>
            <span className='summary-key'>Category</span>
            <span className='summary-value'>Amount</span>
          </div>
          <div className='scroll-content'>
            <div className='summary-list'>
              {categories.map(([category, amount]) => (
                <div key={category} className='summary-row'>
                  <span className='summary-key'>{category}</span>
                  <span className='summary-value'>₹${amount.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </Card>
  );
};

export default MonthlySummary;
