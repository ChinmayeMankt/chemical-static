"use client"; // runs in the browser because sharing and clipboard need browser APIs

import { useState } from "react"; // React hook for local state

// The message shared alongside the link, kept short so WhatsApp shows it cleanly.
const SHARE_TEXT = "You know you shouldn't take it personally, so why can't you stop? Sometimes it is a biological baseline running on thin margins. Chemical Static is a calm guide to telling the difference, and to reading ferritin, B12 and vitamin D on Indian lab reports."; // share message that leads with the same hook as the OG image

// The share buttons component.
export default function ShareButtons() { // renders share, WhatsApp, X and copy buttons
  const [status, setStatus] = useState(""); // short confirmation text after an action

  // Get the current page address at click time so it works on any domain.
  const pageUrl = () => window.location.href.split("#")[0]; // the URL without any section anchor

  // Copy the link, with an old browser fallback.
  const copyLink = async () => { // runs on click
    const text = pageUrl(); // the link to copy
    try { await navigator.clipboard.writeText(text); } // modern clipboard API
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); } // fallback via a hidden text box
    setStatus("Link copied"); // confirm to the reader
  }; // end of copyLink

  // Use the phone's native share sheet when available, else copy the link.
  const nativeShare = async () => { // runs on click
    if (navigator.share) { // the browser supports the Web Share API
      try { await navigator.share({ title: "Chemical Static", text: SHARE_TEXT, url: pageUrl() }); setStatus(""); } // open the share sheet
      catch { /* the reader closed the sheet; nothing to do */ } // ignore cancellations
    } else { await copyLink(); } // no share sheet, so fall back to copying
  }; // end of nativeShare

  // Open WhatsApp with the message and link prefilled.
  const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${pageUrl()}`)}`, "_blank", "noopener"); // WhatsApp share link

  // Open X with the message and link prefilled.
  const x = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(pageUrl())}`, "_blank", "noopener"); // X share link

  // Shared button styling.
  const btn = "rounded-lg px-4 py-2 text-sm font-medium ring-1 transition"; // base classes

  return ( // start of markup
    <div className="flex flex-wrap items-center gap-2"> {/* row of buttons */}
      <button type="button" onClick={nativeShare} className={`${btn} bg-slate-900 text-white ring-slate-900 hover:bg-slate-800`}>Share</button> {/* native share or copy */}
      <button type="button" onClick={whatsapp} className={`${btn} bg-white text-slate-800 ring-slate-300 hover:ring-teal-600`}>WhatsApp</button> {/* WhatsApp share */}
      <button type="button" onClick={x} className={`${btn} bg-white text-slate-800 ring-slate-300 hover:ring-teal-600`}>Post on X</button> {/* X share */}
      <button type="button" onClick={copyLink} className={`${btn} bg-white text-slate-800 ring-slate-300 hover:ring-teal-600`}>Copy link</button> {/* copy link */}
      <span role="status" className="text-sm text-teal-700">{status}</span> {/* confirmation text */}
    </div> /* end of row */
  ); // end of markup
} // end of ShareButtons
