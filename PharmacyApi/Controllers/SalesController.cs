using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SalesController : ControllerBase
{
    private readonly SaleService _saleService;
    private readonly MedicineService _medicineService;

    public SalesController(SaleService saleService, MedicineService medicineService)
    {
        _saleService = saleService;
        _medicineService = medicineService;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_saleService.GetAll());
    }

    [HttpPost]
    public IActionResult RecordSale([FromBody] CreateSaleRequest request)
    {
        var medicine = _medicineService.GetById(request.MedicineId);
        if (medicine == null) return NotFound("Medicine not found.");
        if (medicine.Quantity < request.QuantitySold)
            return BadRequest("Insufficient stock.");

        var sale = new Sale
        {
            MedicineId = medicine.Id,
            MedicineName = medicine.FullName,
            QuantitySold = request.QuantitySold,
            UnitPrice = medicine.Price,
            TotalAmount = medicine.Price * request.QuantitySold,
            SaleDate = DateTime.UtcNow
        };

        _medicineService.UpdateQuantity(medicine.Id, medicine.Quantity - request.QuantitySold);
        var created = _saleService.Add(sale);
        return Ok(created);
    }
}
