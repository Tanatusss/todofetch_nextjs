import { countTodo } from '@/libs/data';
import SummararyCard from './summary-card';

type todoListProps = {
  excludeAction?: string[];
}

export default async  function StatusSummary() {
  const {completed, pending} = await countTodo();
  return (
    <>
      <SummararyCard title="Total" amount={completed + pending} />
      <SummararyCard title="Completed" amount={completed} />
      <SummararyCard title="Pending" amount={pending} />
    </>
  );
}
