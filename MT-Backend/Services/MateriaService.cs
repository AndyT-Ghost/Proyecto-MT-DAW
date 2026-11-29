using MTBackend.Models;

namespace MTBackend.Services
{
    public class MateriaService
    {
        private readonly List<Materia> materias = new()
        {
            new Materia {Id = 1, Nombre = "Desarrollo de Aplicaciones Web Avanzado", Nivel = 7},
            new Materia {Id = 2, Nombre = "Desarrollo de Aplicaciones Web", Nivel = 6}
        };

        public List<Materia> ObtenerTodos()
        {
            return materias;
        }

        public Materia? ObtenerPorId(int id)
        {
            return materias.FirstOrDefault(m => m.Id == id);
        }

        public Materia Agregar(Materia nuevaMateria)
        {
            nuevaMateria.Id = materias.Count > 0
                ? materias.Max(m => m.Id) + 1
                : 1;

            materias.Add(nuevaMateria);

            return nuevaMateria;
        }

        public Materia? Actualizar(int id, Materia materiaActualizada)
        {
            var materia = ObtenerPorId(id);

            if (materia == null)
            {
                return null;
            }

            materia.Nombre = materiaActualizada.Nombre;
            materia.Nivel = materiaActualizada.Nivel;        

            return materia;
        }

        public bool Eliminar(int id)
        {
            var materia = ObtenerPorId(id);

            if (materia == null)
            {
                return false;
            }

            materias.Remove(materia);

            return true;
        }
    }
}