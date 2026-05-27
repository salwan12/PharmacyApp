using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicinesController : ControllerBase
{
    private readonly MedicineService _medicineService;

    public MedicinesController(MedicineService medicineService)
    {
        _medicineService = medicineService;
    }

    [HttpGet]
    public IActionResult GetAll([FromQuery] string? search)
    {
        return Ok(_medicineService.GetAll(search));
    }

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var medicine = _medicineService.GetById(id);
        if (medicine == null) return NotFound();
        return Ok(medicine);
    }

    [HttpPost]
    public IActionResult Add([FromBody] Medicine medicine)
    {
        var created = _medicineService.Add(medicine);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, [FromBody] Medicine medicine)
    {
        medicine.Id = id;
        if (!_medicineService.Update(medicine)) return NotFound();
        return Ok(medicine);
    }
}
