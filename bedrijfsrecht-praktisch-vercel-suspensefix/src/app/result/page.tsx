import { Suspense } from "react";
import ResultClient from "./ResultClient";

export default function Page() {
  return (
    <Suspense fallback={<div className="container"><div className="header"><div><div className="h1">Uitslag</div><div className="muted small">Laden…</div></div></div></div>}>
      <ResultClient />
    </Suspense>
  );
}
