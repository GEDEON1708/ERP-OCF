"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Perfil, Papel } from "@/types/erp";

export function usePerfil() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from("perfis")
        .select("*")
        .eq("id", user.id)
        .single();
      setPerfil(data ?? null);
      setLoading(false);
    }
    load();
  }, []);

  return { perfil, loading };
}

export function usePodeAcessar(papeis: Papel[]) {
  const { perfil, loading } = usePerfil();
  const pode = perfil ? papeis.includes(perfil.papel) : false;
  return { pode, loading };
}
