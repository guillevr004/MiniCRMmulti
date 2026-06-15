import { useState } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const [clientes, setClientes] = useState([
    {
      id: 1,
      nombre: 'Carlos Mendoza',
      edad: 28,
      correo: 'carlos@gmail.com',
      telefono: '3001234567',
      ciudad: 'Barranquilla',
      profesion: 'Ingeniero',
      descripcion: 'Cliente interesado en servicios de desarrollo web.'
    },
    {
      id: 2,
      nombre: 'Laura Pérez',
      edad: 24,
      correo: 'laura@gmail.com',
      telefono: '3019876543',
      ciudad: 'Bogotá',
      profesion: 'Diseñadora',
      descripcion: 'Busca mejorar la imagen digital de su negocio.'
    }
  ])

  function agregarCliente(nuevoCliente) {
    setClientes([...clientes, nuevoCliente])
  }

  return (
    <div>
      <nav className="navbar">
        <h2>Mini CRM</h2>
        <div>
          <Link to="/">Clientes</Link>
          <Link to="/crear">Crear cliente</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<ListaClientes clientes={clientes} />} />
        <Route path="/cliente/:id" element={<DetalleCliente clientes={clientes} />} />
        <Route path="/crear" element={<CrearCliente clientes={clientes} agregarCliente={agregarCliente} />} />
      </Routes>
    </div>
  )
}

function ListaClientes({ clientes }) {
  return (
    <section className="container">
      <h1>Lista de Clientes</h1>

      <div className="grid">
        {clientes.map((cliente) => (
          <Link to={`/cliente/${cliente.id}`} className="card" key={cliente.id}>
            <h3>{cliente.nombre}</h3>
            <p><strong>Correo:</strong> {cliente.correo}</p>
            <p><strong>Ciudad:</strong> {cliente.ciudad}</p>
            <p><strong>Profesión:</strong> {cliente.profesion}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

function DetalleCliente({ clientes }) {
  const { id } = useParams()
  const cliente = clientes.find((c) => c.id === Number(id))

  if (!cliente) {
    return (
      <section className="container">
        <h1>Cliente no encontrado</h1>
        <Link className="btn" to="/">Volver</Link>
      </section>
    )
  }

  return (
    <section className="container">
      <div className="detalle">
        <h1>{cliente.nombre}</h1>
        <p><strong>ID:</strong> {cliente.id}</p>
        <p><strong>Edad:</strong> {cliente.edad}</p>
        <p><strong>Correo:</strong> {cliente.correo}</p>
        <p><strong>Teléfono:</strong> {cliente.telefono}</p>
        <p><strong>Ciudad:</strong> {cliente.ciudad}</p>
        <p><strong>Profesión:</strong> {cliente.profesion}</p>
        <p><strong>Descripción:</strong> {cliente.descripcion}</p>

        <Link className="btn" to="/">Volver al listado</Link>
      </div>
    </section>
  )
}

function CrearCliente({ clientes, agregarCliente }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    nombre: '',
    edad: '',
    correo: '',
    telefono: '',
    ciudad: '',
    profesion: '',
    descripcion: ''
  })

  function manejarCambio(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  function manejarEnvio(e) {
    e.preventDefault()

    if (
      form.nombre.trim() === '' ||
      form.edad.trim() === '' ||
      form.correo.trim() === '' ||
      form.telefono.trim() === '' ||
      form.ciudad.trim() === '' ||
      form.profesion.trim() === '' ||
      form.descripcion.trim() === ''
    ) {
      alert('Todos los campos son obligatorios')
      return
    }

    const nuevoCliente = {
      id: clientes.length + 1,
      ...form
    }

    agregarCliente(nuevoCliente)
    navigate('/')
  }

  return (
    <section className="container">
      <h1>Crear Cliente</h1>

      <form className="formulario" onSubmit={manejarEnvio}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={manejarCambio} />
        <input name="edad" placeholder="Edad" value={form.edad} onChange={manejarCambio} />
        <input name="correo" placeholder="Correo" value={form.correo} onChange={manejarCambio} />
        <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={manejarCambio} />
        <input name="ciudad" placeholder="Ciudad" value={form.ciudad} onChange={manejarCambio} />
        <input name="profesion" placeholder="Profesión" value={form.profesion} onChange={manejarCambio} />
        <textarea name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={manejarCambio}></textarea>

        <button type="submit">Guardar cliente</button>
      </form>
    </section>
  )
}

export default App