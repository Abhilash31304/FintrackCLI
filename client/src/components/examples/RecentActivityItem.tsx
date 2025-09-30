import RecentActivityItem from '../RecentActivityItem';

export default function RecentActivityItemExample() {
  return (
    <div className="p-4 space-y-2">
      <RecentActivityItem
        title="Grocery Shopping"
        date="May 10"
        amount={-85.32}
        category="shopping"
      />
      <RecentActivityItem
        title="Monthly Salary"
        date="May 5"
        amount={3500.00}
        category="salary"
      />
    </div>
  );
}
