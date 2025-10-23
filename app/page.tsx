// Folder: src/app/page.tsx
// Assumes you created the app with: TypeScript + src + Tailwind + App Router
// npx create-next-app@latest my-portfolio --typescript --src-dir --app --tailwind

"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSpringboot,
} from "react-icons/si";

// function useTypewriter(lines: string[], speed = 40, pause = 900) {
//   const [text, setText] = useState("");
//   const [i, setI] = useState(0); // which line
//   const [j, setJ] = useState(0); // which char
//   const [done, setDone] = useState(false);
//   const timer = useRef<number | null>(null);

//   useEffect(() => {
//     if (done) return;
//     const line = lines[i] ?? "";

//     if (j <= line.length) {
//       timer.current = window.setTimeout(() => {
//         setText(lines.slice(0, i).join("\n") + line.slice(0, j));
//         setJ(j + 1);
//       }, speed);
//       console.log("timer: ", timer.current)
//     } else {
//       // line finished
//       if (i < lines.length - 1) {
//         timer.current = window.setTimeout(() => {
//           setText((t) => t + "\n");
//           setI(i + 1);
//           setJ(0);
//         }, pause);
//       } else {
//         setDone(true);
//       }
//     }
//     return () => {
//       if (timer.current) window.clearTimeout(timer.current);
//     };
//   }, [i, j, lines, speed, pause, done]);

//   return { text, done };
// }
export function useTypewriterArray(
  contents: string[],
  speed = 28, // ms per char
  pause = 700 // ms between lines
) {
  const [parts, setParts] = useState<string[]>(() =>
    Array(contents.length).fill("")
  );
  const [i, setI] = useState(0); // which content index we're typing
  const [j, setJ] = useState(0); // which char within that content
  const [done, setDone] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (done) return;
    const line = contents[i] ?? "";
    if (j <= line.length) {
      timer.current = window.setTimeout(() => {
        setParts((prev) => {
          const next = [...prev];
          next[i] = line.slice(0, j);
          return next;
        });
        setJ(j + 1);
      }, speed);
    } else {
      // current line finished
      if (i < contents.length - 1) {
        timer.current = window.setTimeout(() => {
          setI(i + 1);
          setJ(0);
        }, pause);
      } else {
        setDone(true);
      }
    }

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [i, j, contents, speed, pause, done]);

  return { parts, done, activeIndex: done ? -1 : i };
}

export default function Home() {
  //   const { text } = useTypewriter([
  //     "Hi, I'm Mohamad Habeel.",
  //     "Full‑Stack Developer (Spring Boot · React · Next.js).",
  //     "I build fast, accessible, AI‑powered web apps.",
  //   ], 50, 700);
  const { parts, activeIndex } = useTypewriterArray(
    [
      "Hi, I'm Mohamad Habeel", // 0 -> inside <h1>
      "Full-Stack Developer | Spring Boot + React + Next.js", // 1 -> inside <p>
      "Contact Me", // 2 -> inside <a>
      "Mohamadhabeel@gmail.com"
    ],
    26, // speed
    650 // pause between lines
  );
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* NAV */}
      <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="font-extrabold tracking-tight text-xl">
          <img id="myLogo" src="/my-logo1.png" alt="Profile" />
        </div>
        <nav className="hidden sm:flex gap-6 text-sm text-slate-300">
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#skills" className="hover:text-white">
            Skills
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-6 pt-10 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            <span className="nameTr inline-block bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Mohamad Habeel
            </span>
          </h1>
          {/* <pre className="mt-5 whitespace-pre-wrap text-slate-300 text-lg leading-relaxed min-h-[6.5rem] border-l border-slate-800 pl-4">
            {parts}
          </pre> */}
          <div className="mt-6 photoTr">
            <Image
              src="/mh-photo-1.png" // put your image name here
              alt="Mohamad Habeel" // accessibility text
              width={200} // adjust to your liking
              height={100}
              className="rounded-full border-4 border-teal-500 shadow-lg shadow-teal-500/20 transition-transform duration-500 hover:scale-105 hover:shadow-teal-400/30 object-cover"
            />
          </div>
          <div className="mt-6 flex gap-3">
            <a
              href="#projects"
              className="px-4 py-2 rounded-lg bg-teal-500 text-slate-950 font-semibold hover:bg-teal-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 md:-inset-6 bg-gradient-to-tr from-teal-500/20 to-cyan-500/10 blur-2xl rounded-3xl" />
          <div className="relative bg-slate-900/60 border border-slate-800 rounded-2xl p-6 codecard overflow-hidden">
            <pre className="whitespace-pre-wrap overflow-x-auto max-w-full">
              <code>
                {/* <div class="profile-card"> */}
                <span className="tok-bracket">&lt;</span>
                <span className="tok-tag">div</span>{" "}
                <span className="tok-attr">class</span>
                <span className="tok-op">=</span>
                <span className="tok-string">"profile-card"</span>
                <span className="tok-bracket">&gt;</span>
                {"\n"}
                {/*   <h1>...</h1> */}
                {"  "}
                <span className="tok-bracket">&lt;</span>
                <span className="tok-tag">h1</span>
                <span className="tok-bracket">&gt;</span>
                <span className="tok-entity">
                  {parts[0]}
                  {activeIndex === 0 && <span className="caret">|</span>}
                </span>
                <span className="tok-bracket">&lt;/</span>
                <span className="tok-tag">h1</span>
                <span className="tok-bracket">&gt;</span>
                {"\n"}
                {/*   <p>...</p> */}
                {"  "}
                <span className="tok-bracket">&lt;</span>
                <span className="tok-tag">p</span>
                <span className="tok-bracket">&gt;</span>
                <span className="tok-entity">
                  {parts[1]}
                  {activeIndex === 1 && <span className="caret">|</span>}
                </span>
                <span className="tok-bracket">&lt;/</span>
                <span className="tok-tag">p</span>
                <span className="tok-bracket">&gt;</span>
                {"\n"}
                {/*   <a href="mailto:...">...</a> */}
                {"  "}
                <span className="tok-bracket">&lt;</span>
                <span className="tok-tag">a</span>{" "}
                <span className="tok-attr">href</span>
                <span className="tok-op">=</span>
                <span className="tok-string">{parts[3]}</span>
                <span className="tok-bracket">&gt;</span>
                <span className="tok-entity">
                  {parts[2]}
                  {activeIndex === 2 && <span className="caret">|</span>}
                </span>
                <span className="tok-bracket">&lt;/</span>
                <span className="tok-tag">a</span>
                <span className="tok-bracket">&gt;</span>
                {"\n"}
                {/* </div> */}
                <span className="tok-bracket">&lt;/</span>
                <span className="tok-tag">div</span>
                <span className="tok-bracket">&gt;</span>
              </code>
            </pre>
          </div>
        </div>
        <div className="col-span-2 w-full flex justify-center mt-10">
  {/* 3D scene */}
  <div className="relative w-56 h-56 sm:w-64 sm:h-64 [perspective:700px] overflow-hidden">
    {/* cube */}
    <div className="absolute inset-0 [transform-style:preserve-3d] ispinY">
      <SiReact size={100} color="#61DBFB" className="iFace iFront left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <SiSpringboot size={100} className="text-green-500  iFace iRight left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <SiNextdotjs size={100} className="text-gray-200  iFace iBack  left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <SiPostgresql size={100} className="text-sky-500   iFace iLeft  left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  </div>
</div>

      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">Projects</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <article className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold">AI Support Bot</h3>
            <p className="mt-2 text-slate-300">
              Customer support chatbot with RAG on product docs (OpenAI +
              Next.js + PostgreSQL).
            </p>
            <a
              href="#"
              className="mt-3 inline-block text-teal-400 hover:underline"
            >
              View repo →
            </a>
          </article>
          <article className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
            <h3 className="font-semibold">Job Tracker</h3>
            <p className="mt-2 text-slate-300">
              Full‑stack app to track applications, with charts and email
              reminders.
            </p>
            <a
              href="#"
              className="mt-3 inline-block text-teal-400 hover:underline"
            >
              View demo →
            </a>
          </article>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">Skills</h2>
        <ul className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-slate-300">
          <li className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            TypeScript
          </li>
          <li className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            Next.js / React
          </li>
          <li className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            Spring Boot
          </li>
          <li className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            PostgreSQL
          </li>
          <li className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            Docker
          </li>
          <li className="bg-slate-900/60 border border-slate-800 rounded-xl p-3">
            AI Integration
          </li>
        </ul>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold">Contact</h2>
        <p className="mt-2 text-slate-300">
          Open to freelance and full‑time roles. Reach me via:
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
            href="mailto:you@example.com"
          >
            Email
          </a>
          <a
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
            href="https://linkedin.com/in/yourhandle"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700"
            href="https://github.com/yourhandle"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </section>

      <footer className="max-w-5xl mx-auto px-6 py-10 text-sm text-slate-400">
        © {new Date().getFullYear()} Your Name
      </footer>
    </main>
  );
}
