"use client";

import { useState } from "react";
import { CatalogCard } from "./CatalogCard";
import type { Dme } from "@/lib/catalog";

export function DmeCatalog({ items }: { items: Dme[] }) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const visible = normalized ? items.filter((item) => [item.name, item.reward, item.player, item.position].some((value) => value?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(normalized))) : items;
  return <><div className="catalog-search"><label htmlFor="dme-search">Pesquisar DMEs</label><input id="dme-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Jogador, desafio ou recompensa" autoComplete="off" /><span aria-live="polite">{visible.length} {visible.length === 1 ? "ficha" : "fichas"}</span></div>{visible.length ? <div className="catalog-grid">{visible.map((dme, index) => <CatalogCard key={dme.id} dme={dme} priority={index === 0} />)}</div> : <p className="catalog-empty">Nenhum DME encontrado. Tente outro nome ou recompensa.</p>}</>;
}
