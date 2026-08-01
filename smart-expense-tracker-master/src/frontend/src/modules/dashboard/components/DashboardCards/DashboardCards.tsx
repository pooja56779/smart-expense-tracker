import Card from '@/shared/components/Card';

type DashboardCardsProps = {
  summary: {
    totalAmount: number;
    count: number;
    averageExpense: number;
    byCategory: Record<string, number>;
  };
  isLoading: boolean;
};

const DashboardCards = ({ summary, isLoading }: DashboardCardsProps) => {
  const cards = [
    {
      title: 'Total Spent',
      value: isLoading ? 'Loading…' : `₹${summary.totalAmount.toFixed(2)}`,
    },
    {
      title: 'Transactions',
      value: isLoading ? 'Loading…' : `${summary.count}`,
    },
    {
      title: 'Average',
      value: isLoading ? 'Loading…' : `₹${summary.averageExpense.toFixed(2)}`,
    },
  ];

  return (
    <div className='dashboard-cards'>
      {cards.map((card) => (
        <Card key={card.title} className='dashboard-card dashboard-card--compact'>
          <div className='dashboard-card__header'>{card.title}</div>
          <div className='dashboard-card__value'>{card.value}</div>
        </Card>
      ))}
    </div>
  );
};

export default DashboardCards;
