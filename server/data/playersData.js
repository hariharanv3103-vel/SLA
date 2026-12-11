// Copyright-Free Super League Mega Auction Player Pool (272 Players)
// Set Order: Batsman -> Wicket-Keeper -> All-Rounder -> Fast Bowler -> Spinner
// Base Price (in Lakhs): 9.5-10 => 200L (2Cr), 9 => 150L, 8.5 => 100L, 8 => 75L, 7-7.5 => 50L, 6-6.5 => 20L

const SET_ORDER = ['Batsman', 'Wicket-Keeper', 'All-Rounder', 'Fast Bowler', 'Spinner'];

const PLAYERS_DATA = [
  {
    "_id": "slp_001",
    "name": "Viraat Koli",
    "role": "Batsman",
    "type": "Indian",
    "points": 10,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_002",
    "name": "Suryakumaar Yadhav",
    "role": "Batsman",
    "type": "Indian",
    "points": 10,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_003",
    "name": "Rohith Varma",
    "role": "Batsman",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_004",
    "name": "Ruthuraj Gaikwaad",
    "role": "Batsman",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_005",
    "name": "Shubmaan Gillz",
    "role": "Batsman",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_006",
    "name": "Yashasvee Jaiswaal",
    "role": "Batsman",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_007",
    "name": "Shreyash Iyyer",
    "role": "Batsman",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_008",
    "name": "Thilak Varmaa",
    "role": "Batsman",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_009",
    "name": "Rinkoo Sing",
    "role": "Batsman",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_010",
    "name": "Saai Sudharshan",
    "role": "Batsman",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_011",
    "name": "Rajath Patidaar",
    "role": "Batsman",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_012",
    "name": "Ashuthosh Varma",
    "role": "Batsman",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_013",
    "name": "Shashaank Sing",
    "role": "Batsman",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_014",
    "name": "Nithish Raana",
    "role": "Batsman",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_015",
    "name": "Devdut Padikal",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_016",
    "name": "Prithvee Sha",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_017",
    "name": "Angkrish Raghuvanshee",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_018",
    "name": "Abdhul Samadh",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_019",
    "name": "Aayush Badonee",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_020",
    "name": "Nehaal Wadheraa",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_021",
    "name": "Shaahrukh Khaan",
    "role": "Batsman",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_022",
    "name": "Vaibhaav Sooryavanshee",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_023",
    "name": "Sarfaraaz Khaan",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_024",
    "name": "Sameeer Rizvee",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_025",
    "name": "Maneesh Paandey",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_026",
    "name": "Priyaansh Aryaa",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_027",
    "name": "Karuun Naair",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_028",
    "name": "Mahipaal Lomroor",
    "role": "Batsman",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_029",
    "name": "Aayush Mhatree",
    "role": "Batsman",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_030",
    "name": "Himmath Sing",
    "role": "Batsman",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_031",
    "name": "Musheeer Khaan",
    "role": "Batsman",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_032",
    "name": "Shubhaam Dubey",
    "role": "Batsman",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_033",
    "name": "Aniketh Vermaa",
    "role": "Batsman",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_034",
    "name": "Smaraan Ravichandhran",
    "role": "Batsman",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_035",
    "name": "Sarthaak Ranjaan",
    "role": "Batsman",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_036",
    "name": "Akshath Raghuwanshee",
    "role": "Batsman",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_037",
    "name": "Harnoor Pannuu",
    "role": "Batsman",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_038",
    "name": "Amaan Rao Peralaa",
    "role": "Batsman",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_039",
    "name": "Daanish Malewaar",
    "role": "Batsman",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_040",
    "name": "Tristaan Stubz",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_041",
    "name": "Daavid Millerr",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_042",
    "name": "Glen Philipz",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_043",
    "name": "Timm Daavid",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_044",
    "name": "Daryll Mitchel",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_045",
    "name": "Dewald Breviz",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_046",
    "name": "Rovmaan Powel",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_047",
    "name": "Sherfaane Rutherfurd",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_048",
    "name": "Jaake Fraser-McGirk",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_049",
    "name": "Shimroon Hetmyerr",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_050",
    "name": "Pathuum Nissankaa",
    "role": "Batsman",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_051",
    "name": "Bevoon Jacobz",
    "role": "Batsman",
    "type": "Overseas",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_052",
    "name": "Sineth Jayawardenaa",
    "role": "Batsman",
    "type": "Overseas",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_053",
    "name": "Rishab Panth",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_054",
    "name": "K.L. Raahul",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_055",
    "name": "Sanjuu Samsun",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_056",
    "name": "Ishaan Kishaan",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_057",
    "name": "Dhruuv Jurell",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_058",
    "name": "Jithesh Varma",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_059",
    "name": "Prabhsimraan Sing",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_060",
    "name": "Abisheek Porell",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_061",
    "name": "Raahul Tripaathi",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_062",
    "name": "Urveel Patell",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_063",
    "name": "Anuuj Rawaat",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_064",
    "name": "Kumaar Kushagraa",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_065",
    "name": "Vishnuu Vinodh",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_066",
    "name": "Robiin Minzz",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_067",
    "name": "Karthiik Varma",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_068",
    "name": "Mukuul Choudharee",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_069",
    "name": "Saliil Aroraa",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_070",
    "name": "Luvneeth Sisodiaa",
    "role": "Wicket-Keeper",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_071",
    "name": "Heinriich Klaasen",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 10,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_072",
    "name": "Nicholaas Pooraan",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_073",
    "name": "Joss Butlar",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_074",
    "name": "Phill Saltz",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_075",
    "name": "Quinto De Kock",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_076",
    "name": "Ryaan Rickeltun",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_077",
    "name": "Jossh Ingliz",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_078",
    "name": "Fin Allenn",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_079",
    "name": "Benn Ducket",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_080",
    "name": "Timm Seifertt",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_081",
    "name": "Tomm Bantun",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_082",
    "name": "Jordaan Coxx",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_083",
    "name": "Donovaan Ferreirra",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_084",
    "name": "Shaai Hopee",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_085",
    "name": "Kusaal Mendiz",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_086",
    "name": "Matheew Breetzkee",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_087",
    "name": "Lhuaan Pretoriuz",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_088",
    "name": "Andriies Gouz",
    "role": "Wicket-Keeper",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_089",
    "name": "Haardik Pandia",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 10,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_090",
    "name": "Raveendra Jaddu",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_091",
    "name": "Axaar Patell",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_092",
    "name": "Abhisheek Varma",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_093",
    "name": "Shivaam Dubey",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_094",
    "name": "Nithish Kumaar Reddee",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_095",
    "name": "Venkaatesh Iyyer",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_096",
    "name": "Riyaan Paraag",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_097",
    "name": "Washingtun Sunder",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_098",
    "name": "Krunaal Pandia",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_099",
    "name": "Raahul Tewatiaa",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_100",
    "name": "Ramandeeep Sing",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_101",
    "name": "Sharduul Thaakur",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_102",
    "name": "Namaan Dhiir",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_103",
    "name": "Shahbaaz Ahamed",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_104",
    "name": "Anukuul Royy",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_105",
    "name": "Arshaad Khaan",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_106",
    "name": "Deepaak Hoodaa",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_107",
    "name": "Swapneel Sing",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_108",
    "name": "Raaj Angad Bawaa",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_109",
    "name": "Arjuun Tendulkaar",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_110",
    "name": "Arsheen Kulkarnii",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_111",
    "name": "Vipraaj Nigaam",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_112",
    "name": "Nishaanth Sindhuu",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_113",
    "name": "Suryaansh Shedgee",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_114",
    "name": "Haarsh Dubey",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_115",
    "name": "Atharvaa Ankolekaar",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_116",
    "name": "Madhaav Tiwaree",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_117",
    "name": "Tripuranaa Vijai",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_118",
    "name": "Ramakrishnaa Ghossh",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_119",
    "name": "Saurabh Dubeyy",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_120",
    "name": "Kanishkk Chouhaan",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_121",
    "name": "Shivaang Kumaar",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_122",
    "name": "Prashaanth Veeer",
    "role": "All-Rounder",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_123",
    "name": "Suniil Nariine",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_124",
    "name": "Cameroon Grean",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_125",
    "name": "Benn Stoakes",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_126",
    "name": "Liaam Livingstun",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_127",
    "name": "Samm Curren",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_128",
    "name": "Marcuz Stoiniz",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_129",
    "name": "Mitchel Maarsh",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_130",
    "name": "Aideen Markraam",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_131",
    "name": "Wil Jackz",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_132",
    "name": "Mitchel Santnerr",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_133",
    "name": "Rachiin Raveendra",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_134",
    "name": "Waninduu Hasarangaa",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_135",
    "name": "Romarioo Shepherdd",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_136",
    "name": "Jayson Holderr",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_137",
    "name": "Azmathullah Omarzaii",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_138",
    "name": "Michaal Bracewel",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_139",
    "name": "Jamiie Overtun",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_140",
    "name": "Corbiin Bossh",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_141",
    "name": "Dasuun Shanakaa",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_142",
    "name": "Jacoob Bethel",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_143",
    "name": "Matheew Shortt",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_144",
    "name": "Wiaaan Mulderr",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_145",
    "name": "Mohammaad Nabii",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_146",
    "name": "Duneeth Wellalagee",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_147",
    "name": "Kaminduu Mendiz",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_148",
    "name": "Jaack Edwardz",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_149",
    "name": "Cooperr Connollee",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_150",
    "name": "Mitc Owenn",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_151",
    "name": "Daan Lawrenze",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_152",
    "name": "Tomm Curren",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_153",
    "name": "Georg Lindee",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_154",
    "name": "Daavid Wiesee",
    "role": "All-Rounder",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_155",
    "name": "Jaspreeth Boomrah",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 10,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_156",
    "name": "Arshdeeep Sing",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_157",
    "name": "Mohammeed Shaami",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_158",
    "name": "Mohammeed Siraaj",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_159",
    "name": "Harshaal Patell",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_160",
    "name": "T. Nataraajan",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_161",
    "name": "Mayaank Yaadav",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_162",
    "name": "Harshiit Raana",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_163",
    "name": "Sandeeep Varma",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_164",
    "name": "Bhuvneshwaar Kumaar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_165",
    "name": "Khaleeel Ahamed",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_166",
    "name": "Praseedh Krishnaa",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_167",
    "name": "Mukessh Kumaar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_168",
    "name": "Mohseen Khaan",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_169",
    "name": "Yaash Dayaan",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_170",
    "name": "Deepaak Chaahar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_171",
    "name": "Aveesh Khaan",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_172",
    "name": "Vaibhaav Aroraa",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_173",
    "name": "Yaash Thaakur",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_174",
    "name": "Raseekh Daar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_175",
    "name": "Akaash Deeep",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_176",
    "name": "Tushaar Deshpandee",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_177",
    "name": "Umraan Maliik",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_178",
    "name": "Akaash Madhwaal",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_179",
    "name": "Anshuul Kambojj",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_180",
    "name": "Mukessh Choudharee",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_181",
    "name": "Karthiik Tyagee",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_182",
    "name": "Vyshaak Vijaykumaar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_183",
    "name": "Jaydeev Unadkaat",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_184",
    "name": "Umeesh Yaadav",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_185",
    "name": "Ishaanth Varma",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_186",
    "name": "Shivaam Mavii",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_187",
    "name": "Kuldeeep Senn",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_188",
    "name": "Navdeeep Sainii",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_189",
    "name": "Chetaan Sakariyaa",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_190",
    "name": "Gurjapneeet Sing",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_191",
    "name": "Akaash Sing",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_192",
    "name": "Prinz Yaadav",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_193",
    "name": "Ashwanee Kumaar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_194",
    "name": "Gurnooor Braar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_195",
    "name": "Auqiib Daar",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_196",
    "name": "Sushaanth Mishraa",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_197",
    "name": "Sakiib Hussaiin",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_198",
    "name": "Yudhveeer Sing",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_199",
    "name": "Abhinandaan Sing",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_200",
    "name": "Ashoook Varma",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_201",
    "name": "Brijeesh Varma",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_202",
    "name": "Prafuul Hingee",
    "role": "Fast Bowler",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_203",
    "name": "Patt Cumminz",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_204",
    "name": "Jossh Hazlewod",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_205",
    "name": "Trennt Boultz",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_206",
    "name": "Kagisoo Rabadaa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_207",
    "name": "Jofraa Archerr",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_208",
    "name": "Matheeshaa Pathiranaa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_209",
    "name": "Mitchel Stark",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_210",
    "name": "Nathaan Elliz",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_211",
    "name": "Anriich Nortjee",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_212",
    "name": "Lungii Ngidii",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_213",
    "name": "Nuwaan Thusharaa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_214",
    "name": "Nandree Burgerr",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_215",
    "name": "Geraald Coetzeee",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_216",
    "name": "Lockiie Fergusun",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_217",
    "name": "Mat Henryy",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_218",
    "name": "Wil O'Rourkee",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_219",
    "name": "Fazalhaaq Farooqii",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_220",
    "name": "Kyl Jamiesun",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_221",
    "name": "Brydoon Carsee",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_222",
    "name": "Jacoob Duffyy",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_223",
    "name": "Xavierr Bartlet",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_224",
    "name": "Benn Dwarshuiz",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_225",
    "name": "Spencerr Johnsun",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_226",
    "name": "Adaam Milnee",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_227",
    "name": "Dushmanthaa Chameeraa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_228",
    "name": "Dilshaan Madushankaa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_229",
    "name": "Luk Woodd",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_230",
    "name": "Blessiing Muzarabanii",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_231",
    "name": "Kwenaa Maphakaa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_232",
    "name": "Eshaan Malingaa",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_233",
    "name": "Richaard Gleesun",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_234",
    "name": "Bille Stanlakee",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_235",
    "name": "Mahlii Beardmaan",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_236",
    "name": "Sonnyy Bakerr",
    "role": "Fast Bowler",
    "type": "Overseas",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_237",
    "name": "Kuldeeep Yaadav",
    "role": "Spinner",
    "type": "Indian",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_238",
    "name": "Varuun Chakravarthi",
    "role": "Spinner",
    "type": "Indian",
    "points": 9.5,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_239",
    "name": "Yuzvendraa Chaahal",
    "role": "Spinner",
    "type": "Indian",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_240",
    "name": "Ravee Bishnoii",
    "role": "Spinner",
    "type": "Indian",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_241",
    "name": "R. Saai Kishoree",
    "role": "Spinner",
    "type": "Indian",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_242",
    "name": "Raahul Chaahar",
    "role": "Spinner",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_243",
    "name": "Harpreeth Braar",
    "role": "Spinner",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_244",
    "name": "Suyaash Varma",
    "role": "Spinner",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_245",
    "name": "Mayaank Markandee",
    "role": "Spinner",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_246",
    "name": "Piyuus Chawlaa",
    "role": "Spinner",
    "type": "Indian",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_247",
    "name": "Manimaraan Siddhaarth",
    "role": "Spinner",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_248",
    "name": "Shreyaas Gopaal",
    "role": "Spinner",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_249",
    "name": "Karrn Varma",
    "role": "Spinner",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_250",
    "name": "Murugaan Ashwiin",
    "role": "Spinner",
    "type": "Indian",
    "points": 7,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_251",
    "name": "Zeeshaan Ansarii",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_252",
    "name": "Manaav Suthaar",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_253",
    "name": "Jayaanth Yaadav",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_254",
    "name": "Prashaanth Solankii",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_255",
    "name": "Digveesh Rathii",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_256",
    "name": "Vickyy Ostwaal",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_257",
    "name": "Vigneeesh Puthuur",
    "role": "Spinner",
    "type": "Indian",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_258",
    "name": "Raghuu Varma",
    "role": "Spinner",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_259",
    "name": "Krainz Fuletraa",
    "role": "Spinner",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_260",
    "name": "Yaash Raaj Punjaa",
    "role": "Spinner",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_261",
    "name": "Maxwel Swaminathaan",
    "role": "Spinner",
    "type": "Indian",
    "points": 6,
    "basePrice": 20,
    "imageUrl": ""
  },
  {
    "_id": "slp_262",
    "name": "Raashid Khaan",
    "role": "Spinner",
    "type": "Overseas",
    "points": 10,
    "basePrice": 200,
    "imageUrl": ""
  },
  {
    "_id": "slp_263",
    "name": "Nooor Ahamed",
    "role": "Spinner",
    "type": "Overseas",
    "points": 9,
    "basePrice": 150,
    "imageUrl": ""
  },
  {
    "_id": "slp_264",
    "name": "Maheeesh Theekshanaa",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_265",
    "name": "Adill Raashid",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8.5,
    "basePrice": 100,
    "imageUrl": ""
  },
  {
    "_id": "slp_266",
    "name": "Akeaal Hoseiin",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_267",
    "name": "Mujeeeb Ur Rahmaan",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_268",
    "name": "Allaa Ghazanfaar",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_269",
    "name": "Keshaav Maharaaj",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_270",
    "name": "Tabraiiz Shamsii",
    "role": "Spinner",
    "type": "Overseas",
    "points": 8,
    "basePrice": 75,
    "imageUrl": ""
  },
  {
    "_id": "slp_271",
    "name": "Rehaan Ahamed",
    "role": "Spinner",
    "type": "Overseas",
    "points": 7.5,
    "basePrice": 50,
    "imageUrl": ""
  },
  {
    "_id": "slp_272",
    "name": "Araab Gull",
    "role": "Spinner",
    "type": "Overseas",
    "points": 6.5,
    "basePrice": 20,
    "imageUrl": ""
  }
];

module.exports = { PLAYERS_DATA, SET_ORDER };
