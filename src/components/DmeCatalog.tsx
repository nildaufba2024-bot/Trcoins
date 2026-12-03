"use client";

import { useState } from "react";
import { CatalogCard } from "./CatalogCard";
import { Icon } from "./Icon";
import type { Dme } from "@/lib/catalog";

export function DmeCatalog({ items }: { items: Dme[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "players" | "upgrades">("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const normalized = query.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const visible = items.filter((item) => {
    const isUpgrade = /upgrade|player pick/i.test(item.name);
    return (filter === "all" || (filter === "players" ? !isUpgrade : isUpgrade)) && (!normalized || [item.name, item.reward, item.player, item.position].some((value) => value?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(normalized)));
  });
  return <><div className="catalog-search"><div className="catalog-search-field"><svg aria-hidden="true" className="catalog-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="7.2" /><path d="m16.2 16.2 5 5" /></svg><label htmlFor="dme-search">Pesquisar DMEs</label><input id="dme-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar DME ou jogador" autoComplete="off" /></div><button type="button" className="catalog-filter-button" aria-label="Filtrar DMEs" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={() => setFiltersOpen(!filtersOpen)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8v5l-4 2v-7z" /></svg></button></div><div id="catalog-filters" className={`catalog-filter-panel${filtersOpen ? " open" : ""}`} hidden={!filtersOpen}><span>Mostrar</span>{([ ["all", "Todos"], ["players", "Jogadores"], ["upgrades", "Melhorias"] ] as const).map(([value, label]) => <button key={value} type="button" className={filter === value ? "active" : ""} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div><p className="catalog-count" aria-live="polite"><Icon name="i-dme" /> {visible.length} {visible.length === 1 ? "ficha" : "fichas"} · imagens originais · valores históricos</p>{visible.length ? <div className="catalog-grid">{visible.map((dme, index) => <CatalogCard key={dme.id} dme={dme} priority={index === 0} />)}</div> : <p className="catalog-empty">Nenhum DME encontrado. Tente outro nome ou recompensa.</p>}</>;
}
