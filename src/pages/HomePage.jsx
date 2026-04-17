import { Link } from 'react-router-dom';

const modules = [
  {
    title: 'Productos',
    description: 'Consulta, crea, edita y elimina productos.',
    to: '/products',
  },
  {
    title: 'Usuarios',
    description: 'Administra los usuarios del sistema.',
    to: '/users',
  },
  {
    title: 'Proveedores',
    description: 'Gestiona la información de los proveedores.',
    to: '/providers',
  },
  {
    title: 'Ventas',
    description: 'Registra y visualiza las ventas realizadas.',
    to: '/sales',
  },
];

function HomePage() {
  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="page-card card p-4 p-lg-5">
          <span className="badge badge-soft align-self-start mb-3">React + Axios + Bootstrap</span>
          <h1 className="display-6 fw-bold mb-3">Frontend SPA del Supermercado</h1>
          <p className="text-secondary mb-4">
            Esta aplicación cumple con la estructura pedida en el taller: navegación con react-router-dom,
            consumo de API REST con Axios, módulos CRUD para productos, usuarios, proveedores y ventas,
            e interfaz responsiva con Bootstrap.
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Link className="btn btn-primary" to="/products">
              Ir a Productos
            </Link>
            <Link className="btn btn-outline-primary" to="/sales">
              Ir a Ventas
            </Link>
          </div>
        </div>
      </div>

      {modules.map((module) => (
        <div className="col-12 col-md-6" key={module.title}>
          <div className="card page-card module-card h-100">
            <div className="card-body p-4">
              <h2 className="h4 fw-bold">{module.title}</h2>
              <p className="text-secondary mb-4">{module.description}</p>
              <Link to={module.to} className="btn btn-outline-primary">
                Abrir módulo
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HomePage;
