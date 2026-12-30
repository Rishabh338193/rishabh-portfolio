"use client";
import { useState, useEffect, useRef } from "react";
import { Menu, ArrowUpRight, X } from "lucide-react";
import { motion } from "motion/react";
import type { Item } from "./content";
export function Nav({ links }: { links: string[] }) {
  const [open, toggle] = useState(false);
  return (
    <header>
      <nav>
        <a className="logo" href="/">
          RG<span>.</span>
        </a>
        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={open ? "open" : ""}>
          {["Home", ...links].map((x) => (
            <a key={x} onClick={() => toggle(false)} href={"/#" + x}>
              {x}
              {x === "Contact" && <ArrowUpRight size={16} />}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    let frame = 0;
    function draw(time: number) {
      g.clearRect(0, 0, 1100, 1100);
      const pts: number[][] = [];
      for (let i = 0; i < 156; i++) {
        const a = (i * Math.PI) / 78,
          r = 285 + 112 * Math.cos(3 * a),
          x = r * Math.cos(2 * a),
          y = r * Math.sin(2 * a),
          z = 160 * Math.sin(3 * a);
        for (let j = 0; j < 19; j++) {
          const b = j * 2.4 + i * 0.15 + time * 0.0002,
            s = 98 * Math.sqrt(j / 19),
            u = x + s * Math.cos(b),
            v = y + s * Math.sin(b);
          const X = 550 + u * 0.93 - v * 0.35,
            Y = 550 + u * 0.32 + v * 0.81 + z * 0.54,
            d = z - v * 0.38;
          pts.push([X, Y, d]);
          const color =
            d > 70 ? "45,212,191" : d < -80 ? "57,125,239" : "56,189,248";
          g.fillStyle = "rgba(" + color + "," + (0.68 + d / 950) + ")";
          g.beginPath();
          g.arc(X, Y, (i + j) % 29 === 0 ? 6 : 2 + d / 260, 0, 7);
          g.fill();
          g.strokeStyle = "rgba(" + color + ",.25)";
          g.beginPath();
          for (let k = 1; k < 42; k += 5) {
            const p = pts[pts.length - k - 1];
            if (p && (p[0] - X) ** 2 + (p[1] - Y) ** 2 < 7600) {
              g.moveTo(X, Y);
              g.lineTo(p[0], p[1]);
            }
          }
          g.stroke();
        }
      }
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        frame = window.setTimeout(() => draw(time + 80), 80);
    }
    draw(0);
    return () => clearTimeout(frame);
  }, []);
  return <canvas ref={ref} width="1100" height="1100" aria-hidden />;
}
export function Projects({ items }: { items: Item[] }) {
  const [filter, set] = useState("All");
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", "AI/ML", "Healthcare", "Full Stack", "IoT", "Research"].map(
          (x) => (
            <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
              {x}
            </button>
          ),
        )}
      </div>
      <div className="cards">
        {items
          .filter(
            (p) => filter === "All" || p.tags?.split("|").includes(filter),
          )
          .map((p) => (
            <motion.a
              initial={false}
              whileHover={{ borderColor: "#38bdf8" }}
              key={p.slug}
              href={"/projects/" + p.slug}
            >
              <ArrowUpRight className="float-right" />
              {p.asset && (
                <img loading="lazy" src={"/asset/" + p.asset} alt="" />
              )}
              <small>{p.tags?.replaceAll("|", " / ")}</small>
              <h3>{p.title}</h3>
              {p.body.split("\n")[0]}
            </motion.a>
          ))}
      </div>
    </>
  );
}
