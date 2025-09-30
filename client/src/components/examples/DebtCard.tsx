import DebtCard from '../DebtCard';

export default function DebtCardExample() {
  return (
    <div className="p-4">
      <DebtCard
        id="1"
        name="Student Loan Provider"
        remaining={11750}
        total={25000}
        interestRate={4.5}
        minPayment={250}
        lastPayment="Sep 29, 2025"
        onMakePayment={(id) => console.log('Make payment clicked for debt:', id)}
      />
    </div>
  );
}
