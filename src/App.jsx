import MainLayout from '@/templates/MainLayout';
import Home, { HOME_SECTIONS } from '@/screens/Home';

export default function App() {
  return (
    <MainLayout sections={HOME_SECTIONS}>
      <Home />
    </MainLayout>
  );
}
