using System.Text.Json;
using PharmacyApi.Models;

namespace PharmacyApi.Services;

public class MedicineService
{
    private readonly string _filePath;
    private readonly JsonSerializerOptions _jsonOptions = new() { WriteIndented = true };

    public MedicineService(IWebHostEnvironment env)
    {
        _filePath = Path.Combine(env.ContentRootPath, "Data", "medicines.json");
    }

    public List<Medicine> GetAll(string? search = null)
    {
        var medicines = ReadAll();
        if (!string.IsNullOrWhiteSpace(search))
            medicines = medicines.Where(m => m.FullName.Contains(search, StringComparison.OrdinalIgnoreCase)).ToList();
        return medicines;
    }

    public Medicine? GetById(int id) => ReadAll().FirstOrDefault(m => m.Id == id);

    public Medicine Add(Medicine medicine)
    {
        var medicines = ReadAll();
        medicine.Id = medicines.Any() ? medicines.Max(m => m.Id) + 1 : 1;
        medicines.Add(medicine);
        WriteAll(medicines);
        return medicine;
    }

    public bool Update(Medicine medicine)
    {
        var medicines = ReadAll();
        var index = medicines.FindIndex(m => m.Id == medicine.Id);
        if (index < 0) return false;
        medicines[index] = medicine;
        WriteAll(medicines);
        return true;
    }

    public bool UpdateQuantity(int id, int newQuantity)
    {
        var medicines = ReadAll();
        var medicine = medicines.FirstOrDefault(m => m.Id == id);
        if (medicine == null) return false;
        medicine.Quantity = newQuantity;
        WriteAll(medicines);
        return true;
    }

    private List<Medicine> ReadAll()
    {
        if (!File.Exists(_filePath)) return new List<Medicine>();
        var json = File.ReadAllText(_filePath);
        return JsonSerializer.Deserialize<List<Medicine>>(json, _jsonOptions) ?? new List<Medicine>();
    }

    private void WriteAll(List<Medicine> medicines)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);
        File.WriteAllText(_filePath, JsonSerializer.Serialize(medicines, _jsonOptions));
    }
}
