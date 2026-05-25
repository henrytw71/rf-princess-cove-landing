"use client";

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-cream px-5 py-8 text-center text-xs text-slate">
      <p>R&F Princess Cove · Johor Bahru</p>
      <p className="mt-2">
        Icons by{" "}
        <a
          href="https://www.flaticon.com/uicons"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-ink"
        >
          Flaticon Uicons
        </a>
        {" · "}Images reference{" "}
        <a
          href="https://rfprincesscovejb.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-ink"
        >
          rfprincesscovejb.com
        </a>
      </p>
    </footer>
  );
}
