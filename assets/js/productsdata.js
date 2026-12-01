/* ============================================================
   Unique Power Solution — Product Catalogue Data
   Add a new product? Just add a new object to this array.
   The product-detail.html page reads ?id= from the URL and
   looks up the matching entry here automatically.
   ============================================================ */
const PRODUCTS = [
    {
        id: 1,
        url: "industrial-online-ups.html",
        name: "Industrial Online UPS",
        category: "ups",
        categoryLabel: "UPS Systems",
        tagClass: "prod-tag-blue",
        icon: "fa-car-battery",
        image: "assets/img/delta series 1 .webp",
        images: [
            "assets/img/delta series 1 .webp",
            "assets/img/delta series 2.webp",
            "assets/img/Delta series .webp"
        ],
        tagline: "Zero-transfer double conversion backup for critical industrial loads.",
        brochure: "#",
        description: "It consists of three major components: Charger, Batteries and inverter. On line UPS is also known as double conversion UPS i.e. it takes raw utility AC power, converts it into clean DC power and further back into AC to feed the load un-interrupted & clean power.",
        highlights: ["Zero Transfer", "Pure Sine Wave", "SNMP Ready"],
        specs: [
            "Online Double Conversion Topology",
            "Consists of Charger, Batteries & Inverter",
            "Converts Raw AC to Clean DC, then back to Pure AC",
            "0ms Transfer Time (Zero Interruption)",
            "Tower Model Heavy-Duty Form Factor",
            "Designed & Manufactured in India"
        ],
        specTable: [
            ["Capacity", "2KVA – 100KVA"],
            ["Brand", "Unique Power solution"],
            ["Input Voltage", "Single & three phase"],
            ["Output Voltage", "Single & Three Phase"],
            ["Configuration", "3 Phase IN – 3 Phase OUT"],
            ["Form Factor", "Tower Model"],
            ["Country of Origin", "Made in India"]
        ],
        applications: ["CNC Machines", "PLC & SCADA Systems", "Server Rooms", "Process Control Lines"]
    },
    {
        id: 2,
        url: "online-double-conversion-ups.html",
        name: "Online Double Conversion UPS",
        category: "ups",
        categoryLabel: "UPS Systems",
        tagClass: "prod-tag-blue",
        icon: "fa-server",
        image: "assets/img/Online UPS.webp",
        images: [
            "assets/img/Online UPS.webp",
            "assets/img/oniline ups1.webp"
        ],
        tagline: "Advanced protection for sensitive IT, medical & data centre loads.",
        description: "Purpose-built for environments where downtime is not an option. This UPS combines true online double-conversion with advanced EMI/RFI filtering to keep hospital equipment, data centres and IT infrastructure running on clean, uninterrupted power.",
        highlights: ["Pure Sine Wave", "Surge Protection", "3-Phase Input"],
        specs: [
            "True Online Double Conversion",
            "3-Phase In / Single Phase Out",
            "EMI / RFI Noise Filtering",
            "LCD Display + Diagnostics",
            "Overload & SC Protection",
            "CE & BIS Compliant"
        ],
        specTable: [
            ["Topology", "Online Double Conversion"],
            ["Capacity Range", "3 KVA – 300 KVA"],
            ["Input", "3-Phase, 380V – 415V AC"],
            ["Output", "Single / 3-Phase, 220V/415V ± 1%"],
            ["Display", "LCD with Full Diagnostics"],
            ["Compliance", "CE, BIS"],
            ["Protection", "Overload, Short Circuit, Surge"]
        ],
        applications: ["Data Centres", "Hospitals & ICUs", "Banking & IT Infrastructure", "Telecom Exchanges"]
    },
    {
        id: 3,
        url: "constant-voltage-transformer.html",
        name: "Constant Voltage Transformers",
        category: "transformer",
        categoryLabel: "Transformer",
        tagClass: "prod-tag-red",
        icon: "fa-rotate",
        image: "assets/img/cvt single.webp",
        images: [
            "assets/img/cvt single.webp",
            "assets/img/cvt single 1.webp",
            "assets/img/CVT 2 .webp"
        ],
        tagline: "Ferroresonant CVTs for ultra-fast voltage regulation and harmonic isolation.",
        brochure: "#",
        description: "Our Constant Voltage Transformer (CVT) provides instant voltage regulation, total galvanic isolation, and sine-wave restoration for sensitive electronic and microprocessor-based systems.",
        highlights: ["Maintenance Free", "Fast Correction", "Galvanic Isolation"],
        specs: [
            "Maintenance Free (No Moving Parts)",
            "Very Fast Correction Speed",
            "Zero Voltage Potential Between Neutral And Ground",
            "Total Galvanic Isolation",
            "Protected Against Overload Short Circuit",
            "Rectifies Distorted Input Wave Forms Sine Wave Forms"
        ],
        specTable: [
            ["Power", "500 VA"],
            ["Capacity", "150 VA to 5 KVA"],
            ["Input Voltage", "18-280 V"],
            ["Output Voltage", "230 V +/- 1%"],
            ["Frequency", "50 Hz"],
            ["Efficiency", "80% (with full load)"],
            ["Rate of Correction", "250 volts/second"],
            ["Coupling Capacitance", "Less than 0.05PF"],
            ["Dielectric Strength", "2000 VAC for 2 min"],
            ["Audible Noise", "More than 50dp"],
            ["Optional", "High/Low voltage cut off time delay"]
        ],
        applications: ["Personal Computers", "EPABX, Fax Machines", "Biomedical equipment", "Sensitive Micro-processor based equipment"]
    },
    {
        id: 4,
        url: "3-phase-cvt-system.html",
        name: "3 / Three Phase CVT Systems",
        category: "transformer",
        categoryLabel: "Transformer",
        tagClass: "prod-tag-red",
        icon: "fa-industry",
        image: "assets/img/Constant Voltage Transformer2.webp",
        images: [
            "assets/img/Constant Voltage Transformer2.webp",
            "assets/img/Constant Voltage Transformer3.webp",
            "assets/img/Constant Voltage Transformer1.webp"
        ],
        tagline: "Heavy-duty 3-phase transformer for precise industrial voltage distribution.",
        brochure: "#",
        description: "Engineered for heavy industrial loads, our 3-Phase CVT System delivers stable, regulated power across all three phases simultaneously — ideal for robotics, CNC lines and high-load manufacturing environments that demand precision voltage at scale.",
        highlights: ["3-Phase Power", "High KVA", "IP65 Option"],
        specs: [
            "Maintenance Free (No Moving Parts)",
            "Very Fast Correction Speed",
            "Zero Voltage Potential Between Neutral And Ground",
            "Total Galvanic Isolation",
            "Protected Against Overload Short Circuit",
            "Rectifies Distorted Input Wave Forms Sine Wave Forms"
        ],
        specTable: [
            ["Power", "1 kVA"],
            ["Capacity", "150 VA to 5 KVA"],
            ["Frequency", "50 Hz"],
            ["Output Voltage", "230 V +/- 1%"],
            ["Efficiency", "80% (with full load)"],
            ["Phase", "Three"],
            ["Input Voltage", "18-280 V"],
            ["Rate of Correction", "250 volts/second"],
            ["Coupling Capacitance", "Less than 0.05PF"],
            ["Dielectric Strength", "2000 VAC for 2 min"],
            ["Audible Noise", "More than 50dp"],
            ["Optional", "High/Low voltage cut off time delay"]
        ],
        applications: ["Personal Computers", "EPABX, Fax Machines", "Biomedical equipment", "Sensitive Micro-processor based equipment"]
    },
    {
        id: 5,
        url: "smps-power-supply.html",
        name: "SMPS Power Supply",
        category: "stabilizer",
        categoryLabel: "Power Supply",
        tagClass: "prod-tag-gold",
        icon: "fa-microchip",
        image: "assets/img/SMPS Power Supply1.webp",
        tagline: "High-efficiency switched-mode supplies with regulated DC outputs and OL protection.",
        brochure: "#",
        description: "We provide SMPS Power Supply to our client. We are leading suppliers of SMPS Power Supply. SMPS is an electronic power supply system that makes use of a switching regulator to transfer electrical power effectively. It is a PSU (power supply unit) and is usually used in computers and industrial automation to change the voltage to the appropriate range.",
        highlights: ["High Efficiency", "Compact Design", "Wide Input Range"],
        specs: [
            "Switching Regulator Technology",
            "Single, Dual & Triple Output Types",
            "High Efficiency Power Transfer",
            "Overload & Short Circuit Protection",
            "Designed for Industrial Automation",
            "Wide Input Voltage Range (85 to 132V)"
        ],
        specTable: [
            ["Output Voltage (V DC)", "36V"],
            ["Voltage", "24 V"],
            ["Output Current (A)", "20A"],
            ["Usage/Application", "Industrial Automation"],
            ["Design", "Smps"],
            ["Output Type", "Single, Dual, Triple"],
            ["Input Voltage Range", "85 to 132 V"],
            ["Input Frequency Range", "47 to 63 Hz"],
            ["Input Efficiency", "72 %"],
            ["Output Rated Power", "Up to 32 kW"]
        ],
        applications: ["Industrial Automation", "Control Panels", "Computers & IT Hardware", "Electronic Equipment"]
    },
    {
        id: 6,
        url: "digital-voltage-stabilizer.html",
        name: "Digital Voltage Stabilizers",
        category: "stabilizer",
        categoryLabel: "Stabilizer",
        tagClass: "prod-tag-green",
        icon: "fa-bolt-lightning",
        image: "assets/img/Digital Voltage Stabilizer1.webp",
        images: [
            "assets/img/Digital Voltage Stabilizer1.webp",
            "assets/img/Digital Voltage Stabilizer2.webp",
            "assets/img/digital3.webp",
            "assets/img/Digital Voltage Stabilizer4.webp"
        ],
        tagline: "High-performance stabilizer for three-phase AC power systems.",
        brochure: "#",
        description: "The Digital Voltage Stabilizer is a high-performance device designed for three-phase AC power systems. It ensures stable voltage outputs ranging from 400 to 415 volts, even when the input voltage varies between 360 to 480 volts.",
        highlights: ["Digital LCD", "Auto Cut-Off", "Time Delay Bypass"],
        specs: [
            "Designed for Three-Phase AC Power Systems",
            "Stable Output Voltage: 400V to 415V",
            "Wide Input Voltage Range: 360V to 480V",
            "Floor Mounted Heavy-Duty Design",
            "Oil Cooled High-Performance Stabilization",
            "Product Customisation Available"
        ],
        specTable: [
            ["Input Voltage", "5 kVA"],
            ["Phase", "Three Phase"],
            ["Voltage", "300-460 Input voltage"],
            ["Mounting Type", "Floor"],
            ["Shipping Available", "Yes I Ship"],
            ["Dispatch Time", "Within 7 Days"],
            ["I Also Provide", "Customisation in product"],
            ["Type", "Oil cooled"],
            ["Country of Origin", "Made in India"]
        ],
        applications: ["Three-Phase AC Power Systems", "Heavy Industrial Machinery", "Commercial Establishments", "Precision Power Distribution"]
    },
    {
        id: 9,
        url: "servo-voltage-stabilizer.html",
        name: "Servo Voltage Stabilizer",
        category: "stabilizer",
        categoryLabel: "Stabilizer",
        tagClass: "prod-tag-green",
        icon: "fa-gauge-high",
        image: "assets/img/servo stabilizer1 .webp",
        images: [
            "assets/img/servo stabilizer1 .webp",
            "assets/img/servo stabilizer .webp",
            "assets/img/servo stabilizer2 .webp"
        ],
        tagline: "Motor-driven servo stabilizer for precise correction across wide voltage fluctuations.",
        description: "A rugged, motor-driven stabilizer built for large voltage swings and heavy industrial loads. Continuous rotary correction keeps output locked within ±1%, with a built-in bypass switch so power is never interrupted during servicing.",
        highlights: ["±1% Regulation", "Wide Range", "1-1000 KVA"],
        specs: [
            "Motor-Driven Servo Mechanism",
            "Input: 90V–280V AC",
            "Output: 220V ±1% AC",
            "Built-in Bypass Switch",
            "OL / SC / HV / LV Protection",
            "1 KVA – 1000 KVA Range"
        ],
        specTable: [
            ["Mechanism", "Motor-Driven Servo (Buck-Boost)"],
            ["Input Range", "90V – 280V AC"],
            ["Output", "220V ± 1% AC"],
            ["Capacity Range", "1 KVA – 1000 KVA"],
            ["Protection", "OL, SC, HV, LV Cut-Off"],
            ["Bypass", "Manual Bypass Switch Included"]
        ],
        applications: ["Heavy Machinery", "Textile & Plastic Plants", "Rural / Wide-Fluctuation Grids", "Workshops"]
    },

    {
        id: 12,
        url: "electronic-water-conditioner.html",
        name: "Electronic Water Conditioner",
        category: "water",
        categoryLabel: "Water",
        tagClass: "prod-tag-teal",
        icon: "fa-bolt",
        image: "assets/img/water conditioner 1.webp",
        images: [
            "assets/img/water conditioner 1.webp",
            "assets/img/water conditioner .webp",
            "assets/img/water conditioner 2.webp"
        ],
        tagline: "Automatic electric scale prevention & electronic water conditioning system.",
        brochure: "#",
        description: "Due to our proficiency of this field, we are engaged in presenting Electronic Water Conditioner. We are presenting these products to customers within stipulated time-frame. Engineered for automatic electric operation across 240V to 440V single phase power supply to prevent hard water scaling in industrial boilers, cooling circuits, and piping.",
        highlights: ["Automatic Grade", "Electric Powered", "240V - 440V"],
        specs: [
            "Automation Grade: Automatic",
            "Power Source: Electric",
            "Voltage: 240 to 440 V",
            "Frequency: 50 Hz",
            "Phase: Single Phase",
            "Electronic Scale Prevention Technology"
        ],
        specTable: [
            ["Automation Grade", "Automatic"],
            ["Power Source", "Electric"],
            ["Voltage", "240 to 440 V"],
            ["Frequency", "50 Hz"],
            ["Phase", "Single Phase"]
        ],
        applications: ["Boiler & Cooling Tower Feedwater", "Industrial Scale Prevention", "Commercial & Process Piping", "Hard Water Conditioning"]
    }
];