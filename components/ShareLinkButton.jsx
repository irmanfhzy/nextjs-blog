"use client";
import { useState } from "react";
import { LinkIcon, CheckIcon } from "@heroicons/react/24/outline";

export default function ShareLinkButton() {
  const [copied, setCopied] = useState(false);

  function handleClick() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 rounded text-sm bg-gray-300 hover:bg-gray-400 px-2 py-1 transitionduration-200"
    >
      {copied ? (
        <CheckIcon className="h-4 w-4" />
      ) : (
        <LinkIcon className="h-4 w-4" />
      )}
      {copied ? "Link Copied" : "Share Link"}
    </button>
  );
}
