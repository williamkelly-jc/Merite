namespace Merite.Administration;

public static class AdministrationDbProperties
{
    public const string ConnectionStringName = "MeriteAdministrationDb";
    public static string DbTablePrefix { get; set; } = "Administration";

    public static string DbSchema { get; set; } = null;
}
