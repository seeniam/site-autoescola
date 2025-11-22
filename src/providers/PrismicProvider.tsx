import { getSettings } from "@/lib/getSettings";

export async function PrismicSettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <div
      style={{
        ["--primary-color" as any]: settings.cor_primaria,
        ["--secondary-color" as any]: settings.cor_secundaria,
      }}
    >
      {/* Se quiser usar context client-side também, pode fazer aqui */}
      {children}
    </div>
  );
}
