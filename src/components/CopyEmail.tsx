"use client";

import { useEffect, useState } from "react";
import { copyText } from "@/lib/site";
import { Check, Copy } from "./Icons";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button type="button" className="btn btn-ghost" onClick={async () => setCopied(await copyText(email))}>
      <span aria-live="polite">{copied ? "Copied!" : email}</span>
      {copied ? <Check /> : <Copy />}
    </button>
  );
}
