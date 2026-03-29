import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Interlocking from './pages/services/Interlocking';
import RetainingWalls from './pages/services/RetainingWalls';
import LandscapeDesign from './pages/services/LandscapeDesign';
import CompositeDecking from './pages/services/CompositeDecking';
import About from './pages/About';
import ServiceAreas from './pages/ServiceAreas';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Process from './pages/Process';
import BuyersGuidePage from './pages/BuyersGuidePage';
import DiscoveryCall from './pages/DiscoveryCall';
import ProjectCostEstimator from './pages/ProjectCostEstimator';
import SovereignRemote from './pages/SovereignRemote';

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/interlocking-barrie" element={<Interlocking />} />
            <Route path="/services/retaining-walls-barrie" element={<RetainingWalls />} />
            <Route path="/services/landscape-design-barrie" element={<LandscapeDesign />} />
            <Route path="/services/composite-decking-barrie" element={<CompositeDecking />} />
            <Route path="/about" element={<About />} />
            <Route path="/service-areas" element={<ServiceAreas />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/process" element={<Process />} />
            <Route path="/buyers-guide" element={<BuyersGuidePage />} />
            <Route path="/book-call" element={<DiscoveryCall />} />
            <Route path="/cost-estimator" element={<ProjectCostEstimator />} />
            <Route path="/remote" element={<SovereignRemote />} />
            {/* Fallback to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
}
