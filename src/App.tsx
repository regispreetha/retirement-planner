import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import HomePage from './pages/HomePage';
import OnboardingPage from './pages/OnboardingPage';
import FlowchartPage from './pages/FlowchartPage';
import LifeInsurancePage from './pages/LifeInsurancePage';
import AnnuitiesPage from './pages/AnnuitiesPage';
import WillsPage from './pages/WillsPage';
import TrustsPage from './pages/TrustsPage';
import RecommendationsPage from './pages/RecommendationsPage';
import DisclaimersPage from './pages/DisclaimersPage';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/flowchart" element={<FlowchartPage />} />
              <Route path="/life-insurance" element={<LifeInsurancePage />} />
              <Route path="/annuities" element={<AnnuitiesPage />} />
              <Route path="/wills" element={<WillsPage />} />
              <Route path="/trusts" element={<TrustsPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
              <Route path="/disclaimers" element={<DisclaimersPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
