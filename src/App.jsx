import { useEffect, useState, useMemo } from "react";

// ── 2,394 records · 113 files · Aug 2025 – Jan 2026 ───────────────────────────

const ALL_JOBS = [
  {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",diff:3},
  {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",diff:3},
  {comm:"18-43-0027",job:"BMT Trip Cock Elect",kits:"25-18-0295",ats:"A10",diff:2},
  {comm:"18-62-9006",job:"Bypass Valve R62",kits:"25-18-0380",ats:"A10",diff:2},
  {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",diff:3},
  {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",diff:4},
  {comm:"18-44-6213",job:"Charging Check",kits:"25-18-0260",ats:"A10",diff:1},
  {comm:"18-38-0607",job:"Charging Valve R-62",kits:"25-18-0380",ats:"A10",diff:2},
  {comm:"18-40-0625",job:"D-24 Feed Valve",kits:"25-18-0140",ats:"A10",diff:2},
  {comm:"18-62-8360",job:"D-4 Dryer",kits:"25-18-1800",ats:"A10",diff:5},
  {comm:"18-62-8999",job:"E-1 Emerg Vent 8999",kits:"25-18-0110",ats:"A10",diff:4},
  {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",diff:4},
  {comm:"18-62-8725",job:"ES-30 Governor Base",kits:"25-18-0670",ats:"A10",diff:5},
  {comm:"AB-68-8550",job:"Es-30 Governor Elec. Box",kits:"18-68-8485",ats:"A10",diff:5},
  {comm:"18-62-9040",job:"Electric Self Lapper 9040",kits:"25-18-0050",ats:"A10",diff:4},
  {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",diff:3},
  {comm:"18-49-4525",job:"FA-4 Mag Valve",kits:"25-18-0130",ats:"A10",diff:2},
  {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",diff:3},
  {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",diff:3},
  {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",diff:3},
  {comm:"18-46-1503",job:"Horn Magnet Valve",kits:"25-18-0084",ats:"A10",diff:1},
  {comm:"18-68-6079",job:"Horn Mag 6079",kits:"25-18-1220",ats:"A10",diff:1},
  {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",diff:1},
  {comm:"18-62-9404",job:"Horn Mag 9404",kits:"25-18-1220",ats:"A10",diff:1},
  {comm:"18-38-0624",job:"J Relay Valve 0624",kits:"25-18-0070",ats:"A10",diff:3},
  {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",diff:3},
  {comm:"18-68-8888",job:"J-1 414 Relay 8888",kits:"25-18-0340",ats:"A10",diff:3},
  {comm:"18-68-8981",job:"J-1 4-14 Relay Wabco 8981",kits:"25-18-1590",ats:"A10",diff:3},
  {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",diff:2},
  {comm:"18-42-5472",job:"KM-6 Vent Grey No-Pin",kits:"18-68-0430",ats:"A10",diff:2},
  {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",diff:2},
  {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",diff:3},
  {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",diff:4},
  {comm:"18-42-4787",job:"Load Sensor 4787",kits:"25-18-0440",ats:"A10",diff:3},
  {comm:"18-62-8700",job:"Load Sensor w/ Arm 8700",kits:"25-18-0440/25-18-1160",ats:"A10",diff:4},
  {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",diff:5},
  {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",diff:5},
  {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",diff:3},
  {comm:"18-38-1162",job:"Pneumatic Self Lapper",kits:"25-18-0020",ats:"A10",diff:4},
  {comm:"18-62-9063",job:"Pneumatic Self Lapper R46",kits:"25-18-1310",ats:"A10",diff:4},
  {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",diff:3},
  {comm:"18-62-9001",job:"FB-2 Magnet Valve",kits:"25-18-0390",ats:"A10",diff:2},
  {comm:"18-62-9619",job:"Load Sensor 9619",kits:"25-18-0490",ats:"A10",diff:3},
  {comm:"18-68-8550",job:"ES-30 Governor ElecBx 8550",kits:"25-18-0830",ats:"A10",diff:5},
  {comm:"AB-62-9050",job:"KM-6 Vent Black Old",kits:"18-68-0430",ats:"A10",diff:2},
  {comm:"18-68-0113",job:"Silver 37.5 Magnet Valve",kits:"25-18-0113",ats:"A10",diff:2},
  {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",diff:3},
  {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",diff:3},
  {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",diff:3},
  {comm:"18-42-3365",job:"Var Load Grey/Black 3365",kits:"25-18-0602",ats:"A10",diff:3},
  {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",diff:3},
  {comm:"18-42-4503",job:"Var Load A-Car 4503",kits:"25-18-0601",ats:"A10",diff:3},
  {comm:"18-46-8200",job:"Var Load Service 8200",kits:"25-18-0600",ats:"A10",diff:3},
  {comm:"18-68-6089",job:"Var Load Service 6089",kits:"25-18-0600",ats:"A10",diff:3},
  {comm:"18-62-8963",job:"Var Load Service 8963",kits:"25-18-0320",ats:"A10",diff:3},
];

// Worker historical job preferences (comm# → count), from 2,394 records across 113 files
const WORKER_TOPS = {
  "ALI, A":[
    {comm:"18-62-8360",job:"D-4 Dryer",kits:"25-18-1800",ats:"A10",count:67},
  ],
  "BLYAKHEROV":[
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:17},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:15},
    {comm:"18-62-8963",job:"Var Load Service 8963",kits:"25-18-0320",ats:"A10",count:11},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:10},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:10},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:5},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-46-8200",job:"Var Load Service 8200",kits:"25-18-0600",ats:"A10",count:3},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:2},
  ],
  "BRONSHTEYN, B.":[
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:9},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:7},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:6},
    {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",count:6},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:6},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:5},
    {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",count:5},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:4},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:4},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:4},
  ],
  "FAZLIDDINOV":[
    {comm:"18-62-9063",job:"Pneumatic Self Lapper R46",kits:"25-18-1310",ats:"A10",count:13},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:11},
    {comm:"18-62-8999",job:"E-1 Emerg Vent 8999",kits:"25-18-0110",ats:"A10",count:10},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:7},
    {comm:"18-38-1162",job:"Pneumatic Self Lapper",kits:"25-18-0020",ats:"A10",count:7},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:6},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:5},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:4},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:4},
  ],
  "HAFEZ ,G":[
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:39},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:23},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:16},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:15},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:6},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:4},
    {comm:"18-43-0027",job:"BMT Trip Cock Elect",kits:"25-18-0295",ats:"A10",count:3},
    {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",count:1},
  ],
  "HOI,K":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:14},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:14},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:14},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:10},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:8},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:7},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:6},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:4},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:4},
    {comm:"18-49-4525",job:"FA-4 Mag Valve",kits:"25-18-0130",ats:"A10",count:3},
  ],
  "KREUTZ, Z":[
    {comm:"AB-68-8550",job:"Es-30 Governor Elec. Box",kits:"18-68-8485",ats:"A10",count:24},
    {comm:"18-62-8725",job:"ES-30 Governor Base",kits:"25-18-0670",ats:"A10",count:20},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:8},
    {comm:"18-68-8550",job:"ES-30 Governor ElecBx 8550",kits:"25-18-0830",ats:"A10",count:5},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:3},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:1},
  ],
  "KRUKOVSKIY":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:21},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:12},
    {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",count:10},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:7},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:6},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:5},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:5},
    {comm:"AB-68-8550",job:"Es-30 Governor Elec. Box",kits:"18-68-8485",ats:"A10",count:5},
    {comm:"18-62-8725",job:"ES-30 Governor Base",kits:"25-18-0670",ats:"A10",count:4},
    {comm:"18-38-0624",job:"J Relay Valve 0624",kits:"25-18-0070",ats:"A10",count:3},
  ],
  "KYAZIMOV, P":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:21},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:13},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:11},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:9},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:8},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-38-0624",job:"J Relay Valve 0624",kits:"25-18-0070",ats:"A10",count:3},
    {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",count:3},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:3},
  ],
  "MAKHSUDOV, U":[],
  "MAKHSUDOV,O":[
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:9},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:8},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:8},
    {comm:"18-62-8999",job:"E-1 Emerg Vent 8999",kits:"25-18-0110",ats:"A10",count:6},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:5},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:5},
    {comm:"18-40-0625",job:"D-24 Feed Valve",kits:"25-18-0140",ats:"A10",count:3},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:3},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:3},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:3},
  ],
  "MALINNIKOV,S":[
    {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",count:21},
    {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",count:20},
  ],
  "MOHAMMED,S":[
    {comm:"18-62-9401",job:"N4-E Mag Valve",kits:"25-18-0080",ats:"A10",count:25},
    {comm:"18-62-9045",job:"J-1 Relay Steel 9045",kits:"25-18-0330",ats:"A10",count:7},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:7},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:6},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:6},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:5},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:4},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:3},
    {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",count:3},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:2},
  ],
  "NOVOGREBELSKY":[],
  "POLENTARUTTI, R":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:27},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:19},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:10},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:10},
    {comm:"18-62-8963",job:"Var Load Service 8963",kits:"25-18-0320",ats:"A10",count:7},
    {comm:"18-42-3311",job:"Trip Cock IRT Electr D-1-A",kits:"25-15-3058",ats:"A10",count:7},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:5},
    {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",count:3},
    {comm:"18-43-0027",job:"BMT Trip Cock Elect",kits:"25-18-0295",ats:"A10",count:2},
    {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",count:2},
  ],
  "ROMANOV,A":[
    {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",count:77},
    {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",count:12},
    {comm:"18-62-9040",job:"Electric Self Lapper 9040",kits:"25-18-0050",ats:"A10",count:1},
  ],
  "SILOV,V":[
    {comm:"18-62-9002",job:"ME-43 Brake Valve",kits:"25-18-0030, 25-18-0050, 25-18-1830",ats:"A10",count:70},
    {comm:"MC-46-8274",job:"M/C R46 Air Only",kits:"25-18-0954/25-18-1000",ats:"A10",count:12},
    {comm:"18-62-9048",job:"Reducing Valve",kits:"25-18-0410",ats:"A10",count:4},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:3},
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:3},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:2},
    {comm:"18-38-0607",job:"Charging Valve R-62",kits:"25-18-0380",ats:"A10",count:1},
    {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",count:1},
    {comm:"18-38-1885",job:"H-2-C Coupler Latch",kits:"25-18-1080",ats:"A10",count:1},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:1},
  ],
  "TCHEREVATENKO":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:27},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:15},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:13},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:10},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:9},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:7},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:5},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:4},
    {comm:"18-40-0625",job:"D-24 Feed Valve",kits:"25-18-0140",ats:"A10",count:2},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:2},
  ],
  "TONIYEVICH":[
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:39},
    {comm:"16-46-1040",job:"Centering Device",kits:"25-18-1240/25-18-1700",ats:"A10",count:13},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:10},
    {comm:"18-46-8200",job:"Var Load Service 8200",kits:"25-18-0600",ats:"A10",count:6},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:5},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:4},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:3},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:3},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:3},
    {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",count:2},
  ],
  "TRETYAK":[
    {comm:"18-62-9063",job:"Pneumatic Self Lapper R46",kits:"25-18-1310",ats:"A10",count:14},
    {comm:"18-38-1162",job:"Pneumatic Self Lapper",kits:"25-18-0020",ats:"A10",count:12},
    {comm:"18-62-9040",job:"Electric Self Lapper 9040",kits:"25-18-0050",ats:"A10",count:6},
    {comm:"18-62-9010",job:"B5 Uncoupling Valve 9010",kits:"25-18-0970",ats:"A10",count:4},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:3},
    {comm:"18-62-9060",job:"Horn Mag 9060",kits:"25-18-1220",ats:"A10",count:3},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:2},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:2},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:1},
    {comm:"18-62-9404",job:"Horn Mag 9404",kits:"25-18-1220",ats:"A10",count:1},
  ],
  "VINOKUR,I":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:36},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:18},
    {comm:"18-42-3369",job:"C-2-W Relay Valve",kits:"25-18-0875",ats:"A10",count:16},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:7},
    {comm:"18-62-9044",job:"H5 Relay Valve 80lbs",kits:"25-18-0400",ats:"A10",count:7},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:2},
    {comm:"18-49-4525",job:"FA-4 Mag Valve",kits:"25-18-0130",ats:"A10",count:2},
    {comm:"18-60-0006",job:"ERV",kits:"25-18-1308",ats:"A10",count:2},
    {comm:"18-38-1600",job:"Trip Cock BMT",kits:"25-18-1330",ats:"A10",count:2},
    {comm:"18-38-0607",job:"Charging Valve R-62",kits:"25-18-0380",ats:"A10",count:1},
  ],
  "ZELENKO,O":[
    {comm:"18-62-9056",job:"37.5V Mag Valve",kits:"25-18-0310",ats:"A10",count:15},
    {comm:"18-62-9046",job:"F-6 MD-1 Feed",kits:"25-18-0060",ats:"A10",count:12},
    {comm:"18-42-3364",job:"KM-6 Vent W/P 3364",kits:"25-18-0625",ats:"A10",count:5},
    {comm:"18-62-9049",job:"H5 Relay Valve 25lbs",kits:"25-18-0420",ats:"A10",count:5},
    {comm:"18-15-8225",job:"Trip Cock IRT",kits:"25-18-0150",ats:"A10",count:4},
    {comm:"18-62-9069",job:"Load Sensor 9069",kits:"25-18-0440",ats:"A10",count:3},
    {comm:"18-62-9047",job:"Var Load Emergency 9047",kits:"25-18-0320",ats:"A10",count:3},
    {comm:"18-42-4785",job:"Load Sensor w/ Arm 4785",kits:"25-18-0440 + 25-18-1160",ats:"A10",count:2},
    {comm:"18-43-0556",job:"KM-6 Vent Black 0556",kits:"18-68-0430",ats:"A10",count:2},
  ],
};
const ALL_WORKERS = Object.keys(WORKER_TOPS).sort();
const STATUS_OPTIONS = ["SICK","VACATION","SUSPENDED","HOL / BDAY","OTO","PLD","SCHOOL","MATEREAL/UTILITY","CTA COVERAGE","AWOL","PAT/MAT"];
const STATUS_ATS = {SICK:"A20",VACATION:"A21",SUSPENDED:"A38","HOL / BDAY":"A22",OTO:"A53",PLD:"A47",SCHOOL:"A08","PAT/MAT":"A89"};
const isStatus = j => !j || STATUS_OPTIONS.some(s => j.toUpperCase().includes(s.toUpperCase())) || j.toUpperCase().includes("UTILITY");
const HIGHLIGHT_WORKERS = new Set([
  "ALI, A",
  "KREUTZ, Z",
  "MALINNIKOV,S",
  "SILOV,V",
  "ROMANOV,A",
  "NOVOGREBELSKY",
]);

const DIFF_LABEL = {1:"1-EASY",2:"2",3:"3-MED",4:"4",5:"5-HARD"};
const DIFF_COLOR = {1:"#a6e3a1",2:"#94e2d5",3:"#f9e2af",4:"#fab387",5:"#f38ba8"};
const DIFF_BG    = {1:"#0e2d1a",2:"#0e2d28",3:"#2a2010",4:"#2a1a10",5:"#3a1020"};
const DIFF_BORDER= {1:"#1a5a2a",2:"#1a4a40",3:"#5a4010",4:"#6a3010",5:"#6a1a30"};
const HISTORY_STORAGE_KEY = "lbu_assignment_history_v1";

const normalizeText = (value) =>
  String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, " ")
    .trim();

const normalizeComm = (value) =>
  String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "");

const WORKER_LOOKUP = new Map(
  ALL_WORKERS.map((worker) => [normalizeText(worker), worker])
);

const JOB_BY_COMM = new Map();
const JOB_BY_NAME = new Map();
ALL_JOBS.forEach((job) => {
  JOB_BY_COMM.set(normalizeComm(job.comm), job);
  JOB_BY_NAME.set(normalizeText(job.job), job);
});

const parseGridText = (raw) =>
  String(raw || "")
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.split("\t").map((cell) => cell.trim()))
    .filter((cells) => cells.some(Boolean));

function parseWorkerImport(raw) {
  const rows = parseGridText(raw);
  const selected = new Set();
  const statuses = {};
  let skipped = 0;

  rows.forEach((cells) => {
    const [nameCell = "", statusCell = ""] = cells;
    const worker = WORKER_LOOKUP.get(normalizeText(nameCell));
    if (!worker) {
      skipped += 1;
      return;
    }
    selected.add(worker);
    const status = STATUS_OPTIONS.find(
      (option) => normalizeText(option) === normalizeText(statusCell)
    );
    if (status) statuses[worker] = status;
  });

  return { selected: [...selected], statuses, skipped, matched: selected.size };
}

function parseJobImport(raw) {
  const rows = parseGridText(raw);
  const quantities = {};
  let skipped = 0;

  rows.forEach((cells) => {
    const qtyCell = [...cells].reverse().find((cell) => /^\d+$/.test(cell));
    const qty = Math.max(1, Number(qtyCell || 1));
    const matchedJob = cells.reduce((found, cell) => {
      if (found) return found;
      const byComm = JOB_BY_COMM.get(normalizeComm(cell));
      if (byComm) return byComm;
      return JOB_BY_NAME.get(normalizeText(cell)) || null;
    }, null);

    if (!matchedJob) {
      skipped += 1;
      return;
    }

    quantities[matchedJob.comm] = (quantities[matchedJob.comm] || 0) + qty;
  });

  return { quantities, skipped, matched: Object.keys(quantities).length };
}

function parseYesterdayImport(raw) {
  const rows = parseGridText(raw);
  const parsed = {};
  let skipped = 0;

  rows.forEach((cells) => {
    const [nameCell = "", jobCell = "", altJobCell = ""] = cells;
    const worker = WORKER_LOOKUP.get(normalizeText(nameCell));
    if (!worker) {
      skipped += 1;
      return;
    }

    const job =
      JOB_BY_COMM.get(normalizeComm(jobCell)) ||
      JOB_BY_NAME.get(normalizeText(jobCell)) ||
      JOB_BY_COMM.get(normalizeComm(altJobCell)) ||
      JOB_BY_NAME.get(normalizeText(altJobCell));

    if (!job) {
      skipped += 1;
      return;
    }

    parsed[worker] = job.comm;
  });

  return { yesterday: parsed, skipped, matched: Object.keys(parsed).length };
}

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

// ── Smart matching with rotation + difficulty balancing ──────────────────────
// yesterday: {workerName -> comm}  jobDiffs: {comm -> 1..5}
function smartMatch(workers, availableJobs, jobQty, yesterday, jobDiffs, assignmentHistory) {
  const jobsByComm = new Map(availableJobs.map(j => [j.comm, j]));
  const remaining = {};
  availableJobs.forEach(j => {
    remaining[j.comm] = Math.max(0, jobQty[j.comm] || 0);
  });
  const availableComms = Object.keys(remaining).filter(comm => remaining[comm] > 0);
  const recentHistory = (assignmentHistory || []).slice(-14);
  const historyByWorker = {};
  recentHistory.forEach(snap => {
    (snap.assignments || []).forEach(row => {
      if (!row || !row.name || !row.comm || row.absent) return;
      if (!historyByWorker[row.name]) historyByWorker[row.name] = { counts: {}, sequence: [] };
      const hw = historyByWorker[row.name];
      hw.counts[row.comm] = (hw.counts[row.comm] || 0) + 1;
      hw.sequence.push(row.comm);
    });
  });

  // Compute team average difficulty yesterday so we know who had it harder
  const yDiffs = workers.map(w => jobDiffs[yesterday[w]] || 0).filter(Boolean);
  const teamAvgY = yDiffs.length ? yDiffs.reduce((a, b) => a + b, 0) / yDiffs.length : 3;

  // Assign workers with fewer historical options first.
  const orderedWorkers = [...workers].sort((a, b) => {
    const aOpts = (WORKER_TOPS[a] || []).filter(t => availableComms.includes(t.comm)).length;
    const bOpts = (WORKER_TOPS[b] || []).filter(t => availableComms.includes(t.comm)).length;
    return aOpts - bOpts;
  });

  const assignedByName = {};
  const ALI_NAME = "ALI, A";
  const ALI_PRIMARY_COMM = "18-62-8360"; // D-4 Dryer
  const BRAKE_COMM = "18-62-9002"; // ME-43 Brake Valve
  const BRAKE_PREASSIGN = ["MALINNIKOV,S", "SILOV,V", "ROMANOV,A"];
  const NOVO_NAME = "NOVOGREBELSKY";
  const NOVO_STATUS = "MATEREAL/UTILITY";

  // Fixed pre-assignment: Novogrevelsky defaults to material/utility.
  if (workers.includes(NOVO_NAME)) {
    assignedByName[NOVO_NAME] = {
      name: NOVO_NAME,
      job: NOVO_STATUS,
      comm: NOVO_STATUS,
      kits: "",
      ats: "A10",
      count: 0,
      diff: 0,
      auto: true,
      absent: true,
      rotFlag: false,
      diffDelta: 0
    };
  }

  // Fixed pre-assignment: MALINNIKOV/SILOV/ROMANOV to ME-43 Brake Valve.
  BRAKE_PREASSIGN.forEach(name => {
    if (!workers.includes(name)) return;
    if ((remaining[BRAKE_COMM] || 0) <= 0) return;
    const brakeJob = jobsByComm.get(BRAKE_COMM);
    const yDiff = jobDiffs[yesterday[name]] || 0;
    const diff = jobDiffs[BRAKE_COMM] || 3;
    assignedByName[name] = {
      name,
      job: brakeJob.job,
      comm: brakeJob.comm,
      kits: brakeJob.kits,
      ats: brakeJob.ats,
      count: WORKER_TOPS[name]?.find(t => t.comm === BRAKE_COMM)?.count || 0,
      diff,
      auto: true,
      absent: false,
      rotFlag: brakeJob.comm === yesterday[name],
      diffDelta: yDiff > 0 ? diff - yDiff : 0
    };
    remaining[BRAKE_COMM] -= 1;
  });

  // Fixed pre-assignment: if selected and slot exists, Ali gets D-4 first.
  if (workers.includes(ALI_NAME) && (remaining[ALI_PRIMARY_COMM] || 0) > 0) {
    const aliJob = jobsByComm.get(ALI_PRIMARY_COMM);
    const aliYDiff = jobDiffs[yesterday[ALI_NAME]] || 0;
    const aliDiff = jobDiffs[ALI_PRIMARY_COMM] || 3;
    assignedByName[ALI_NAME] = {
      name: ALI_NAME,
      job: aliJob.job,
      comm: aliJob.comm,
      kits: aliJob.kits,
      ats: aliJob.ats,
      count: WORKER_TOPS[ALI_NAME]?.[0]?.count || 0,
      diff: aliDiff,
      auto: true,
      absent: false,
      rotFlag: aliJob.comm === yesterday[ALI_NAME],
      diffDelta: aliYDiff > 0 ? aliDiff - aliYDiff : 0
    };
    remaining[ALI_PRIMARY_COMM] -= 1;
  }

  orderedWorkers.forEach(name => {
    if (assignedByName[name]) return;
    const candidateComms = availableComms.filter(comm => remaining[comm] > 0);
    if (!candidateComms.length) {
      assignedByName[name] = {
        name, job: "", comm: "", kits: "", ats: "A10", count: 0, diff: 3,
        auto: false, absent: false, rotFlag: false, diffDelta: 0
      };
      return;
    }

    const tops = WORKER_TOPS[name] || [];
    const topByComm = new Map(tops.map(t => [t.comm, t]));
    const maxCnt = tops[0]?.count || 1;
    const yComm = yesterday[name];
    const yDiff = jobDiffs[yComm] || 0;
    const workerHist = historyByWorker[name] || { counts: {}, sequence: [] };
    const minSeen = candidateComms.reduce(
      (m, comm) => Math.min(m, workerHist.counts[comm] || 0),
      Number.POSITIVE_INFINITY
    );

    let best = null;

    candidateComms.forEach(comm => {
      const top = topByComm.get(comm);
      const d = jobDiffs[comm] || 3;

      // Availability and history are primary; rotation is a lighter influence.
      let score = top ? (top.count / maxCnt) * 100 + 5 : 8;
      score += Math.min(remaining[comm], 5);
      score -= (workerHist.counts[comm] || 0) * 8;
      if ((workerHist.counts[comm] || 0) === minSeen) score += 6;
      if (workerHist.sequence.at(-1) === comm) score -= 18;
      if (workerHist.sequence.slice(-3).includes(comm)) score -= 8;

      // Rotation is secondary to selected available jobs.
      if (comm === yComm) score -= 15;

      // Difficulty balancing signal.
      if (yDiff > 0) {
        if (yDiff >= 4 && d <= 2) score += 25;
        else if (yDiff >= 4 && d === 3) score += 12;
        else if (yDiff <= 2 && d >= 4) score += 10;
        if (yDiff > teamAvgY && d >= 4) score -= 15;
      }

      if (!best || score > best.score) {
        best = { comm, score, top, diff: d };
      }
    });

    if (!best) {
      assignedByName[name] = {
        name, job: "", comm: "", kits: "", ats: "A10", count: 0, diff: 3,
        auto: false, absent: false, rotFlag: false, diffDelta: 0
      };
      return;
    }

    remaining[best.comm] -= 1;
    const job = jobsByComm.get(best.comm);
    const diffDelta = yDiff > 0 ? best.diff - yDiff : 0;

    assignedByName[name] = {
      name,
      job: job.job,
      comm: job.comm,
      kits: job.kits,
      ats: job.ats,
      count: best.top?.count || 0,
      diff: best.diff,
      auto: true,
      absent: false,
      rotFlag: best.comm === yComm,
      diffDelta
    };
  });

  return workers.map(name => assignedByName[name]);
}

export default function App() {
  const [step, setStep]           = useState(1);
  const [selWorkers, setSelWorkers] = useState([]);
  const [jobQty, setJobQty]       = useState({});
  const [statusMap, setStatusMap] = useState({});
  const [assignments, setAssignments] = useState([]);
  const [wFilter, setWFilter]     = useState("");
  const [jFilter, setJFilter]     = useState("");
  const [histW, setHistW]         = useState(ALL_WORKERS[0]);
  const [editIdx, setEditIdx]     = useState(null);
  const [editVal, setEditVal]     = useState({});
  const [pickerIdx, setPickerIdx] = useState(null);
  const [pickerSearch, setPickerSearch] = useState("");
  const [workerImportText, setWorkerImportText] = useState("");
  const [jobImportText, setJobImportText] = useState("");
  const [yesterdayImportText, setYesterdayImportText] = useState("");
  const [toast, setToast]         = useState(null);
  const [activeTab, setActiveTab] = useState("main");
  const [assignmentHistory, setAssignmentHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // yesterday: worker -> comm (entered manually each session)
  const [yesterday, setYesterday] = useState({});
  const [yesterdayOpen, setYesterdayOpen] = useState(false);
  const [ySearch, setYSearch]     = useState("");

  // Editable difficulty: comm -> 1..5
  const [jobDiffs, setJobDiffs] = useState(() => {
    const d = {};
    ALL_JOBS.forEach(j => { d[j.comm] = j.diff || 3; });
    return d;
  });

  const showToast = (msg, type="ok") => {
    setToast({msg,type}); setTimeout(()=>setToast(null),2800);
  };

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(assignmentHistory.slice(-180)));
    } catch {
      // Ignore storage failures.
    }
  }, [assignmentHistory]);

  const toggleWorker = w => setSelWorkers(p => p.includes(w) ? p.filter(x=>x!==w) : [...p,w]);
  const setWorkerStatus = (w,s) => { setStatusMap(p=>({...p,[w]:s})); if(!selWorkers.includes(w)) setSelWorkers(p=>[...p,w]); };
  const clearStatus = w => setStatusMap(p=>{ const n={...p}; delete n[w]; return n; });

  const presentWorkers = selWorkers.filter(w => !statusMap[w]);
  const absentWorkers  = selWorkers.filter(w =>  statusMap[w]);
  const totalSlots     = Object.values(jobQty).reduce((a,b)=>a+b,0);

  const filteredWorkers = ALL_WORKERS.filter(w=>w.toLowerCase().includes(wFilter.toLowerCase()));
  const filteredJobs    = ALL_JOBS.filter(j=>j.job.toLowerCase().includes(jFilter.toLowerCase())||j.comm.toLowerCase().includes(jFilter.toLowerCase()));

  const doMatch = () => {
    if (!presentWorkers.length) { showToast("Select present workers first","err"); return; }
    if (!totalSlots)            { showToast("Set job quantities first","err"); return; }
    const avail   = ALL_JOBS.filter(j=>(jobQty[j.comm]||0)>0);
    const matched = smartMatch(presentWorkers, avail, jobQty, yesterday, jobDiffs, assignmentHistory);
    const absent  = absentWorkers.map(w=>({
      name:w, job:statusMap[w], comm:statusMap[w], kits:"", ats:STATUS_ATS[statusMap[w]]||"A10",
      count:0, diff:0, auto:true, absent:true, rotFlag:false, diffDelta:0
    }));
    setAssignments([...matched, ...absent]);
    setAssignmentHistory(prev => {
      const next = [
        ...prev,
        {
          ts: new Date().toISOString(),
          assignments: [...matched, ...absent].map(a => ({
            name: a.name,
            comm: a.comm,
            job: a.job,
            absent: !!a.absent,
            diff: a.diff || 0,
          })),
        },
      ];
      return next.slice(-180);
    });
    setStep(3);
    const rotN = matched.filter(a=>a.rotFlag).length;
    const unmatchedN = matched.filter(a=>!a.job).length;
    showToast(
      `Matched ${matched.filter(a=>a.job).length}/${presentWorkers.length}${unmatchedN ? ` · ${unmatchedN} unassigned (not enough slots)` : ""}${rotN ? ` · ${rotN} couldn't rotate` : ""}`,
      unmatchedN || rotN ? "warn" : "ok"
    );
  };

  const startEdit = i => { setEditIdx(i); setEditVal({...assignments[i]}); };
  const saveEdit  = () => {
    const u=[...assignments]; u[editIdx]={...editVal,auto:false};
    setAssignments(u); setEditIdx(null); showToast("Saved");
  };
  const applyJob = (i,j) => {
    if ((jobQty[j.comm] || 0) <= 0) {
      showToast("That job is not selected for today", "err");
      return;
    }
    const u=[...assignments];
    u[i]={...u[i],job:j.job,comm:j.comm,kits:j.kits,ats:j.ats,diff:jobDiffs[j.comm]||3,auto:false,absent:false};
    setAssignments(u); setPickerIdx(null); setPickerSearch("");
  };
  const applyStatus = (i,s) => {
    const u=[...assignments];
    u[i]={...u[i],job:s,comm:s,kits:"",ats:STATUS_ATS[s]||"A10",diff:0,auto:false,absent:true};
    setAssignments(u); setPickerIdx(null); setPickerSearch("");
  };
  const remove = i => setAssignments(p=>p.filter((_,x)=>x!==i));

  const working = assignments.filter(a=>!isStatus(a.job));
  const absent  = assignments.filter(a=> isStatus(a.job));

  const selectedComms = useMemo(
    () => new Set(Object.entries(jobQty).filter(([, qty]) => qty > 0).map(([comm]) => comm)),
    [jobQty]
  );
  const pickerTops = pickerIdx!=null
    ? (WORKER_TOPS[assignments[pickerIdx]?.name]||[]).filter(t => selectedComms.has(t.comm))
    : [];
  const pickerJobs = useMemo(()=>ALL_JOBS.filter(j=>
    selectedComms.has(j.comm) &&
    (j.job.toLowerCase().includes(pickerSearch.toLowerCase())||
    j.comm.toLowerCase().includes(pickerSearch.toLowerCase()))
  ),[pickerSearch, selectedComms]);
  const histTops = WORKER_TOPS[histW]||[];

  const avgDiff   = working.length ? (working.reduce((a,w)=>a+(w.diff||3),0)/working.length).toFixed(1) : "—";
  const hardCount = working.filter(w=>(w.diff||3)>=4).length;
  const yesterdaySet = Object.keys(yesterday).length > 0;

  // workers for yesterday entry panel — all workers + filter
  const yWorkers = ALL_WORKERS.filter(w=>w.toLowerCase().includes(ySearch.toLowerCase()));

  const importWorkers = () => {
    const { selected, statuses, skipped, matched } = parseWorkerImport(workerImportText);
    if (!matched) {
      showToast("No workers matched in pasted text", "err");
      return;
    }
    setSelWorkers(selected);
    setStatusMap(statuses);
    showToast(`Imported ${matched} workers${skipped ? ` · skipped ${skipped}` : ""}`, skipped ? "warn" : "ok");
  };

  const importJobs = () => {
    const { quantities, skipped, matched } = parseJobImport(jobImportText);
    if (!matched) {
      showToast("No jobs matched in pasted text", "err");
      return;
    }
    setJobQty(quantities);
    showToast(`Imported ${matched} job types${skipped ? ` · skipped ${skipped}` : ""}`, skipped ? "warn" : "ok");
  };

  const importYesterday = () => {
    const { yesterday: parsed, skipped, matched } = parseYesterdayImport(yesterdayImportText);
    if (!matched) {
      showToast("No yesterday assignments matched", "err");
      return;
    }
    setYesterday(parsed);
    showToast(`Imported ${matched} yesterday rows${skipped ? ` · skipped ${skipped}` : ""}`, skipped ? "warn" : "ok");
  };

  const exportAssignmentsCsv = () => {
    if (!assignments.length) {
      showToast("No assignments to export", "err");
      return;
    }
    const lines = [
      ["Worker", "Assignment", "Comm", "Kits", "ATS", "Difficulty", "Absent"],
      ...assignments.map((row) => [
        row.name,
        row.job,
        row.comm,
        row.kits,
        row.ats,
        row.absent ? "" : row.diff || "",
        row.absent ? "YES" : "NO",
      ]),
    ];
    const csv = lines.map((line) => line.map(csvEscape).join(",")).join("\n");
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`job-assignments-${stamp}.csv`, csv, "text/csv;charset=utf-8");
    showToast("CSV exported");
  };

  const copyAssignmentsTsv = async () => {
    if (!assignments.length) {
      showToast("No assignments to copy", "err");
      return;
    }
    const tsv = [
      ["Worker", "Assignment", "Comm", "Kits", "ATS", "Difficulty", "Absent"].join("\t"),
      ...assignments.map((row) =>
        [
          row.name,
          row.job,
          row.comm,
          row.kits,
          row.ats,
          row.absent ? "" : row.diff || "",
          row.absent ? "YES" : "NO",
        ].join("\t")
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(tsv);
      showToast("Assignments copied");
    } catch {
      showToast("Clipboard copy failed", "err");
    }
  };

  return (
    <div style={{minHeight:"100vh",background:"#07090f",color:"#cdd6f4",fontFamily:"'Courier New',monospace"}}>
      <style>{`
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#0d1117}::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:3px}
        .tab{background:none;border:none;cursor:pointer;padding:10px 20px;font-family:inherit;font-size:11px;letter-spacing:2px;text-transform:uppercase;border-bottom:2px solid transparent;transition:all .2s}
        .tab.on{color:#89b4fa;border-bottom-color:#89b4fa}.tab.off{color:#313244}.tab.off:hover{color:#6c7086}
        .step{display:flex;align-items:center;gap:10px;padding:10px 18px;border-radius:3px;cursor:pointer;transition:all .15s;border:1px solid}
        .step.active{border-color:#89b4fa;background:#0e1e3a}.step.done{border-color:#a6e3a1;background:#0e2d1a}.step.todo{border-color:#1e2030;opacity:.5;cursor:default}
        .chip{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:2px;cursor:pointer;font-size:11px;transition:all .15s;border:1px solid}
        .chip.sel{background:#1a2d50;border-color:#89b4fa;color:#89b4fa}
        .chip.unsel{background:#0d1117;border-color:#1e2030;color:#313244}
        .chip:hover{border-color:#89b4fa;color:#cdd6f4}
        .chip.abs{background:#3a1020;border-color:#f38ba8;color:#f38ba8}
        .btn{background:none;border:1px solid;cursor:pointer;padding:9px 20px;font-family:inherit;font-size:12px;letter-spacing:2px;text-transform:uppercase;border-radius:2px;transition:all .2s}
        .btn-b{border-color:#89b4fa;color:#89b4fa}.btn-b:hover{background:#89b4fa;color:#07090f}
        .btn-g{border-color:#313244;color:#313244}.btn-g:hover{border-color:#6c7086;color:#cdd6f4}
        .btn-r{border-color:#6a1a30;color:#f38ba8}.btn-r:hover{background:#6a1a30}
        .btn-grn{border-color:#a6e3a1;color:#a6e3a1}.btn-grn:hover{background:#a6e3a1;color:#07090f}
        .btn-y{border-color:#f9e2af;color:#f9e2af}.btn-y:hover{background:#f9e2af;color:#07090f}
        .btn-p{border-color:#cba6f7;color:#cba6f7}.btn-p:hover{background:#cba6f7;color:#07090f}
        .sm{padding:4px 10px;font-size:10px}
        .inp{background:#0d1117;border:1px solid #1e2030;color:#cdd6f4;padding:7px 11px;border-radius:2px;font-family:inherit;font-size:11px;outline:none;transition:border-color .2s;width:100%}
        .inp:focus{border-color:#89b4fa}
        .sel-inp{background:#0d1117;border:1px solid #1e2030;color:#cdd6f4;padding:5px 9px;border-radius:2px;font-family:inherit;font-size:11px;outline:none}
        .sel-inp:focus{border-color:#89b4fa}
        .panel{background:#0d1117;border:1px solid #1e2030;border-radius:3px;padding:16px}
        .row{background:#0d1117;border:1px solid #1e2030;border-radius:3px;padding:11px 14px;margin-bottom:7px;transition:border-color .15s}
        .row:hover{border-color:#2a3f6f}
        .row.ra{border-left:3px solid #89b4fa}.row.rm{border-left:3px solid #a6e3a1}
        .row.rno{border-left:3px solid #f9e2af}.row.rabs{border-left:3px solid #f38ba8;opacity:.75}
        .row.rrot{border-left:3px solid #cba6f7}
        .tag{display:inline-block;padding:2px 7px;border-radius:2px;font-size:10px;letter-spacing:1px}
        .ta{background:#0e1e3a;color:#89b4fa;border:1px solid #1a3a6a}
        .tm{background:#0e2d1a;color:#a6e3a1;border:1px solid #1a5a2a}
        .tn{background:#2a2010;color:#f9e2af;border:1px solid #5a4010}
        .ts{background:#3a1020;color:#f38ba8;border:1px solid #6a1a30}
        .trot{background:#2a1a4a;color:#cba6f7;border:1px solid #5a3a8a}
        .mbg{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:50;display:flex;align-items:flex-start;justify-content:center;padding-top:40px}
        .modal{background:#0d1117;border:1px solid #89b4fa;border-radius:4px;padding:22px;width:92%;max-width:560px;max-height:85vh;overflow-y:auto}
        .gj{padding:5px 10px;border:1px solid #1e2030;border-radius:2px;font-size:11px;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:6px}
        .gj:hover{border-color:#89b4fa;background:#111827}
        .gj-b{border-color:#1a3a6a!important;color:#89b4fa}
        .gj-r{border-color:#6a1a30!important;color:#f38ba8}
        .bar{height:5px;background:#1e2030;border-radius:3px;margin-top:4px}
        .barf{height:100%;border-radius:3px;background:linear-gradient(90deg,#89b4fa,#cba6f7)}
        .statrow{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #111;font-size:11px;letter-spacing:1px}
        .conf-badge{font-size:10px;padding:1px 6px;border-radius:2px;margin-left:4px}
        .conf-hi{background:#0e2d1a;color:#a6e3a1;border:1px solid #1a5a2a}
        .conf-md{background:#1a2d10;color:#f9e2af;border:1px solid #5a4010}
        .conf-lo{background:#1e2030;color:#6c7086;border:1px solid #313244}
        .dpill{display:inline-block;padding:1px 7px;border-radius:10px;font-size:10px;font-weight:bold;letter-spacing:1px}
        .dstar{font-size:11px;letter-spacing:1px}
        .dbtn{width:26px;height:26px;border-radius:2px;cursor:pointer;font-family:inherit;font-size:11px;font-weight:bold;transition:all .15s;display:flex;align-items:center;justify-content:center}
      `}</style>

      {/* Toast */}
      {toast&&<div style={{position:"fixed",top:16,right:16,zIndex:200,
        background:toast.type==="err"?"#3a1020":toast.type==="warn"?"#2a2010":"#0e2d1a",
        border:`1px solid ${toast.type==="err"?"#f38ba8":toast.type==="warn"?"#f9e2af":"#a6e3a1"}`,
        color:toast.type==="err"?"#f38ba8":toast.type==="warn"?"#f9e2af":"#a6e3a1",
        padding:"9px 18px",borderRadius:3,fontSize:12,letterSpacing:1,maxWidth:400}}>{toast.msg}</div>}

      {/* ── Picker Modal ── */}
      {pickerIdx!=null&&(
        <div className="mbg" onClick={()=>{setPickerIdx(null);setPickerSearch("")}}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{fontSize:12,letterSpacing:2,color:"#89b4fa",marginBottom:14,textTransform:"uppercase"}}>
              Assign — {assignments[pickerIdx]?.name}
            </div>
            {pickerTops.length>0&&<>
              <div style={{color:"#45475a",fontSize:10,letterSpacing:1,textTransform:"uppercase",marginBottom:7}}>History-based</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
                {pickerTops.slice(0,8).map((t,i)=>{
                  const d=jobDiffs[t.comm]||3;
                  return <div key={i} className="gj gj-b" onClick={()=>applyJob(pickerIdx,ALL_JOBS.find(x=>x.comm===t.comm)||t)}>
                    <span style={{color:DIFF_COLOR[d],fontSize:10}}>{"★".repeat(d)}</span>
                    {t.job}<span style={{color:"#313244",fontSize:9}}>×{t.count}</span>
                  </div>;
                })}
              </div>
            </>}
            <div style={{color:"#45475a",fontSize:10,letterSpacing:1,textTransform:"uppercase",marginBottom:7}}>Status</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
              {STATUS_OPTIONS.map(s=><div key={s} className="gj gj-r" onClick={()=>applyStatus(pickerIdx,s)}>{s}</div>)}
            </div>
            <input className="inp" placeholder="Search all jobs..." value={pickerSearch} onChange={e=>setPickerSearch(e.target.value)} style={{marginBottom:8}}/>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,maxHeight:180,overflowY:"auto"}}>
              {pickerJobs.map((j,i)=>{
                const d=jobDiffs[j.comm]||3;
                return <div key={i} className="gj" onClick={()=>applyJob(pickerIdx,j)}>
                  <span style={{color:DIFF_COLOR[d],fontSize:10}}>{"★".repeat(d)}</span>
                  {j.job}<span style={{color:"#313244",fontSize:9}}>{j.comm}</span>
                </div>;
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Modal ── */}
      {editIdx!=null&&(
        <div className="mbg" onClick={()=>setEditIdx(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{fontSize:12,letterSpacing:2,color:"#89b4fa",marginBottom:18,textTransform:"uppercase"}}>
              Edit — {assignments[editIdx]?.name}
            </div>
            {["job","comm","kits","ats"].map(f=>(
              <div key={f} style={{marginBottom:11}}>
                <div style={{color:"#45475a",fontSize:10,letterSpacing:1,textTransform:"uppercase",marginBottom:3}}>{f}</div>
                <input className="inp" value={editVal[f]||""} onChange={e=>setEditVal({...editVal,[f]:e.target.value})}/>
              </div>
            ))}
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button className="btn btn-b" onClick={saveEdit}>Save</button>
              <button className="btn btn-g" onClick={()=>setEditIdx(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Yesterday Entry Modal ── */}
      {yesterdayOpen&&(
        <div className="mbg" onClick={()=>setYesterdayOpen(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()} style={{maxWidth:620}}>
            <div style={{fontSize:12,letterSpacing:2,color:"#cba6f7",marginBottom:4,textTransform:"uppercase"}}>Yesterday's Assignments</div>
            <div style={{fontSize:10,color:"#45475a",marginBottom:14,letterSpacing:1}}>
              Enter what each worker did yesterday. Smart Match uses this to rotate them off the same job and balance difficulty.
            </div>
            <div className="panel" style={{marginBottom:12,padding:12}}>
              <div style={{fontSize:10,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:6}}>Bulk Paste</div>
              <div style={{fontSize:10,color:"#45475a",marginBottom:8}}>Paste `worker + tab + comm` or `worker + tab + job name` from Excel.</div>
              <textarea
                className="inp"
                rows={4}
                placeholder={"ALI, A\t18-62-8360\nROMANOV,A\t18-62-9002"}
                value={yesterdayImportText}
                onChange={(e) => setYesterdayImportText(e.target.value)}
                style={{resize:"vertical",marginBottom:8}}
              />
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <button className="btn btn-p sm" onClick={importYesterday}>Import Paste</button>
                <button className="btn btn-g sm" onClick={()=>setYesterdayImportText("")}>Clear Paste</button>
              </div>
            </div>
            <input className="inp" placeholder="Filter workers..." value={ySearch} onChange={e=>setYSearch(e.target.value)} style={{marginBottom:12}}/>
            <div style={{maxHeight:"55vh",overflowY:"auto",display:"flex",flexDirection:"column",gap:6}}>
              {yWorkers.map(w=>{
                const yComm = yesterday[w]||"";
                const yJob  = yComm ? ALL_JOBS.find(j=>j.comm===yComm) : null;
                const d     = yJob ? (jobDiffs[yComm]||3) : 0;
                return (
                  <div key={w} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 10px",background:yComm?"#0e0e1e":"#07090f",border:`1px solid ${yComm?DIFF_BORDER[d]:"#1e2030"}`,borderRadius:3}}>
                    <span style={{width:130,fontSize:11,color:yComm?DIFF_COLOR[d]:"#45475a",flexShrink:0}}>{w}</span>
                    <select className="sel-inp" style={{flex:1}} value={yComm}
                      onChange={e=>{
                        const v=e.target.value;
                        setYesterday(p=>{ const n={...p}; if(v) n[w]=v; else delete n[w]; return n; });
                      }}>
                      <option value="">— not set —</option>
                      {ALL_JOBS.sort((a,b)=>a.job.localeCompare(b.job)).map(j=>(
                        <option key={j.comm} value={j.comm}>{j.job} (★{"★".repeat(jobDiffs[j.comm]||3).slice(0,jobDiffs[j.comm]||3)})</option>
                      ))}
                    </select>
                    {yJob&&<span style={{fontSize:10,color:DIFF_COLOR[d],flexShrink:0}}>{"★".repeat(d)}</span>}
                    {yComm&&<button onClick={()=>setYesterday(p=>{const n={...p};delete n[w];return n;})}
                      style={{background:"none",border:"none",color:"#6a1a30",cursor:"pointer",fontSize:14,padding:"0 4px"}}>✕</button>}
                  </div>
                );
              })}
            </div>
            <div style={{marginTop:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <button className="btn btn-r sm" onClick={()=>{setYesterday({});}} style={{fontSize:10}}>Clear All</button>
              <div style={{display:"flex",gap:8}}>
                <span style={{fontSize:10,color:"#45475a",alignSelf:"center"}}>{Object.keys(yesterday).length} workers set</span>
                <button className="btn btn-p" onClick={()=>setYesterdayOpen(false)}>Done</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Header ── */}
      <div style={{borderBottom:"1px solid #1e2030",padding:"13px 26px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div>
          <div style={{fontSize:16,letterSpacing:4,color:"#89b4fa",fontWeight:"bold",textTransform:"uppercase"}}>▶ GANG 8207 · LBU SMART ASSIGN</div>
          <div style={{fontSize:10,color:"#313244",letterSpacing:2,marginTop:2}}>CONEY ISLAND PNEUMATIC SHOP · RC# 2582 · 2,394 RECORDS · 113 FILES</div>
        </div>
        <div style={{display:"flex",gap:4,alignItems:"center"}}>
          <button className={`tab ${activeTab==="main"?"on":"off"}`} onClick={()=>setActiveTab("main")}>ASSIGN</button>
          <button className={`tab ${activeTab==="difficulty"?"on":"off"}`} onClick={()=>setActiveTab("difficulty")}>DIFFICULTY</button>
          <button className={`tab ${activeTab==="history"?"on":"off"}`} onClick={()=>setActiveTab("history")}>HISTORY</button>
        </div>
      </div>

      {/* ════ DIFFICULTY TAB ════ */}
      {activeTab==="difficulty"&&(
        <div style={{padding:"20px 26px",maxWidth:960}}>
          <div style={{fontSize:12,letterSpacing:2,color:"#89b4fa",textTransform:"uppercase",marginBottom:4}}>Job Difficulty — 1 to 5</div>
          <div style={{fontSize:11,color:"#45475a",marginBottom:16,letterSpacing:1}}>
            Rate each job from 1 (easiest) to 5 (hardest). Used by Smart Match to rotate workers off hard jobs.
            <span style={{marginLeft:16}}>
              {[1,2,3,4,5].map(d=><span key={d} style={{color:DIFF_COLOR[d],marginRight:10}}>{"★".repeat(d)} {DIFF_LABEL[d]}</span>)}
            </span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:8}}>
            {ALL_JOBS.sort((a,b)=>a.job.localeCompare(b.job)).map(j=>{
              const d=jobDiffs[j.comm]||3;
              return (
                <div key={j.comm} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",border:`1px solid ${DIFF_BORDER[d]}`,borderRadius:3,background:DIFF_BG[d],transition:"all .2s"}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:11,color:DIFF_COLOR[d],fontWeight:"bold",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{j.job}</div>
                    <div style={{fontSize:10,color:"#45475a",marginTop:1}}>{j.comm}</div>
                  </div>
                  <div style={{display:"flex",gap:4,flexShrink:0}}>
                    {[1,2,3,4,5].map(lvl=>(
                      <button key={lvl} className="dbtn"
                        onClick={()=>setJobDiffs(p=>({...p,[j.comm]:lvl}))}
                        style={{background:d===lvl?DIFF_COLOR[lvl]:"#111",border:`1px solid ${d>=lvl?DIFF_COLOR[lvl]:"#1e2030"}`,color:d===lvl?"#07090f":d>=lvl?DIFF_COLOR[lvl]:"#313244"}}>
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ════ HISTORY TAB ════ */}
      {activeTab==="history"&&(
        <div style={{padding:"20px 26px",display:"grid",gridTemplateColumns:"200px 1fr",gap:20,maxWidth:1100}}>
          <div className="panel">
            <div style={{fontSize:10,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:10}}>Worker</div>
            <div style={{maxHeight:520,overflowY:"auto"}}>
              {ALL_WORKERS.map(w=>(
                <div key={w} onClick={()=>setHistW(w)}
                  style={{padding:"6px 10px",cursor:"pointer",borderRadius:2,marginBottom:3,
                    background:histW===w?"#1a2d50":"transparent",
                    border:`1px solid ${histW===w?"#89b4fa":"transparent"}`,
                    color:histW===w?"#89b4fa":"#45475a",fontSize:11,transition:"all .15s"}}>{w}</div>
              ))}
            </div>
          </div>
          <div className="panel">
            <div style={{fontSize:14,letterSpacing:3,color:"#89b4fa",textTransform:"uppercase",marginBottom:4}}>{histW}</div>
            <div style={{color:"#313244",fontSize:10,letterSpacing:1,marginBottom:16}}>
              {histTops.reduce((a,b)=>a+b.count,0)} assignments · {histTops.length} distinct jobs · 113 files
            </div>
            {histTops.length===0
              ? <div style={{color:"#313244",fontSize:11}}>No production history.</div>
              : histTops.map((t,i)=>{
                  const pct=Math.round(t.count/histTops[0].count*100);
                  const d=jobDiffs[t.comm]||3;
                  return (
                    <div key={i} style={{marginBottom:14}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <span style={{fontSize:12,color:"#cdd6f4"}}>{t.job}</span>
                          <span className="dpill" style={{background:DIFF_BG[d],color:DIFF_COLOR[d],border:`1px solid ${DIFF_BORDER[d]}`}}>
                            {"★".repeat(d)} {DIFF_LABEL[d]}
                          </span>
                        </div>
                        <span style={{background:"#1a2d50",color:"#89b4fa",padding:"1px 7px",borderRadius:2,fontSize:10}}>×{t.count}</span>
                      </div>
                      <div className="bar"><div className="barf" style={{width:`${pct}%`}}/></div>
                      {t.kits&&<div style={{fontSize:10,color:"#313244",marginTop:2}}>KITS: {t.kits}</div>}
                    </div>
                  );
                })
            }
          </div>
        </div>
      )}

      {/* ════ MAIN ASSIGN TAB ════ */}
      {activeTab==="main"&&(
        <div style={{padding:"18px 26px",maxWidth:1200}}>

          {/* Step progress */}
          <div style={{display:"flex",gap:10,marginBottom:22,alignItems:"center"}}>
            {[{n:1,label:"① Workers"},{n:2,label:"② Jobs"},{n:3,label:"③ Review"}].map(({n,label},i)=>(
              <div key={n} style={{display:"contents"}}>
                <div className={`step ${step===n?"active":step>n?"done":"todo"}`}
                  onClick={()=>{ if(step>n) setStep(n); }} style={{flex:1}}>
                  <span style={{color:step===n?"#89b4fa":step>n?"#a6e3a1":"#45475a",fontWeight:"bold",fontSize:12,letterSpacing:2}}>{label}</span>
                  {step>n&&<span style={{color:"#a6e3a1",marginLeft:"auto"}}>✓</span>}
                </div>
                {i<2&&<div style={{color:"#1e2030",fontSize:16}}>→</div>}
              </div>
            ))}
            {/* Yesterday button — always visible */}
            <button className={`btn ${yesterdaySet?"btn-p":"btn-g"} sm`} style={{marginLeft:"auto",whiteSpace:"nowrap"}}
              onClick={()=>setYesterdayOpen(true)}>
              {yesterdaySet?`↩ YESTERDAY (${Object.keys(yesterday).length})`: "↩ SET YESTERDAY"}
            </button>
          </div>

          {yesterdaySet&&step<3&&(
            <div style={{background:"#1a1030",border:"1px solid #5a3a8a",borderRadius:3,padding:"8px 14px",marginBottom:14,fontSize:10,color:"#cba6f7",letterSpacing:1}}>
              ⟳ ROTATION ACTIVE — {Object.keys(yesterday).length} workers' yesterday loaded · Smart Match will avoid repeats and balance difficulty
            </div>
          )}

          {/* ── STEP 1 ── */}
          {step===1&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr",gap:20}}>
              <div className="panel">
                <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:6}}>
                  Bulk Import Workers
                </div>
                <div style={{fontSize:10,color:"#45475a",marginBottom:8}}>
                  Paste one worker per line, or `worker + tab + status` for absences copied from Excel.
                </div>
                <textarea
                  className="inp"
                  rows={5}
                  placeholder={"ALI, A\nNOVOGREBELSKY\tMATEREAL/UTILITY\nROMANOV,A"}
                  value={workerImportText}
                  onChange={(e) => setWorkerImportText(e.target.value)}
                  style={{resize:"vertical",marginBottom:10}}
                />
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button className="btn btn-b sm" onClick={importWorkers}>Import Workers</button>
                  <button className="btn btn-g sm" onClick={()=>setWorkerImportText("")}>Clear Paste</button>
                </div>
              </div>

              <div className="panel">
                <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:10}}>
                  Present today — {selWorkers.length} selected
                </div>
                <input className="inp" placeholder="Filter workers..." value={wFilter} onChange={e=>setWFilter(e.target.value)} style={{marginBottom:10}}/>
                <div style={{display:"flex",flexWrap:"wrap",gap:7,maxHeight:300,overflowY:"auto",marginBottom:12}}>
                  {filteredWorkers.map(w=>{
                    const yComm=yesterday[w];
                    const yJob=yComm?ALL_JOBS.find(j=>j.comm===yComm):null;
                    const d=yJob?(jobDiffs[yComm]||3):0;
                    const isPinned = HIGHLIGHT_WORKERS.has(w);
                    return (
                      <div key={w} className={`chip ${statusMap[w]?"abs":selWorkers.includes(w)?"sel":"unsel"}`}
                        onClick={()=>{clearStatus(w);toggleWorker(w);}}
                        style={isPinned ? { borderColor: "#f9e2af", boxShadow: "0 0 0 1px #5a4010 inset" } : undefined}>
                        {isPinned && <span style={{color:"#f9e2af",fontSize:10}}>◆</span>}
                        {statusMap[w]?`${w} [${statusMap[w]}]`:selWorkers.includes(w)?"✓ "+w:w}
                        {yJob&&<span style={{color:DIFF_COLOR[d],fontSize:10,marginLeft:2}}>{"★".repeat(d)}</span>}
                      </div>
                    );
                  })}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button className="btn btn-b sm" onClick={()=>setSelWorkers(ALL_WORKERS)}>ALL</button>
                  <button className="btn btn-g sm" onClick={()=>{setSelWorkers([]);setStatusMap({});}}>CLEAR</button>
                </div>
              </div>

              <div style={{gridColumn:"1/-1",display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
                <button className="btn btn-b" style={{fontSize:14,padding:"12px 30px"}}
                  onClick={()=>{ if(!selWorkers.length){showToast("Select workers first","err");return;} setStep(2); }}>
                  NEXT: SET TODAY'S JOBS →
                </button>
                <span style={{color:"#313244",fontSize:11,letterSpacing:1}}>{presentWorkers.length} present · {absentWorkers.length} absent</span>
              </div>
            </div>
          )}

          {/* ── STEP 2 ── */}
          {step===2&&(
            <div>
              <div className="panel" style={{marginBottom:16}}>
                <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:6}}>
                  Bulk Import Jobs
                </div>
                <div style={{fontSize:10,color:"#45475a",marginBottom:8}}>
                  Paste `comm`, `job`, or Excel rows with an optional quantity column. Repeated rows are counted automatically.
                </div>
                <textarea
                  className="inp"
                  rows={5}
                  placeholder={"18-62-8360\tD-4 DRYER\t2\n18-62-9002\tBRAKE VALVE\t3"}
                  value={jobImportText}
                  onChange={(e) => setJobImportText(e.target.value)}
                  style={{resize:"vertical",marginBottom:10}}
                />
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button className="btn btn-b sm" onClick={importJobs}>Import Jobs</button>
                  <button className="btn btn-g sm" onClick={()=>setJobImportText("")}>Clear Paste</button>
                </div>
              </div>

              <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:4}}>
                How many of each job today? (+ / −)
              </div>
              <div style={{fontSize:10,color:"#45475a",marginBottom:12,letterSpacing:1}}>Each unit = one worker slot. Stars = difficulty (1–5).</div>
              <input className="inp" placeholder="Filter jobs / comm#..." value={jFilter} onChange={e=>setJFilter(e.target.value)} style={{marginBottom:12,maxWidth:400}}/>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:8,marginBottom:16}}>
                {filteredJobs.map(j=>{
                  const qty=jobQty[j.comm]||0;
                  const d=jobDiffs[j.comm]||3;
                  return (
                    <div key={j.comm} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",
                      border:`1px solid ${qty>0?DIFF_BORDER[d]:"#1e2030"}`,
                      borderRadius:3,background:qty>0?DIFF_BG[d]:"#0d1117",transition:"all .15s"}}>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:11,color:qty>0?DIFF_COLOR[d]:"#6c7086",fontWeight:qty>0?"bold":"normal",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{j.job}</div>
                        <div style={{display:"flex",gap:8,alignItems:"center",marginTop:2}}>
                          <span style={{fontSize:10,color:"#313244"}}>{j.comm}</span>
                          <span style={{color:DIFF_COLOR[d],fontSize:10}}>{"★".repeat(d)}</span>
                        </div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
                        <button onClick={()=>setJobQty(p=>({...p,[j.comm]:Math.max(0,(p[j.comm]||0)-1)}))}
                          style={{background:"none",border:"1px solid #313244",color:"#6c7086",width:26,height:26,borderRadius:2,cursor:"pointer",fontSize:17,fontFamily:"inherit",lineHeight:1}}>−</button>
                        <span style={{fontSize:15,fontWeight:"bold",color:qty>0?DIFF_COLOR[d]:"#45475a",minWidth:22,textAlign:"center"}}>{qty}</span>
                        <button onClick={()=>setJobQty(p=>({...p,[j.comm]:(p[j.comm]||0)+1}))}
                          style={{background:"none",border:"1px solid #313244",color:"#6c7086",width:26,height:26,borderRadius:2,cursor:"pointer",fontSize:17,fontFamily:"inherit",lineHeight:1}}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {totalSlots>0&&(
                <div style={{background:"#0a0e1a",border:"1px solid #1e3a5f",borderRadius:3,padding:"10px 14px",marginBottom:14,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
                  {Object.entries(jobQty).filter(([,q])=>q>0).map(([comm,qty])=>{
                    const j=ALL_JOBS.find(x=>x.comm===comm); const d=jobDiffs[comm]||3;
                    return <span key={comm} style={{background:DIFF_BG[d],border:`1px solid ${DIFF_BORDER[d]}`,color:DIFF_COLOR[d],padding:"2px 10px",borderRadius:2,fontSize:11}}>
                      {j?.job} ×{qty} <span style={{opacity:.7}}>{"★".repeat(d)}</span>
                    </span>;
                  })}
                  <span style={{fontSize:10,color:"#45475a",marginLeft:"auto"}}>{totalSlots} slots · {presentWorkers.length} workers</span>
                </div>
              )}

              <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                <button className="btn btn-grn" style={{fontSize:14,padding:"12px 30px"}} onClick={doMatch}>⚡ SMART MATCH</button>
                <button className="btn btn-g sm" onClick={()=>setStep(1)}>← Back</button>
                <button className="btn btn-g sm" onClick={()=>setJobQty({})}>Clear All</button>
              </div>
            </div>
          )}

          {/* ── STEP 3 ── */}
          {step===3&&(
            <div>
              <div style={{display:"flex",gap:10,marginBottom:16,alignItems:"center",flexWrap:"wrap"}}>
                <button className="btn btn-g sm" onClick={()=>setStep(2)}>← Back</button>
                <button className="btn btn-b sm" onClick={copyAssignmentsTsv}>Copy TSV</button>
                <button className="btn btn-grn sm" onClick={exportAssignmentsCsv}>Export CSV</button>
                <span style={{color:"#45475a",fontSize:11,letterSpacing:1}}>
                  {working.length} working · {absent.length} absent ·&nbsp;
                  Avg difficulty: <span style={{color:"#f9e2af"}}>{avgDiff}</span> ·&nbsp;
                  Hard (★★★★+): <span style={{color:"#f38ba8"}}>{hardCount}</span>
                </span>
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
                <div>
                  <div style={{fontSize:11,letterSpacing:2,color:"#89b4fa",textTransform:"uppercase",marginBottom:10}}>Working — {working.length}</div>
                  {working.map(a=>{
                    const i=assignments.indexOf(a);
                    const tops=WORKER_TOPS[a.name]||[];
                    const maxC=tops[0]?.count||1;
                    const confPct=a.count?Math.round(a.count/maxC*100):0;
                    const confLabel=confPct>=70?"HIGH":confPct>=30?"MED":a.job?"LOW":"—";
                    const confClass=confPct>=70?"conf-hi":confPct>=30?"conf-md":"conf-lo";
                    const d=a.diff||3;
                    const yComm=yesterday[a.name];
                    const yJob=yComm?ALL_JOBS.find(j=>j.comm===yComm):null;
                    const rowClass=a.rotFlag?"rrot":a.auto&&a.job?"ra":a.job?"rm":"rno";
                    const deltaColor=a.diffDelta<0?"#a6e3a1":a.diffDelta>0?"#f38ba8":"#45475a";
                    const deltaText=a.diffDelta<0?`↓ ${Math.abs(a.diffDelta)} easier`:a.diffDelta>0?`↑ ${a.diffDelta} harder`:"same level";
                    return (
                      <div key={i} className={`row ${rowClass}`}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:4,flexWrap:"wrap"}}>
                              <span style={{fontSize:13,color:"#cdd6f4",fontWeight:"bold"}}>{a.name}</span>
                              <span className={`tag ${a.rotFlag?"trot":a.auto&&a.job?"ta":a.job?"tm":"tn"}`}>
                                {a.rotFlag?"⚠ SAME JOB":a.auto&&a.job?"ROTATED":"MANUAL"}
                              </span>
                              {a.job&&<span className={`conf-badge ${confClass}`}>{confLabel}{a.count?` ×${a.count}`:""}</span>}
                            </div>
                            {a.job ? (
                              <div>
                                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
                                  <span style={{color:"#89b4fa",fontSize:12}}>{a.job}</span>
                                  <span className="dpill" style={{background:DIFF_BG[d],color:DIFF_COLOR[d],border:`1px solid ${DIFF_BORDER[d]}`}}>{"★".repeat(d)} {d}/5</span>
                                </div>
                                {a.comm&&<div style={{color:"#313244",fontSize:10}}>COMM: {a.comm}{a.kits?` · KITS: ${a.kits}`:""}</div>}
                                {yJob&&(
                                  <div style={{fontSize:10,color:"#45475a",marginTop:3}}>
                                    Yesterday: {yJob.job} <span style={{color:DIFF_COLOR[jobDiffs[yComm]||3]}}>{"★".repeat(jobDiffs[yComm]||3)}</span>
                                    {a.diffDelta!==0&&<span style={{color:deltaColor,marginLeft:6}}>{deltaText}</span>}
                                  </div>
                                )}
                                {a.count>0&&<div className="bar" style={{width:100,marginTop:4}}><div className="barf" style={{width:`${confPct}%`}}/></div>}
                              </div>
                            ) : (
                              <div style={{color:"#f9e2af",fontSize:11}}>⚠ No preferred job available — assign manually</div>
                            )}
                          </div>
                          <div style={{display:"flex",gap:5,flexShrink:0,marginLeft:8}}>
                            <button className="btn btn-b sm" onClick={()=>setPickerIdx(i)}>JOB</button>
                            <button className="btn btn-g sm" onClick={()=>startEdit(i)}>EDIT</button>
                            <button className="btn btn-r sm" onClick={()=>remove(i)}>✕</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <div style={{fontSize:11,letterSpacing:2,color:"#f38ba8",textTransform:"uppercase",marginBottom:10}}>Absent — {absent.length}</div>
                  {absent.map(a=>{
                    const i=assignments.indexOf(a);
                    return (
                      <div key={i} className="row rabs">
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                          <div>
                            <div style={{fontSize:13,color:"#cdd6f4",marginBottom:4,fontWeight:"bold"}}>{a.name}</div>
                            <span className="tag ts">{a.job}</span>
                          </div>
                          <div style={{display:"flex",gap:5}}>
                            <button className="btn btn-b sm" onClick={()=>setPickerIdx(i)}>CHANGE</button>
                            <button className="btn btn-r sm" onClick={()=>remove(i)}>✕</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="panel" style={{marginTop:absent.length?16:0}}>
                    <div style={{fontSize:11,letterSpacing:2,color:"#6c7086",textTransform:"uppercase",marginBottom:10}}>Summary</div>
                    {[
                      ["TOTAL",assignments.length,"#cdd6f4"],
                      ["PRESENT",working.length,"#89b4fa"],
                      ["ROTATED (DIFF JOB)",working.filter(a=>a.auto&&a.job&&!a.rotFlag).length,"#a6e3a1"],
                      ["SAME AS YESTERDAY",working.filter(a=>a.rotFlag).length,"#cba6f7"],
                      ["MANUAL",working.filter(a=>!a.auto&&a.job).length,"#94e2d5"],
                      ["UNMATCHED",working.filter(a=>!a.job).length,"#f9e2af"],
                      ["ABSENT",absent.length,"#f38ba8"],
                      ["AVG DIFFICULTY",avgDiff+" / 5","#f9e2af"],
                      ["HARD JOBS (★★★★+)",hardCount,"#f38ba8"],
                    ].map(([l,v,c])=>(
                      <div key={l} className="statrow">
                        <span style={{color:"#313244"}}>{l}</span>
                        <span style={{color:c,fontWeight:"bold"}}>{v}</span>
                      </div>
                    ))}
                    <div style={{marginTop:14}}>
                      <button className="btn btn-g sm" onClick={()=>{setStep(1);setAssignments([]);setJobQty({});}}>Start Over</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
