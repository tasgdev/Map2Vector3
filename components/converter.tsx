"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Input } from "@/components/motion/input";
import { convertCoordinate, validPlayer } from "@/lib/coordinates";

type CopyActionProps = { value: string | null; label: string };

function CopyAction({ value, label }: CopyActionProps) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    if (value === null) return;
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("error");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  }
  return (
    <div className="copy-action">
      <button
        type="button"
        className="copy-button"
        disabled={value === null}
        onClick={copy}
        aria-label={label}
      >
        {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
        <span>{state === "copied" ? "Copied" : "Copy"}</span>
      </button>
      <span
        className={state === "error" ? "copy-error" : "sr-only"}
        role="status"
      >
        {state === "error"
          ? "Copy unavailable. Select the text to copy manually."
          : state === "copied"
            ? `${label}: copied to clipboard.`
            : ""}
      </span>
    </div>
  );
}

function Command({
  name,
  value,
  placeholder,
}: {
  name: string;
  value: string | null;
  placeholder: string;
}) {
  return (
    <div className="command-line">
      <code className={value === null ? "placeholder" : ""}>
        {value ?? placeholder}
      </code>
      <CopyAction key={value} value={value} label={`Copy ${name} command`} />
    </div>
  );
}

export function Converter() {
  const [x, setX] = useState("");
  const [z, setZ] = useState("");
  const [player, setPlayer] = useState("");
  const convertedX = convertCoordinate(x);
  const convertedZ = convertCoordinate(z);
  const ready = convertedX !== null && convertedZ !== null;
  const coordinates = ready ? `${convertedX}, ${convertedZ}` : null;
  const invalid =
    (x !== "" && convertedX === null) || (z !== "" && convertedZ === null);
  const playerReady = validPlayer(player);
  const inputClasses = {
    label: "input-label",
    field: "input-field",
    input: "coordinate-input",
  };

  return (
    <section className="converter" aria-label="ER:LC coordinate converter">
      <div className="input-grid">
        <Input
          label="LocationX"
          id="location-x"
          value={x}
          onChange={setX}
          placeholder="0"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          maxLength={40}
          classNames={inputClasses}
          aria-invalid={!!x && convertedX === null}
          aria-describedby={invalid ? "coordinate-error" : undefined}
        />
        <Input
          label="LocationZ"
          id="location-z"
          value={z}
          onChange={setZ}
          placeholder="0"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          maxLength={40}
          classNames={inputClasses}
          aria-invalid={!!z && convertedZ === null}
          aria-describedby={invalid ? "coordinate-error" : undefined}
        />
      </div>
      {invalid && (
        <p id="coordinate-error" className="error" role="alert">
          Enter numbers without commas.
        </p>
      )}
      <div className="result">
        <span className="result-label">
          Vector3 <span>X / Z</span>
        </span>
        <output htmlFor="location-x location-z">{coordinates ?? "-, -"}</output>
        <CopyAction
          key={coordinates}
          value={coordinates}
          label="Copy X and Z coordinates"
        />
      </div>
      <div className="commands">
        <Command
          name=":toc"
          value={coordinates === null ? null : `:toc ${coordinates}`}
          placeholder=":toc X, Z"
        />
        <Input
          label="Player (optional)"
          id="player"
          placeholder="Roblox username"
          value={player}
          onChange={setPlayer}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={20}
          classNames={inputClasses}
          aria-invalid={!!player && !playerReady}
          aria-describedby={player && !playerReady ? "player-error" : undefined}
        />
        {player && !playerReady && (
          <p id="player-error" className="error" role="alert">
            Use letters, numbers, or underscores.
          </p>
        )}
        <Command
          name=":tpc"
          value={
            coordinates !== null && playerReady
              ? `:tpc ${player.trim()} ${coordinates}`
              : null
          }
          placeholder=":tpc Player X, Z"
        />
      </div>
    </section>
  );
}
