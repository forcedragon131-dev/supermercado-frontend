import { Navigate, Route, Routes } from 'react-router-dom';
import AppNavbar from './components/layout/AppNavbar';
import HomePage from './pages/HomePage';
import ResourcePage from './components/resource/ResourcePage';
import { resources } from './config/resources';

function App() {
  return (
    <div className="bg-light min-vh-100">
      <AppNavbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ResourcePage resource={resources.products} />} />
          <Route path="/users" element={<ResourcePage resource={resources.users} />} />
          <Route path="/providers" element={<ResourcePage resource={resources.providers} />} />
          <Route path="/sales" element={<ResourcePage resource={resources.sales} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
