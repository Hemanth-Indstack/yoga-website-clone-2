import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <img
          src="https://tse3.mm.bing.net/th/id/OIP.UM7kettfth2Fwg67EbhQSQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
          className="w-12 h-12 object-cover"
        />

        <nav className="hidden xl:flex gap-6 font-semibold text-gray-800">
          <button onClick={() => scrollTo("hero")}>Home</button>
          <button>Landing</button>
          <button>Portfolio</button>
        </nav>

        <button
          className="xl:hidden"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/70 z-50">
          <div className="absolute right-0 top-0 h-full w-64 bg-black text-white p-8">
            <button className="mb-6" onClick={() => setOpen(false)}>✕</button>
            <ul className="space-y-4 text-center">
              <li onClick={() => scrollTo("hero")}>Home</li>
              <li>Landing</li>
              <li>Portfolio</li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
