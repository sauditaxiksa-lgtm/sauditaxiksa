"use client";
import { useRef } from "react";

/** The passenger's name over the whole screen, for the driver to hold up at arrivals. */
export function NameSign({ name, open, close }: { name: string; open: string; close: string }) {
  const box = useRef<HTMLDialogElement>(null), lock = useRef<WakeLockSentinel | null>(null);
  // Sized by the longest word and the number of words, so that the name fits a phone held either way.
  const words = name.trim().split(/\s+/), longest = Math.max(...words.map((w) => w.length), 4);
  const show = async () => {
    box.current?.showModal();
    // Keeps the screen on where the phone allows it.
    try { const l = await navigator.wakeLock.request("screen"); if (box.current?.open) lock.current = l; else await l.release(); } catch { /* The sign works without it. */ }
  };
  return (
    <>
      <button type="button" className="btn btn-line w-full" onClick={show}>{open}</button>
      <dialog ref={box} onClose={() => { lock.current?.release().catch(() => {}); lock.current = null; }} className="m-0 h-dvh max-h-none w-screen max-w-none bg-white text-brand backdrop:bg-white">
        <div className="flex h-full flex-col items-center justify-between gap-4 p-5">
          <p className="text-xl font-semibold" dir="ltr">SaudiTaxi<span className="ms-1 rounded bg-brand px-1.5 py-0.5 text-white">KSA</span></p>
          <p dir="auto" className="max-w-full text-center font-semibold leading-tight" style={{ fontSize: `min(${Math.floor(140 / longest)}vw, ${Math.floor(46 / words.length)}vh, 12rem)`, overflowWrap: "anywhere" }}>{name}</p>
          <button type="button" className="btn btn-line" onClick={() => box.current?.close()}>{close}</button>
        </div>
      </dialog>
    </>
  );
}
