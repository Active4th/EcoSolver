import EcoSolverApp from '@/components/EcoSolverApp';
import {loadEcoSolverData} from '@/lib/content-loader';

export default function HomePage() {
  const data = loadEcoSolverData();
  return <EcoSolverApp initialData={data} />;
}
