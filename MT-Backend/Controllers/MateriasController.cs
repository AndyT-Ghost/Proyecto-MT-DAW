using Microsoft.AspNetCore.Mvc;
using MTBackend.Models;
using MTBackend.Services;

namespace MTBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MateriasController : ControllerBase
    {
        private readonly MateriaService _MateriaService;
        //Guarda una referencia al servicio

        public MateriasController(MateriaService materiaService)
        {
            _MateriaService = materiaService;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_MateriaService.ObtenerTodos());
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var materia = _MateriaService.ObtenerPorId(id);

            if (materia == null)
            {
                return NotFound();
            }

            return Ok(materia);
        }

        [HttpPost]
        public IActionResult Post([FromBody] Materia nuevaMateria)
        {
            var materiaCreada = _MateriaService.Agregar(nuevaMateria);
            return Created("", materiaCreada);
        }

        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Materia materiaActualizada)
        {
            var materia = _MateriaService.Actualizar(id, materiaActualizada);

            if (materia == null)
            {
                return NotFound();
            }

            return Ok(materia);
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var eliminada = _MateriaService.Eliminar(id);

            if (!eliminada)
            {
                return NotFound();
            }

            return Ok(new { mensaje = "Materia eliminada correctamente" });
        }
    }
}