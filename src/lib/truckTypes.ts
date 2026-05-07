export interface TruckTypeInfo {
  type: string;
  fullName: string;
  description: string;
  capacity: string;
  axles: string;
  typicalUse: string;
  svgPath: string;
  photoUrl: string;   // confirmed Wikimedia Commons upload URL
  photoCredit: string;
}

// Side-view SVG illustrations, 260×100 viewBox
const MC306_SVG = `
<svg viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Low-profile oval fuel tank (MC-306) -->
  <rect x="0" y="88" width="260" height="4" rx="1" fill="#334155"/>
  <!-- Tank body: long low oval -->
  <ellipse cx="105" cy="65" rx="103" ry="23" fill="#94a3b8"/>
  <ellipse cx="105" cy="65" rx="103" ry="23" fill="url(#mc306shine)" opacity="0.4"/>
  <rect x="3" y="64" width="204" height="8" rx="0" fill="#64748b"/>
  <!-- Compartment dividers -->
  <line x1="62"  y1="43" x2="62"  y2="87" stroke="#475569" stroke-width="2"/>
  <line x1="104" y1="43" x2="104" y2="87" stroke="#475569" stroke-width="2"/>
  <line x1="148" y1="43" x2="148" y2="87" stroke="#475569" stroke-width="2"/>
  <!-- Dome hatches on top -->
  <ellipse cx="43"  cy="43" rx="9" ry="4" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>
  <ellipse cx="83"  cy="43" rx="9" ry="4" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>
  <ellipse cx="126" cy="43" rx="9" ry="4" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>
  <ellipse cx="168" cy="43" rx="9" ry="4" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>
  <!-- Catwalk -->
  <rect x="3" y="41" width="204" height="3" rx="1" fill="#475569" opacity="0.7"/>
  <!-- Trailer undercarriage -->
  <rect x="100" y="87" width="108" height="6" rx="1" fill="#475569"/>
  <!-- Trailer wheels (rear tandem) -->
  <circle cx="135" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="135" cy="92" r="4" fill="#334155"/>
  <circle cx="156" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="156" cy="92" r="4" fill="#334155"/>
  <!-- Cab -->
  <rect x="190" y="52" width="65" height="40" rx="3" fill="#475569"/>
  <rect x="208" y="42" width="47" height="28" rx="3" fill="#475569"/>
  <rect x="212" y="45" width="38" height="20" rx="2" fill="#1e3a5f" opacity="0.85"/>
  <!-- Cab windshield glare -->
  <line x1="215" y1="46" x2="225" y2="64" stroke="white" stroke-width="1" opacity="0.3"/>
  <!-- Exhaust stacks -->
  <rect x="207" y="28" width="4" height="16" rx="1" fill="#64748b"/>
  <rect x="213" y="28" width="4" height="16" rx="1" fill="#64748b"/>
  <!-- Drive wheels -->
  <circle cx="210" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="210" cy="92" r="4" fill="#334155"/>
  <circle cx="242" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="242" cy="92" r="4" fill="#334155"/>
  <!-- Steer wheel -->
  <circle cx="254" cy="90" r="7" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="254" cy="90" r="3" fill="#334155"/>
  <!-- Hazmat placard -->
  <rect x="90" y="54" width="26" height="26" rx="2" fill="#c0392b" stroke="white" stroke-width="0.8"/>
  <text x="103" y="72" text-anchor="middle" fill="white" font-size="13" font-weight="bold" font-family="sans-serif">3</text>
  <defs>
    <linearGradient id="mc306shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="white"/>
      <stop offset="100%" stop-color="transparent"/>
    </linearGradient>
  </defs>
</svg>`;

const MC307_SVG = `
<svg viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Cylindrical chemical tank (MC-307) — circular cross-section -->
  <rect x="0" y="88" width="260" height="4" rx="1" fill="#334155"/>
  <!-- Main cylinder body -->
  <rect x="5" y="38" width="185" height="52" rx="26" fill="#e2e8f0"/>
  <ellipse cx="192" cy="64" rx="26" ry="26" fill="#cbd5e1"/>
  <ellipse cx="5"   cy="64" rx="26" ry="26" fill="#e2e8f0"/>
  <!-- Center shine highlight -->
  <rect x="5" y="42" width="185" height="10" rx="5" fill="white" opacity="0.5"/>
  <!-- Insulation bands -->
  <line x1="55"  y1="38" x2="55"  y2="90" stroke="#94a3b8" stroke-width="2.5"/>
  <line x1="105" y1="38" x2="105" y2="90" stroke="#94a3b8" stroke-width="2.5"/>
  <line x1="155" y1="38" x2="155" y2="90" stroke="#94a3b8" stroke-width="2.5"/>
  <!-- Top dome/manhole -->
  <ellipse cx="100" cy="38" rx="12" ry="6" fill="#94a3b8" stroke="#64748b" stroke-width="1"/>
  <rect x="96" y="30" width="8" height="10" rx="2" fill="#64748b"/>
  <!-- Safety relief valve -->
  <rect x="140" y="31" width="6" height="9" rx="1" fill="#64748b"/>
  <rect x="137" y="30" width="12" height="3" rx="1" fill="#475569"/>
  <!-- Trailer frame -->
  <rect x="90" y="87" width="115" height="5" rx="1" fill="#475569"/>
  <!-- Trailer wheels -->
  <circle cx="125" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="125" cy="92" r="4" fill="#334155"/>
  <circle cx="147" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="147" cy="92" r="4" fill="#334155"/>
  <!-- Cab -->
  <rect x="190" y="52" width="65" height="40" rx="3" fill="#475569"/>
  <rect x="208" y="42" width="47" height="28" rx="3" fill="#475569"/>
  <rect x="212" y="45" width="38" height="20" rx="2" fill="#1e3a5f" opacity="0.85"/>
  <line x1="215" y1="46" x2="225" y2="64" stroke="white" stroke-width="1" opacity="0.3"/>
  <rect x="207" y="28" width="4" height="16" rx="1" fill="#64748b"/>
  <rect x="213" y="28" width="4" height="16" rx="1" fill="#64748b"/>
  <!-- Drive wheels -->
  <circle cx="210" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="210" cy="92" r="4" fill="#334155"/>
  <circle cx="242" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="242" cy="92" r="4" fill="#334155"/>
  <circle cx="254" cy="90" r="7" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="254" cy="90" r="3" fill="#334155"/>
  <!-- Hazmat placard -->
  <rect x="82" y="56" width="26" height="26" rx="2" fill="#2c3e50" stroke="white" stroke-width="0.8"/>
  <text x="95" y="74" text-anchor="middle" fill="white" font-size="13" font-weight="bold" font-family="sans-serif">8</text>
</svg>`;

const MC312_SVG = `
<svg viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Small diameter acid/corrosive tanker (MC-312) -->
  <rect x="0" y="88" width="260" height="4" rx="1" fill="#334155"/>
  <!-- Narrower cylinder — smaller diameter than MC-307 -->
  <rect x="5" y="46" width="170" height="42" rx="21" fill="#fef3c7"/>
  <ellipse cx="177" cy="67" rx="21" ry="21" fill="#fde68a"/>
  <ellipse cx="5"   cy="67" rx="21" ry="21" fill="#fef3c7"/>
  <!-- Reinforcing rings -->
  <line x1="45"  y1="46" x2="45"  y2="88" stroke="#d97706" stroke-width="3"/>
  <line x1="90"  y1="46" x2="90"  y2="88" stroke="#d97706" stroke-width="3"/>
  <line x1="135" y1="46" x2="135" y2="88" stroke="#d97706" stroke-width="3"/>
  <!-- Extra reinforcing bands (thicker walls) -->
  <line x1="22"  y1="46" x2="22"  y2="88" stroke="#b45309" stroke-width="2" opacity="0.6"/>
  <line x1="67"  y1="46" x2="67"  y2="88" stroke="#b45309" stroke-width="2" opacity="0.6"/>
  <line x1="112" y1="46" x2="112" y2="88" stroke="#b45309" stroke-width="2" opacity="0.6"/>
  <line x1="157" y1="46" x2="157" y2="88" stroke="#b45309" stroke-width="2" opacity="0.6"/>
  <!-- Top connection/vent -->
  <ellipse cx="90" cy="46" rx="10" ry="5" fill="#b45309" stroke="#92400e" stroke-width="1"/>
  <rect x="86" y="38" width="8" height="10" rx="2" fill="#92400e"/>
  <!-- Corrosive warning stripes on side -->
  <rect x="5" y="78" width="170" height="10" rx="0" fill="#000" opacity="0.15"/>
  <!-- Trailer frame -->
  <rect x="85" y="87" width="110" height="5" rx="1" fill="#475569"/>
  <!-- Trailer wheels -->
  <circle cx="118" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="118" cy="92" r="4" fill="#334155"/>
  <circle cx="140" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="140" cy="92" r="4" fill="#334155"/>
  <!-- Cab -->
  <rect x="190" y="52" width="65" height="40" rx="3" fill="#475569"/>
  <rect x="208" y="42" width="47" height="28" rx="3" fill="#475569"/>
  <rect x="212" y="45" width="38" height="20" rx="2" fill="#1e3a5f" opacity="0.85"/>
  <line x1="215" y1="46" x2="225" y2="64" stroke="white" stroke-width="1" opacity="0.3"/>
  <rect x="207" y="28" width="4" height="16" rx="1" fill="#64748b"/>
  <rect x="213" y="28" width="4" height="16" rx="1" fill="#64748b"/>
  <circle cx="210" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="210" cy="92" r="4" fill="#334155"/>
  <circle cx="242" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="242" cy="92" r="4" fill="#334155"/>
  <circle cx="254" cy="90" r="7" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="254" cy="90" r="3" fill="#334155"/>
  <!-- Hazmat placard -->
  <rect x="76" y="58" width="26" height="26" rx="2" fill="#2c3e50" stroke="white" stroke-width="0.8"/>
  <text x="89" y="76" text-anchor="middle" fill="white" font-size="13" font-weight="bold" font-family="sans-serif">8</text>
</svg>`;

const STRAIGHT_SVG = `
<svg viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Straight / rigid hazmat box truck -->
  <rect x="0" y="88" width="260" height="4" rx="1" fill="#334155"/>
  <!-- Box body -->
  <rect x="30" y="30" width="170" height="62" rx="3" fill="#e2e8f0"/>
  <!-- Body panels -->
  <rect x="30" y="30" width="170" height="5" rx="0" fill="#cbd5e1"/>
  <line x1="80"  y1="30" x2="80"  y2="92" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="130" y1="30" x2="130" y2="92" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="180" y1="30" x2="180" y2="92" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Roll-up door at rear -->
  <rect x="32"  y="35" width="40" height="55" rx="2" fill="#bfdbfe" opacity="0.4"/>
  <rect x="32"  y="35" width="40" height="2"  rx="0" fill="#94a3b8"/>
  <rect x="32"  y="45" width="40" height="2"  rx="0" fill="#94a3b8"/>
  <rect x="32"  y="55" width="40" height="2"  rx="0" fill="#94a3b8"/>
  <rect x="32"  y="65" width="40" height="2"  rx="0" fill="#94a3b8"/>
  <rect x="32"  y="75" width="40" height="2"  rx="0" fill="#94a3b8"/>
  <!-- Door handle -->
  <rect x="50"  y="61" width="4"  height="8"  rx="2" fill="#64748b"/>
  <!-- Cab integrated -->
  <rect x="200" y="45" width="55" height="47" rx="3" fill="#475569"/>
  <rect x="202" y="47" width="40" height="26" rx="2" fill="#1e3a5f" opacity="0.85"/>
  <line x1="205" y1="48" x2="215" y2="72" stroke="white" stroke-width="1" opacity="0.3"/>
  <!-- Exhaust -->
  <rect x="200" y="32" width="4" height="15" rx="1" fill="#64748b"/>
  <!-- Side markers -->
  <rect x="90"  y="86" width="8"  height="4" rx="1" fill="#f59e0b"/>
  <rect x="140" y="86" width="8"  height="4" rx="1" fill="#f59e0b"/>
  <!-- Rear wheels (tandem) -->
  <circle cx="55"  cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="55"  cy="92" r="4" fill="#334155"/>
  <circle cx="76"  cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="76"  cy="92" r="4" fill="#334155"/>
  <!-- Front steer wheels -->
  <circle cx="238" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="238" cy="92" r="4" fill="#334155"/>
  <!-- Hazmat placard -->
  <rect x="105" y="55" width="26" height="26" rx="2" fill="#2980b9" stroke="white" stroke-width="0.8"/>
  <text x="118" y="73" text-anchor="middle" fill="white" font-size="11" font-weight="bold" font-family="sans-serif">6.1</text>
</svg>`;

const VAN_SVG = `
<svg viewBox="0 0 260 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Small cargo van for limited-quantity hazmat -->
  <rect x="0" y="88" width="260" height="4" rx="1" fill="#334155"/>
  <!-- Van body -->
  <rect x="80" y="38" width="140" height="54" rx="4" fill="#f1f5f9"/>
  <!-- Cab/nose -->
  <path d="M 220 55 Q 250 50 255 92 L 220 92 Z" fill="#cbd5e1"/>
  <rect x="218" y="38" width="40" height="32" rx="3" fill="#475569"/>
  <rect x="220" y="40" width="34" height="22" rx="2" fill="#1e3a5f" opacity="0.85"/>
  <!-- A-pillar -->
  <line x1="219" y1="38" x2="215" y2="62" stroke="#334155" stroke-width="3"/>
  <!-- Side windows -->
  <rect x="185" y="42" width="30" height="18" rx="2" fill="#bfdbfe" opacity="0.6"/>
  <rect x="148" y="42" width="30" height="18" rx="2" fill="#bfdbfe" opacity="0.4"/>
  <!-- Side door -->
  <rect x="148" y="62" width="65" height="28" rx="1" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <rect x="173" y="74" width="4" height="8" rx="2" fill="#94a3b8"/>
  <!-- Rear doors -->
  <rect x="82"  y="40" width="60" height="50" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
  <line x1="112" y1="40" x2="112" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="106" y="62" width="4" height="8" rx="2" fill="#94a3b8"/>
  <!-- Roof rack -->
  <rect x="83"  y="37" width="175" height="3" rx="1" fill="#94a3b8"/>
  <!-- Marker lights -->
  <rect x="82"  y="56" width="5"  height="3" rx="1" fill="#f59e0b"/>
  <rect x="254" y="56" width="5"  height="3" rx="1" fill="#ef4444"/>
  <!-- Wheels -->
  <circle cx="110" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="110" cy="92" r="4" fill="#334155"/>
  <circle cx="240" cy="92" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="240" cy="92" r="4" fill="#334155"/>
  <!-- Hazmat placard (smaller) -->
  <rect x="117" y="60" width="22" height="22" rx="2" fill="#c0392b" stroke="white" stroke-width="0.8"/>
  <text x="128" y="75" text-anchor="middle" fill="white" font-size="11" font-weight="bold" font-family="sans-serif">3</text>
</svg>`;

export const TRUCK_TYPE_INFO: Record<string, TruckTypeInfo> = {
  "MC-306": {
    type: "MC-306",
    fullName: "MC-306 / DOT-406 Petroleum Tanker",
    description: "The most common cargo tank on U.S. roads. Low-profile elliptical cross-section designed for gasoline, diesel, and fuel oils. Operates at low pressure (≤ 3 PSI). Multiple compartments allow hauling different products simultaneously.",
    capacity: "Up to 9,000 gallons / ~34,000 liters",
    axles: "5-axle semi (3+2 tandem)",
    typicalUse: "Petroleum products, fuel delivery to gas stations",
    svgPath: MC306_SVG,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Sunoco_Fuel_Tanker_Truck_Auto_Club_2022.jpg/960px-Sunoco_Fuel_Tanker_Truck_Auto_Club_2022.jpg",
    photoCredit: "Wikimedia Commons — Sunoco MC-306 fuel tanker",
  },
  "MC-307": {
    type: "MC-307",
    fullName: "MC-307 / DOT-407 Chemical Tank",
    description: "Circular or horseshoe cross-section stainless steel tank for higher-hazard liquids. Rated for 25–100 PSI working pressure. Thicker walls than MC-306 and often insulated or jacketed for temperature-sensitive cargo.",
    capacity: "Up to 7,000 gallons / ~26,500 liters",
    axles: "5-axle semi (3+2 tandem)",
    typicalUse: "Flammable/combustible chemicals, industrial solvents, alkalis",
    svgPath: MC307_SVG,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Den_Hartogh_Liquid_Chemicals_Truck.jpg/960px-Den_Hartogh_Liquid_Chemicals_Truck.jpg",
    photoCredit: "Wikimedia Commons — Den Hartogh MC-307 liquid chemicals tanker",
  },
  "MC-312": {
    type: "MC-312",
    fullName: "MC-312 / DOT-412 Corrosive Tanker",
    description: "Small-diameter, high-strength cylindrical tank engineered specifically for corrosive acids and alkalis. Visible reinforcing rings provide extra structural integrity. Often lined with specialized materials resistant to acid attack.",
    capacity: "Up to 5,500 gallons / ~20,800 liters",
    axles: "5-axle semi (3+2 tandem)",
    typicalUse: "Hydrochloric acid, sulfuric acid, sodium hydroxide, phosphoric acid",
    svgPath: MC312_SVG,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Chemical_tanker%2C_Bowling_Park_Drive_-_geograph.org.uk_-_7004438.jpg/960px-Chemical_tanker%2C_Bowling_Park_Drive_-_geograph.org.uk_-_7004438.jpg",
    photoCredit: "Wikimedia Commons — Chemical/corrosive tanker (Geograph)",
  },
  "straight": {
    type: "straight",
    fullName: "Straight / Rigid Hazmat Box Truck",
    description: "A rigid single-chassis truck with an enclosed box body. No trailer articulation — cab and cargo area share one frame. Used for smaller hazmat shipments that don't justify a full semi, or for urban deliveries with tight turning constraints.",
    capacity: "Up to 2,500 gallons or ~26,000 lbs gross",
    axles: "2-axle rigid (tandem rear)",
    typicalUse: "Mixed hazmat, industrial chemicals, paint products, moderate-volume deliveries",
    svgPath: STRAIGHT_SVG,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Freightliner_Business_Class_M2_box_rigid.jpg/960px-Freightliner_Business_Class_M2_box_rigid.jpg",
    photoCredit: "Wikimedia Commons — Freightliner M2 rigid box truck",
  },
  "van": {
    type: "van",
    fullName: "Cargo Van — Small Quantity Hazmat",
    description: "Standard cargo van operating under 49 CFR exemptions for limited-quantity hazmat. Requires hazmat placards only when carrying reportable quantities. Typically used for last-mile delivery of packaged hazmat goods.",
    capacity: "Up to 500 gallons or ~10,000 lbs gross",
    axles: "2-axle (single rear)",
    typicalUse: "Packaged solvents, small-quantity pesticides, retail chemical delivery",
    svgPath: VAN_SVG,
    photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/2018_Ford_Transit_Custom_300_Base_2.0_facelift.jpg/960px-2018_Ford_Transit_Custom_300_Base_2.0_facelift.jpg",
    photoCredit: "Wikimedia Commons — Ford Transit Custom cargo van",
  },
};
