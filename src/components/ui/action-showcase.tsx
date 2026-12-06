"use client";

import { ArrowUpRight, Bookmark, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./button";

export function ActionShowcase() {
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <>
      <div className="component-row">
        <Button onClick={() => setMessage("Primary action selected.")}>Primary action <ArrowUpRight aria-hidden="true" size={15} /></Button>
        <Button onClick={() => setMessage("Secondary action selected.")} variant="secondary">Secondary</Button>
        <Button onClick={() => setMessage("Outline action selected.")} variant="outline">Outline</Button>
        <Button onClick={() => setMessage("Quiet action selected.")} variant="quiet">Quiet</Button>
      </div>
      <div className="component-row">
        <Button disabled>Disabled</Button>
        <Button onClick={() => setMessage("Danger action selected.")} size="sm" variant="danger">Danger</Button>
        <IconButton aria-pressed={saved} label={saved ? "Remove saved style" : "Save style sample"} onClick={() => { setSaved((current) => !current); setMessage(saved ? "Style sample removed." : "Style sample saved."); }} variant="outline">
          {saved ? <Check aria-hidden="true" size={17} /> : <Bookmark aria-hidden="true" size={17} />}
        </IconButton>
        <span className="component-row__hint"><Sparkles aria-hidden="true" size={14} /> Interactive examples</span>
      </div>
      <p aria-live="polite" className="component-action-feedback">{message || "Choose an action to preview its response."}</p>
    </>
  );
}
