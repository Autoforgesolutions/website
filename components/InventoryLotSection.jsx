"use client";

import { useMemo, useState } from "react";
import LoginLotBackground, {
  LOT_MAP_LEGENDS,
} from "@/components/LoginLotBackground";

const ROOFTOPS = [
  { id: 0, name: "Harbor City Motors", short: "Motors", count: 125 },
  { id: 1, name: "Harbor City Pre-Owned", short: "Pre-Owned", count: 150 },
  { id: 2, name: "Harbor City Value Auto", short: "Value Auto", count: 55 },
];

const MODELS = [
  ["Toyota", "Camry", 29500, "sedan"],
  ["Honda", "Accord", 30500, "sedan"],
  ["Hyundai", "Elantra", 24500, "sedan"],
  ["Nissan", "Altima", 28000, "sedan"],
  ["Toyota", "RAV4", 33500, "suv"],
  ["Honda", "CR-V", 35000, "suv"],
  ["Kia", "Telluride", 45500, "suv"],
  ["Subaru", "Outback", 36500, "suv"],
  ["Ford", "Explorer", 42500, "suv"],
  ["Jeep", "Grand Cherokee", 46500, "suv"],
  ["Ford", "F-150", 51000, "truck"],
  ["Chevrolet", "Silverado 1500", 52500, "truck"],
  ["Toyota", "Tacoma", 41000, "truck"],
  ["Ram", "1500", 50500, "truck"],
  ["Hyundai", "Ioniq 5", 46000, "suv"],
  ["Toyota", "Prius", 30500, "sedan"],
];

function createLotInventory() {
  let seed = 20261111;
  const random = () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  const choose = (items) => items[Math.floor(random() * items.length)];
  const vinCharacters = "0123456789ABCDEFGHJKLMNPRSTUVWXYZ";
  const prefixes = ["A", "B", "C"];
  let serial = 0;

  return ROOFTOPS.flatMap((rooftop) =>
    Array.from({ length: rooftop.count }, (_, index) => {
      const isNew = rooftop.id === 0 && random() < 0.8;
      const availableModels = isNew
        ? MODELS.filter(([make]) =>
            ["Toyota", "Honda", "Hyundai", "Kia"].includes(make),
          )
        : MODELS;
      const [make, model, basePrice, body] = choose(availableModels);
      const year = isNew
        ? random() < 0.75
          ? 2026
          : 2025
        : rooftop.id === 2
          ? 2011 + Math.floor(random() * 9)
          : 2016 + Math.floor(random() * 9);
      const age = Math.min(
        isNew ? 190 : rooftop.id === 2 ? 160 : 140,
        Math.floor(
          -Math.log(1 - random()) * (isNew ? 58 : rooftop.id === 2 ? 46 : 38),
        ),
      );
      const price =
        Math.round(
          (isNew
            ? basePrice * (0.97 + random() * 0.06)
            : basePrice *
              Math.pow(0.885, 2026 - year) *
              (0.95 + random() * 0.1) *
              (rooftop.id === 2 ? 0.82 : 1)) / 100,
        ) * 100;
      const marketDifference =
        Math.round(
          ((random() + random() + random() - 1.5) * 4.2 +
            (age > 60 ? 3.2 : 0) +
            (age > 90 ? 2 : 0)) *
            10,
        ) / 10;
      const statusRoll = random();
      const status =
        statusRoll < 0.105
          ? "recon"
          : statusRoll < 0.165
            ? "sold"
            : statusRoll < 0.18
              ? "hold"
              : "front";
      serial += 1;
      let vin = "";
      for (let char = 0; char < 17; char += 1) {
        vin += vinCharacters[Math.floor(random() * vinCharacters.length)];
      }

      return {
        index: serial,
        stock: `${prefixes[rooftop.id]}-${1000 + Math.floor(random() * 8999)}`,
        vin,
        rooftop: rooftop.id,
        row: Math.floor(index / 14) + 1,
        make,
        model,
        year,
        body,
        condition: isNew ? "New" : rooftop.id === 0 ? "CPO" : "Used",
        age: status === "recon" ? Math.min(age, 14) : age,
        price,
        marketDifference,
        status,
        color: choose([
          "White",
          "Black",
          "Silver",
          "Gray",
          "Blue",
          "Red",
          "Green",
        ]),
        miles: isNew
          ? 5 + Math.floor(random() * 40)
          : Math.round(((2026 - year) * 11200 + random() * 6000) / 10) * 10,
      };
    }),
  );
}

export const INVENTORY = createLotInventory();
const FILTERS = [
  { id: "all", label: "All", matches: () => true },
  {
    id: "new",
    label: "New",
    matches: (vehicle) => vehicle.condition === "New",
  },
  {
    id: "used",
    label: "Used",
    matches: (vehicle) => vehicle.condition !== "New",
  },
  { id: "aged", label: "Over 60 days", matches: (vehicle) => vehicle.age > 60 },
  {
    id: "recon",
    label: "In recon",
    matches: (vehicle) => vehicle.status === "recon",
  },
  {
    id: "over",
    label: "Over market",
    matches: (vehicle) =>
      vehicle.marketDifference > 3 && vehicle.status !== "sold",
  },
];

const number = new Intl.NumberFormat("en-US");
const dollars = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export default function InventoryLotSection() {
  const [mode, setMode] = useState("age");
  const [filter, setFilter] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [search, setSearch] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [actionComplete, setActionComplete] = useState(false);

  const activeFilter = FILTERS.find((item) => item.id === filter);
  const filteredVehicles = useMemo(
    () => INVENTORY.filter(activeFilter.matches),
    [activeFilter],
  );
  const filteredVehicleIds = useMemo(
    () => filteredVehicles.map((vehicle) => vehicle.index),
    [filteredVehicles],
  );
  const unsold = INVENTORY.filter((vehicle) => vehicle.status !== "sold");
  const averageAge = Math.round(
    unsold.reduce((total, vehicle) => total + vehicle.age, 0) / unsold.length,
  );
  const agedCount = unsold.filter((vehicle) => vehicle.age > 60).length;
  const reconCount = unsold.filter(
    (vehicle) => vehicle.status === "recon",
  ).length;
  const aboveMarketCount = unsold.filter(
    (vehicle) => vehicle.marketDifference > 3,
  ).length;
  const dailyInterest = Math.round(
    unsold.reduce((total, vehicle) => total + vehicle.price * 0.00019, 0),
  );

  const findVehicle = (event) => {
    event.preventDefault();
    const query = search.trim().toUpperCase();
    if (!query) {
      setSearchMessage("Enter a stock number, VIN or model to search.");
      return;
    }
    const match = INVENTORY.find(
      (vehicle) =>
        vehicle.stock === query ||
        vehicle.vin.includes(query) ||
        `${vehicle.make} ${vehicle.model}`.toUpperCase().includes(query),
    );
    if (!match) {
      setSearchMessage(`No match. Try ${INVENTORY[7].stock}.`);
      return;
    }
    setFilter("all");
    setSelectedVehicle(match);
    setActionComplete(false);
    setSearchMessage(
      `Found ${match.stock} at ${ROOFTOPS[match.rooftop].short}, row ${match.row}.`,
    );
  };

  return (
    <section
      id="lot"
      className="relative overflow-hidden bg-[#f7f7f8] px-6 py-24 text-[#111113] md:px-12 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(180,16,29,0.07),transparent_38%)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <header className="mb-9 max-w-3xl">
          <p className="mb-4 font-grotesk text-[10px] uppercase tracking-[0.28em] text-[#B4101D]">
            Inventory and the lot
          </p>
          <h2 className="font-bebas text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[0.02em]">
            Know where every vehicle is, and what it is costing you.
          </h2>
          <p className="mt-5 max-w-2xl font-grotesk text-base leading-7 text-[#52525b]">
            This is a sample lot of 330 vehicles across three rooftops. Color it
            by age, status or price. Filter it. Click any car to see its record
            and what Auto Forge would do next. This is the same live map your
            team sees.
          </p>
        </header>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)]">
          <div className="min-w-0 rounded-2xl border border-black/10 bg-white p-4 shadow-[0_16px_50px_rgba(17,17,19,0.05)] md:p-5">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div
                role="group"
                aria-label="Color the lot by"
                className="flex flex-wrap gap-1.5"
              >
                {[
                  ["age", "Days in stock"],
                  ["status", "Status"],
                  ["price", "Price vs market"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={mode === value}
                    onClick={() => setMode(value)}
                    className={`rounded px-3 py-2 font-grotesk text-[10px] transition ${
                      mode === value
                        ? "bg-[#B4101D] text-white"
                        : "border border-black/10 text-[#52525b] hover:border-[#B4101D]/40 hover:text-[#111113]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="relative mt-4 h-[350px] overflow-hidden rounded-xl border border-black/15 bg-[#090b0f] md:h-[420px]"
              aria-label="Interactive lot map. Drag to rotate and click a vehicle for its record."
            >
              <LoginLotBackground
                interactive
                mode={mode}
                visibleVehicleIds={filteredVehicleIds}
                selectedVehicleId={selectedVehicle?.index}
                onSelect={(vehicle) => {
                  setSelectedVehicle(vehicle);
                  setActionComplete(false);
                }}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter vehicles"
                className="flex flex-wrap gap-1.5"
              >
                {FILTERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={filter === item.id}
                    onClick={() => setFilter(item.id)}
                    className={`rounded-full border px-3 py-1.5 font-grotesk text-[9px] transition ${
                      filter === item.id
                        ? "border-[#B4101D]/70 bg-[#B4101D]/15 text-[#B4101D]"
                        : "border-black/10 text-[#52525b] hover:border-[#B4101D]/40 hover:text-[#111113]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 font-grotesk text-[9px] text-[#52525b]">
                {LOT_MAP_LEGENDS[mode].map(([label, color]) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5"
                  >
                    <i
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-black/10 bg-white p-4 shadow-[0_16px_50px_rgba(17,17,19,0.05)]">
              {[
                [number.format(unsold.length), "Unsold vehicles"],
                [number.format(averageAge), "Average days in stock"],
                [number.format(agedCount), "Aged over 60 days"],
                [dollars(dailyInterest), "Floorplan interest per day"],
                [number.format(reconCount), "In recon"],
                [number.format(aboveMarketCount), "Priced over market"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="min-w-0 border-b border-black/[0.08] py-3 last:border-0"
                >
                  <strong className="block truncate font-bebas text-2xl text-[#111113] md:text-3xl">
                    {value}
                  </strong>
                  <span className="mt-1 block font-grotesk text-[9px] leading-4 text-[#71717a]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <form
              onSubmit={findVehicle}
              className="order-[-1] xl:order-1 flex gap-2 rounded-xl border border-black/10 bg-white p-3 shadow-[0_12px_35px_rgba(17,17,19,0.04)]"
            >
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Stock number, VIN or model"
                aria-label="Find a vehicle"
                className="min-w-0 flex-1 bg-transparent px-2 font-grotesk text-xs text-[#111113] outline-none placeholder:text-[#8b8b93]"
              />
              <button
                type="submit"
                className="rounded bg-[#B4101D] px-4 py-2 font-grotesk text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#d11a2a]"
              >
                Find
              </button>
            </form>
            {/* <p
              aria-live="polite"
              className="min-h-4 font-grotesk text-[10px] text-[#71717a]"
            >
              {searchMessage}
            </p> */}

            <div
              aria-live="polite"
              className="min-h-[205px] order-[-1] xl:order-1 flex-1 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_12px_35px_rgba(17,17,19,0.04)]"
            >
              {selectedVehicle ? (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-grotesk text-[9px] uppercase tracking-[0.2em] text-[#d3545d]">
                        {selectedVehicle.stock} · {selectedVehicle.condition}
                      </p>
                      <h3 className="mt-2 font-bebas text-2xl leading-tight">
                        {selectedVehicle.year} {selectedVehicle.make}{" "}
                        {selectedVehicle.model}
                      </h3>
                    </div>
                    <span className="rounded-full border border-black/10 px-2.5 py-1 font-grotesk text-[9px] uppercase text-[#71717a]">
                      {selectedVehicle.status}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-y-3 font-grotesk text-[10px]">
                    <span className="text-[#71717a]">Location</span>
                    <span className="text-right text-[#27272a]">
                      {ROOFTOPS[selectedVehicle.rooftop].short}, row{" "}
                      {selectedVehicle.row}
                    </span>
                    <span className="text-[#71717a]">Days in stock</span>
                    <span className="text-right text-[#27272a]">
                      {selectedVehicle.age} days
                    </span>
                    <span className="text-[#71717a]">Mileage</span>
                    <span className="text-right text-[#27272a]">
                      {number.format(selectedVehicle.miles)} mi
                    </span>
                    <span className="text-[#71717a]">Asking price</span>
                    <span className="text-right text-[#27272a]">
                      {dollars(selectedVehicle.price)}
                    </span>
                    <span className="text-[#71717a]">Vs. market</span>
                    <span className="text-right text-[#27272a]">
                      {selectedVehicle.marketDifference > 0 ? "+" : ""}
                      {selectedVehicle.marketDifference}%
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={actionComplete}
                    onClick={() => setActionComplete(true)}
                    className="mt-5 w-full rounded border border-[#B4101D]/30 bg-[#B4101D]/[0.06] px-3 py-2.5 font-grotesk text-[10px] font-bold uppercase tracking-[0.13em] text-[#8f101b] transition hover:bg-[#B4101D]/10 disabled:cursor-default disabled:opacity-60"
                  >
                    {actionComplete ? "Done" : "Review next action"}
                  </button>
                </>
              ) : (
                <p className="font-grotesk text-xs leading-6 text-[#71717a]">
                  Click any vehicle on the lot to see its record and what Auto
                  Forge would do next.
                </p>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "Appraisal and buying",
              "Bid with a number, not a feeling.",
              "VIN decode, condition, local demand and a recon estimate give you a maximum bid before the car crosses the block.",
            ],
            [
              "Daily pricing",
              "Every price has a reason.",
              "Prices follow live local comps and your days-supply goals. Each change shows why, and big moves wait for a manager.",
            ],
            [
              "Recon",
              "Find the bottleneck by name.",
              "Time in inspection, mechanical, body, detail and photos is tracked per vehicle, so slow vendors show up on day two, not day twelve.",
            ],
            [
              "Aging and wholesale",
              "Act before interest piles up.",
              "Aged units are flagged with their carry cost to date. Wholesale and price actions are one click, with your limits applied.",
            ],
          ].map(([label, title, description]) => (
            <article
              key={label}
              className="rounded-xl border border-black/10 bg-white p-5 shadow-[0_12px_35px_rgba(17,17,19,0.04)]"
            >
              <p className="font-grotesk text-[9px] uppercase tracking-[0.18em] text-[#B4101D]">
                {label}
              </p>
              <h3 className="mt-3 font-bebas text-xl tracking-wide">{title}</h3>
              <p className="mt-2 font-grotesk text-xs leading-5 text-[#62626b]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
