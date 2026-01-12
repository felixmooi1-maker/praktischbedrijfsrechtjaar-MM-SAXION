import { Suspense } from "react";
import QuizClient from "./QuizClient";

export default function Page() {
  return (
    <Suspense fallback={<div className="container"><div className="header"><div><div className="h1">Quiz</div><div className="muted small">Laden…</div></div></div></div>}>
      <QuizClient />
    </Suspense>
  );
}
