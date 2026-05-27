using System.Text.Json;
using PharmacyApi.Models;

namespace PharmacyApi.Services;

public class SaleService
{
    private readonly string _filePath;
    private readonly JsonSerializerOptions _jsonOptions = new() { WriteIndented = true };

    public SaleService(IWebHostEnvironment env)
    {
        _filePath = Path.Combine(env.ContentRootPath, "Data", "sales.json");
    }

    public List<Sale> GetAll() => ReadAll();

    public Sale Add(Sale sale)
    {
        var sales = ReadAll();
        sale.Id = sales.Any() ? sales.Max(s => s.Id) + 1 : 1;
        sales.Add(sale);
        WriteAll(sales);
        return sale;
    }

    private List<Sale> ReadAll()
    {
        if (!File.Exists(_filePath)) return new List<Sale>();
        var json = File.ReadAllText(_filePath);
        return JsonSerializer.Deserialize<List<Sale>>(json, _jsonOptions) ?? new List<Sale>();
    }

    private void WriteAll(List<Sale> sales)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);
        File.WriteAllText(_filePath, JsonSerializer.Serialize(sales, _jsonOptions));
    }
}
