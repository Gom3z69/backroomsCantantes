import { useEffect, useState } from "react";

import {
  getData,
  deleteData,
  createData,
  updateData,
} from "../services/api";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import Card from "../components/Card";
import Modal from "../components/Modal";

const Dashboard = () => {
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    cancion: "",
    cantante: "",
    nacionalidad: "",
  });

  const [editingId, setEditingId] = useState(null);

  // 🔥 MODAL
  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [selectedId, setSelectedId] =
    useState(null);

  // 🔥 DATOS INICIALES
  const cancionesIniciales = [
    {
      id: 9,
      cancion: "fdfdfddfd",
      cantante: "Michael Jacksonfdfd",
      nacionalidad: "Estadounidense",
    },
    {
      id: 10,
      cancion: "Para ti",
      cantante: "Cuco",
      nacionalidad: "Mexicoestadounidense",
    },
    {
      id: 13,
      cancion: "Diamantes",
      cantante: "Natanael Cano",
      nacionalidad: "Mexicano",
    },
    {
      id: 14,
      cancion: "leo",
      cantante: "leo",
      nacionalidad: "africa",
    },
    {
      id: 15,
      cancion: "Mucho Corazón",
      cantante: "Luis Miguel",
      nacionalidad: "Mexicano",
    },
    {
      id: 16,
      cancion: "Sienna",
      cantante: "The Marías",
      nacionalidad: "Puertoriqueña",
    },
    {
      id: 17,
      cancion: "Little by little",
      cantante: "The Marías",
      nacionalidad: "Puertoriqueña",
    },
    {
      id: 18,
      cancion: "wqwqwq",
      cantante: "wqwqwq",
      nacionalidad: "wqwqwq",
    },
    {
      id: 19,
      cancion: "The Code",
      cantante: "Nemo",
      nacionalidad: "Neerlandes",
    },
    {
      id: 20,
      cancion: "OK",
      cantante: "Abel",
      nacionalidad: "Colombiano",
    },
  ];

  // 🔥 CARGAR DATOS
  const fetchData = async () => {
    try {
      const res = await getData();

      if (res.length === 0) {
        setData(cancionesIniciales);
      } else {
        setData(res);
      }
    } catch (error) {
      console.log(error);

      setData(cancionesIniciales);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 INPUTS
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 AGREGAR Y EDITAR
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.cancion ||
      !form.cantante ||
      !form.nacionalidad
    ) {
      return alert("Completa todos los campos");
    }

    try {
      if (editingId) {
        await updateData(editingId, form);

        setData(
          data.map((item) =>
            item.id === editingId
              ? { ...item, ...form }
              : item
          )
        );

        setEditingId(null);
      } else {
        const newSong = {
          id: Date.now(),
          ...form,
        };

        try {
          await createData(form);
        } catch {}

        setData([...data, newSong]);
      }

      setForm({
        cancion: "",
        cantante: "",
        nacionalidad: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 EDITAR
  const handleEdit = (item) => {
    setEditingId(item.id);

    setForm({
      cancion: item.cancion,
      cantante: item.cantante,
      nacionalidad: item.nacionalidad,
    });
  };

  // 🔥 ABRIR MODAL
  const handleDelete = (id) => {
    setSelectedId(id);

    setIsModalOpen(true);
  };

  // 🔥 CONFIRMAR ELIMINACIÓN
  const confirmDelete = async () => {
    try {
      await deleteData(selectedId);

      setData(
        data.filter(
          (item) => item.id !== selectedId
        )
      );
    } catch {
      setData(
        data.filter(
          (item) => item.id !== selectedId
        )
      );
    }

    setIsModalOpen(false);
  };

  // 🔥 LOADER
  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1 className="title">
          🎵 CRUD DE CANCIONES
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="song-form"
        >
          <input
            type="text"
            placeholder="Canción"
            name="cancion"
            value={form.cancion}
            onChange={handleChange}
          />

          <input
            type="text"
            placeholder="Cantante"
            name="cantante"
            value={form.cantante}
            onChange={handleChange}
          />

          <input
            type="text"
            placeholder="Nacionalidad"
            name="nacionalidad"
            value={form.nacionalidad}
            onChange={handleChange}
          />

          <button>
            {editingId
              ? "Actualizar"
              : "Agregar"}
          </button>
        </form>

        {/* CARDS */}
        <div className="cards">
          {data.map((item) => (
            <Card
              key={item.id}
              item={item}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          ))}
        </div>

        {/* MODAL */}
        <Modal
          isOpen={isModalOpen}
          title="Eliminar canción"
          message="¿Seguro que deseas eliminar este registro?"
          onConfirm={confirmDelete}
          onClose={() =>
            setIsModalOpen(false)
          }
        />
      </div>
    </>
  );
};

export default Dashboard;