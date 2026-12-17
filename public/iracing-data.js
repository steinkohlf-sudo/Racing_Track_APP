// Automatisch erzeugt aus den offiziellen iRacing-Supportseiten
// Quelle Autos: https://support.iracing.com/support/solutions/articles/31000172625-filepath-for-active-iracing-cars
// Quelle Strecken: https://support.iracing.com/support/solutions/articles/31000176962-filepath-for-active-iracing-tracks
// Stand: 2026-12-16 | aktive Road-Fahrzeuge und aktive Strecken inkl. Varianten

const IRACING_CARS = {
  "GTP / Hypercar": [
    "Acura ARX-06 GTP",
    "BMW M Hybrid V8",
    "Cadillac V-Series.R GTP",
    "Ferrari 499P",
    "Porsche 963 GTP"
  ],
  "LMP2": [
    "Dallara P217"
  ],
  "LMP3": [
    "Ligier JS P320"
  ],
  "GT3": [
    "Acura NSX GT3 EVO 22",
    "Aston Martin Vantage GT3 EVO",
    "Audi R8 LMS EVO II GT3",
    "BMW M4 GT3",
    "Chevrolet Corvette Z06 GT3.R",
    "Ferrari 296 GT3",
    "Ferrari 488 GT3 Evo 2020",
    "Ford GT GT3",
    "Ford Mustang GT3",
    "Lamborghini Huracán GT3 EVO",
    "McLaren 720S GT3 EVO",
    "McLaren MP4-12C GT3",
    "Mercedes-AMG GT3 2020",
    "Porsche 911 GT3 R (992)"
  ],
  "GTE": [
    "BMW M8 GTE",
    "Chevrolet Corvette C8.R GTE",
    "Ferrari 488 GTE",
    "Ford GTE",
    "Porsche 911 RSR"
  ],
  "GT4": [
    "Aston Martin Vantage GT4",
    "BMW M4 F82 GT4 - 2018",
    "BMW M4 G82 GT4",
    "Ford Mustang GT4",
    "McLaren 570S GT4",
    "Mercedes-AMG GT4",
    "Porsche 718 Cayman GT4 Clubsport MR"
  ],
  "TCR": [
    "Audi RS3 LMS TCR",
    "Honda Civic Type R TCR",
    "Hyundai Elantra N TCR",
    "Hyundai Veloster N TCR"
  ],
  "Cup and one-make": [
    "BMW M2 CSR",
    "Ferrari 296 Challenge",
    "Global Mazda MX-5 Cup",
    "Kia Optima",
    "Pontiac Solstice",
    "Pontiac Solstice - Rookie",
    "Porsche 911 Cup (992.2)",
    "Porsche Mission R",
    "Renault Clio",
    "SCCA Spec Racer Ford",
    "Toyota GR86",
    "VW Jetta TDI Cup"
  ],
  "Formula": [
    "Dallara F3",
    "Dallara IL-15 (INDY NXT)",
    "Dallara iR-01",
    "Dallara IR18",
    "FIA F4",
    "Formula Renault 2.0",
    "Formula Renault 3.5",
    "Formula Vee",
    "Indy Pro 2000 PM-18",
    "Lotus 49",
    "Lotus 79",
    "McLaren MP4-30",
    "Mercedes-AMG W12 E Performance",
    "Mercedes-AMG W13 E Performance",
    "Ray FF1600",
    "Skip Barber Formula 2000",
    "Super Formula Lights",
    "Super Formula SF23 - Honda",
    "Super Formula SF23 - Toyota",
    "USF 2000",
    "Williams FW31"
  ],
  "Other road": [
    "Aston Martin DBR9 GT1",
    "Audi 90 GTO",
    "Audi R18",
    "Cadillac CTS-V Racecar",
    "Chevrolet Corvette C6.R GT1",
    "Chevrolet Corvette C7 Daytona Prototype",
    "Ford GT GT2",
    "Ford Mustang FR500S",
    "HPD ARX-01c",
    "Nissan GTP ZXT",
    "Porsche 919",
    "Radical SR10",
    "Radical SR8",
    "Ruf RT 12R AWD",
    "Ruf RT 12R C-Spec",
    "Ruf RT 12R RWD",
    "Ruf RT 12R Track",
    "Stock Car Pro Series Chevrolet Cruze",
    "Stock Car Pro Series Toyota Corolla",
    "Supercars Ford Mustang Gen 3",
    "Supercars Ford Mustang GT",
    "Supercars Holden ZB Commodore"
  ]
};

const IRACING_TRACKS = [
  [
    "Adelaide Street Circuit",
    [
      "Adelaide Street Circuit"
    ]
  ],
  [
    "Algarve International Circuit",
    [
      "Algarve International Circuit - Grand Prix",
      "Algarve International Circuit - Grand Prix - Chicanes",
      "Algarve International Circuit - Moto",
      "Algarve International Circuit - Moto - Chicanes"
    ]
  ],
  [
    "Auto Club Speedway",
    [
      "Auto Club Speedway - Competition",
      "Auto Club Speedway - Interior",
      "Auto Club Speedway - Moto",
      "Auto Club Speedway - Oval"
    ]
  ],
  [
    "Autodromo Internazionale del Mugello",
    [
      "Autodromo Internazionale del Mugello - Short"
    ]
  ],
  [
    "Autodromo Internazionale Enzo e Dino Ferrari",
    [
      "Autodromo Internazionale Enzo e Dino Ferrari - Grand Prix",
      "Autodromo Internazionale Enzo e Dino Ferrari - Moto"
    ]
  ],
  [
    "Autodromo Nazionale Monza",
    [
      "Autodromo Nazionale Monza - Combined",
      "Autodromo Nazionale Monza - Combined without chicanes",
      "Autodromo Nazionale Monza - Combined without first chicane",
      "Autodromo Nazionale Monza - GP without chicanes",
      "Autodromo Nazionale Monza - GP without first chicane",
      "Autodromo Nazionale Monza - Grand Prix",
      "Autodromo Nazionale Monza - Junior",
      "Autodromo Nazionale Monza - Oval - Left turning",
      "Autodromo Nazionale Monza - Oval - Right turning"
    ]
  ],
  [
    "Autódromo Hermanos Rodríguez (Mexico City)",
    [
      "Autódromo Hermanos Rodríguez (Mexico City) - EV Circuit",
      "Autódromo Hermanos Rodríguez (Mexico City) - Grand Prix",
      "Autódromo Hermanos Rodríguez (Mexico City) - Grand Prix Historic",
      "Autódromo Hermanos Rodríguez (Mexico City) - National",
      "Autódromo Hermanos Rodríguez (Mexico City) - National Historic",
      "Autódromo Hermanos Rodríguez (Mexico City) - Oval",
      "Autódromo Hermanos Rodríguez (Mexico City) - Oval Stadium"
    ]
  ],
  [
    "Autódromo José Carlos Pace",
    [
      "Autódromo José Carlos Pace - Grand Prix",
      "Autódromo José Carlos Pace - Moto"
    ]
  ],
  [
    "Barber Motorsports Park",
    [
      "Barber Motorsports Park - Full Course",
      "Barber Motorsports Park - Short A",
      "Barber Motorsports Park - Short B"
    ]
  ],
  [
    "Bark River International Raceway",
    [
      "Bark River International Raceway"
    ]
  ],
  [
    "Brands Hatch Circuit",
    [
      "Brands Hatch Circuit - Grand Prix",
      "Brands Hatch Circuit - Indy",
      "Brands Hatch Circuit - Rallycross"
    ]
  ],
  [
    "Bristol Motor Speedway",
    [
      "Bristol Motor Speedway - Dirt",
      "Bristol Motor Speedway - Dirt - 2021",
      "Bristol Motor Speedway - Dual Pit Roads",
      "Bristol Motor Speedway - Single Pit Road"
    ]
  ],
  [
    "Cadwell Park Circuit",
    [
      "Cadwell Park Circuit - Club",
      "Cadwell Park Circuit - Full",
      "Cadwell Park Circuit - Moto",
      "Cadwell Park Circuit - Woodlands"
    ]
  ],
  [
    "Canadian Tire Motorsports Park",
    [
      "Canadian Tire Motorsports Park"
    ]
  ],
  [
    "Cedar Lake Speedway",
    [
      "Cedar Lake Speedway"
    ]
  ],
  [
    "Centripetal Circuit",
    [
      "Centripetal Circuit"
    ]
  ],
  [
    "Charlotte Motor Speedway",
    [
      "Charlotte Motor Speedway - Legends Oval",
      "Charlotte Motor Speedway - Legends Oval",
      "Charlotte Motor Speedway - Legends RC Oval Long",
      "Charlotte Motor Speedway - Legends RC Oval Long",
      "Charlotte Motor Speedway - Legends RC Oval Medium",
      "Charlotte Motor Speedway - Legends RC Oval Medium",
      "Charlotte Motor Speedway - Legends RC Oval Short",
      "Charlotte Motor Speedway - Legends RC Oval Short",
      "Charlotte Motor Speedway - Oval - 2018",
      "Charlotte Motor Speedway - Oval - 2018",
      "Charlotte Motor Speedway - Rallycross",
      "Charlotte Motor Speedway - Rallycross",
      "Charlotte Motor Speedway - Roval",
      "Charlotte Motor Speedway - Roval",
      "Charlotte Motor Speedway - Roval - 2018",
      "Charlotte Motor Speedway - Roval - 2018",
      "Charlotte Motor Speedway - Roval Long",
      "Charlotte Motor Speedway - Roval Long"
    ]
  ],
  [
    "Chicago Street Course",
    [
      "Chicago Street Course - 2023 Cup",
      "Chicago Street Course - Prototype"
    ]
  ],
  [
    "Chicagoland Speedway",
    [
      "Chicagoland Speedway"
    ]
  ],
  [
    "Chili Bowl",
    [
      "Chili Bowl"
    ]
  ],
  [
    "Circuit de Barcelona-Catalunya",
    [
      "Circuit de Barcelona-Catalunya - Club",
      "Circuit de Barcelona-Catalunya - Grand Prix",
      "Circuit de Barcelona-Catalunya - Historic",
      "Circuit de Barcelona-Catalunya - Moto",
      "Circuit de Barcelona-Catalunya - National",
      "Circuit de Barcelona-Catalunya - Rallycross"
    ]
  ],
  [
    "Circuit de Lédenon",
    [
      "Circuit de Lédenon"
    ]
  ],
  [
    "Circuit de Nevers Magny-Cours",
    [
      "Circuit de Nevers Magny-Cours - Grand Prix"
    ]
  ],
  [
    "Circuit de Spa-Francorchamps",
    [
      "Circuit de Spa-Francorchamps - Bike",
      "Circuit de Spa-Francorchamps - Classic Pits",
      "Circuit de Spa-Francorchamps - Classic Pits - 2010",
      "Circuit de Spa-Francorchamps - Endurance",
      "Circuit de Spa-Francorchamps - Endurance - 2010",
      "Circuit de Spa-Francorchamps - Grand Prix Pits",
      "Circuit de Spa-Francorchamps - Grand Prix Pits - 2010"
    ]
  ],
  [
    "Circuit des 24 Heures du Mans",
    [
      "Circuit des 24 Heures du Mans - 24 Heures du Man",
      "Circuit des 24 Heures du Mans - Historic"
    ]
  ],
  [
    "Circuit Gilles Villeneuve",
    [
      "Circuit Gilles Villeneuve"
    ]
  ],
  [
    "Circuit of the Americas",
    [
      "Circuit of the Americas - East",
      "Circuit of the Americas - Grand Prix",
      "Circuit of the Americas - West"
    ]
  ],
  [
    "Circuit Park Zandvoort",
    [
      "Circuit Park Zandvoort - Chicane - 2009",
      "Circuit Park Zandvoort - Club - 2009",
      "Circuit Park Zandvoort - Grand Prix - 2009",
      "Circuit Park Zandvoort - National - 2009",
      "Circuit Park Zandvoort - Oostelijk - 2009"
    ]
  ],
  [
    "Circuit Zandvoort",
    [
      "Circuit Zandvoort - Grand Prix",
      "Circuit Zandvoort - Grand Prix w/2 Chicane",
      "Circuit Zandvoort - Nationaal",
      "Circuit Zandvoort - Oostelijk"
    ]
  ],
  [
    "Circuit Zolder",
    [
      "Circuit Zolder - Alternate",
      "Circuit Zolder - Alternate",
      "Circuit Zolder - Grand Prix",
      "Circuit Zolder - Grand Prix"
    ]
  ],
  [
    "Circuito de Jerez",
    [
      "Circuito de Jerez - Ángel Nieto - Grand Prix",
      "Circuito de Jerez - Ángel Nieto - Moto"
    ]
  ],
  [
    "Circuito de Navarra",
    [
      "Circuito de Navarra - Speed Circuit",
      "Circuito de Navarra - Speed Circuit - Medium",
      "Circuito de Navarra - Speed Circuit - Short"
    ]
  ],
  [
    "Concord Speedway",
    [
      "Concord Speedway"
    ]
  ],
  [
    "Crandon International Raceway",
    [
      "Crandon International Raceway - Full",
      "Crandon International Raceway - Short"
    ]
  ],
  [
    "Darlington Raceway",
    [
      "Darlington Raceway"
    ]
  ],
  [
    "Daytona International Speedway",
    [
      "Daytona International Speedway - Moto",
      "Daytona International Speedway - Moto - 2008",
      "Daytona International Speedway - NASCAR Road Course",
      "Daytona International Speedway - Oval",
      "Daytona International Speedway - Oval - 2008",
      "Daytona International Speedway - Road Course",
      "Daytona International Speedway - Road Course - 2008",
      "Daytona International Speedway - Short",
      "Daytona International Speedway - Short - 2008"
    ]
  ],
  [
    "Daytona Rallycross and Dirt Road",
    [
      "Daytona Rallycross and Dirt Road - Dirt Road Long",
      "Daytona Rallycross and Dirt Road - Dirt Road Short",
      "Daytona Rallycross and Dirt Road - Rallycross Long",
      "Daytona Rallycross and Dirt Road - Rallycross Short"
    ]
  ],
  [
    "Detroit Grand Prix at Belle Isle",
    [
      "Detroit Grand Prix at Belle Isle"
    ]
  ],
  [
    "Donington Park Racing Circuit",
    [
      "Donington Park Racing Circuit - Grand Prix",
      "Donington Park Racing Circuit - National"
    ]
  ],
  [
    "Dover Motor Speedway",
    [
      "Dover Motor Speedway"
    ]
  ],
  [
    "EchoPark Speedway (Atlanta)",
    [
      "EchoPark Speedway (Atlanta) - Legends Oval - 2008",
      "EchoPark Speedway (Atlanta) - Oval",
      "EchoPark Speedway (Atlanta) - Oval - 2008",
      "EchoPark Speedway (Atlanta) - Rallycross Long",
      "EchoPark Speedway (Atlanta) - Rallycross Short",
      "EchoPark Speedway (Atlanta) - Road Course - 2008"
    ]
  ],
  [
    "Eldora Speedway",
    [
      "Eldora Speedway"
    ]
  ],
  [
    "Fairbury Speedway",
    [
      "Fairbury Speedway"
    ]
  ],
  [
    "Federated Auto Parts Raceway at I-55",
    [
      "Federated Auto Parts Raceway at I-55"
    ]
  ],
  [
    "Firebird Motorsports Park",
    [
      "Firebird Motorsports Park"
    ]
  ],
  [
    "Five Flags Speedway",
    [
      "Five Flags Speedway"
    ]
  ],
  [
    "Fuji International Speedway",
    [
      "Fuji International Speedway - Grand Prix",
      "Fuji International Speedway - No Chicane"
    ]
  ],
  [
    "Hickory Motor Speedway",
    [
      "Hickory Motor Speedway"
    ]
  ],
  [
    "Hockenheimring Baden-Württemberg",
    [
      "Hockenheimring Baden-Württemberg - Grand Prix",
      "Hockenheimring Baden-Württemberg - National A",
      "Hockenheimring Baden-Württemberg - National B",
      "Hockenheimring Baden-Württemberg - Outer",
      "Hockenheimring Baden-Württemberg - PEC - East",
      "Hockenheimring Baden-Württemberg - PEC - Handling",
      "Hockenheimring Baden-Württemberg - PEC - Outer",
      "Hockenheimring Baden-Württemberg - PEC - West",
      "Hockenheimring Baden-Württemberg - Short A",
      "Hockenheimring Baden-Württemberg - Short B"
    ]
  ],
  [
    "Homestead Miami Speedway",
    [
      "Homestead Miami Speedway - Open Wheel Oval",
      "Homestead Miami Speedway - Oval",
      "Homestead Miami Speedway - Road Course A",
      "Homestead Miami Speedway - Road Course B"
    ]
  ],
  [
    "Hungaroring Circuit",
    [
      "Hungaroring Circuit"
    ]
  ],
  [
    "Huset's Speedway",
    [
      "Huset's Speedway"
    ]
  ],
  [
    "Indianapolis Motor Speedway",
    [
      "Indianapolis Motor Speedway - Bike",
      "Indianapolis Motor Speedway - Open Wheel Oval",
      "Indianapolis Motor Speedway - Open Wheel Oval - 2009",
      "Indianapolis Motor Speedway - Oval",
      "Indianapolis Motor Speedway - Oval - 2009",
      "Indianapolis Motor Speedway - Road Course",
      "Indianapolis Motor Speedway - Road Course - 2009"
    ]
  ],
  [
    "Iowa Speedway",
    [
      "Iowa Speedway - Infield Legends",
      "Iowa Speedway - Infield Road Course",
      "Iowa Speedway - Legends",
      "Iowa Speedway - Oval",
      "Iowa Speedway - Oval - 2011",
      "Iowa Speedway - Rallycross",
      "Iowa Speedway - Road Course"
    ]
  ],
  [
    "iRacing Superspeedway",
    [
      "iRacing Superspeedway"
    ]
  ],
  [
    "Irwindale Speedway",
    [
      "Irwindale Speedway - Figure Eight",
      "Irwindale Speedway - Figure Eight Jump",
      "Irwindale Speedway - Inner",
      "Irwindale Speedway - Outer",
      "Irwindale Speedway - Outer - Inner"
    ]
  ],
  [
    "Kansas Speedway",
    [
      "Kansas Speedway - Infield Road Course",
      "Kansas Speedway - Oval",
      "Kansas Speedway - Road Course"
    ]
  ],
  [
    "Kentucky Speedway",
    [
      "Kentucky Speedway - Oval"
    ]
  ],
  [
    "Kevin Harvick's Kern Raceway",
    [
      "Kevin Harvick's Kern Raceway - Asphalt Track",
      "Kevin Harvick's Kern Raceway - Dirt Mini Oval",
      "Kevin Harvick's Kern Raceway - Dirt Track",
      "Kevin Harvick's Kern Raceway - Legends"
    ]
  ],
  [
    "Knockhill Racing Circuit",
    [
      "Knockhill Racing Circuit - International",
      "Knockhill Racing Circuit - International Reverse",
      "Knockhill Racing Circuit - National",
      "Knockhill Racing Circuit - National Reverse",
      "Knockhill Racing Circuit - Rallycross",
      "Knockhill Racing Circuit - Tri-Oval"
    ]
  ],
  [
    "Knoxville Raceway",
    [
      "Knoxville Raceway"
    ]
  ],
  [
    "Kokomo Speedway",
    [
      "Kokomo Speedway - Tires In",
      "Kokomo Speedway - Tires Out"
    ]
  ],
  [
    "Langley Speedway",
    [
      "Langley Speedway"
    ]
  ],
  [
    "Lanier National Speedway",
    [
      "Lanier National Speedway - Asphalt",
      "Lanier National Speedway - Dirt"
    ]
  ],
  [
    "Las Vegas Motor Speedway",
    [
      "Las Vegas Motor Speedway - Infield Legends Oval",
      "Las Vegas Motor Speedway - Legends Oval",
      "Las Vegas Motor Speedway - Oval",
      "Las Vegas Motor Speedway - Road Course Combined",
      "Las Vegas Motor Speedway - Road Course Long",
      "Las Vegas Motor Speedway - Road Course Short"
    ]
  ],
  [
    "Lernerville Speedway",
    [
      "Lernerville Speedway"
    ]
  ],
  [
    "Limaland Motorsports Park",
    [
      "Limaland Motorsports Park"
    ]
  ],
  [
    "Lime Rock Park",
    [
      "Lime Rock Park - Chicanes",
      "Lime Rock Park - Classic",
      "Lime Rock Park - Grand Prix",
      "Lime Rock Park - School",
      "Lime Rock Park - West Bend Chicane"
    ]
  ],
  [
    "Lincoln Speedway",
    [
      "Lincoln Speedway"
    ]
  ],
  [
    "Long Beach Street Circuit",
    [
      "Long Beach Street Circuit"
    ]
  ],
  [
    "Los Angeles Memorial Coliseum",
    [
      "Los Angeles Memorial Coliseum"
    ]
  ],
  [
    "Lucas Oil Indianapolis Raceway Park",
    [
      "Lucas Oil Indianapolis Raceway Park - Oval",
      "Lucas Oil Indianapolis Raceway Park - Rallycross"
    ]
  ],
  [
    "Lucas Oil Speedway",
    [
      "Lucas Oil Speedway - Dirt Oval",
      "Lucas Oil Speedway - Off Road"
    ]
  ],
  [
    "Lånkebanen (Hell RX)",
    [
      "Lånkebanen (Hell RX) - Club",
      "Lånkebanen (Hell RX) - Hell Rallycross",
      "Lånkebanen (Hell RX) - Rallycross Short",
      "Lånkebanen (Hell RX) - Road Long",
      "Lånkebanen (Hell RX) - Road Short"
    ]
  ],
  [
    "Martinsville Speedway",
    [
      "Martinsville Speedway"
    ]
  ],
  [
    "Miami International Autodrome",
    [
      "Miami International Autodrome - Extended Marina Loop",
      "Miami International Autodrome - Extended MIA Loop",
      "Miami International Autodrome - Grand Prix",
      "Miami International Autodrome - Marina Loop",
      "Miami International Autodrome - MIA Loop"
    ]
  ],
  [
    "Michigan International Speedway",
    [
      "Michigan International Speedway"
    ]
  ],
  [
    "Mid-Ohio Sports Car Course",
    [
      "Mid-Ohio Sports Car Course - Alt Oval",
      "Mid-Ohio Sports Car Course - Chicane",
      "Mid-Ohio Sports Car Course - Full Course",
      "Mid-Ohio Sports Car Course - Oval",
      "Mid-Ohio Sports Car Course - Short"
    ]
  ],
  [
    "Millbridge Speedway",
    [
      "Millbridge Speedway"
    ]
  ],
  [
    "Misano World Circuit Marco Simoncelli",
    [
      "Misano World Circuit Marco Simoncelli - Club",
      "Misano World Circuit Marco Simoncelli - Grand Prix",
      "Misano World Circuit Marco Simoncelli - Grand Prix - Historic",
      "Misano World Circuit Marco Simoncelli - Grand Prix 2007",
      "Misano World Circuit Marco Simoncelli - Truck"
    ]
  ],
  [
    "Mobility Resort Motegi",
    [
      "Mobility Resort Motegi - East",
      "Mobility Resort Motegi - Grand Prix",
      "Mobility Resort Motegi - Oval",
      "Mobility Resort Motegi - West"
    ]
  ],
  [
    "MotorLand Aragón",
    [
      "MotorLand Aragón - Grand Prix",
      "MotorLand Aragón - Motorcycle Grand Prix",
      "MotorLand Aragón - Motorcycle National",
      "MotorLand Aragón - National",
      "MotorLand Aragón - Outer",
      "MotorLand Aragón - Touring Car",
      "MotorLand Aragón - West"
    ]
  ],
  [
    "Motorsport Arena Oschersleben",
    [
      "Motorsport Arena Oschersleben - Alternate",
      "Motorsport Arena Oschersleben - B Course",
      "Motorsport Arena Oschersleben - C Course",
      "Motorsport Arena Oschersleben - Grand Prix"
    ]
  ],
  [
    "Mount Panorama Circuit",
    [
      "Mount Panorama Circuit"
    ]
  ],
  [
    "Mount Washington Auto Road",
    [
      "Mount Washington Auto Road - Descent",
      "Mount Washington Auto Road - Hillclimb"
    ]
  ],
  [
    "Myrtle Beach Speedway",
    [
      "Myrtle Beach Speedway"
    ]
  ],
  [
    "Nashville Fairgrounds Speedway",
    [
      "Nashville Fairgrounds Speedway - Mini",
      "Nashville Fairgrounds Speedway - Oval"
    ]
  ],
  [
    "Nashville Superspeedway",
    [
      "Nashville Superspeedway"
    ]
  ],
  [
    "New Hampshire Motor Speedway",
    [
      "New Hampshire Motor Speedway - Legends",
      "New Hampshire Motor Speedway - Oval",
      "New Hampshire Motor Speedway - Road Course",
      "New Hampshire Motor Speedway - Road Course with North Oval",
      "New Hampshire Motor Speedway - Road Course with South Oval"
    ]
  ],
  [
    "New Jersey Motorsports Park",
    [
      "New Jersey Motorsports Park - Thunderbolt",
      "New Jersey Motorsports Park - Thunderbolt w/both chicanes",
      "New Jersey Motorsports Park - Thunderbolt w/first chicane",
      "New Jersey Motorsports Park - Thunderbolt w/second chicane"
    ]
  ],
  [
    "New Smyrna Speedway",
    [
      "New Smyrna Speedway"
    ]
  ],
  [
    "North Wilkesboro Speedway",
    [
      "North Wilkesboro Speedway",
      "North Wilkesboro Speedway - 1987"
    ]
  ],
  [
    "Nürburgring Combined",
    [
      "Nürburgring Combined - Gesamtstrecke 24h",
      "Nürburgring Combined - Gesamtstrecke Long",
      "Nürburgring Combined - Gesamtstrecke Short w/o Arena",
      "Nürburgring Combined - Gesamtstrecke VLN"
    ]
  ],
  [
    "Nürburgring Grand-Prix-Strecke",
    [
      "Nürburgring Grand-Prix-Strecke - BES/WEC",
      "Nürburgring Grand-Prix-Strecke - Grand Prix",
      "Nürburgring Grand-Prix-Strecke - Grand Prix w/out Arena",
      "Nürburgring Grand-Prix-Strecke - Kurzanbindung w/out Arena",
      "Nürburgring Grand-Prix-Strecke - Müllenbachschleife",
      "Nürburgring Grand-Prix-Strecke - Sprintstrecke"
    ]
  ],
  [
    "Nürburgring Nordschleife",
    [
      "Nürburgring Nordschleife - Industriefahrten",
      "Nürburgring Nordschleife - Touristenfahrten"
    ]
  ],
  [
    "Okayama International Circuit",
    [
      "Okayama International Circuit - Full Course",
      "Okayama International Circuit - Short"
    ]
  ],
  [
    "Oran Park Raceway",
    [
      "Oran Park Raceway - Grand Prix",
      "Oran Park Raceway - Moto",
      "Oran Park Raceway - North",
      "Oran Park Raceway - North A",
      "Oran Park Raceway - North B",
      "Oran Park Raceway - South"
    ]
  ],
  [
    "Oswego Speedway",
    [
      "Oswego Speedway - Dirt",
      "Oswego Speedway - Mini Oval",
      "Oswego Speedway - Oval"
    ]
  ],
  [
    "Oulton Park Circuit",
    [
      "Oulton Park Circuit - Fosters",
      "Oulton Park Circuit - Fosters w/Hislop",
      "Oulton Park Circuit - International",
      "Oulton Park Circuit - Intl w/out Brittens",
      "Oulton Park Circuit - Intl w/out Chicane",
      "Oulton Park Circuit - Intl w/out Hislop",
      "Oulton Park Circuit - Island",
      "Oulton Park Circuit - Island Historic"
    ]
  ],
  [
    "Oxford Plains Speedway",
    [
      "Oxford Plains Speedway"
    ]
  ],
  [
    "Phillip Island Circuit",
    [
      "Phillip Island Circuit"
    ]
  ],
  [
    "Phoenix Raceway",
    [
      "Phoenix Raceway - Oval",
      "Phoenix Raceway - Oval w/open Dogleg"
    ]
  ],
  [
    "Pocono Raceway",
    [
      "Pocono Raceway"
    ]
  ],
  [
    "Port Royal Speedway",
    [
      "Port Royal Speedway"
    ]
  ],
  [
    "Portland International Raceway",
    [
      "Portland International Raceway - Full",
      "Portland International Raceway - No Chicane"
    ]
  ],
  [
    "Red Bull Ring",
    [
      "Red Bull Ring - Grand Prix",
      "Red Bull Ring - National",
      "Red Bull Ring - North"
    ]
  ],
  [
    "Richmond Raceway",
    [
      "Richmond Raceway"
    ]
  ],
  [
    "Road America",
    [
      "Road America - Bend",
      "Road America - Full"
    ]
  ],
  [
    "Road Atlanta",
    [
      "Road Atlanta - Club",
      "Road Atlanta - Full Course",
      "Road Atlanta - Short"
    ]
  ],
  [
    "Rockingham Speedway",
    [
      "Rockingham Speedway - Infield Road Course",
      "Rockingham Speedway - Oval",
      "Rockingham Speedway - Oval",
      "Rockingham Speedway - Road Course",
      "Rockingham Speedway - Short Road Course"
    ]
  ],
  [
    "Rudskogen Motorsenter",
    [
      "Rudskogen Motorsenter"
    ]
  ],
  [
    "Sachsenring",
    [
      "Sachsenring"
    ]
  ],
  [
    "Sandown International Motor Raceway",
    [
      "Sandown International Motor Raceway"
    ]
  ],
  [
    "Sebring International Raceway",
    [
      "Sebring International Raceway - Club",
      "Sebring International Raceway - International",
      "Sebring International Raceway - Modified"
    ]
  ],
  [
    "Shell V-Power Motorsport Park at The Bend",
    [
      "Shell V-Power Motorsport Park at The Bend - East Circuit",
      "Shell V-Power Motorsport Park at The Bend - GT Circuit",
      "Shell V-Power Motorsport Park at The Bend - International Circuit",
      "Shell V-Power Motorsport Park at The Bend - South-West Circuit",
      "Shell V-Power Motorsport Park at The Bend - Sprint Circuit",
      "Shell V-Power Motorsport Park at The Bend - West Circuit",
      "Shell V-Power Motorsport Park at The Bend - West Plus Circuit"
    ]
  ],
  [
    "Silverstone Circuit",
    [
      "Silverstone Circuit - Grand Prix",
      "Silverstone Circuit - International",
      "Silverstone Circuit - National"
    ]
  ],
  [
    "Slinger Speedway",
    [
      "Slinger Speedway - Figure Eight",
      "Slinger Speedway - Oval"
    ]
  ],
  [
    "Snetterton Circuit",
    [
      "Snetterton Circuit - 100",
      "Snetterton Circuit - 200",
      "Snetterton Circuit - 300"
    ]
  ],
  [
    "Sonoma Raceway",
    [
      "Sonoma Raceway - NASCAR Long",
      "Sonoma Raceway - NASCAR Long",
      "Sonoma Raceway - NASCAR Short",
      "Sonoma Raceway - NASCAR Short",
      "Sonoma Raceway - Open Wheel 2008-2011",
      "Sonoma Raceway - Open Wheel 2008-2011",
      "Sonoma Raceway - Open Wheel 2012-2018",
      "Sonoma Raceway - Open Wheel 2012-2018",
      "Sonoma Raceway - Open Wheel pre-2008",
      "Sonoma Raceway - Open Wheel pre-2008",
      "Sonoma Raceway - Rallycross"
    ]
  ],
  [
    "South Boston Speedway",
    [
      "South Boston Speedway"
    ]
  ],
  [
    "Southern National Motorsports Park",
    [
      "Southern National Motorsports Park"
    ]
  ],
  [
    "Stafford Motor Speedway",
    [
      "Stafford Motor Speedway - Full Course",
      "Stafford Motor Speedway - Mini Mile"
    ]
  ],
  [
    "Summit Point Raceway",
    [
      "Summit Point Raceway - Jefferson Circuit",
      "Summit Point Raceway - Jefferson Reverse",
      "Summit Point Raceway - Oval",
      "Summit Point Raceway - School",
      "Summit Point Raceway - Short",
      "Summit Point Raceway - Summit Point Raceway"
    ]
  ],
  [
    "Suzuka International Racing Course",
    [
      "Suzuka International Racing Course - East",
      "Suzuka International Racing Course - Grand Prix",
      "Suzuka International Racing Course - Moto",
      "Suzuka International Racing Course - West",
      "Suzuka International Racing Course - West w/chicane"
    ]
  ],
  [
    "Talladega Superspeedway",
    [
      "Talladega Superspeedway"
    ]
  ],
  [
    "Texas Motor Speedway",
    [
      "Texas Motor Speedway - Legends Oval",
      "Texas Motor Speedway - Oval"
    ]
  ],
  [
    "The Bullring",
    [
      "The Bullring"
    ]
  ],
  [
    "The Dirt Track at Charlotte",
    [
      "The Dirt Track at Charlotte"
    ]
  ],
  [
    "The Milwaukee Mile",
    [
      "The Milwaukee Mile"
    ]
  ],
  [
    "Thompson Speedway Motorsports Park",
    [
      "Thompson Speedway Motorsports Park"
    ]
  ],
  [
    "Thruxton Circuit",
    [
      "Thruxton Circuit"
    ]
  ],
  [
    "Tsukuba Circuit",
    [
      "Tsukuba Circuit - 1000 - Chicane",
      "Tsukuba Circuit - 1000 - Full",
      "Tsukuba Circuit - 1000 - Outer",
      "Tsukuba Circuit - 1000 - Reverse",
      "Tsukuba Circuit - 2000 - Full",
      "Tsukuba Circuit - 2000 - Moto",
      "Tsukuba Circuit - 2000 - Short"
    ]
  ],
  [
    "USA International Speedway",
    [
      "USA International Speedway - Asphalt",
      "USA International Speedway - Dirt"
    ]
  ],
  [
    "Virginia International Raceway",
    [
      "Virginia International Raceway - Full Course",
      "Virginia International Raceway - Grand Course",
      "Virginia International Raceway - North Course",
      "Virginia International Raceway - Patriot Course",
      "Virginia International Raceway - South Course"
    ]
  ],
  [
    "Volusia Speedway Park",
    [
      "Volusia Speedway Park"
    ]
  ],
  [
    "Watkins Glen International",
    [
      "Watkins Glen International - Boot",
      "Watkins Glen International - Classic",
      "Watkins Glen International - Classic Boot",
      "Watkins Glen International - Cup"
    ]
  ],
  [
    "WeatherTech Raceway Laguna Seca",
    [
      "WeatherTech Raceway Laguna Seca",
      "WeatherTech Raceway Laguna Seca - School"
    ]
  ],
  [
    "Weedsport Speedway",
    [
      "Weedsport Speedway"
    ]
  ],
  [
    "Wild West Motorsports Park",
    [
      "Wild West Motorsports Park"
    ]
  ],
  [
    "Williams Grove Speedway",
    [
      "Williams Grove Speedway"
    ]
  ],
  [
    "Willow Springs International Raceway",
    [
      "Willow Springs International Raceway"
    ]
  ],
  [
    "Winton Motor Raceway",
    [
      "Winton Motor Raceway - Club",
      "Winton Motor Raceway - National",
      "Winton Motor Raceway - Rallycross"
    ]
  ],
  [
    "World Wide Technology Raceway (Gateway)",
    [
      "World Wide Technology Raceway (Gateway) - 2025 - Oval",
      "World Wide Technology Raceway (Gateway) - Oval",
      "World Wide Technology Raceway (Gateway) - Road Course"
    ]
  ]
];

const IRACING_DATA_STAND = "2026-12-16";
