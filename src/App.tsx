import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AnimalsPage } from './pages/AnimalsPage';
import { AnimalDetailPage } from './pages/AnimalDetailPage';
import { HabitatsPage } from './pages/HabitatsPage';
import { CategoryPage } from './pages/CategoryPage';
import { ListsPage } from './pages/ListsPage';
import { ComparePage } from './pages/ComparePage';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './pages/StaticPages';

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/animals/" element={<AnimalsPage />} />
        <Route path="/animals/:id/" element={<AnimalDetailPage />} />
        <Route path="/habitats/" element={<HabitatsPage />} />
        <Route path="/habitats/:id/" element={<HabitatsPage />} />
        <Route path="/categories/:id/" element={<CategoryPage />} />
        <Route path="/lists/" element={<ListsPage />} />
        <Route path="/lists/:id/" element={<ListsPage />} />
        <Route path="/compare/" element={<ComparePage />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/privacy/" element={<PrivacyPage />} />
        <Route path="/terms/" element={<TermsPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}

export default App;
