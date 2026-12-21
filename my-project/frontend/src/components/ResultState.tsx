export function ResultState({
  loading,
  error,
  language = "en"
}: {
  loading: boolean;
  error: string | null;
  language?: "en" | "de";
}) {
  if (loading) {
    return (
      <p className="result-state" role="status">
        {language === "en" ? "Preparing menu suggestions..." : "Menüvorschläge werden erstellt..."}
      </p>
    );
  }
  if (error) {
    return <p className="result-state error" role="alert">{error}</p>;
  }
  return null;
}
