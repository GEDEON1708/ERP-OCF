"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface BuscaInputProps {
  placeholder?: string;
  onBusca: (termo: string) => void;
}

export default function BuscaInput({ placeholder = "Buscar...", onBusca }: BuscaInputProps) {
  const [valor, setValor] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValor(e.target.value);
    onBusca(e.target.value);
  }

  return (
    <div className="relative flex-1">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        value={valor}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2 text-sm text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
      />
    </div>
  );
}
