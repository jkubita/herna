# Jáchymova herna

Jednoduché hry přímo v prohlížeči. Bez instalace, bez přihlašování, bez reklam.

## Jak přidat novou hru

1. Ve složce `hry/` vytvoř novou složku s krátkým názvem bez diakritiky a mezer, např. `hry/bludiste/`.
2. Do ní nahraj hru jako soubor **`index.html`**. Hra se zobrazí v rámečku, takže by se měla přizpůsobit velikosti okna.
3. Volitelně přidej obrázek **`ikona.svg`**. Bez něj se na kartě ukáže první písmeno názvu.
4. Otevři soubor **`hry.json`** a na začátek seznamu přidej záznam:

```json
{
  "id": "bludiste",
  "nazev": "Bludiště",
  "popis": "Dostaň kuličku do středu.",
  "stitky": ["Logické", "Na mobil"],
  "barva": "#EDE3FF",
  "pridano": "2026-12-20",
  "jakHrat": "Nakláněj kuličku šipkami a najdi cestu ven.",
  "ovladani": ["Šipky na klávesnici", "Na mobilu přejeď prstem"]
},
```

- `id` musí být stejné jako název složky.
- Nejnovější hra (podle `pridano`) se ukáže nahoře jako novinka.
- Tipy na barvy dlaždic: `#DCE4FF` modrá, `#FFE3D6` oranžová, `#FFF1C2` žlutá, `#D9F2E6` zelená, `#EDE3FF` fialová, `#FFE0EA` růžová.
- Pozor na čárky mezi záznamy: za posledním záznamem v seznamu čárka být nesmí.

Po uložení se web do minuty dvou aktualizuje sám.

## Struktura

- `index.html` – úvodní stránka se seznamem her
- `hra.html` – stránka, která hru zobrazí (`hra.html?id=had`)
- `hry.json` – seznam her
- `hry/<id>/index.html` – samotné hry
- `styl.css` – společný vzhled
