
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from './Chatbot';

import './DashboardLayout.css';

function DashboardLayout({ children }) {
  return (
    <div className="cp-dashboard-shell">
      <Navbar />

      <main className="cp-dashboard-content">
        {children}
      </main>

      <Footer />

      <Chatbot />
    </div>
  );
}

export default DashboardLayout;
