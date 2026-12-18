import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.181.2/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/meshopt_decoder.module.js";
import { EffectComposer } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/postprocessing/OutputPass.js";
import { Sky } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/objects/Sky.js";
import { RoundedBoxGeometry } from "https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/geometries/RoundedBoxGeometry.js";

/* =========================================================
   MAMUN'S DRIVE — ULTIMATE BANGLADESH OPEN-WORLD 3D SIMULATOR
   CHATTOGRAM METROPOLITAN CITY -> KAPTAI -> RANGAMATI HILLS
   ========================================================= */

const $=id=>document.getElementById(id);

const CONFIG={
 ROAD_WIDTH:26,
 CHUNK_LENGTH:224,
 SLICE_LENGTH:8,
 CHUNKS_BEHIND:2,
 CHUNKS_AHEAD:6,
 MAX_SPEED:190,
 REVERSE_SPEED:38,
 ACCELERATION:24,
 BRAKE_POWER:95,
 FRICTION:7.5,
 MAX_STEER:5.8,
 TRAFFIC_COUNT:36,
 SAVE_KEY:"mamuns_drive_v4_master_save",
 BACKUP_SAVE_KEY:"mamuns_drive_v4_master_save_backup",
 COLLISION_DISTANCE:3.5,
 PLAYER_GLB_PATH:"./player-car.glb",
 BGM_URL:"./bgm.mp3",
 FLYOVER_WIDTH:12.6,
 FLYOVER_HEIGHT:6.5,
 FLYOVER_RAMP_LEN:140
};

const characters=[
 {
  name:"MD ABDUL AL MAMUN",
  shortName:"Mamun",
  img:"mamun.jpg",
  role:"Creator & Founder",
  location:"Chattogram, Bangladesh",
  bio:"MAMUN'S DRIVE is a passion-driven 3D driving simulator created by MD Abdul Al Mamun, bringing the roads and beauty of Chattogram and Rangamati into a virtual world.\n\nBuilt with passion. Driven by dreams.",
  facebook:"https://www.facebook.com/profile.php?id=100001800898967",
  linkedin:"https://www.linkedin.com/in/md-abdul-al-mamun-453a39363",
  email:"mailto:sajjadorigin446@gmail.com",
  skin:0xc58e68,
  shirt:0x171717
 }
];

const vehicles=[
 {
  name:"CUSTOM GLB CAR",type:"glb",tag:"CUSTOM 3D",
  desc:"High-detail custom GLB vehicle with balanced highway tuning.",
  color:0xf5b800,max:195,accel:27,brake:98,handling:1.08,mass:1.0,
  wheelbase:2.72,width:2.12,length:4.75,suspStiff:42,suspDamp:7.8,drivetrain:"AWD"
 },
 {
  name:"SPORTS CAR",type:"car",tag:"PERFORMANCE",
  desc:"Twin-turbo coupe engineered for rapid overtaking and sharp cornering.",
  color:0xf5b800,max:185,accel:25,brake:95,handling:1.05,mass:0.95,
  wheelbase:2.64,width:2.15,length:4.75,suspStiff:48,suspDamp:8.5,drivetrain:"RWD"
 },
 {
  name:"CITY SEDAN",type:"sedan",tag:"EXECUTIVE",
  desc:"Smooth suspension and refined stability for Chattogram city avenues.",
  color:0x777777,max:150,accel:19,brake:88,handling:0.98,mass:1.05,
  wheelbase:2.75,width:2.10,length:4.75,suspStiff:36,suspDamp:7.2,drivetrain:"FWD"
 },
 {
  name:"OFFROAD SUV",type:"suv",tag:"ALL-TERRAIN",
  desc:"Heavy-duty 4x4 chassis built for Kaptai & Rangamati hill highways.",
  color:0x59604d,max:160,accel:21,brake:85,handling:0.92,mass:1.25,
  wheelbase:2.88,width:2.35,length:4.95,suspStiff:32,suspDamp:6.4,drivetrain:"AWD"
 },
 {
  name:"PICKUP",type:"truck",tag:"COMMERCIAL",
  desc:"Reinforced cargo utility truck with high durability against impacts.",
  color:0x9b7441,max:130,accel:16,brake:80,handling:0.86,mass:1.4,
  wheelbase:3.10,width:2.28,length:5.25,suspStiff:34,suspDamp:6.8,drivetrain:"RWD"
 },
 {
  name:"CNG AUTO-RICKSHAW",type:"cng",tag:"CITY NIMBLE",
  desc:"Compact green-and-yellow 3-wheeler built to weave through Chattogram traffic.",
  color:0x1f7a48,max:88,accel:17,brake:82,handling:1.32,mass:0.65,
  wheelbase:1.95,width:1.48,length:2.65,suspStiff:28,suspDamp:5.5,drivetrain:"RWD"
 },
 {
  name:"CHATTOGRAM LEGUNA",type:"leguna",tag:"COMMUTER TEMPO",
  desc:"Teal & yellow Chattogram commuter tempo with canopy & steel roof rack.",
  color:0x0f766e,max:110,accel:16,brake:78,handling:1.06,mass:1.1,
  wheelbase:2.55,width:1.76,length:4.25,suspStiff:30,suspDamp:6.0,drivetrain:"RWD"
 },
 {
  name:"BRTC / HANIF AC COACH",type:"coach",tag:"LUXURY BUS",
  desc:"Long-wheelbase luxury highway coach with wide turning radius & air-brake feel.",
  color:0xd4ad32,max:125,accel:13,brake:74,handling:0.74,mass:2.1,
  wheelbase:5.40,width:2.52,length:8.60,suspStiff:26,suspDamp:5.8,drivetrain:"RWD"
 },
 {
  name:"EXECUTIVE MICROBUS (NOAH/HIACE)",type:"microbus",tag:"VIP PASSENGER",
  desc:"Smooth high-roof Noah/Hiace microbus ideal for VIP & ride-share contracts.",
  color:0xd8d8d8,max:142,accel:18,brake:86,handling:0.96,mass:1.2,
  wheelbase:2.85,width:2.02,length:4.75,suspStiff:35,suspDamp:7.0,drivetrain:"FWD"
 },
 {
  name:"SPORTS BIKE",type:"bike",tag:"SUPERBIKE",
  desc:"High-acceleration street bike with dynamic lean-into-turns physics.",
  color:0xb91c1c,max:205,accel:33,brake:94,handling:1.28,mass:0.45,
  wheelbase:1.44,width:0.80,length:2.05,suspStiff:46,suspDamp:8.2,drivetrain:"RWD"
 },
 {
  name:"BATTERY RICKSHAW (EASY BIKE)",type:"ebike_rick",tag:"LOCAL ELECTRIC",
  desc:"Quiet electric easy-bike common in Chattogram neighborhood & market lanes.",
  color:0x15803d,max:56,accel:15,brake:76,handling:1.28,mass:0.58,
  wheelbase:1.85,width:1.46,length:2.75,suspStiff:26,suspDamp:5.2,drivetrain:"RWD"
 },
 {
  name:"COVERED VAN (CARGO TRUCK)",type:"covered_van",tag:"HEAVY FREIGHT",
  desc:"High-capacity commercial cargo van built for port & inter-district freight.",
  color:0x475569,max:115,accel:12,brake:72,handling:0.76,mass:2.25,
  wheelbase:4.40,width:2.48,length:7.60,suspStiff:28,suspDamp:6.0,drivetrain:"RWD"
 },
 {
  name:"CITY MINIBUS (RIDER)",type:"minibus",tag:"URBAN TRANSIT",
  desc:"Chattogram city minibus built for busy stops from New Market to Oxygen.",
  color:0x1d4ed8,max:118,accel:14,brake:76,handling:0.84,mass:1.75,
  wheelbase:3.90,width:2.32,length:6.80,suspStiff:29,suspDamp:6.2,drivetrain:"RWD"
 },
 {
  name:"CMP POLICE PATROL",type:"police_car",tag:"ENFORCEMENT",
  desc:"Chattogram Metropolitan Police patrol sedan with active roof lightbar.",
  color:0xf2f4f8,max:190,accel:26,brake:96,handling:1.08,mass:1.08,
  wheelbase:2.76,width:2.15,length:4.80,suspStiff:44,suspDamp:8.0,drivetrain:"AWD"
 },
 {
  name:"EMERGENCY AMBULANCE",type:"ambulance",tag:"RESCUE",
  desc:"High-roof Chattogram emergency ambulance with priority beacon lights.",
  color:0xf8fafc,max:168,accel:22,brake:90,handling:0.96,mass:1.35,
  wheelbase:3.05,width:2.12,length:5.20,suspStiff:36,suspDamp:7.4,drivetrain:"RWD"
 },
 {
  name:"CHANDER GARI (HILL 4x4)",type:"chander_gari",tag:"HILL TRACKER",
  desc:"Iconic Rangamati & Bandarban open-top 4x4 hill jeep built for steep mountain climbs.",
  color:0x1e4d2b,max:136,accel:22,brake:86,handling:1.02,mass:1.32,
  wheelbase:2.82,width:2.08,length:4.65,suspStiff:30,suspDamp:6.2,drivetrain:"AWD"
 },
 {
  name:"VIP TOURIST HIACE (ROOF RACK)",type:"vip_van",tag:"TOURISM",
  desc:"High-roof Chattogram-to-Cox's Bazar tourist van with luggage carrier and plush suspension.",
  color:0xe5e7eb,max:148,accel:19,brake:88,handling:0.95,mass:1.28,
  wheelbase:2.95,width:2.04,length:4.95,suspStiff:34,suspDamp:7.0,drivetrain:"RWD"
 },
 {
  name:"LUXURY DOUBLE-DECKER COACH",type:"double_decker",tag:"MEGA BUS",
  desc:"Twin-deck Chattogram-Cox's Bazar luxury express coach with panoramic upper windshield.",
  color:0x991b1b,max:122,accel:12,brake:72,handling:0.70,mass:2.45,
  wheelbase:5.60,width:2.55,length:9.20,suspStiff:25,suspDamp:5.6,drivetrain:"RWD"
 }
];

const PAINT_SWATCHES=[
 {name:"Obsidian Black",hex:0x17191a},
 {name:"Champagne Gold",hex:0xc49c38},
 {name:"Crimson Red",hex:0x9c1e1e},
 {name:"Pearl White",hex:0xe6e4de},
 {name:"Midnight Blue",hex:0x18345e},
 {name:"Emerald Green",hex:0x185938},
 {name:"Titanium Silver",hex:0x7d8287},
 {name:"Desert Bronze",hex:0x7a5632}
];

const DRIVE_MODES={
 street:{label:"STREET",accelMult:1.0,topMult:1.0,steerMult:1.0,driftSlide:0.015,rideHeight:0.0},
 sport:{label:"SPORT+",accelMult:1.18,topMult:1.10,steerMult:1.14,driftSlide:0.008,rideHeight:0.0},
 drift:{label:"DRIFT",accelMult:1.12,topMult:1.04,steerMult:1.26,driftSlide:0.14,rideHeight:0.0},
 offroad:{label:"OFFROAD",accelMult:0.94,topMult:0.92,steerMult:0.95,driftSlide:0.03,rideHeight:0.12}
};

const UPGRADE_DEFS=[
 {key:"turbo",name:"TWIN-TURBO & ECU",desc:"+14 KM/H Top Speed & +3.5 Accel / Stage",costs:[1200,2600,4800]},
 {key:"tires",name:"RACING SLICK TIRES",desc:"+9% Cornering Grip & Wet Traction / Stage",costs:[900,2000,3800]},
 {key:"brakes",name:"CARBON-CERAMIC BRAKES",desc:"+15% Stopping Power & Shorter Distance / Stage",costs:[800,1800,3200]},
 {key:"nitroTank",name:"NITROUS OXIDE SYSTEM",desc:"+25% Nitro Capacity & Faster Recharge / Stage",costs:[1000,2200,4000]}
];

/* AUTHENTIC CHATTOGRAM-TO-RANGAMATI GEOGRAPHICAL PROGRESSION */
const locations=[
 {name:"PATENGA SEA BEACH",bn:"পতেঙ্গা সমুদ্র সৈকত",km:0,style:"patenga",zone:"patenga",density:0.22,divider:true,roadW:24},
 {name:"NEW MARKET",bn:"নিউ মার্কেট",km:4,style:"market",zone:"newmarket",density:1.0,divider:false,roadW:24,lowLying:true},
 {name:"KOTWALI & ANDERKILLA",bn:"কোতোয়ালী ও আন্দরকিল্লা",km:5.5,style:"urban",zone:"kotwali",density:0.95,divider:true,roadW:24,lowLying:true},
 {name:"JAMALKHAN & CHAWKBAZAR",bn:"জামালখান ও চকবাজার",km:7.2,style:"commercial",zone:"chawkbazar",density:0.92,divider:true,roadW:25,lowLying:true},
 {name:"TIGERPASS & BATALI HILL",bn:"টাইগারপাস ও বাটালি হিল",km:9.5,style:"hill_urban",zone:"tigerpass",density:0.80,divider:true,roadW:26},
 {name:"LALKHAN BAZAR",bn:"লালখান বাজার",km:11.2,style:"commercial",zone:"lalkhan",density:0.95,divider:true,roadW:26},
 {name:"WASA CIRCLE",bn:"ওয়াসা মোড়",km:12.8,style:"junction",zone:"wasa",density:0.92,divider:true,roadW:27},
 {name:"GEC CIRCLE",bn:"জিইসি মোড়",km:14.5,style:"cbd",zone:"gec",density:1.0,divider:true,roadW:28},
 {name:"2 NO. GATE",bn:"২ নং গেট",km:16.5,style:"junction",zone:"2nogate",density:0.95,divider:true,roadW:28},
 {name:"MURADPUR",bn:"মুরাদপুর",km:18.5,style:"urban",zone:"muradpur",density:0.94,divider:true,roadW:26,lowLying:true},
 {name:"BAHADDARHAT",bn:"বহদ্দারহাট",km:20.8,style:"junction",zone:"bahaddarhat",density:1.0,divider:true,roadW:27,lowLying:true},
 {name:"OXYGEN MORE",bn:"অক্সিজেন মোড়",km:25,style:"suburban",zone:"oxygen",density:0.88,divider:true,roadW:26},
 {name:"FATEHABAD & CU GATE",bn:"ফতেহাবাদ ও চবি ১ নং গেট",km:30.5,style:"suburban",zone:"cu_gate",density:0.82,divider:true,roadW:25},
 {name:"HATHAZARI",bn:"হাটহাজারী",km:35,style:"market",zone:"hathazari",density:0.78,divider:true,roadW:24},
 {name:"RAOZAN",bn:"রাউজান",km:48,style:"suburban",zone:"raozan",density:0.65,divider:false,roadW:22},
 {name:"RANIRHAT & BETBUNIA",bn:"রাণীরহাট ও বেতবুনিয়া",km:60,style:"foothills",zone:"kaptai",density:0.55,divider:false,roadW:22},
 {name:"GHAGRA & SITAPAHAR",bn:"ঘাগড়া ও সীতাপাহাড়",km:72,style:"mountain",zone:"ghagra_sitapahar",density:0.46,divider:false,roadW:20},
 {name:"RANGAMATI & KAPTAI LAKE",bn:"রাঙ্গামাটি ও কাপ্তাই লেক",km:82,style:"mountain",zone:"rangamati",density:0.42,divider:false,roadW:20},
 {name:"PATIYA & CHANDANAISH",bn:"পটিয়া ও চন্দনাইশ",km:100,style:"suburban",zone:"patiya",density:0.70,divider:true,roadW:24},
 {name:"DOHAZARI & SANGU BRIDGE",bn:"দোহাজারী ও শঙ্খ সেতু",km:108,style:"market",zone:"dohazari",density:0.68,divider:false,roadW:24},
 {name:"CHUNATI WILDLIFE FOREST",bn:"চুনতি অভয়ারণ্য",km:117,style:"foothills",zone:"chunati",density:0.38,divider:false,roadW:22},
 {name:"CHAKARIA & DULAHAZARA",bn:"চকরিয়া ও ডুলাহাজারা",km:126,style:"suburban",zone:"chakaria",density:0.62,divider:true,roadW:26},
 {name:"COX'S BAZAR & KOLATOLI",bn:"কক্সবাজার ও কলাতলী",km:134,style:"cbd",zone:"coxsbazar",density:0.88,divider:true,roadW:26},
 {name:"HIMCHARI MARINE DRIVE",bn:"হিমছড়ি মেরিন ড্রাইভ",km:140,style:"marine",zone:"marinedrive",density:0.45,divider:false,roadW:22},
 {name:"INANI CORAL BEACH",bn:"ইনানী কোরাল বিচ",km:147,style:"marine",zone:"inani",density:0.40,divider:false,roadW:22}
];

const flyovers=[
 {name:"KADAMTALI - NEW MARKET OVERPASS",bn:"কদমতলী - নিউ মার্কেট ওভারপাস",startM:4350,endM:5350,height:6.4,width:12.6,style:"kadamtali"},
 {name:"LALKHAN - WASA FLYOVER",bn:"লালখান - ওয়াসা ফ্লাইওভার",startM:11050,endM:12650,height:7.4,width:13.2,style:"akhtaruzzaman_west"},
 {name:"AKHTARUZZAMAN FLYOVER (GEC-2 NO GATE)",bn:"আখতারুজ্জামান ফ্লাইওভার",startM:14200,endM:17100,height:8.2,width:13.6,style:"akhtaruzzaman"},
 {name:"MURADPUR - BAHADDARHAT FLYOVER",bn:"মুরাদপুর - বহদ্দারহাট ফ্লাইওভার",startM:18250,endM:21100,height:7.8,width:13.4,style:"bahaddarhat"}
];

/* TRAFFIC POLICE CHECKPOINTS WITH AUTHENTIC BENGALI SIGNAGE */
const policeCheckpoints=[
 {id:"cp_1",name:"কোতোয়ালী সিএমপি চেকপোস্ট",en:"KOTWALI CMP CHECKPOINT",meters:5850,limitKmh:45},
 {id:"cp_2",name:"টাইগারপাস সিএমপি তল্লাশি চৌকি",en:"TIGERPASS CMP CHECKPOST",meters:9200,limitKmh:50},
 {id:"cp_3",name:"ওয়াসা মোড় নিরাপত্তা চেকপোস্ট",en:"WASA CIRCLE POLICE BARRICADE",meters:12650,limitKmh:40},
 {id:"cp_4",name:"২ নং গেট হাইওয়ে পুলিশ চেকপোস্ট",en:"2 NO. GATE HIGHWAY PATROL",meters:16080,limitKmh:45},
 {id:"cp_5",name:"অক্সিজেন মোড় হাইওয়ে চেকপোস্ট",en:"OXYGEN MORE HIGHWAY CHECKPOST",meters:24700,limitKmh:50},
 {id:"cp_6",name:"হাটহাজারী সড়ক নিরাপত্তা চৌকি",en:"HATHAZARI HIGHWAY CHECKPOST",meters:34600,limitKmh:45},
 {id:"cp_7",name:"ঘাগড়া পাহাড়ি নিরাপত্তা চৌকি",en:"GHAGRA HILL SECURITY CHECK",meters:71500,limitKmh:35},
 {id:"cp_8",name:"চকরিয়া হাইওয়ে পুলিশ চেকপোস্ট",en:"CHAKARIA HIGHWAY CHECKPOST",meters:125500,limitKmh:50},
 {id:"cp_9",name:"হিমছড়ি মেরিন ড্রাইভ চেকপোস্ট",en:"HIMCHARI MARINE DRIVE CHECK",meters:139500,limitKmh:45}
];

/* HIGHWAY TOLL PLAZAS */
const tollPlazas=[
 {id:"tp_1",name:"হালদা সেতু টোল প্লাজা",en:"HALDA BRIDGE TOLL PLAZA",meters:38200,fee:150},
 {id:"tp_2",name:"রাউজান - রাণীরহাট হাইওয়ে টোল",en:"RAOZAN - RANIRHAT TOLL PLAZA",meters:51500,fee:200},
 {id:"tp_3",name:"রাঙ্গামাটি পাহাড়ি সড়ক টোল প্লাজা",en:"RANGAMATI HIGHWAY TOLL",meters:69500,fee:250},
 {id:"tp_4",name:"দোহাজারী শঙ্খ সেতু টোল প্লাজা",en:"SANGU BRIDGE TOLL PLAZA",meters:107600,fee:200}
];

/* HIGHWAY RADAR SPEED TRAPS */
const speedTraps=[
 {id:"st_1",name:"লালখান হাইওয়ে স্পিড ক্যামেরা",en:"LALKHAN HIGHWAY CAMERA",meters:10800,limitKmh:80,fine:300},
 {id:"st_2",name:"জিইসি এক্সপ্রেস রাডার জোন",en:"GEC EXPRESS RADAR ZONE",meters:14050,limitKmh:90,fine:350},
 {id:"st_3",name:"রাউজান এক্সপ্রেসওয়ে রাডার",en:"RAOZAN EXPRESSWAY RADAR",meters:49500,limitKmh:100,fine:400},
 {id:"st_4",name:"সীতাপাহাড় পাহাড়ি গতি সীমা ৪০",en:"SITAPAHAR HILL SPEED CAMERA",meters:75500,limitKmh:45,fine:350},
 {id:"st_5",name:"চুনতি অভয়ারণ্য গতি সীমা ৪০",en:"CHUNATI ELEPHANT ZONE RADAR",meters:116200,limitKmh:45,fine:400},
 {id:"st_6",name:"মেরিন ড্রাইভ বিচ রাডার",en:"MARINE DRIVE SPEED CAMERA",meters:143500,limitKmh:70,fine:350}
];

/* ROADWORK & CONSTRUCTION ZONES */
const constructionZones=[
 {id:"cz_1",name:"কোতোয়ালী ড্রেনেজ উন্নয়ন কাজ চলছে",en:"KOTWALI DRAINAGE WORK",startM:6200,endM:6650,blockedSide:1},
 {id:"cz_2",name:"মুরাদপুর সড়ক সংস্কার কাজ চলছে",en:"MURADPUR ROAD REPAIR",startM:17500,endM:18050,blockedSide:-1},
 {id:"cz_3",name:"হাটহাজারী সড়ক প্রশস্তকরণ কাজ",en:"HATHAZARI ROAD EXPANSION",startM:36200,endM:36750,blockedSide:1}
];

const landslideZones=[
 {id:"ls_1",name:"সীতাপাহাড় ধস সতর্কতা • পাথর এড়িয়ে চলুন",meters:70200,side:1},
 {id:"ls_2",name:"মানিকছড়ি পাহাড়ি পাথর পতন জোন",meters:74900,side:1},
 {id:"ls_3",name:"রাঙ্গামাটি ভূমিধস এলাকা",meters:80200,side:-1}
];

/* BENGALI COMMERCIAL BILLBOARDS & SHOP SIGNBOARDS */
const bengaliBillboards=[
 {headline:"সেরা দামে স্মার্টফোন কিনুন",sub:"জিইসি ডিজিটাল সেন্টার • ০% ইএমআই সুবিধা",badge:"মেগা অফার",bg1:"#0c2442",bg2:"#184e77",accent:"#ffd166"},
 {headline:"ঈদ উপলক্ষে বিশেষ ছাড়!",sub:"আধুনিক ফ্যাশনের নতুন কালেকশন • নিউ মার্কেট",badge:"৫০% ছাড়",bg1:"#3b0d11",bg2:"#781d26",accent:"#f2d477"},
 {headline:"বিশুদ্ধ খাবার ও মানসম্মত সেবা",sub:"মেজবান বাড়ি রেস্টুরেন্ট • জামালখান, চট্টগ্রাম",badge:"ঐতিহ্যবাহী স্বাদ",bg1:"#123524",bg2:"#1f5e3e",accent:"#ffd166"},
 {headline:"চট্টগ্রামের বিশ্বস্ত শপিং গন্তব্য",sub:"স্যানমার ওশান সিটি • জিইসি মোড়",badge:"নতুন কালেকশন",bg1:"#1c1938",bg2:"#352f6b",accent:"#72efdd"},
 {headline:"আপনার স্বপ্নের বাড়ি গড়ুন",sub:"কর্ণফুলী প্রপার্টিজ লিমিটেড • আগ্রাবাদ ও কোতোয়ালী",badge:"বুকিং চলছে",bg1:"#1d262b",bg2:"#32434d",accent:"#e0b15e"},
 {headline:"নতুন অফার! আজই চলে আসুন",sub:"কর্ণফুলী ইলেকট্রনিক্স • মুরাদপুর ও বহদ্দারহাট",badge:"বিশেষ মূল্যছাড়",bg1:"#2e1a0a",bg2:"#5c3515",accent:"#ffbe0b"},
 {headline:"নিরাপদ ও আধুনিক গাড়ির সমাহার",sub:"চট্টগ্রাম মোটরস • সিডিএ এভিনিউ",badge:"টেস্ট ড্রাইভ",bg1:"#0f172a",bg2:"#1e293b",accent:"#38bdf8"},
 {headline:"রাঙ্গামাটি ও কাপ্তাই ভ্রমণ প্যাকেজ",sub:"হিল ভিউ রিসোর্ট অ্যান্ড ট্যুরস • কাপ্তাই লেক",badge:"হিল রিসোর্ট",bg1:"#0d3321",bg2:"#1a5c3c",accent:"#a7f3d0"}
];

const bengaliShopSigns=[
 "চট্টগ্রাম মোটরস","বিসমিল্লাহ ফার্মেসি","কর্ণফুলী ইলেকট্রনিক্স","নিউ মার্কেট ফ্যাশন",
 "জিইসি প্লাজা","মুরাদপুর সুপার শপ","টাইগারপাস ট্রেডার্স","বে অফ বেঙ্গল ক্যাফে",
 "পোর্ট সিটি হার্ডওয়্যার","হিল ভিউ হোটেল","পাঁচলাইশ ডায়াগনস্টিক","চকবাজার বইঘর",
 "মেজবান বিরিয়ানি হাউস","আগ্রাবাদ টেলিকম","সিটি বাজার স্টোর","রহমানিয়া বেকারি",
 "আল-মদিনা মেডিক্যাল","অক্সিজেন অটো পার্টস","বহদ্দারহাট ভ্যারাইটি","কাপ্তাই হিল টি হাউস",
 "জনতা মেডিক্যাল হল","ভাই ভাই মুদি স্টোর","মায়ের দোয়া হার্ডওয়্যার","আল-আমিন রেস্তোরাঁ",
 "রাঙ্গামাটি হিল কটেজ","ইনানী বীচ রিসোর্ট","পটিয়া কৃষি ভান্ডার","দোহাজারী সবজি আড়ত",
 "মুদি দোকান","চায়ের দোকান","ফার্মেসি","মোবাইল সার্ভিসিং","ইলেকট্রনিক্স",
 "কাপড়ের দোকান","রেস্টুরেন্ট","বেকারি","হার্ডওয়্যার","ফলের দোকান",
 "সবজির দোকান","খাবার হোটেল","বাজারের স্টল","স্থানীয় খাবারের দোকান"
];

const rangamatiWarningSigns=[
 {bn:"সামনে বিপজ্জনক বাঁক",en:"DANGEROUS CURVE AHEAD"},
 {bn:"ধীরে চলুন • পাহাড়ি রাস্তা",en:"DRIVE SLOWLY • HILL ROAD"},
 {bn:"খাড়া ঢাল • লো গিয়ারে চালান",en:"STEEP SLOPE • USE LOW GEAR"},
 {bn:"গতি সীমা ৩০ কি.মি.",en:"SPEED LIMIT 30 KM/H"},
 {bn:"সামনে উঁচু-নিচু রাস্তা",en:"STEEP GRADIENT AHEAD"},
 {bn:"কাপ্তাই লেক ভিউপয়েন্ট",en:"KAPTAI LAKE VIEWPOINT"},
 {bn:"পাহাড় ধস সতর্কতা • সাবধান",en:"LANDSLIDE PRONE ZONE"}
];

const missions=[
 {
  id:"free_explore",
  title:"EXPLORE CHATTOGRAM & RANGAMATI",
  difficulty:"FREE ROAM",
  desc:"Drive from New Market across all of Chattogram up to Kaptai & Rangamati mountain roads.",
  type:"free",target:0,reward:500
 },
 {
  id:"flyover_express",
  title:"CITY OVERPASS EXPRESS RUN",
  difficulty:"EASY",
  desc:"Take the center ramp onto the Kadamtali-New Market Flyover and drive 2.5 KM above traffic!",
  type:"flyover_distance",targetKm:2.5,minFlyoverKm:0.6,reward:3000
 },
 {
  id:"checkpoint_discipline",
  title:"DISCIPLINED HIGHWAY RUN",
  difficulty:"EASY",
  desc:"Drive 8.0 KM past CMP Police Checkpoints & Toll Plazas without getting a fine!",
  type:"no_fine_distance",targetKm:8.0,reward:3500
 },
 {
  id:"chawkbazar_rush",
  title:"CHAWKBAZAR & TIGERPASS TIMED RUN",
  difficulty:"MEDIUM",
  desc:"Drive 6.0 KM through busy Chawkbazar & Tigerpass traffic within 210 seconds.",
  type:"timed_distance",targetKm:6.0,timeLimit:210,maxDamage:40,reward:4500
 },
 {
  id:"agrabad_vip",
  title:"GEC TO BAHADDARHAT VIP",
  difficulty:"MEDIUM",
  desc:"Transport an executive passenger for 8.0 KM without major collisions.",
  type:"no_crash_distance",targetKm:8.0,maxCrashes:2,reward:6000
 },
 {
  id:"highway_cruise",
  title:"PORT CITY SPEED TEST",
  difficulty:"HARD",
  desc:"Maintain highway pace and cover 12.0 KM with at least 65 KM/H average speed.",
  type:"speed_distance",targetKm:12.0,minAvgSpeed:65,reward:8500
 },
 {
  id:"rangamati_expedition",
  title:"HATHAZARI TO RANGAMATI TOUR",
  difficulty:"EXPERT",
  desc:"Complete a 20.0 KM expedition across Chattogram hills & Kaptai Lake.",
  type:"distance_clean",targetKm:20.0,maxDamage:50,reward:15000
 },
 {
  id:"railway_crossing_challenge",
  title:"SHOLOSHOHAR RAILWAY CROSSING",
  difficulty:"MEDIUM",
  desc:"Stop safely, wait for the Lal-Sabuj passenger train, then cross after the barriers rise.",
  type:"railway_crossing",reward:2500
 },
 {
  id:"port_cargo_express",
  title:"PORT-TO-RANGAMATI CARGO EXPRESS",
  difficulty:"HARD",
  desc:"Deliver fragile port cargo 15.0 KM toward Rangamati while keeping Cargo Stability above 50%.",
  type:"cargo_delivery",targetKm:15.0,minStability:50,reward:11000
 },
 {
  id:"patenga_coastal_run",
  title:"AGRABAD TO PATENGA COASTAL RUN",
  difficulty:"MEDIUM",
  desc:"Drive 4.5 KM along the Agrabad Port & Patenga Sea Beach express corridor cleanly.",
  type:"no_crash_distance",targetKm:4.5,maxCrashes:1,reward:4200
 },
 {
  id:"chander_gari_climb",
  title:"RANGAMATI CHANDER GARI CLIMB",
  difficulty:"HARD",
  desc:"Climb 10.0 KM through Ghagra, Sitapahar & Kaptai Lake hills with under 35% damage.",
  type:"distance_clean",targetKm:10.0,maxDamage:35,reward:9500
 },
 {
  id:"marine_drive_marathon",
  title:"COX'S BAZAR MARINE DRIVE TOUR",
  difficulty:"MEDIUM",
  desc:"Cruise 11.0 KM along Kolatoli, Himchari & Inani Coral Beach with zero traffic fines.",
  type:"no_fine_distance",targetKm:11.0,reward:8000
 },
 {
  id:"night_tunnel_cargo",
  title:"KARNAPHULI TUNNEL NIGHT EXPRESS",
  difficulty:"HARD",
  desc:"Haul port freight 8.0 KM past Patiya & Sangu Bridge with Cargo Stability above 60%.",
  type:"cargo_delivery",targetKm:8.0,minStability:60,reward:7800
 },
 {
  id:"metro_rush_sprint",
  title:"NEW MARKET TO BAHADDARHAT SPRINT",
  difficulty:"MEDIUM",
  desc:"Cross 7.5 KM of Chattogram Metro rush traffic within 240 seconds.",
  type:"timed_distance",targetKm:7.5,timeLimit:240,maxDamage:45,reward:5500
 }
];

const BRANCH_ROUTES=[];

const trafficTypes=[
 "CNG","CNG","CAR","CAR","BUS","CITYBUS","LEGUNA","LEGUNA","BIKE","RICKSHAW","TOMTOM",
 "TRUCK","CONTAINER","PICKUP","MICROBUS","AMBULANCE"
];

const trafficColors=[
 0xf1f5f9,0xcbd5e1,0x475569,0x18181b,
 0x7f1d1d,0x1e3a8a,0xd6c39b,0x0f766e,0x334155
];

/* =========================================================
   SMOOTH WINDING HIGHWAY, TERRAIN ELEVATION & FLYOVER MATH
   ========================================================= */

function getRoadCenterX(z){
 const rawS=Math.max(0,-z);
 if(rawS<=4000){
  if(rawS<95)return 0;
  const pWin=THREE.MathUtils.smoothstep(rawS,95,720)*(1-THREE.MathUtils.smoothstep(rawS,3280,4000));
  return (Math.sin((rawS-95)*0.00145)*28+Math.sin((rawS-95)*0.00068)*16)*pWin;
 }
 const s=rawS-4000;
 if(s<100)return 0;

 const urbanBlend=THREE.MathUtils.smoothstep(s,100,280);
 const urbanCurve=
  Math.sin(s*0.0017)*32+
  Math.sin(s*0.0041+0.7)*14+
  Math.cos(s*0.00085)*22;

 // Tigerpass sweeping S-bend around CRB / Batali Hill (4.8km - 7.0km)
 const tigerBlend=THREE.MathUtils.smoothstep(s,4800,5500)*(1-THREE.MathUtils.smoothstep(s,6600,7300));
 const tigerCurve=Math.sin((s-4800)*0.0036)*26;

 // Kaptai & Rangamati winding mountain S-bends (54km - 94km), then Patiya/Cox's Bazar coastal sweep (96km+)
 const hillBlend=THREE.MathUtils.smoothstep(s,54000,64000)*(1-THREE.MathUtils.smoothstep(s,92000,97000));
 const mountainCurve=
  Math.sin(s*0.0036)*74+
  Math.sin(s*0.0086+1.1)*38+
  Math.cos(s*0.0018)*48+
  Math.sin(s*0.0135)*14;
 const marineBlend=THREE.MathUtils.smoothstep(s,128000,134000);
 const marineCurve=Math.sin((s-128000)*0.0021)*36+Math.cos((s-128000)*0.0009)*24;

 return (urbanCurve*urbanBlend*(1-hillBlend*0.60))+tigerCurve*tigerBlend+mountainCurve*hillBlend+marineCurve*marineBlend;
}

function getRoadTangentAngle(z){
 const eps=1.2;
 const x1=getRoadCenterX(z+eps);
 const x2=getRoadCenterX(z-eps);
 return Math.atan2(x1-x2,2*eps);
}

function getBranchLateralOffset(branch,meters){
 if(!branch||meters<branch.entryM||meters>branch.exitM)return 0;
 const len=Math.max(1,branch.exitM-branch.entryM);
 const t=(meters-branch.entryM)/len;
 const s=Math.sin(t*Math.PI);
 const bell=Math.pow(s,1.35);
 const mainHalfW=getZoneRoadWidth(meters)*0.5;
 const tEntry=THREE.MathUtils.smoothstep((meters-branch.entryM)/90,0,1);
 const tExit=THREE.MathUtils.smoothstep((branch.exitM-meters)/90,0,1);
 const mouthBlend=Math.min(tEntry,tExit);
 const anchorOff=branch.side*(mainHalfW-2.6)*(1-mouthBlend);
 return branch.side*branch.maxOffset*bell+anchorOff;
}

function getBranchElevationOffset(branch,meters){
 if(!branch||meters<branch.entryM||meters>branch.exitM)return 0;
 const t=(meters-branch.entryM)/Math.max(1,branch.exitM-branch.entryM);
 const s=Math.sin(t*Math.PI);
 const hillLift=s*s;
 if(branch.theme==="sitakunda")return hillLift*10.5;
 if(branch.theme==="kaptai_dam")return hillLift*8.5;
 if(branch.theme==="foys")return hillLift*5.5;
 if(branch.theme==="crb")return hillLift*4.2;
 if(branch.theme==="beach")return -hillLift*1.2;
 return 0;
}

function getBranchWorldPos(branch,meters){
 const f=getRoadFrame(meters);
 const lat=getBranchLateralOffset(branch,meters);
 const elev=getBranchElevationOffset(branch,meters);
 return{
  x:f.cx+f.rightX*lat,
  y:f.y+elev,
  z:f.z+f.rightZ*lat
 };
}

function getBranchCenterX(branch,meters){
 return getBranchWorldPos(branch,meters).x;
}

function getBranchTangentAngle(branch,meters){
 const eps=1.2;
 const m1=Math.max(0,meters-eps),m2=meters+eps;
 const p1=getBranchWorldPos(branch,m1);
 const p2=getBranchWorldPos(branch,m2);
 return Math.atan2(p1.x-p2.x,p1.z-p2.z);
}

function projectToBranch(branch,wx,wz,hintM){
 const baseM=THREE.MathUtils.clamp(Number.isFinite(hintM)?hintM:branch.entryM,branch.entryM,branch.exitM);
 let bestM=baseM,bestD2=Infinity;
 const lo=Math.max(branch.entryM,baseM-28),hi=Math.min(branch.exitM,baseM+28);
 for(let m=lo;m<=hi;m+=3){
  const p=getBranchWorldPos(branch,m);
  const dx=wx-p.x,dz=wz-p.z;
  const d2=dx*dx+dz*dz;
  if(d2<bestD2){bestD2=d2;bestM=m;}
 }
 for(let step=1.2;step>=0.2;step*=0.5){
  const a=Math.max(branch.entryM,bestM-step*2),b=Math.min(branch.exitM,bestM+step*2);
  for(let m=a;m<=b;m+=step){
   const p=getBranchWorldPos(branch,m);
   const dx=wx-p.x,dz=wz-p.z;
   const d2=dx*dx+dz*dz;
   if(d2<bestD2){bestD2=d2;bestM=m;}
  }
 }
 const p0=getBranchWorldPos(branch,bestM);
 const ang0=getBranchTangentAngle(branch,bestM);
 const tx=-Math.sin(ang0),tz=-Math.cos(ang0);
 const rawM=bestM+(wx-p0.x)*tx+(wz-p0.z)*tz;
 bestM=THREE.MathUtils.clamp(rawM,branch.entryM,branch.exitM);
 const p=getBranchWorldPos(branch,bestM);
 const ang=getBranchTangentAngle(branch,bestM);
 const rx=Math.cos(ang),rz=-Math.sin(ang);
 const offset=(wx-p.x)*rx+(wz-p.z)*rz;
 return{m:bestM,rawM,roadOffset:offset,angle:ang,pos:p};
}

const _roadFrameCache=new Map();
function getRoadFrame(meters){
 const cached=_roadFrameCache.get(meters);
 if(cached!==undefined)return cached;
 const wz=-meters;
 const cx=getRoadCenterX(wz);
 const angle=getRoadTangentAngle(wz);
 const y=getBaseRoadY(meters);
 const res={
  cx,y,z:wz,angle,
  rightX:Math.cos(angle),
  rightZ:-Math.sin(angle)
 };
 if(_roadFrameCache.size>=512)_roadFrameCache.clear();
 _roadFrameCache.set(meters,res);
 return res;
}

function projectToHighway(wx,wz,hintM){
 const baseM=Math.max(0,Number.isFinite(hintM)?hintM:-wz);
 let bestM=baseM,bestD2=Infinity;
 const lo=Math.max(0,baseM-32),hi=baseM+32;
 for(let m=lo;m<=hi;m+=4){
  const f=getRoadFrame(m);
  const dx=wx-f.cx,dz=wz-f.z;
  const d2=dx*dx+dz*dz;
  if(d2<bestD2){bestD2=d2;bestM=m;}
 }
 for(let step=1.5;step>=0.25;step*=0.5){
  const a=Math.max(0,bestM-step*2),b=bestM+step*2;
  for(let m=a;m<=b;m+=step){
   const f=getRoadFrame(m);
   const dx=wx-f.cx,dz=wz-f.z;
   const d2=dx*dx+dz*dz;
   if(d2<bestD2){bestD2=d2;bestM=m;}
  }
 }
 const f0=getRoadFrame(bestM);
 const tx=-Math.sin(f0.angle),tz=-Math.cos(f0.angle);
 bestM=Math.max(0,bestM+(wx-f0.cx)*tx+(wz-f0.z)*tz);
 const frame=getRoadFrame(bestM);
 const dx=wx-frame.cx,dz=wz-frame.z;
 const offset=dx*frame.rightX+dz*frame.rightZ;
 return{m:bestM,roadOffset:offset,frame};
}

function isClearOfRoadCorridor(worldX,worldZ,minClearance){
 const minM=Math.max(0,-(worldZ+60));
 const maxM=Math.max(0,-(worldZ-60));
 const hasLoops=(maxM>=16100&&minM<=21050&&typeof DRIVABLE_FLYOVER_LOOPS!=="undefined");
 const activeLoops=hasLoops?DRIVABLE_FLYOVER_LOOPS.filter(lp=>maxM>=lp.mStart-20&&minM<=lp.mEnd+20):null;
 const activeFly=(typeof flyovers!=="undefined")?flyovers.filter(fz=>maxM>=fz.startM-25&&minM<=fz.endM+25):null;
 const activeBranches=BRANCH_ROUTES.filter(br=>maxM>=br.entryM-20&&minM<=br.exitM+20);
 const checkExp=(maxM>=7680&&minM<=11120);
 for(let dz=-60;dz<=60;dz+=5){
  const checkZ=worldZ+dz;
  const checkM=Math.max(0,-checkZ);
  const rcx=getRoadCenterX(checkZ);
  const rw=getZoneRoadWidth(checkM)*0.5+minClearance;
  const dx0=worldX-rcx;
  if(dx0*dx0+dz*dz<rw*rw)return false;
  if(checkExp&&checkM>=7680&&checkM<=11120){
   const ef=getRoadFrame(checkM);
   const erw=getZoneRoadWidth(checkM);
   const elat=getExpresswayLateralCenter(checkM,erw);
   const ex=ef.cx+ef.rightX*elat-worldX;
   const ez=ef.z+ef.rightZ*elat-worldZ;
   const er=5.4+minClearance;
   if(ex*ex+ez*ez<er*er)return false;
  }
  if(activeLoops&&activeLoops.length){
   for(let i=0;i<activeLoops.length;i++){
    const lp=activeLoops[i];
    if(checkM>=lp.mStart-20&&checkM<=lp.mEnd+20){
     const lt=THREE.MathUtils.clamp((checkM-lp.mStart)/Math.max(1,lp.mEnd-lp.mStart),0,1);
     const lf=getRoadFrame(checkM);
     const llat=lp.latFn(lt);
     const lx=lf.cx+lf.rightX*llat-worldX;
     const lz=lf.z+lf.rightZ*llat-worldZ;
     const lr=(lp.width*0.5+1.2)+minClearance;
     if(lx*lx+lz*lz<lr*lr)return false;
    }
   }
  }
  if(activeFly&&activeFly.length){
   for(let i=0;i<activeFly.length;i++){
    const fz=activeFly[i];
    if(checkM>=fz.startM-25&&checkM<=fz.endM+25){
     const ff=getRoadFrame(checkM);
     const flyHw=(fz.width||13.4)*0.5+2.0+minClearance;
     const fx=worldX-ff.cx,fzd=worldZ-ff.z;
     if(fx*fx+fzd*fzd<flyHw*flyHw)return false;
    }
   }
  }
  if(activeBranches.length){
   for(let i=0;i<activeBranches.length;i++){
    const br=activeBranches[i];
    if(checkM>=br.entryM-20&&checkM<=br.exitM+20){
     const bf=getRoadFrame(checkM);
     const lat=getBranchLateralOffset(br,checkM);
     const bx=bf.cx+bf.rightX*lat-worldX;
     const bz=bf.z+bf.rightZ*lat-worldZ;
     const tE=THREE.MathUtils.clamp((checkM-br.entryM)/75,0,1);
     const tX=THREE.MathUtils.clamp((br.exitM-checkM)/75,0,1);
     const brHw=5.6+2.4*(1-Math.min(tE,tX))+1.2+minClearance;
     if(bx*bx+bz*bz<brHw*brHw)return false;
    }
   }
  }
 }
 return true;
}

function registerChunkOccupancy(group,worldX,worldZ,radius){
 if(!group||!group.userData)return;
 if(!group.userData._occupied)group.userData._occupied=[];
 group.userData._occupied.push({x:worldX,z:worldZ,r:radius});
}

function isBillboardPlacementSafe(worldX,worldY,worldZ,halfW,boardTopY,angle,chunkGroup=null,isRooftop=false){
 const cosA=Math.cos(angle||0),sinA=Math.sin(angle||0);
 const sampleFracs=[-1.0,-0.5,0.0,0.5,1.0];
 const pts=sampleFracs.map(fr=>({
  x:worldX+cosA*(fr*halfW),
  z:worldZ-sinA*(fr*halfW)
 }));

 // 1. Every corner & center must clear road, expressway, flyovers, loops & branches
 for(const p of pts){
  if(!isClearOfRoadCorridor(p.x,p.z,isRooftop?1.8:2.4))return false;
 }

 const centerM=Math.max(0,-worldZ);

 // 2. Flyover ramps, flared decks & piers (extra lateral buffer so boards never clip parapets)
 if(typeof flyovers!=="undefined"){
  for(const fz of flyovers){
   if(centerM>=fz.startM-50&&centerM<=fz.endM+50){
    const ff=getRoadFrame(centerM);
    const flyHw=(fz.width||13.4)*0.5+6.5;
    for(const p of pts){
     if(Math.hypot(p.x-ff.cx,p.z-ff.z)<flyHw)return false;
    }
   }
  }
 }

 // 3. Elevated Expressway (7680m - 11120m)
 if(centerM>=7640&&centerM<=11160&&typeof getExpresswayLateralCenter==="function"){
  const ef=getRoadFrame(centerM);
  const erw=getZoneRoadWidth(centerM);
  const elat=getExpresswayLateralCenter(centerM,erw);
  const ex=ef.cx+ef.rightX*elat,ez=ef.z+ef.rightZ*elat;
  for(const p of pts){
   if(Math.hypot(p.x-ex,p.z-ez)<11.5)return false;
  }
 }

 // 4. Drivable Flyover Loops (12180m - 17120m)
 if(centerM>=16100&&centerM<=21050&&typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
  for(const lp of DRIVABLE_FLYOVER_LOOPS){
   if(centerM>=lp.mStart-40&&centerM<=lp.mEnd+40){
    const lt=THREE.MathUtils.clamp((centerM-lp.mStart)/Math.max(1,lp.mEnd-lp.mStart),0,1);
    const lf=getRoadFrame(centerM);
    const llat=lp.latFn(lt);
    const lx=lf.cx+lf.rightX*llat,lz=lf.z+lf.rightZ*llat;
    for(const p of pts){
     if(Math.hypot(p.x-lx,p.z-lz)<(lp.width*0.5+6.0))return false;
    }
   }
  }
 }

 // 5. Footover Bridges (36m span + stairs)
 if(typeof FOOTBRIDGE_METERS!=="undefined"){
  for(const fm of FOOTBRIDGE_METERS){
   if(Math.abs(centerM-fm)<44){
    const ff=getRoadFrame(fm);
    for(const p of pts){
     if(Math.hypot(p.x-ff.cx,p.z-ff.z)<24.5)return false;
    }
   }
  }
 }

 // 6. Checkpoints, Toll Plazas, Railway Crossings, Petrol Stations, Rest Areas & Gantries
 const exclLists=[
  [typeof policeCheckpoints!=="undefined"?policeCheckpoints:null,45],
  [typeof tollPlazas!=="undefined"?tollPlazas:null,55],
  [typeof railwayCrossings!=="undefined"?railwayCrossings:null,45],
  [typeof petrolStations!=="undefined"?petrolStations:null,48],
  [typeof highwayRestAreas!=="undefined"?highwayRestAreas:null,50]
 ];
 for(const [arr,rad] of exclLists){
  if(!arr)continue;
  for(const it of arr){
   const im=it.meters??it.m;
   if(im!==undefined&&Math.abs(centerM-im)<rad)return false;
  }
 }
 if(typeof ROUTE_MILEPOST_SIGNS!=="undefined"){
  for(const mp of ROUTE_MILEPOST_SIGNS){
   if(Math.abs(centerM-mp.m)<26)return false;
  }
 }
 if(typeof HIGHWAY_DISTANCE_GANTRIES!=="undefined"){
  for(const hg of HIGHWAY_DISTANCE_GANTRIES){
   if(Math.abs(centerM-hg.m)<28)return false;
  }
 }
 if(typeof CCC_DIGITAL_GANTRIES!=="undefined"){
  for(const cg of CCC_DIGITAL_GANTRIES){
   if(Math.abs(centerM-cg.m)<28)return false;
  }
 }
 if(typeof locations!=="undefined"){
  for(const loc of locations){
   const lm=loc.km*1000;
   if(Math.abs(centerM-lm)<32||Math.abs(centerM-(lm-35))<28)return false;
  }
 }

 // 7. Per-Chunk Occupancy Registry (buildings, bus sheds, trees, other billboards)
 if(!isRooftop&&chunkGroup&&chunkGroup.userData&&chunkGroup.userData._occupied){
  const occ=chunkGroup.userData._occupied;
  for(let i=0;i<occ.length;i++){
   const o=occ[i];
   for(const p of pts){
    if(Math.hypot(p.x-o.x,p.z-o.z)<o.r+1.8)return false;
   }
  }
 }
 return true;
}

/* Natural Hill & Mountain Road Base Elevation (Tigerpass -> Kaptai -> Rangamati) */
function getBaseRoadY(meters){
 if(meters<=4000)return 0;
 const s=Math.max(0,meters-4000);
 // Tigerpass real hill climb & dip
 const tigerpassHill=Math.exp(-Math.pow((s-5500)/1050,2))*15.5+Math.exp(-Math.pow((s-6600)/550,2))*5.5;
 // Hathazari / Raozan gentle foothills
 const foothillBump=THREE.MathUtils.smoothstep(s,45000,54000)*(Math.sin(s*0.0018)*3.8+2.5);

 if(s<=54000)return Math.max(0,tigerpassHill+foothillBump);

 const mDist=s-54000;
 const hillWindow=THREE.MathUtils.smoothstep(s,54000,63000)*(1-THREE.MathUtils.smoothstep(s,91000,97500));
 const baseClimb=Math.min(110,mDist*0.0046)*hillWindow;
 const ridgeWaves=(
  Math.sin(mDist*0.0024)*19.0+
  Math.cos(mDist*0.0056)*9.5+
  Math.sin(mDist*0.0098)*4.0
 )*hillWindow;
 // Chunati rolling forest hills (110km - 120km) & flat sea-level Cox's Bazar Marine Drive (128km+)
 const bandarbanClimb=THREE.MathUtils.smoothstep(s,100500,104800)*(1-THREE.MathUtils.smoothstep(s,106800,110500))*(46.0+Math.sin(s*0.0028)*14.0);
 const chunatiHills=THREE.MathUtils.smoothstep(s,109000,112000)*(1-THREE.MathUtils.smoothstep(s,118000,121000))*(Math.sin(s*0.0025)*7.5+8.5);
 const marineElevate=THREE.MathUtils.smoothstep(s,128000,131000)*1.8;
 return Math.max(0,tigerpassHill+foothillBump+baseClimb+ridgeWaves+bandarbanClimb+chunatiHills+marineElevate);
}

/* TRUE ARC-LENGTH LOOKUP TABLE (0 - 95 KM) */
const ROAD_ARC_STEP=25;
const ROAD_ARC_MAX_Z=152000;
const ROAD_ARC_LUT=(()=>{
 const n=Math.ceil(ROAD_ARC_MAX_Z/ROAD_ARC_STEP)+1;
 const arr=new Float32Array(n);
 let acc=0,prevX=getRoadCenterX(0);
 for(let i=1;i<n;i++){
  const z=-i*ROAD_ARC_STEP;
  const x=getRoadCenterX(z);
  acc+=Math.hypot(x-prevX,ROAD_ARC_STEP);
  arr[i]=acc;
  prevX=x;
 }
 return arr;
})();
function getRoadArcLength(meters){
 const m=Math.max(0,meters);
 const idx=Math.min(ROAD_ARC_LUT.length-2,Math.floor(m/ROAD_ARC_STEP));
 const t=(m-idx*ROAD_ARC_STEP)/ROAD_ARC_STEP;
 return THREE.MathUtils.lerp(ROAD_ARC_LUT[idx],ROAD_ARC_LUT[idx+1],t);
}

/* 4-WHEEL INDEPENDENT GROUND HEIGHT SAMPLER */
function sampleWheelGroundY(wx,wz,refM,onFly,latOff){
 const m=Math.max(0,Number.isFinite(refM)?refM:-wz);
 const expY=(typeof onExpresswayViaduct!=="undefined"&&onExpresswayViaduct)?getExpresswayDeckY(m):0;
 let loopY=0;
 if(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp){
  const lp=ULTRA_ENGINE.activeLoopRamp;
  const lt=THREE.MathUtils.clamp((m-lp.mStart)/Math.max(1,lp.mEnd-lp.mStart),0,1);
  loopY=lp.yFn(lt);
 }
 const base=getBaseRoadY(m)+(onFly?getFlyoverDeckY(m):Math.max(expY,loopY));
 if(onFly||expY>0.05||loopY>0.05)return base;
 let delta=0;
 const area=getArea(m);
 const effOff=Number.isFinite(latOff)?latOff:roadOffset;
 const isWet=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 if(!activeBranch&&!isIntersectionAt(m)&&!isSpecialZoneAt(m)){
  if((area.style==="market"||area.style==="junction")&&Math.abs((m%CONFIG.CHUNK_LENGTH)-36)<0.9){
   delta+=0.075;
  }
  if((area.lowLying||isWet)&&Math.abs((m%190)-95)<1.1&&Math.abs(effOff)>3.8){
   delta-=0.065;
  }
 }
 const rw=activeBranch?5.6:getZoneRoadWidth(m)*0.5;
 if(Math.abs(effOff)>rw-0.5){
  delta-=0.04+Math.sin(m*2.7+effOff*3.1)*0.025;
 }
 if(!activeBranch&&!isIntersectionAt(m)&&!isSpecialZoneAt(m)&&typeof getRoadSurfaceDeltaY==="function"){
  delta+=getRoadSurfaceDeltaY(m,effOff);
 }
 return base+delta;
}

function getRoadBankSlope(meters){
 if(meters<52000||isIntersectionAt(meters)||isSpecialZoneAt(meters)||getFlyoverDeckY(meters)>0.05)return 0;
 const hillBankW=THREE.MathUtils.smoothstep(meters,52000,58000)*(1-THREE.MathUtils.smoothstep(meters,93500,97500));
 const chunatiBankW=THREE.MathUtils.smoothstep(meters,109500,111500)*(1-THREE.MathUtils.smoothstep(meters,119000,121500))*0.55;
 const w=Math.max(hillBankW,chunatiBankW);
 if(w<=0.01)return 0;
 const z=-meters;
 const dAng=getRoadTangentAngle(z-12)-getRoadTangentAngle(z+12);
 // Subtle realistic highway superelevation (up to ~1.1 deg) so vehicles stay planted & never tip
 return THREE.MathUtils.clamp(dAng*0.42,-0.020,0.020)*w;
}

function getRoadSurfaceDeltaY(meters,latOffset){
 if(isIntersectionAt(meters)||isSpecialZoneAt(meters)||getFlyoverDeckY(meters)>0.05)return 0;
 const hw=getZoneRoadWidth(meters)*0.5;
 const clampedLat=THREE.MathUtils.clamp(latOffset,-hw,hw);
 const normLat=clampedLat/Math.max(1,hw);
 const crownH=(meters>=4000)?0.045:0.025;
 const crown=crownH*(1-normLat*normLat);
 const bank=clampedLat*getRoadBankSlope(meters);
 return crown+bank;
}

function getBaseRoadSlope(meters){
 const eps=1.0;
 const m1=Math.max(0,meters-eps);
 const m2=meters+eps;
 return Math.atan2(getBaseRoadY(m2)-getBaseRoadY(m1),Math.max(eps,m2-m1));
}

function getZoneRoadWidth(meters){
 const loc=getArea(meters);
 return loc&&loc.roadW?loc.roadW:CONFIG.ROAD_WIDTH;
}

function getFlyoverZone(meters){
 for(const f of flyovers){
  if(meters>=f.startM&&meters<=f.endM)return f;
 }
 return null;
}

function smoothRampT(x){
 const t=THREE.MathUtils.clamp(x,0,1);
 return t*t*t*(t*(t*6-15)+10);
}

function getFlyoverWidth(meters){
 const f=getFlyoverZone(meters);
 return (f&&f.width)?f.width:CONFIG.FLYOVER_WIDTH;
}

function getFlyoverDeckY(meters){
 const f=getFlyoverZone(meters);
 if(!f)return 0;
 const ramp=Math.min(CONFIG.FLYOVER_RAMP_LEN,(f.endM-f.startM)*0.45);
 const h=f.height||CONFIG.FLYOVER_HEIGHT;
 if(meters<f.startM+ramp){
  return h*smoothRampT((meters-f.startM)/ramp);
 }
 if(meters>f.endM-ramp){
  return h*smoothRampT((f.endM-meters)/ramp);
 }
 return h;
}

function getExpresswayDeckY(meters){
 if(meters<7700||meters>11100)return 0;
 const rampLen=140;
 const expH=9.6;
 if(meters<7700+rampLen)return expH*smoothRampT((meters-7700)/rampLen);
 if(meters>11100-rampLen)return expH*smoothRampT((11100-meters)/rampLen);
 return expH;
}
function getExpresswayLateralCenter(meters,rw){
 const baseLat=-(rw*0.5+11.5);
 const entryLat=-(rw*0.5-1.2);
 const rampLen=140;
 if(meters<7700+rampLen){
  return THREE.MathUtils.lerp(entryLat,baseLat,smoothRampT((meters-7700)/rampLen));
 }
 if(meters>11100-rampLen){
  return THREE.MathUtils.lerp(entryLat,baseLat,smoothRampT((11100-meters)/rampLen));
 }
 return baseLat;
}

function getExpresswaySlope(meters){
 const eps=0.6;
 const m1=Math.max(0,meters-eps);
 const m2=meters+eps;
 const y1=getBaseRoadY(m1)+getExpresswayDeckY(m1);
 const y2=getBaseRoadY(m2)+getExpresswayDeckY(m2);
 return Math.atan2(y2-y1,Math.max(eps,m2-m1));
}

function getLoopRampSlope(lp,meters){
 if(!lp)return getBaseRoadSlope(meters);
 const eps=0.6;
 const span=Math.max(1,lp.mEnd-lp.mStart);
 const m1=Math.max(0,meters-eps),m2=meters+eps;
 const t1=THREE.MathUtils.clamp((m1-lp.mStart)/span,0,1);
 const t2=THREE.MathUtils.clamp((m2-lp.mStart)/span,0,1);
 const y1=getBaseRoadY(m1)+lp.yFn(t1);
 const y2=getBaseRoadY(m2)+lp.yFn(t2);
 return Math.atan2(y2-y1,Math.max(eps,m2-m1));
}

function getLoopTangentAngle(lp,meters){
 const f1=getRoadFrame(Math.max(0,meters-1.0));
 const f2=getRoadFrame(meters+1.0);
 const span=Math.max(1,lp.mEnd-lp.mStart);
 const t1=THREE.MathUtils.clamp((meters-1.0-lp.mStart)/span,0,1);
 const t2=THREE.MathUtils.clamp((meters+1.0-lp.mStart)/span,0,1);
 const lat1=lp.latFn(t1),lat2=lp.latFn(t2);
 const x1=f1.cx+f1.rightX*lat1,z1=f1.z+f1.rightZ*lat1;
 const x2=f2.cx+f2.rightX*lat2,z2=f2.z+f2.rightZ*lat2;
 return Math.atan2(-(x2-x1),-(z2-z1));
}

function getFlyoverSlope(meters){
 const eps=0.6;
 const y1=getBaseRoadY(Math.max(0,meters-eps))+getFlyoverDeckY(Math.max(0,meters-eps));
 const y2=getBaseRoadY(meters+eps)+getFlyoverDeckY(meters+eps);
 const denom=Math.max(eps,(meters+eps)-Math.max(0,meters-eps));
 return Math.atan2(y2-y1,denom);
}

function isInKarnaphuliTunnel(meters){
 return meters>=102500&&meters<=102950;
}

function isBlockedRoadFeatureAt(meters){
 if(meters>=102480&&meters<=102970)return true;
 for(const cp of policeCheckpoints){
  if(Math.abs(meters-cp.meters)<54)return true;
 }
 for(const tp of tollPlazas){
  if(Math.abs(meters-tp.meters)<64)return true;
 }
 for(const cz of constructionZones){
  if(meters>=cz.startM-25&&meters<=cz.endM+25)return true;
 }
 return false;
}

function isSpecialZoneAt(meters){
 if(meters>=102480&&meters<=102970)return true;
 const flyDeck=getFlyoverDeckY(meters);
 if(flyDeck>0.05&&flyDeck<3.6)return true;
 for(const cp of policeCheckpoints){
  if(Math.abs(meters-cp.meters)<54)return true;
 }
 for(const tp of tollPlazas){
  if(Math.abs(meters-tp.meters)<64)return true;
 }
 for(const cz of constructionZones){
  if(meters>=cz.startM-25&&meters<=cz.endM+25)return true;
 }
 return false;
}

const JUNCTION_METERS=[
 5500,7200,9500,11200,12800,14500,16500,18500,20800,25000,35000
];

function isIntersectionAt(meters){
 return false;
}

/* =========================================================
   STATE VARIABLES (GLOBAL & TDZ-SAFE BEFORE loadSave())
   ========================================================= */

let gpsDestinationIndex=-1;
let gpsHudAccumulator=0;
let activeGpsRoute=null;

let selectedCharacter=0;
let selectedVehicle=0;
let activeMissionIndex=0;
let completedMissions=[];
let ownedVehicles=new Set([0,2,4,5,10]);
const VEHICLE_PRICES=[0,8500,0,6500,0,0,4200,12000,7500,9800,0,14500,11000,16000,13500,5500,8200,18500];
let coins=2500;
let totalCollisions=0;
let totalFines=0;
let totalTollsPaid=0;

let vehicleTunes=vehicles.map(v=>({turbo:0,tires:0,brakes:0,nitroTank:0,paintHex:v.color,neonHex:0,rimStyle:"chrome"}));
let underglowLight=null;
let autoResScaling=false;
let activeBranch=null;
let branchSteerPrompted=null;
let carDirt=0;
let manualWiper=false;
let wipersOn=false;
let minimapRotate=false;
let cargoStability=100;
let triggeredRangamatiEnd=false;
let unlockedAchievements=new Set();
let bestRunTimes={};
let echallanActive=false;
let driveMode="street";
let steerAssist="touch";
let steerControlType="wheel";
let cruiseSpeed=null;
let absEnabled=true;
let tcsEnabled=true;
let escEnabled=true;
let transmissionMode="auto";
let manualGear=1;
let steerSensitivitySetting=1.0;
let pedalSensitivitySetting=1.0;
let cameraDistanceSetting=1.0;
let cameraSensitivitySetting=1.0;
let controlScaleSetting=1.0;
let touchAccel=false;
let touchBrake=false;
let keyAccel=false;
let keyBrake=false;
let keyHandbrake=false;
let toggleHandbrake=false;
let visualSteerWheelDeg=0;
let componentHealth={engine:100,tires:100,suspension:100,brakes:100};
let animationLoopStarted=false;
let animationFrameId=null;
let engineShutdown=false;
let rendererReady=false;
let webglContextLost=false;
let bootInProgress=false;
let bootCompleted=false;
let glbLoadSessionId=0;
let userLoadedCustomGlb=false;
let dipperTimer=null;
let dipperSavedState=null;
let autoSaveBadgeTimer=null;

let running=false;
let paused=false;
let initialized=false;
let photoMode=false;
let photoAngleOffset=0;
let photoZoomDist=9.5;

let speed=0;
let roadOffset=-6.8;
let worldX=-6.8;
let worldZ=0;
let carHeading=0;
let lateralVel=0;
let engineStallTimer=0;
let tirePunctured=false;
let driverFatigue=0;
let lastTeaBreakTime=0;
let puncturePullDir=1;
let cockpitDrops=[];
let playerVehicleDims={halfW:1.07,halfL:2.38};
let playerY=0;
let onFlyover=false;
let velocityX=0;
let distance=0;
let totalDistance=0;
let autoGear=1;
let engineRPM=750;
let engineTemp=82;
let brakeTemp=35;
let tireWear=0;
 tirePunctured=false;
let suspCompression=0;
let suspVelocity=0;
let shiftCooldown=0;
let lastSpeedBumpTime=0;
let fuelOutPromptShown=false;
let trafficDensity="medium";
let lightningAlpha=0;
let nextLightningTime=8;
let busStopTimers=new WeakMap();
const QUALITY_DPR_SCALES={low:1.00,medium:1.15,high:1.35,ultra:1.65};
let perfState={frames:0,accumMs:0,tier:0,cooldown:0,lastFps:60,avgFps:60,frameTimeMs:16.7,maxFrameTimeMs:16.7,spikeCount:0};
let steering=0;
let touchSteering=0;
let throttleInput=0;
let brakeInput=0;
let carYawOffset=0;
let lateralSlip=0;
let bodyRoll=0;
let smoothSurfaceGrip=1.0;
let handbrakeSlip=0;
let smoothLongG=0;
let prevPlayerGroundY=0;
const pressedDriveKeys=new Set();
let gyroSteer=0;
let smoothSteer=0;
let accelerator=false;
let braking=false;
let handbrake=false;
let parked=false;
let gear="D";

let nitro=100;
let nitroActive=false;

let headlights=false;
let highBeam=false;
let turnSignal=0; // -1 = left, 0 = off, 1 = right
let turnSignalCancelDist=0;
let hazard=false;
let musicEnabled=false;
let sfxVolume=0.85;
let bgmVolume=0.30;
let AUDIO_MIXER={
 master:1.0,
 engine:1.0,
 vehicle:1.0,
 environment:0.9,
 traffic:0.9,
 weather:0.95,
 radio:0.65,
 ui:0.85,
 muted:false
};
let radioWasPlayingBeforePause=false;
let lastRefuelWasEmpty=false;
let cameraMode=2;

let weather="clear";
let weatherMode="manual";
let weatherCycleClock=0;
let lastBusBoardTime=0;
let timeOfDay="day";
let timeMode="manual";
let autoCycleClock=0.25;
let graphicsQuality="high";

let fuel=100;
let damage=0;
let policeHeat=0;
let lastLocation=-1;
let lastTime=0;
let saveAccumulator=0;
let lastCollision=0;
let lastOvertakeRewardTime=0;
let blinkState=false;
let lastBlinkState=false;
let cameraShake=0;
let suspensionPhase=0;

let triggeredCheckpoints=new Set();
let triggeredTolls=new Set();
let triggeredSpeedTraps=new Set();
let dynamicTollBars=[];
let policeCarLights=[];
let animatedPedestrians=[];
let trafficSignals=[];
let windSwayObjects=[];
let radioPlaying=false;
let lastRickshawBellTime=0;
const sharedTextures=new Set();
let billboardTextureCache=[];

let missionState={
 initialized:false,
 startDist:0,
 forwardDist:0,
 elapsed:0,
 crashes:0,
 fines:0,
 speedSamples:0,
 speedSum:0,
 flyoverDist:0,
 railwayWaited:false,
 railwayCrossed:false,
 railwayTarget:null,
 finished:false
};

let traffic=[];
let chunks=new Map();
let particles=[];
let ambientCritters=[];
let lastRadioNewsTime=0;
let lastFerryHornTime=0;
let rainPoints=null;
let toastTimer=null;
let steeringPointer=null;
let customCarModel=null;
let customCarDims=null;
const customGlbProtectedGeos=new Set();
const customGlbProtectedMats=new Set();
const customGlbProtectedTexs=new Set();
let glbLoadStatus="Default .GLB ready (or pick from device)";
let triggeredRedLights=new Set();
let lastHelperCallTime=0;
let lastSplashSfxTime=0;
let headlightCones=[];
let headlightBulbs=[];
let headlightGlows=[];
let brakeGlows=[];
let visualDamageParts=[];
let windLeafParticles=[];
let streetLightPools=[];
let streetLightAnchors=[];
let streetLightFactor=0;
let lastAutoPhase="day";
let lastIBLKey="";
let rainSplashDrops=[];
let waterlogZones=[];

/* =========================================================
   TUNED VEHICLE STATS HELPER
   ========================================================= */

const VEHICLE_DYNAMICS_BY_TYPE={
 glb:{dragCoeff:0.00050,rollRes:0.42,engineBrake:0.82,cogHeight:0.78,latStiff:1.08,steerSpeedScale:1.00},
 car:{dragCoeff:0.00044,rollRes:0.38,engineBrake:0.88,cogHeight:0.68,latStiff:1.12,steerSpeedScale:1.04},
 sedan:{dragCoeff:0.00054,rollRes:0.42,engineBrake:0.80,cogHeight:0.82,latStiff:1.02,steerSpeedScale:0.96},
 suv:{dragCoeff:0.00072,rollRes:0.48,engineBrake:0.78,cogHeight:1.14,latStiff:0.94,steerSpeedScale:0.88},
 truck:{dragCoeff:0.00084,rollRes:0.52,engineBrake:0.74,cogHeight:1.18,latStiff:0.88,steerSpeedScale:0.82},
 cng:{dragCoeff:0.00088,rollRes:0.46,engineBrake:0.92,cogHeight:0.96,latStiff:0.86,steerSpeedScale:1.06},
 leguna:{dragCoeff:0.00086,rollRes:0.50,engineBrake:0.78,cogHeight:1.12,latStiff:0.86,steerSpeedScale:0.88},
 coach:{dragCoeff:0.00105,rollRes:0.58,engineBrake:0.65,cogHeight:1.38,latStiff:0.78,steerSpeedScale:0.68},
 microbus:{dragCoeff:0.00076,rollRes:0.48,engineBrake:0.78,cogHeight:1.10,latStiff:0.94,steerSpeedScale:0.88},
 bike:{dragCoeff:0.00062,rollRes:0.34,engineBrake:1.05,cogHeight:0.72,latStiff:1.16,steerSpeedScale:1.12},
 ebike_rick:{dragCoeff:0.00095,rollRes:0.45,engineBrake:0.95,cogHeight:0.98,latStiff:0.84,steerSpeedScale:0.98},
 covered_van:{dragCoeff:0.00112,rollRes:0.60,engineBrake:0.64,cogHeight:1.40,latStiff:0.76,steerSpeedScale:0.66},
 minibus:{dragCoeff:0.00096,rollRes:0.55,engineBrake:0.70,cogHeight:1.28,latStiff:0.82,steerSpeedScale:0.74},
 police_car:{dragCoeff:0.00048,rollRes:0.40,engineBrake:0.88,cogHeight:0.76,latStiff:1.12,steerSpeedScale:1.02},
 ambulance:{dragCoeff:0.00078,rollRes:0.50,engineBrake:0.76,cogHeight:1.16,latStiff:0.92,steerSpeedScale:0.86},
 chander_gari:{dragCoeff:0.00086,rollRes:0.50,engineBrake:0.82,cogHeight:1.15,latStiff:0.92,steerSpeedScale:0.90},
 vip_van:{dragCoeff:0.00078,rollRes:0.48,engineBrake:0.78,cogHeight:1.12,latStiff:0.92,steerSpeedScale:0.86},
 double_decker:{dragCoeff:0.00120,rollRes:0.64,engineBrake:0.60,cogHeight:1.52,latStiff:0.72,steerSpeedScale:0.62}
};

function getTunedVehicleStats(){
 const base=vehicles[selectedVehicle];
 const tune=vehicleTunes[selectedVehicle]||{turbo:0,tires:0,brakes:0,nitroTank:0,paintHex:base.color};
 const mode=DRIVE_MODES[driveMode]||DRIVE_MODES.street;
 const dyn=VEHICLE_DYNAMICS_BY_TYPE[base.type]||VEHICLE_DYNAMICS_BY_TYPE.sedan;

 return{
  ...base,
  paintHex:tune.paintHex??base.color,
  max:(base.max+tune.turbo*14)*mode.topMult,
  accel:(base.accel+tune.turbo*3.5)*mode.accelMult,
  brake:base.brake*(1+tune.brakes*0.15),
  handling:base.handling*(1+tune.tires*0.09)*mode.steerMult,
  tireGripBonus:1+tune.tires*0.07,
  nitroCap:100+tune.nitroTank*25,
  nitroDrain:Math.max(16,32-tune.nitroTank*4),
  driftSlide:mode.driftSlide,
  rideHeight:mode.rideHeight,
  dragCoeff:dyn.dragCoeff,
  rollRes:dyn.rollRes,
  engineBrake:dyn.engineBrake,
  cogHeight:dyn.cogHeight,
  latStiff:dyn.latStiff,
  steerSpeedScale:dyn.steerSpeedScale
 };
}

/* =========================================================
   AVATAR HELPER WITH GRACEFUL FALLBACK
   ========================================================= */

function renderAvatar(container,charObj){
 if(!container||!charObj)return;
 const initial=charObj.name.charAt(0).toUpperCase();
 container.innerHTML="";
 const img=document.createElement("img");
 img.alt=charObj.name;
 img.src=charObj.img;
 img.onerror=()=>{
  container.innerHTML=initial;
 };
 container.appendChild(img);
}

/* =========================================================
   SAVE SYSTEM
   ========================================================= */

function clampInt(v,min,max){
 const n=Number(v);
 return Number.isFinite(n)?
 Math.max(min,Math.min(max,Math.floor(n))):min;
}
function finiteOr(v,fallback){
 const n=Number(v);
 return Number.isFinite(n)?n:fallback;
}


let _saveRecoveredFromBackup=false;
let _lastSaveErrToastMs=0;
function spendCoins(amount){
 if(!Number.isFinite(amount)||amount<=0)return false;
 const cost=Math.round(amount);
 if(!Number.isFinite(coins)||coins<cost)return false;
 coins=Math.max(0,Math.round(coins-cost));
 return true;
}
function awardCoins(amount){
 if(!Number.isFinite(amount)||amount<=0)return 0;
 const gain=Math.round(amount);
 if(!Number.isFinite(coins))coins=0;
 coins=Math.max(0,Math.round(coins+gain));
 return gain;
}

function loadSave(){
 let d=null;
 try{
  let raw=null;
  try{raw=localStorage.getItem(CONFIG.SAVE_KEY);}catch(storageError){
   console.warn("Primary save access failed",storageError);
  }
  if(raw){
   try{d=JSON.parse(raw);}catch(parseError){
    console.warn("Primary save is invalid; checking backup",parseError);
   }
  }
  if(!d){
   try{
    const backupRaw=localStorage.getItem(CONFIG.BACKUP_SAVE_KEY);
    if(backupRaw){
     d=JSON.parse(backupRaw);
     if(d&&typeof d==="object"&&!Array.isArray(d)&&raw){
      _saveRecoveredFromBackup=true;
     }
    }
   }catch(backupError){
    console.warn("Backup save is unavailable or invalid",backupError);
   }
  }
  if(!d||typeof d!=="object"||Array.isArray(d))return;

  selectedCharacter=clampInt(d.character,0,characters.length-1);
  selectedVehicle=clampInt(d.vehicle,0,vehicles.length-1);
  activeMissionIndex=clampInt(d.activeMission,0,missions.length-1);
  distance=Math.max(0,finiteOr(d.distance,0));
  totalDistance=Math.max(0,finiteOr(d.totalDistance,0));
  coins=Math.max(0,Math.round(finiteOr(d.coins,2500)));
  totalCollisions=Math.max(0,Math.floor(finiteOr(d.totalCollisions,0)));
  totalFines=Math.max(0,Math.floor(finiteOr(d.totalFines,0)));
  totalTollsPaid=Math.max(0,Math.round(finiteOr(d.totalTollsPaid,0)));

  if(Array.isArray(d.vehicleTunes)){
   vehicleTunes=vehicles.map((v,idx)=>{
    const t=d.vehicleTunes[idx];
    return{
     turbo:clampInt(t?.turbo,0,3),
     tires:clampInt(t?.tires,0,3),
     brakes:clampInt(t?.brakes,0,3),
     nitroTank:clampInt(t?.nitroTank,0,3),
     paintHex:Number.isFinite(t?.paintHex)?t.paintHex:v.color,
     neonHex:Number.isFinite(t?.neonHex)?t.neonHex:0,
     rimStyle:["chrome","black","gold"].includes(t?.rimStyle)?t.rimStyle:"chrome"
    };
   });
  }
  if(typeof d.absEnabled==="boolean")absEnabled=d.absEnabled;
  if(typeof d.tcsEnabled==="boolean")tcsEnabled=d.tcsEnabled;
  if(typeof d.escEnabled==="boolean")escEnabled=d.escEnabled;
  if(d.transmissionMode==="manual"||d.transmissionMode==="auto")transmissionMode=d.transmissionMode;
  if(typeof d.steerSensitivitySetting==="number")steerSensitivitySetting=THREE.MathUtils.clamp(d.steerSensitivitySetting,0.6,1.5);
  if(typeof d.pedalSensitivitySetting==="number")pedalSensitivitySetting=THREE.MathUtils.clamp(d.pedalSensitivitySetting,0.7,1.4);
  if(typeof d.cameraDistanceSetting==="number")cameraDistanceSetting=THREE.MathUtils.clamp(d.cameraDistanceSetting,0.8,1.3);
  if(typeof d.cameraSensitivitySetting==="number")cameraSensitivitySetting=THREE.MathUtils.clamp(d.cameraSensitivitySetting,0.6,1.4);
  if(typeof d.controlScaleSetting==="number"){
   controlScaleSetting=THREE.MathUtils.clamp(d.controlScaleSetting,0.8,1.25);
   document.documentElement.style.setProperty("--ctrl-scale",String(controlScaleSetting));
  }
  if(d.componentHealth&&typeof d.componentHealth==="object"){
   componentHealth={
    engine:THREE.MathUtils.clamp(finiteOr(d.componentHealth.engine,100),0,100),
    tires:THREE.MathUtils.clamp(finiteOr(d.componentHealth.tires,100),0,100),
    suspension:THREE.MathUtils.clamp(finiteOr(d.componentHealth.suspension,100),0,100),
    brakes:THREE.MathUtils.clamp(finiteOr(d.componentHealth.brakes,100),0,100)
   };
  }
  if(typeof d.autoResScaling==="boolean")autoResScaling=d.autoResScaling;
  if(typeof d.carDirt==="number")carDirt=THREE.MathUtils.clamp(d.carDirt,0,100);
  if(typeof d.minimapRotate==="boolean")minimapRotate=d.minimapRotate;
  if(Array.isArray(d.unlockedAchievements))unlockedAchievements=new Set(d.unlockedAchievements);
  if(Array.isArray(d.discoveredZones)){
   discoveredZones.clear();
   d.discoveredZones.forEach(z=>{if(typeof z==="string")discoveredZones.add(z);});
   if(discoveredZones.has("rangamati")&&!discoveredZones.has("ghagra_sitapahar")){
    const savedDist=Number.isFinite(Number(d.distance))?Number(d.distance):0;
    const savedTotal=Number.isFinite(Number(d.totalDistance))?Number(d.totalDistance):0;
    if(savedDist>=68000&&savedDist<78000&&savedTotal<78000){
     discoveredZones.delete("rangamati");
     discoveredZones.add("ghagra_sitapahar");
    }else if(savedDist>=68000||savedTotal>=68000){
     discoveredZones.add("ghagra_sitapahar");
    }
   }
  }
  if(typeof d.fogLightsOn==="boolean")fogLightsOn=d.fogLightsOn;
  if(d.bestRunTimes&&typeof d.bestRunTimes==="object")bestRunTimes=d.bestRunTimes;
  if(DRIVE_MODES[d.driveMode])driveMode=d.driveMode;
  if(["touch","tilt"].includes(d.steerAssist))steerAssist=d.steerAssist;
  if(["wheel","buttons"].includes(d.steerControlType))steerControlType=d.steerControlType;
  if(Array.isArray(d.ownedVehicles)){
   ownedVehicles=new Set([0,2,4,5,10,...d.ownedVehicles.map(x=>clampInt(x,0,vehicles.length-1))]);
  }
  if(!ownedVehicles.has(selectedVehicle))selectedVehicle=0;
  if(Array.isArray(d.completedMissions)){
   completedMissions=[...new Set(d.completedMissions.filter(id=>typeof id==="string"))];
  }
  const validWeathers=["clear","cloudy","overcast","rain","heavy_rain","thunderstorm","kalboishakhi","fog"];
  weatherMode=(d.weatherMode==="auto"||d.weather==="auto")?"auto":"manual";
  weather=validWeathers.includes(d.weather)?d.weather:"clear";
  if(["low","medium","high"].includes(d.trafficDensity))trafficDensity=d.trafficDensity;
  worldZ=Number.isFinite(d.worldZ)?d.worldZ:-distance;
  if(Number.isFinite(d.worldX))worldX=d.worldX;
  else worldX=getRoadCenterX(worldZ)+roadOffset*Math.cos(getRoadTangentAngle(worldZ));
  if(Number.isFinite(d.carHeading))carHeading=d.carHeading;
  else carHeading=getRoadTangentAngle(worldZ);
  if(Number.isFinite(d.policeHeat))policeHeat=THREE.MathUtils.clamp(d.policeHeat,0,100);
  if(["P","R","N","D"].includes(d.gear))gear=d.gear;
  if(Number.isFinite(d.tireWear))tireWear=THREE.MathUtils.clamp(d.tireWear,0,100);
  if(Number.isFinite(d.autoCycleClock))autoCycleClock=d.autoCycleClock%1;
  timeOfDay=["day","evening","night"].includes(d.time)?d.time:"day";
  timeMode=(d.timeMode==="auto"||d.time==="auto")?"auto":"manual";
  graphicsQuality=["low","medium","high","ultra"].includes(d.quality)?d.quality:"ultra";
  fuel=THREE.MathUtils.clamp(finiteOr(d.fuel,100),0,100);
  damage=THREE.MathUtils.clamp(finiteOr(d.damage,0),0,100);
  cameraMode=clampInt(d.camera,0,3);
  /* auto-music disabled on startup */
  if(typeof d.sfxVolume==="number")sfxVolume=THREE.MathUtils.clamp(d.sfxVolume,0,1);
  if(typeof d.bgmVolume==="number")bgmVolume=THREE.MathUtils.clamp(d.bgmVolume,0,1);
  if(d.audioMixer&&typeof d.audioMixer==="object"){
   for(const k of ["master","engine","vehicle","environment","traffic","weather","radio","ui"]){
    if(typeof d.audioMixer[k]==="number")AUDIO_MIXER[k]=THREE.MathUtils.clamp(d.audioMixer[k],0,1);
   }
   if(typeof d.audioMixer.muted==="boolean")AUDIO_MIXER.muted=d.audioMixer.muted;
   if(typeof applyAudioMixer==="function")applyAudioMixer();
  }
  if(Number.isInteger(d.gpsDestinationIndex)&&d.gpsDestinationIndex>=0&&d.gpsDestinationIndex<locations.length+BRANCH_ROUTES.length){
   gpsDestinationIndex=d.gpsDestinationIndex;
  }else{
   gpsDestinationIndex=-1;
  }
  if(Array.isArray(d.triggeredCheckpoints))triggeredCheckpoints=new Set(d.triggeredCheckpoints);
  if(Array.isArray(d.triggeredTolls))triggeredTolls=new Set(d.triggeredTolls);
  if(Array.isArray(d.triggeredSpeedTraps))triggeredSpeedTraps=new Set(d.triggeredSpeedTraps);
  if(typeof d.triggeredRangamatiEnd==="boolean")triggeredRangamatiEnd=d.triggeredRangamatiEnd;
  if(typeof d.activeLiveryId==="string"&&typeof activeLiveryId!=="undefined")activeLiveryId=d.activeLiveryId;
  if(typeof d.activeHeadlightKelvin==="string"&&typeof activeHeadlightKelvin!=="undefined")activeHeadlightKelvin=d.activeHeadlightKelvin;
  if(typeof d.personalTopSpeedKmh==="number"&&typeof personalTopSpeedKmh!=="undefined")personalTopSpeedKmh=Math.max(0,Math.round(d.personalTopSpeedKmh));
  if(typeof d.tripAMeters==="number"&&typeof tripAMeters!=="undefined")tripAMeters=Math.max(0,d.tripAMeters);
  if(Number.isFinite(d.manualGear))manualGear=clampInt(d.manualGear,1,6);
  if(Number.isFinite(d.roadOffset))roadOffset=THREE.MathUtils.clamp(d.roadOffset,-32,32);
  if(typeof d.activeBranchId==="string"&&typeof BRANCH_ROUTES!=="undefined"){
   const brFound=BRANCH_ROUTES.find(b=>b.id===d.activeBranchId);
   if(brFound&&distance>=brFound.entryM-10&&distance<=brFound.exitM+10)activeBranch=brFound;
  }
  if(d.onFlyover===true&&!activeBranch&&getFlyoverDeckY(distance)>0.05)onFlyover=true;
  if(d.onExpresswayViaduct===true&&!activeBranch&&!onFlyover&&getExpresswayDeckY(distance)>0.05)onExpresswayViaduct=true;
  if(typeof d.activeLoopRampId==="string"&&!activeBranch&&!onFlyover&&!onExpresswayViaduct&&typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"&&typeof ULTRA_ENGINE!=="undefined"){
   const lpFound=DRIVABLE_FLYOVER_LOOPS.find(l=>l.id===d.activeLoopRampId);
   if(lpFound&&distance>=lpFound.mStart-4&&distance<=lpFound.mEnd+4){
    ULTRA_ENGINE.activeLoopRamp=lpFound;
    const lt=THREE.MathUtils.clamp((distance-lpFound.mStart)/Math.max(1,lpFound.mEnd-lpFound.mStart),0,1);
    ULTRA_ENGINE.loopDeckY=lpFound.yFn(lt);
   }
  }
  if(d.careerProfile&&typeof d.careerProfile==="object"&&typeof careerProfile!=="undefined"){
   for(const ck of ["xp","cleanKmDriven","hillHornsAwarded","vipYields","schoolZonesCleared","stalledHazardsPassed"]){
    if(Number.isFinite(d.careerProfile[ck]))careerProfile[ck]=Math.max(0,d.careerProfile[ck]);
   }
  }
  if(d.missionSnapshot&&typeof d.missionSnapshot==="object"&&activeMissionIndex>0&&d.missionSnapshot.index===activeMissionIndex&&!d.missionSnapshot.finished){
   missionState.initialized=true;
   missionState.forwardDist=Math.max(0,finiteOr(d.missionSnapshot.forwardDist,0));
   missionState.elapsed=Math.max(0,finiteOr(d.missionSnapshot.elapsed,0));
   missionState.crashes=Math.max(0,Math.floor(finiteOr(d.missionSnapshot.crashes,0)));
   missionState.fines=Math.max(0,Math.floor(finiteOr(d.missionSnapshot.fines,0)));
   missionState.flyoverDist=Math.max(0,finiteOr(d.missionSnapshot.flyoverDist,0));
   missionState.speedSamples=Math.max(0,Math.floor(finiteOr(d.missionSnapshot.speedSamples,0)));
   missionState.speedSum=Math.max(0,finiteOr(d.missionSnapshot.speedSum,0));
   missionState.finished=false;
   if(Number.isFinite(d.missionSnapshot.cargoStability))cargoStability=THREE.MathUtils.clamp(d.missionSnapshot.cargoStability,0,100);
  }
 }catch(e){
  console.warn("Save loading failed; defaults retained",e);
 }
}

function saveGame(){
 try{
  if(!Number.isFinite(distance)||!Number.isFinite(coins)||!Number.isFinite(fuel)||!Number.isFinite(damage))return;
  const payload=JSON.stringify({
   version:18,
   absEnabled,
   tcsEnabled,
   escEnabled,
   transmissionMode,
   steerSensitivitySetting,
   pedalSensitivitySetting,
   cameraDistanceSetting,
   cameraSensitivitySetting,
   controlScaleSetting,
   componentHealth,
   character:selectedCharacter,
   vehicle:selectedVehicle,
   activeMission:activeMissionIndex,
   completedMissions,
   ownedVehicles:Array.from(ownedVehicles),
   vehicleTunes,
   driveMode,
   steerAssist,
   steerControlType,
   coins,
   totalCollisions,
   totalFines,
   totalTollsPaid,
   distance,
   totalDistance,
   weather,
   weatherMode,
   trafficDensity,
   worldX,
   worldZ,
   carHeading,
   policeHeat,
   gear,
   tireWear,
   autoCycleClock,
   time:timeOfDay,
   timeMode,
   quality:graphicsQuality,
   fuel,
   damage,
   camera:cameraMode,
   music:musicEnabled,
   sfxVolume,
   bgmVolume,
   audioMixer:AUDIO_MIXER,
   gpsDestinationIndex:typeof gpsDestinationIndex==="number"?gpsDestinationIndex:-1,
   autoResScaling,
   carDirt,
   minimapRotate,
   unlockedAchievements:Array.from(unlockedAchievements),
   discoveredZones:Array.from(discoveredZones),
   fogLightsOn,
   bestRunTimes,
   triggeredCheckpoints:Array.from(triggeredCheckpoints),
   triggeredTolls:Array.from(triggeredTolls),
   triggeredSpeedTraps:Array.from(triggeredSpeedTraps),
   triggeredRangamatiEnd:Boolean(triggeredRangamatiEnd),
   activeLiveryId:typeof activeLiveryId==="string"?activeLiveryId:"none",
   activeHeadlightKelvin:typeof activeHeadlightKelvin==="string"?activeHeadlightKelvin:"xenon",
   personalTopSpeedKmh:typeof personalTopSpeedKmh==="number"?Math.max(0,Math.round(personalTopSpeedKmh)):0,
   tripAMeters:typeof tripAMeters==="number"?Math.max(0,tripAMeters):0,
   manualGear:clampInt(manualGear,1,6),
   roadOffset:Number.isFinite(roadOffset)?roadOffset:-6.8,
   activeBranchId:activeBranch?activeBranch.id:null,
   onFlyover:Boolean(onFlyover),
   onExpresswayViaduct:Boolean(typeof onExpresswayViaduct!=="undefined"&&onExpresswayViaduct),
   activeLoopRampId:(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)?ULTRA_ENGINE.activeLoopRamp.id:null,
   careerProfile:typeof careerProfile!=="undefined"?{
    xp:Math.max(0,finiteOr(careerProfile.xp,0)),
    cleanKmDriven:Math.max(0,finiteOr(careerProfile.cleanKmDriven,0)),
    hillHornsAwarded:Math.max(0,Math.floor(finiteOr(careerProfile.hillHornsAwarded,0))),
    vipYields:Math.max(0,Math.floor(finiteOr(careerProfile.vipYields,0))),
    schoolZonesCleared:Math.max(0,Math.floor(finiteOr(careerProfile.schoolZonesCleared,0))),
    stalledHazardsPassed:Math.max(0,Math.floor(finiteOr(careerProfile.stalledHazardsPassed,0)))
   }:undefined,
   missionSnapshot:activeMissionIndex>0?{
    index:activeMissionIndex,
    forwardDist:Math.max(0,finiteOr(missionState.forwardDist,0)),
    elapsed:Math.max(0,finiteOr(missionState.elapsed,0)),
    crashes:Math.max(0,Math.floor(finiteOr(missionState.crashes,0))),
    fines:Math.max(0,Math.floor(finiteOr(missionState.fines,0))),
    flyoverDist:Math.max(0,finiteOr(missionState.flyoverDist,0)),
    speedSamples:Math.max(0,Math.floor(finiteOr(missionState.speedSamples,0))),
    speedSum:Math.max(0,finiteOr(missionState.speedSum,0)),
    finished:Boolean(missionState.finished),
    cargoStability:Math.max(0,finiteOr(cargoStability,100))
   }:null
  });
  const previous=localStorage.getItem(CONFIG.SAVE_KEY);
  if(previous){
   try{
    const parsed=JSON.parse(previous);
    if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed)&&Number.isFinite(Number(parsed.distance))&&Number.isFinite(Number(parsed.coins))){
     localStorage.setItem(CONFIG.BACKUP_SAVE_KEY,previous);
    }
   }catch(_){}
  }
  localStorage.setItem(CONFIG.SAVE_KEY,payload);
 }catch(e){
  console.warn("Save error; existing save was not intentionally cleared",e);
  const now=performance.now();
  if(now-_lastSaveErrToastMs>30000&&typeof showToast==="function"){
   _lastSaveErrToastMs=now;
   showToast("⚠️ STORAGE FULL OR UNAVAILABLE — SAVE FAILED");
  }
 }
}

/* =========================================================
   THREE.JS ENGINE & RENDERER
   ========================================================= */

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x8ec5ea);
scene.fog=new THREE.FogExp2(0x8ec5ea,0.0);

const camera=new THREE.PerspectiveCamera(
 70,innerWidth/innerHeight,0.85,2200
);

let renderer=null;
let composer=null;
let renderPass=null;
let bloomPass=null;
let outputPass=null;
let pmremGenerator=null;
let rendererInitError=null;

try{
 renderer=new THREE.WebGLRenderer({
  antialias:true,
  logarithmicDepthBuffer:false,
  powerPreference:"high-performance",
  alpha:false,
  preserveDrawingBuffer:false
 });
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.AgXToneMapping;
 renderer.toneMappingExposure=1.02;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
 renderer.setSize(innerWidth,innerHeight);

 const _compRT=new THREE.WebGLRenderTarget(Math.max(1,innerWidth),Math.max(1,innerHeight),{type:THREE.HalfFloatType,samples:(renderer.capabilities&&renderer.capabilities.isWebGL2)?4:0});
 composer=new EffectComposer(renderer,_compRT);
 renderPass=new RenderPass(scene,camera);
 bloomPass=new UnrealBloomPass(new THREE.Vector2(Math.max(1,Math.floor(innerWidth*0.5)),Math.max(1,Math.floor(innerHeight*0.5))),0.0,0.12,0.96);
 window.ColorGradeShader={
  uniforms:{
   tDiffuse:{value:null},
   uContrast:{value:1.04},
   uSaturation:{value:1.03},
   uVignette:{value:0.08},
   uTint:{value:new THREE.Vector3(1.0,1.0,1.0)}
  },
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`
   uniform sampler2D tDiffuse;
   uniform float uContrast;
   uniform float uSaturation;
   uniform float uVignette;
   uniform vec3 uTint;
   varying vec2 vUv;
   void main(){
    vec4 tex=texture2D(tDiffuse,vUv);
    vec3 col=max(tex.rgb*uTint,0.0);
    float luma=dot(col,vec3(0.2126,0.7152,0.0722));
    vec3 shadowCool=vec3(0.96,0.98,1.03);
    vec3 highWarm=vec3(1.03,1.01,0.97);
    col*=mix(shadowCool,highWarm,smoothstep(0.12,0.82,luma));
    col=mix(vec3(luma),col,uSaturation);
    col=max((col-0.18)*uContrast+0.18,0.0);
    vec2 uvCentered=vUv-0.5;
    float vig=1.0-dot(uvCentered,uvCentered)*uVignette*1.10;
    col*=clamp(vig,0.78,1.0);
    gl_FragColor=vec4(max(col,0.0),tex.a);
   }
  `
 };
 window.colorGradePass=new ShaderPass(window.ColorGradeShader);
 outputPass=new OutputPass();
 composer.addPass(renderPass);
 composer.addPass(bloomPass);
 composer.addPass(window.colorGradePass);
 composer.addPass(outputPass);
 composer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
 composer.setSize(innerWidth,innerHeight);

 pmremGenerator=new THREE.PMREMGenerator(renderer);
 try{
  const maxAniso=Math.min(16,renderer.capabilities.getMaxAnisotropy()||1);
  if(typeof roadTexture!=="undefined"&&roadTexture){roadTexture.anisotropy=maxAniso;roadTexture.needsUpdate=true;}
  if(typeof roadPBR!=="undefined"&&roadPBR){
   if(roadPBR.roughTex)roadPBR.roughTex.anisotropy=maxAniso;
   if(roadPBR.normTex)roadPBR.normTex.anisotropy=maxAniso;
  }
  const applyTexFilter=(t)=>{if(t&&t.isTexture){t.anisotropy=maxAniso;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;}};
  if(typeof terrainNormalTex!=="undefined")applyTexFilter(terrainNormalTex);
  if(typeof waterNormalTex!=="undefined")applyTexFilter(waterNormalTex);
  if(typeof M!=="undefined"&&M){
   for(const mk of ["grass","ruralSoil","forestSoil","roadShoulder","sidewalk"]){
    const mat=M[mk];
    if(mat){applyTexFilter(mat.map);applyTexFilter(mat.normalMap);applyTexFilter(mat.roughnessMap);}
   }
  }
 }catch(_e){}
 pmremGenerator.compileEquirectangularShader();
 rendererReady=true;
}catch(err){
 rendererInitError=err;
 rendererReady=false;
 console.error("WebGL/Renderer initialization failed:",err);
}
function syncRendererResolution(dprCap=1.5){
 if(typeof _mirrorRectCache!=="undefined")_mirrorRectCache=null;
 if(!rendererReady||!renderer)return;
 const targetDpr=Math.max(0.85,Math.min(devicePixelRatio||1,dprCap));
 camera.aspect=innerWidth/innerHeight;
 camera.updateProjectionMatrix();
 renderer.setPixelRatio(targetDpr);
 renderer.setSize(innerWidth,innerHeight);
 if(composer&&(graphicsQuality==="ultra"||graphicsQuality==="high")){
  composer.setPixelRatio(targetDpr);
  composer.setSize(innerWidth,innerHeight);
  const bw=Math.max(1,Math.floor(innerWidth*0.5));
  const bh=Math.max(1,Math.floor(innerHeight*0.5));
  if(bloomPass&&typeof bloomPass.setSize==="function"){
   bloomPass.setSize(bw,bh);
  }else if(bloomPass&&bloomPass.resolution){
   bloomPass.resolution.set(bw,bh);
  }
 }
}

function getMaxAniso(){return (rendererReady&&renderer&&renderer.capabilities)?Math.min(16,renderer.capabilities.getMaxAnisotropy()):1;}
let envRenderTarget=null;
function updateSceneEnvironmentIBL(topCol,midCol,botCol,intensity=0.85){
 if(!rendererReady||!pmremGenerator||webglContextLost)return;
 const W=1024,H=512;
 const c=updateSceneEnvironmentIBL._iblCanvas||(updateSceneEnvironmentIBL._iblCanvas=document.createElement("canvas"));
 if(c.width!==W)c.width=W;
 if(c.height!==H)c.height=H;
 const ctx=c.getContext("2d");
 const g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,topCol);
 g.addColorStop(0.28,midCol);
 g.addColorStop(0.475,botCol);
 g.addColorStop(0.505,"#3b4048");
 g.addColorStop(0.55,"#23272d");
 g.addColorStop(0.75,"#171a1f");
 g.addColorStop(1,"#0d0f12");
 ctx.fillStyle=g;
 ctx.fillRect(0,0,W,H);

 if(timeOfDay==="night"){
  for(let i=0;i<44;i++){
   const bx=(i*37+18)%W;
   const by=H*0.49+(i%4)*3;
   const br=4+(i%5)*2.2;
   const bg=ctx.createRadialGradient(bx,by,0.5,bx,by,br*2.4);
   const isWarm=(i%3!==0);
   bg.addColorStop(0,isWarm?"rgba(255,214,132,0.96)":"rgba(175,218,255,0.88)");
   bg.addColorStop(1,"rgba(255,200,110,0)");
   ctx.fillStyle=bg;
   ctx.beginPath();ctx.arc(bx,by,br*2.4,0,Math.PI*2);ctx.fill();
  }
 }else{
  const sx=timeOfDay==="evening"?290:236;
  const sy=timeOfDay==="evening"?216:124;
  const sunRad=timeOfDay==="evening"?132:108;
  const sunGlow=ctx.createRadialGradient(sx,sy,4,sx,sy,sunRad);
  sunGlow.addColorStop(0,timeOfDay==="evening"?"rgba(255,232,175,1)":"rgba(255,255,250,1)");
  sunGlow.addColorStop(0.14,timeOfDay==="evening"?"rgba(255,195,120,0.92)":"rgba(255,250,228,0.85)");
  sunGlow.addColorStop(0.38,timeOfDay==="evening"?"rgba(255,150,82,0.45)":"rgba(255,240,200,0.32)");
  sunGlow.addColorStop(1,"rgba(255,220,160,0)");
  ctx.fillStyle=sunGlow;
  ctx.beginPath();ctx.arc(sx,sy,sunRad,0,Math.PI*2);ctx.fill();

  // Layered cumulus cloud highlights for crisp clearcoat & rear-glass sky reflections
  for(let i=0;i<34;i++){
   const cx=((i*139+64)%W);
   const cy=48+((i*53)%155);
   const cw=76+(i%6)*34;
   const ch=11+(i%4)*7;
   const cg=ctx.createRadialGradient(cx,cy,2,cx,cy,cw);
   const cAlpha=timeOfDay==="evening"?0.28:0.34;
   cg.addColorStop(0,timeOfDay==="evening"?`rgba(255,210,175,${cAlpha})`:`rgba(255,255,255,${cAlpha})`);
   cg.addColorStop(0.55,timeOfDay==="evening"?"rgba(245,180,155,0.14)":"rgba(236,245,255,0.16)");
   cg.addColorStop(1,"rgba(255,255,255,0)");
   ctx.save();
   ctx.translate(cx,cy);
   ctx.scale(1,ch/cw);
   ctx.fillStyle=cg;
   ctx.beginPath();ctx.arc(0,0,cw,0,Math.PI*2);ctx.fill();
   ctx.restore();
  }
 }
 // Smooth soft-gradient horizon tree-line band (prevents high-frequency specular shimmer on clearcoat)
 const hBand=ctx.createLinearGradient(0,H*0.44,0,H*0.51);
 hBand.addColorStop(0,"rgba(24,34,44,0)");
 hBand.addColorStop(0.65,"rgba(22,32,42,0.42)");
 hBand.addColorStop(1,"rgba(18,24,32,0.68)");
 ctx.fillStyle=hBand;
 ctx.fillRect(0,H*0.44,W,H*0.07);
 // Subtle asphalt road-line specular bounce in lower hemisphere
 ctx.fillStyle="rgba(180,190,200,0.06)";
 ctx.fillRect(0,H*0.58,W,H*0.04);

 const equirect=new THREE.CanvasTexture(c);
 equirect.mapping=THREE.EquirectangularReflectionMapping;
 equirect.colorSpace=THREE.SRGBColorSpace;
 equirect.minFilter=THREE.LinearFilter;
 equirect.magFilter=THREE.LinearFilter;
 const nextTarget=pmremGenerator.fromEquirectangular(equirect);
 equirect.dispose();
 if(envRenderTarget)envRenderTarget.dispose();
 envRenderTarget=nextTarget;
 scene.environment=envRenderTarget.texture;
 scene.environmentIntensity=Math.max(intensity,1.05);
}

if(rendererReady&&renderer&&renderer.domElement){
 $("game").appendChild(renderer.domElement);
 renderer.domElement.addEventListener("webglcontextlost",e=>{
  e.preventDefault();
  webglContextLost=true;
  if(running&&!paused)pauseGame();
  silenceContinuousAudio();
  showToast("GRAPHICS CONTEXT PAUSED • RECOVERING...");
 });
 renderer.domElement.addEventListener("webglcontextrestored",()=>{
  webglContextLost=false;
  lastIBLKey="";
  applyGraphics();
  applyEnvironment(false);
  renderOnce();
  showToast("GRAPHICS RESTORED");
 });
}

const rearCamera=new THREE.PerspectiveCamera(62,2.8,0.2,240);
const rearMirrorRT=new THREE.WebGLRenderTarget(320,120,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
const rearMirrorMat=new THREE.MeshBasicMaterial({map:rearMirrorRT.texture});
// [Step 1 Cleanup] Removed unused carCubeRT/carCubeCamera to save VRAM
let mirrorRenderTick=0;
let shadowUpdateTick=0;
let _mirrorRectCache=null;
let _lastMirrorShown=false;
let glbReflectiveMats=[];
function renderOnce(){
 if(rendererReady&&!webglContextLost&&renderer&&scene&&camera){
  if(renderer.shadowMap.enabled){
   shadowUpdateTick=(shadowUpdateTick+1);
   const shInterval=(graphicsQuality==="ultra")?1:((graphicsQuality==="high")?2:3);
   const movedSq=typeof player!=="undefined"?(Math.pow(player.position.x-(renderOnce._lastShX||0),2)+Math.pow(player.position.z-(renderOnce._lastShZ||0),2)):999;
   if(movedSq>=6.25||(shadowUpdateTick%shInterval)===0){
    renderer.shadowMap.needsUpdate=true;
    if(typeof player!=="undefined"){renderOnce._lastShX=player.position.x;renderOnce._lastShZ=player.position.z;}
   }
  }
  // [Step 1 Cleanup] Removed redundant per-frame envMap reset loop
  renderer.setScissorTest(false);
  renderer.setViewport(0,0,innerWidth,innerHeight);
  // [Step 2] Run ColorGradeShader + ACES composer on Ultra during day, evening, and night
  const useComposer=Boolean(composer&&graphicsQuality==="ultra");
  if(useComposer){
   composer.render();
  }else{
   renderer.render(scene,camera);
  }

  const isBikeCam=(vehicles[selectedVehicle]?.type==="bike");
  const use3DMirror=(running&&!paused&&!photoMode&&cameraMode===0&&!isBikeCam);
  const show2DMirror=(running&&!paused&&!photoMode&&((gear==="R"&&!use3DMirror)||(cameraMode===0&&isBikeCam)));
  const mFrame=$("rearviewMirrorFrame");
  if(mFrame)mFrame.style.display=show2DMirror?"block":"none";
  if(use3DMirror||show2DMirror){
   const mirrorMod=(graphicsQuality==="low"||graphicsQuality==="medium")?6:4;
   mirrorRenderTick=(mirrorRenderTick+1)%mirrorMod;
   const ang=player.rotation.y;
   const targetRearFar=graphicsQuality==="low"?75:(graphicsQuality==="medium"?95:(graphicsQuality==="high"?115:130));
   if(use3DMirror){
    if(mirrorRenderTick===0){
     if(Math.abs(rearCamera.aspect-2.8)>0.01||rearCamera.far!==targetRearFar){
      rearCamera.aspect=2.8;
      rearCamera.far=targetRearFar;
      rearCamera.updateProjectionMatrix();
     }
     rearCamera.position.set(
      player.position.x+Math.sin(ang)*2.3,
      playerY+1.65,
      player.position.z+Math.cos(ang)*2.3
     );
     rearCamera.lookAt(
      player.position.x+Math.sin(ang)*28,
      playerY+1.4,
      player.position.z+Math.cos(ang)*28
     );
     const prevPlayerVis=player.visible;
     player.visible=false;
     renderer.setRenderTarget(rearMirrorRT);
     renderer.clear();
     renderer.render(scene,rearCamera);
     renderer.setRenderTarget(null);
     player.visible=prevPlayerVis;
    }
    _lastMirrorShown=false;
   }else if(show2DMirror&&mFrame){
    if(!_lastMirrorShown||!_mirrorRectCache){
     _mirrorRectCache=mFrame.getBoundingClientRect();
    }
    _lastMirrorShown=true;
    const r=_mirrorRectCache;
    if(r&&r.width>20&&r.height>10){
     const targetAspect=r.width/r.height;
     if(Math.abs(rearCamera.aspect-targetAspect)>0.005||rearCamera.far!==targetRearFar){
      rearCamera.aspect=targetAspect;
      rearCamera.far=targetRearFar;
      rearCamera.updateProjectionMatrix();
     }
     rearCamera.position.set(
      player.position.x+Math.sin(ang)*2.3,
      playerY+1.65,
      player.position.z+Math.cos(ang)*2.3
     );
     rearCamera.lookAt(
      player.position.x+Math.sin(ang)*28,
      playerY+1.4,
      player.position.z+Math.cos(ang)*28
     );
     const vx=Math.round(r.left);
     const vy=Math.round(innerHeight-r.bottom);
     const vw=Math.round(r.width);
     const vh=Math.round(r.height);
     renderer.setScissorTest(true);
     renderer.setViewport(vx,vy,vw,vh);
     renderer.setScissor(vx,vy,vw,vh);
     renderer.clearDepth();
     const prevPlayerVis=player.visible;
     player.visible=false;
     renderer.render(scene,rearCamera);
     player.visible=prevPlayerVis;
     renderer.setScissorTest(false);
     renderer.setViewport(0,0,innerWidth,innerHeight);
    }
   }
  }else{
   _lastMirrorShown=false;
  }
 }
}

/* =========================================================
   LIGHTING WITH DYNAMIC SUN & SHADOW TARGET TRACKING
   ========================================================= */

const hemi=new THREE.HemisphereLight(0xdce9f5,0x4a3f32,0.58);
scene.add(hemi);

const sun=new THREE.DirectionalLight(0xffe9cc,2.65);
sun.position.set(-100,140,80);
sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-62;
sun.shadow.camera.right=62;
sun.shadow.camera.top=62;
sun.shadow.camera.bottom=-62;
sun.shadow.camera.near=12;
sun.shadow.camera.far=300;
sun.shadow.bias=-0.00012;
sun.shadow.normalBias=0.014;
sun.shadow.radius=2.1;
scene.add(sun);
scene.add(sun.target);

const fillLight=new THREE.DirectionalLight(0xc6d9ed,0.22);
fillLight.position.set(70,55,-80);
scene.add(fillLight);

const bounceLight=new THREE.DirectionalLight(0xffd6a3,0.14);
bounceLight.position.set(0,14,100);
scene.add(bounceLight);

const streetPointLightPool=[];
for(let i=0;i<8;i++){
 const pl=new THREE.PointLight(0xffd284,0,75,1.15);
 pl.castShadow=false;
 pl.visible=false;
 scene.add(pl);
 streetPointLightPool.push(pl);
}

/* SKY DOME, SUN, MOON, STARS & CLOUDS */
const skyGroup=new THREE.Group();
scene.add(skyGroup);

function createSkyGradientTexture(topHex,midHex,botHex){
 const c=document.createElement("canvas");
 c.width=4;c.height=256;
 const ctx=c.getContext("2d");
 const g=ctx.createLinearGradient(0,0,0,256);
 g.addColorStop(0,topHex);
 g.addColorStop(0.55,midHex);
 g.addColorStop(1,botHex);
 ctx.fillStyle=g;
 ctx.fillRect(0,0,4,256);
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 return t;
}
const skyTexDay=createSkyGradientTexture("#0a48b0","#2378e6","#7ec2ff");
const skyTexEve=createSkyGradientTexture("#1e214d","#a14b5a","#f29b5e");
const skyTexNight=createSkyGradientTexture("#03060f","#091426","#12233d");
const skyTexStorm=createSkyGradientTexture("#1c242b","#38444f","#525e69");
const skyMat=new THREE.ShaderMaterial({
 uniforms:{
  uZenith:{value:new THREE.Color(0x0a4ab5)},
  uMidSky:{value:new THREE.Color(0x1f76e6)},
  uHorizon:{value:new THREE.Color(0x78beff)},
  uSunDir:{value:new THREE.Vector3(-0.4,0.7,-0.5).normalize()},
  uSunColor:{value:new THREE.Color(0xfff1cc)},
  uSunGlow:{value:1.0},
  uSkyTime:{value:0.0},
  map:{value:skyTexDay}
 },
 vertexShader:`
  varying vec3 vDir;
  void main(){
   vDir=normalize(position);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  }
 `,
 fragmentShader:`
  uniform vec3 uZenith;
  uniform vec3 uMidSky;
  uniform vec3 uHorizon;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunGlow;
  uniform float uSkyTime;
  varying vec3 vDir;
  float skyHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
  float skyNoise(vec2 p){
   vec2 i=floor(p),f=fract(p);
   vec2 u=f*f*(3.0-2.0*f);
   return mix(mix(skyHash(i),skyHash(i+vec2(1.0,0.0)),u.x),
              mix(skyHash(i+vec2(0.0,1.0)),skyHash(i+vec2(1.0,1.0)),u.x),u.y);
  }
  float skyFbm(vec2 p){
   float v=0.0,a=0.5;
   for(int i=0;i<4;i++){v+=a*skyNoise(p);p=p*2.04+vec2(13.1,7.7);a*=0.5;}
   return v;
  }
  void main(){
   vec3 d=normalize(vDir);
   float h=clamp(d.y,0.0,1.0);
   float tMid=smoothstep(0.0,0.34,h);
   float tZen=smoothstep(0.22,0.88,h);
   vec3 col=mix(uHorizon,uMidSky,tMid);
   col=mix(col,uZenith,tZen);
   float sunDot=max(dot(d,normalize(uSunDir)),0.0);
   float halo=pow(sunDot,10.0)*0.22*uSunGlow;
   float corona=pow(sunDot,140.0)*0.65*uSunGlow;
   col+=uSunColor*(halo+corona);
   float horizonBand=exp(-max(0.0,d.y)*11.0);
   col=mix(col,uHorizon*1.06,horizonBand*0.42);
   if(d.y>0.025&&uSunGlow>0.18){
    vec2 cuv=d.xz/(d.y+0.19)*1.32;
    vec2 drift1=vec2(uSkyTime*0.011,uSkyTime*0.004);
    vec2 drift2=vec2(-uSkyTime*0.007,uSkyTime*0.006);
    float c1=skyFbm(cuv+vec2(1.4,0.8)+drift1);
    float c2=skyFbm(cuv*2.3-vec2(2.1,1.7)+drift2);
    float cloudMask=smoothstep(0.45,0.74,c1*0.70+c2*0.30);
    float horizonFade=smoothstep(0.025,0.18,d.y)*smoothstep(0.96,0.40,d.y);
    float dayMix=smoothstep(0.18,0.55,uSunGlow);
    float rimScatter=pow(sunDot,6.0)*(1.0-cloudMask*0.55)*0.45;
    vec3 cloudShade=mix(vec3(0.66,0.74,0.84),vec3(1.0,0.99,0.96),smoothstep(0.42,0.84,c1)+rimScatter);
    cloudShade*=mix(vec3(0.94,0.88,0.86),uSunColor,0.38);
    col=mix(col,cloudShade,cloudMask*horizonFade*dayMix*0.90);
   }
   gl_FragColor=vec4(col,1.0);
  }
 `,
 side:THREE.BackSide,
 depthWrite:false,
 fog:false
});
const skyDome=new THREE.Mesh(new THREE.SphereGeometry(1400,48,32),skyMat);
skyDome.visible=true;
skyGroup.add(skyDome);

const realSky=new Sky();
realSky.scale.setScalar(4500);
realSky.visible=false;
const skyUniforms=realSky.material.uniforms;
skyUniforms["turbidity"].value=0.52;
skyUniforms["rayleigh"].value=2.05;
skyUniforms["mieCoefficient"].value=0.0003;
skyUniforms["mieDirectionalG"].value=0.80;
const skySunVec=new THREE.Vector3();
skyGroup.add(realSky);

const sunDisc=new THREE.Mesh(
 new THREE.SphereGeometry(28,16,12),
 new THREE.MeshBasicMaterial({color:0xfff3c4,fog:false})
);
sunDisc.position.set(-420,480,-650);
skyGroup.add(sunDisc);

const moonDisc=new THREE.Mesh(
 new THREE.SphereGeometry(18,16,12),
 new THREE.MeshBasicMaterial({color:0xeaf2ff,fog:false})
);
moonDisc.position.set(340,420,-650);
moonDisc.visible=false;
skyGroup.add(moonDisc);

const starPos=new Float32Array(260*3);
for(let i=0;i<260;i++){
 const th=Math.random()*Math.PI*2;
 const ph=Math.random()*Math.PI*0.42;
 const r=1050;
 starPos[i*3]=Math.cos(th)*Math.sin(ph)*r;
 starPos[i*3+1]=Math.cos(ph)*r;
 starPos[i*3+2]=Math.sin(th)*Math.sin(ph)*r;
}
const starGeo=new THREE.BufferGeometry();
starGeo.setAttribute("position",new THREE.BufferAttribute(starPos,3));
const starPoints=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:3.2,transparent:true,opacity:0.85,fog:false}));
starPoints.visible=false;
skyGroup.add(starPoints);

const cloudGroup=new THREE.Group();
const cloudShaderMat=new THREE.ShaderMaterial({
 uniforms:{
  uTime:{value:0},
  uSunDir:{value:new THREE.Vector3(-0.4,0.7,-0.5).normalize()},
  uCloudColor:{value:new THREE.Color(0xffffff)},
  uShadowColor:{value:new THREE.Color(0xaac4de)},
  uCoverage:{value:0.50},
  uDensity:{value:0.92}
 },
 vertexShader:`
  varying vec3 vLocalDir;
  void main(){
   vLocalDir=normalize(position);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  }
 `,
 fragmentShader:`
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uCloudColor;
  uniform vec3 uShadowColor;
  uniform float uCoverage;
  uniform float uDensity;
  varying vec3 vLocalDir;

  float hash(vec2 p){
   return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);
  }
  float noise(vec2 p){
   vec2 i=floor(p);
   vec2 f=fract(p);
   vec2 u=f*f*(3.0-2.0*f);
   return mix(
    mix(hash(i+vec2(0.0,0.0)),hash(i+vec2(1.0,0.0)),u.x),
    mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),
    u.y
   );
  }
  float fbm(vec2 p){
   float v=0.0;
   float a=0.52;
   mat2 rot=mat2(0.80,0.60,-0.60,0.80);
   for(int i=0;i<5;i++){
    v+=a*noise(p);
    p=rot*p*2.04+vec2(1.7,9.2);
    a*=0.48;
   }
   return v;
  }

  void main(){
   vec3 dir=normalize(vLocalDir);
   if(dir.y<0.015)discard;
   vec2 p=dir.xz/(dir.y+0.18);
   vec2 wind=vec2(uTime*0.014,uTime*0.005);
   float n=fbm(p*1.05+wind);
   float detail=fbm(p*2.45-wind*1.3);
   float puffs=fbm(p*4.10+wind*0.7);
   float cloudVal=mix(n,detail,0.32)*0.85+puffs*0.15;
   float edge0=1.0-uCoverage;
   float alpha=smoothstep(edge0-0.08,edge0+0.14,cloudVal);
   float horizonFade=smoothstep(0.015,0.20,dir.y);
   alpha*=horizonFade*uDensity;
   if(alpha<0.01)discard;

   float sunAlign=max(dot(dir,normalize(uSunDir)),0.0);
   float rim=pow(sunAlign,3.5)*0.38+0.20;
   float shade=smoothstep(edge0+0.04,edge0+0.28,cloudVal);
   vec3 col=mix(uCloudColor,uShadowColor,shade*0.36);
   col=mix(col,uCloudColor,rim*0.55);
   gl_FragColor=vec4(col,clamp(alpha,0.0,0.95));
  }
 `,
 side:THREE.BackSide,
 transparent:true,
 depthWrite:false,
 fog:false
});
const cloudCanopyGeo=new THREE.SphereGeometry(1120,32,16,0,Math.PI*2,0,Math.PI*0.47);
const cloudCanopyMesh=new THREE.Mesh(cloudCanopyGeo,cloudShaderMat);
cloudGroup.add(cloudCanopyMesh);
const cloudMat={color:cloudShaderMat.uniforms.uCloudColor.value};
const cloudPuffMat=new THREE.ShaderMaterial({
 uniforms:{
  uSunDir:{value:new THREE.Vector3(-0.4,0.7,-0.5).normalize()},
  uTopColor:{value:new THREE.Color(0xffffff)},
  uBottomColor:{value:new THREE.Color(0x9dc0e6)},
  uRimColor:{value:new THREE.Color(0xffffff)},
  uOpacity:{value:0.92}
 },
 vertexShader:`
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying float vLocalY;
  void main(){
   vLocalY=position.y;
   vec4 wp=modelMatrix*vec4(position,1.0);
   vWorldNormal=normalize(mat3(modelMatrix)*normal);
   vViewDir=normalize(cameraPosition-wp.xyz);
   gl_Position=projectionMatrix*viewMatrix*wp;
  }
 `,
 fragmentShader:`
  uniform vec3 uSunDir;
  uniform vec3 uTopColor;
  uniform vec3 uBottomColor;
  uniform vec3 uRimColor;
  uniform float uOpacity;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying float vLocalY;
  void main(){
   vec3 n=normalize(vWorldNormal);
   vec3 v=normalize(vViewDir);
   vec3 s=normalize(uSunDir);
   float sunWrap=clamp(dot(n,s)*0.5+0.5,0.0,1.0);
   float topMask=smoothstep(-0.55,0.75,n.y*0.65+vLocalY*0.45);
   float lightMix=clamp(mix(topMask,sunWrap,0.45),0.0,1.0);
   vec3 col=mix(uBottomColor,uTopColor,lightMix);
   float forwardScatter=pow(max(dot(-v,s),0.0),4.0)*0.22;
   float fresnel=pow(clamp(abs(dot(n,v)),0.0,1.0),0.68);
   col+=uRimColor*forwardScatter;
   float alpha=fresnel*uOpacity;
   if(alpha<0.02)discard;
   gl_FragColor=vec4(col,alpha);
  }
 `,
 transparent:true,
 depthWrite:false,
 fog:false
});
// Compatibility shim for code referencing cloudPuffMat.emissive / .color
cloudPuffMat.color=cloudPuffMat.uniforms.uTopColor.value;
cloudPuffMat.emissive=cloudPuffMat.uniforms.uBottomColor.value;
cloudPuffMat.emissiveIntensity=0.35;

function buildSculptedCloudPuffGeo(seedVal){
 const g=new THREE.IcosahedronGeometry(1,3);
 const pos=g.attributes.position;
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
  const bump=
   Math.sin(x*3.4+seedVal)*Math.cos(z*3.1+seedVal*0.7)*0.18+
   Math.sin(y*4.5+x*2.7-seedVal)*0.11+
   Math.cos((x+z)*5.2+y*3.8)*0.06;
  const r=1.0+bump;
  x*=r;y*=r;z*=r;
  // Gently flatten convective cumulus underside
  if(y<0)y*=0.58;
  pos.setXYZ(i,x,y,z);
 }
 g.computeVertexNormals();
 return g;
}
const cloudPuffGeos=[buildSculptedCloudPuffGeo(1.1),buildSculptedCloudPuffGeo(2.7),buildSculptedCloudPuffGeo(4.3)];
const clouds=[];
for(let ci=0;ci<24;ci++){
 const cCluster=new THREE.Group();
 const band=ci%2;
 const ang=(ci/24)*Math.PI*2+(ci%3)*0.14;
 const dist=band===0?(260+(ci%4)*55):(460+(ci%5)*75);
 const alt=band===0?(135+(ci%3)*26):(205+(ci%4)*34);
 cCluster.position.set(Math.cos(ang)*dist,alt,Math.sin(ang)*dist);
 const puffCount=10+(ci%5);
 const scaleMult=band===0?1.0:1.45;
 for(let pi=0;pi<puffCount;pi++){
  const pm=new THREE.Mesh(cloudPuffGeos[(ci+pi)%cloudPuffGeos.length],cloudPuffMat);
  const t=(pi/(puffCount-1))-0.5;
  const isCrown=(Math.abs(t)<0.22);
  const rx=(24+((ci*7+pi*5)%14))*scaleMult;
  const ry=(isCrown?(22+((ci+pi)%6)*2.5):(13+((ci+pi)%5)*2.0))*scaleMult;
  const rz=(20+((ci*3+pi*7)%12))*scaleMult;
  pm.scale.set(rx,ry,rz);
  pm.position.set(
   t*92*scaleMult+Math.sin(pi*2.1+ci)*8*scaleMult,
   (isCrown?12.5:((pi%2)*4.5))*scaleMult,
   Math.cos(pi*1.7+ci)*16*scaleMult
  );
  pm.rotation.set((pi%3)*0.12,(ci+pi)*0.72,(pi%2)*0.1);
  cCluster.add(pm);
 }
 cCluster.userData={baseAng:ang,dist,alt,speed:0.0042+(ci%4)*0.0014,driftPhase:ci*0.85};
 cCluster.lookAt(0,alt,0);
 cloudGroup.add(cCluster);
 clouds.push(cCluster);
}
skyGroup.add(cloudGroup);

/* =========================================================
   PROCEDURAL TEXTURES & SHARED GEOMETRIES / MATERIALS
   ========================================================= */

function _toroidalHash(ix,iy,period){
 const px=((ix%period)+period)%period;
 const py=((iy%period)+period)%period;
 let n=(px*374761393+py*668265263)^0x5bf03635;
 n=Math.imul(n^(n>>>13),1274126177);
 return ((n^(n>>>16))>>>0)/4294967295;
}
function _toroidalValueNoise(u,v,period){
 const x=u*period,y=v*period;
 const x0=Math.floor(x),y0=Math.floor(y);
 const fx=x-x0,fy=y-y0;
 const sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);
 const a=_toroidalHash(x0,y0,period);
 const b=_toroidalHash(x0+1,y0,period);
 const c=_toroidalHash(x0,y0+1,period);
 const d=_toroidalHash(x0+1,y0+1,period);
 return (a+(b-a)*sx)+(c+(d-c)*sx-(a+(b-a)*sx))*sy;
}
function _toroidalFBM(u,v,basePeriod,octaves){
 let sum=0,amp=0.5,norm=0,p=basePeriod;
 for(let o=0;o<octaves;o++){
  sum+=_toroidalValueNoise(u,v,p)*amp;
  norm+=amp;
  amp*=0.5;
  p*=2;
 }
 return sum/norm;
}

function createRoadTexture(){
 const S=1024;
 const canvas=document.createElement("canvas");
 canvas.width=S;
 canvas.height=S;
 const ctx=canvas.getContext("2d");
 const img=ctx.createImageData(S,S);
 const d=img.data;
 const invS=1/S;

 for(let y=0;y<S;y++){
  const v=y*invS;
  for(let x=0;x<S;x++){
   const u=x*invS;
   const idx=(y*S+x)*4;
   // Seamless multi-scale weathered asphalt macro + meso + fine aggregate
   const macro=_toroidalFBM(u,v,4,3);
   const meso=_toroidalFBM(u+0.31,v+0.17,24,2);
   const grain=_toroidalHash(x,y,S);
   const pebble=_toroidalHash(x>>1,y>>1,S>>1);
   // Dual-carriageway tire-wear tracks along u-axis + subtle longitudinal tar sheen
   const streak=_toroidalFBM(u*1.8,v*0.18,12,2);
   const tireCenters=[0.19,0.28,0.36,0.44,0.56,0.64,0.72,0.81];
   let tireWear=0;
   for(let ti=0;ti<tireCenters.length;ti++){
    const du=(u-tireCenters[ti])/0.030;
    tireWear+=Math.exp(-du*du);
   }
   tireWear=Math.min(1.0,tireWear);
   // Subtle mineral variation (basalt + quartz flecks)
   const stoneMask=grain>0.90?(grain-0.90)*180:(grain<0.08?-(0.08-grain)*125:0);
   const tarCrack=Math.abs(_toroidalFBM(u*3.2+0.11,v*0.55,14,2)-0.5)<0.008?-16:0;
   const base=80+(macro-0.5)*17+(meso-0.5)*13+(streak-0.5)*9+(pebble-0.5)*8+(grain-0.5)*8+stoneMask*0.65-tireWear*23.0+tarCrack;
   const r=Math.max(24,Math.min(128,Math.round(base-1)));
   const g=Math.max(25,Math.min(130,Math.round(base)));
   const b=Math.max(28,Math.min(136,Math.round(base+3)));
   d[idx]=r;d[idx+1]=g;d[idx+2]=b;d[idx+3]=255;
  }
 }
 ctx.putImageData(img,0,0);

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=THREE.RepeatWrapping;
 tex.wrapT=THREE.RepeatWrapping;
 tex.repeat.set(1,1);
 tex.minFilter=THREE.LinearMipmapLinearFilter;
 tex.magFilter=THREE.LinearFilter;
 tex.generateMipmaps=true;
 tex.anisotropy=getMaxAniso();
 tex.needsUpdate=true;
 return tex;
}

function createBuildingTexture(baseHex,accentHex,nightLit=false){
 const canvas=document.createElement("canvas");
 canvas.width=512;canvas.height=512;
 const ctx=canvas.getContext("2d");

 const emCanvas=document.createElement("canvas");
 emCanvas.width=512;emCanvas.height=512;
 const eCtx=emCanvas.getContext("2d");
 eCtx.fillStyle="#000000";
 eCtx.fillRect(0,0,512,512);

 ctx.fillStyle=baseHex;
 ctx.fillRect(0,0,512,512);

 // Concrete plaster micro-noise
 for(let i=0;i<6000;i++){
  ctx.fillStyle=i%2===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)";
  ctx.fillRect(Math.random()*512,Math.random()*512,2,2);
 }

 for(let y=0;y<512;y+=64){
  ctx.fillStyle="rgba(0,0,0,0.18)";
  ctx.fillRect(0,y,512,4);
  ctx.fillStyle="rgba(255,255,255,0.07)";
  ctx.fillRect(0,y+4,512,2);
  // Vertical concrete pilasters between bays
  for(let px=10;px<500;px+=76){
   ctx.fillStyle="rgba(255,255,255,0.06)";
   ctx.fillRect(px,y+4,8,58);
   ctx.fillStyle="rgba(0,0,0,0.16)";
   ctx.fillRect(px+8,y+4,3,58);
  }
  for(let x=26;x<480;x+=76){
   // Chattogram monsoon dampness & rainwater streaks below window sill
   const streakW=14+((x+y)%18);
   const sg=ctx.createLinearGradient(0,y+52,0,y+64);
   sg.addColorStop(0,"rgba(24,32,22,0.20)");
   sg.addColorStop(1,"rgba(24,32,22,0)");
   ctx.fillStyle=sg;
   ctx.fillRect(x+2,y+52,streakW,12);

   // Recessed window frame + sunshade (chajja) shadow
   ctx.fillStyle="rgba(0,0,0,0.46)";
   ctx.fillRect(x-4,y+10,52,44);
   ctx.fillStyle="rgba(0,0,0,0.24)";
   ctx.fillRect(x-5,y+7,54,4);
   const isLit=((x*7+y*13)%5<2)||(nightLit&&((x+y)%3===0));
   const wg=ctx.createLinearGradient(x,y+14,x,y+49);
   wg.addColorStop(0,isLit?"#637f99":"#0f1b26");
   wg.addColorStop(1,isLit?"#2c3f50":"#1d3244");
   ctx.fillStyle=wg;
   ctx.fillRect(x,y+14,44,35);
   // Subtle diagonal sky reflection on glass pane
   ctx.fillStyle="rgba(195,225,250,0.14)";
   ctx.beginPath();
   ctx.moveTo(x+2,y+15);ctx.lineTo(x+20,y+15);ctx.lineTo(x+8,y+47);ctx.lineTo(x+2,y+47);
   ctx.closePath();ctx.fill();
   // Window mullion, sill & occasional outdoor AC unit
   ctx.fillStyle="rgba(255,255,255,0.28)";
   ctx.fillRect(x+21,y+14,2,35);
   ctx.fillRect(x-3,y+49,50,5);
   if((x+y)%152===26){
    ctx.fillStyle="#cfd6de";
    ctx.fillRect(x+32,y+39,13,10);
    ctx.fillStyle="#475569";
    ctx.fillRect(x+34,y+41,6,6);
   }
   if(isLit){
    eCtx.fillStyle=((x*11+y*3)%2===0)?"#ffcf75":"#ffe9b3";
    eCtx.fillRect(x+2,y+16,40,31);
    eCtx.fillStyle="rgba(0,0,0,0.28)";
    eCtx.fillRect(x+21,y+16,2,31);
   }
  }
 }
 // Base plinth monsoon damp gradient
 const baseDamp=ctx.createLinearGradient(0,440,0,512);
 baseDamp.addColorStop(0,"rgba(18,24,18,0)");
 baseDamp.addColorStop(1,"rgba(18,24,18,0.28)");
 ctx.fillStyle=baseDamp;
 ctx.fillRect(0,440,512,72);
 ctx.fillStyle=accentHex;
 ctx.fillRect(0,0,512,18);

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.RepeatWrapping;
 tex.repeat.set(1,2);
 tex.anisotropy=getMaxAniso();
 tex.needsUpdate=true;

 const rCanvas=document.createElement("canvas");
 rCanvas.width=256;rCanvas.height=256;
 const rCtx=rCanvas.getContext("2d");
 rCtx.fillStyle="#dcdcdc";
 rCtx.fillRect(0,0,256,256);
 for(let y=0;y<256;y+=32){
  for(let x=13;x<240;x+=38){
   rCtx.fillStyle="#161616";
   rCtx.fillRect(x,y+7,22,17);
  }
 }
 const roughTex=new THREE.CanvasTexture(rCanvas);
 roughTex.wrapS=THREE.RepeatWrapping;roughTex.wrapT=THREE.RepeatWrapping;
 roughTex.repeat.set(1,2);
 roughTex.needsUpdate=true;

 const emTex=new THREE.CanvasTexture(emCanvas);
 emTex.colorSpace=THREE.SRGBColorSpace;
 emTex.wrapS=THREE.RepeatWrapping;emTex.wrapT=THREE.RepeatWrapping;
 emTex.repeat.set(1,2);
 emTex.needsUpdate=true;
 tex.userData.emissiveMap=emTex;
 tex.userData.roughnessMap=roughTex;
 return tex;
}

function createOrganicTerrainTexture(hexA,hexB){
 const c=document.createElement("canvas");
 c.width=256;c.height=256;
 const ctx=c.getContext("2d");
 ctx.fillStyle=hexA;ctx.fillRect(0,0,256,256);
 for(let i=0;i<5500;i++){
  ctx.fillStyle=i%3===0?hexB:(i%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.07)");
  ctx.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*3,2+Math.random()*3);
 }
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(12,12);
 return t;
}

function createUrbanPavedTexture(){
 const c=document.createElement("canvas");
 c.width=512;c.height=512;
 const ctx=c.getContext("2d");
 ctx.fillStyle="#7b7872";
 ctx.fillRect(0,0,512,512);
 const cols=16, rows=32;
 const bw=512/cols, bh=512/rows;
 for(let r=0;r<rows;r++){
  const offX=(r%2===1)?bw*0.5:0;
  for(let col=-1;col<=cols;col++){
   const x=col*bw+offX, y=r*bh;
   const shade=114+((r*37+col*53)&31)-15;
   const warm=((r*17+col*29)%5)-2;
   ctx.fillStyle=`rgb(${shade+warm+3},${shade+warm+1},${shade-2})`;
   ctx.fillRect(x+1,y+1,bw-2,bh-2);
  }
 }
 for(let i=0;i<7000;i++){
  const sx=(i*73)%512, sy=(i*137)%512;
  ctx.fillStyle=(i%3===0)?"rgba(255,255,255,0.045)":"rgba(20,18,16,0.055)";
  ctx.fillRect(sx,sy,2,2);
 }
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(14,14);
 return t;
}

function createHeadlightBeamTexture(){
 const canvas=document.createElement("canvas");
 canvas.width=256;
 canvas.height=256;
 const ctx=canvas.getContext("2d");

 const rad=ctx.createRadialGradient(128,236,10,128,136,134);
 rad.addColorStop(0,"rgba(255,250,235,0.72)");
 rad.addColorStop(0.26,"rgba(255,245,216,0.44)");
 rad.addColorStop(0.56,"rgba(255,238,198,0.18)");
 rad.addColorStop(0.82,"rgba(255,232,182,0.05)");
 rad.addColorStop(1,"rgba(255,230,175,0.0)");
 ctx.fillStyle=rad;
 ctx.fillRect(0,0,256,256);

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.needsUpdate=true;
 return tex;
}

function createLightPoolTexture(){
 const canvas=document.createElement("canvas");
 canvas.width=128;
 canvas.height=128;
 const ctx=canvas.getContext("2d");

 const grad=ctx.createRadialGradient(64,64,2,64,64,63);
 grad.addColorStop(0,"rgba(255,224,148,0.50)");
 grad.addColorStop(0.32,"rgba(255,208,118,0.26)");
 grad.addColorStop(0.64,"rgba(255,194,96,0.10)");
 grad.addColorStop(0.86,"rgba(255,184,84,0.03)");
 grad.addColorStop(1,"rgba(255,180,80,0.0)");

 ctx.fillStyle=grad;
 ctx.fillRect(0,0,128,128);

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.needsUpdate=true;
 return tex;
}

function buildBengaliBillboardTextures(){
 if(billboardTextureCache.length>0)return;
 bengaliBillboards.forEach(ad=>{
  const canvas=document.createElement("canvas");
  canvas.width=1024;
  canvas.height=512;
  const ctx=canvas.getContext("2d");

  const grad=ctx.createLinearGradient(0,0,1024,512);
  grad.addColorStop(0,ad.bg1);
  grad.addColorStop(1,ad.bg2);
  ctx.fillStyle=grad;
  ctx.fillRect(0,0,1024,512);

  ctx.fillStyle="rgba(255,255,255,0.07)";
  ctx.beginPath();
  ctx.arc(860,256,210,0,Math.PI*2);
  ctx.fill();

  ctx.strokeStyle=ad.accent;
  ctx.lineWidth=14;
  ctx.strokeRect(14,14,996,484);

  ctx.fillStyle=ad.accent;
  ctx.fillRect(54,48,260,54);
  ctx.fillStyle="#080808";
  ctx.font="900 28px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign="center";
  ctx.textBaseline="middle";
  ctx.fillText(ad.badge,184,76);

  ctx.fillStyle="#ffffff";
  ctx.font="900 58px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign="left";
  ctx.fillText(ad.headline,54,205);

  ctx.fillStyle=ad.accent;
  ctx.font="700 34px 'Noto Sans Bengali',sans-serif";
  ctx.fillText(ad.sub,54,295);

  ctx.fillStyle="rgba(0,0,0,0.45)";
  ctx.fillRect(14,405,996,93);
  ctx.fillStyle="#e2e8f0";
  ctx.font="700 26px 'Noto Sans Bengali',sans-serif";
  ctx.fillText("চট্টগ্রাম সিটি কর্পোরেশন অনুমোদিত বিজ্ঞাপন বোর্ড • CHATTOGRAM",54,452);

  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.magFilter=THREE.LinearFilter;
  tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;
  tex.anisotropy=getMaxAniso();
  tex.needsUpdate=true;
  sharedTextures.add(tex);
  billboardTextureCache.push(tex);
 });
}

function createWaterTexture(){
 const canvas=document.createElement("canvas");
 canvas.width=256;canvas.height=256;
 const ctx=canvas.getContext("2d");
 const g=ctx.createLinearGradient(0,0,256,256);
 g.addColorStop(0,"#0f475e");
 g.addColorStop(0.5,"#155b75");
 g.addColorStop(1,"#0d3f54");
 ctx.fillStyle=g;
 ctx.fillRect(0,0,256,256);
 for(let i=0;i<220;i++){
  const x=Math.random()*256,y=Math.random()*256,w=14+Math.random()*42;
  ctx.fillStyle=i%2===0?"rgba(145,222,240,0.14)":"rgba(5,32,46,0.24)";
  ctx.fillRect(x,y,w,2.0);
 }
 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=THREE.RepeatWrapping;
 tex.wrapT=THREE.RepeatWrapping;
 tex.repeat.set(8,8);
 tex.anisotropy=getMaxAniso();
 tex.needsUpdate=true;
 return tex;
}

function createWaterNormalMap(){
 const c=document.createElement("canvas");
 c.width=256;c.height=256;
 const ctx=c.getContext("2d");
 ctx.fillStyle="rgb(128,128,255)";
 ctx.fillRect(0,0,256,256);
 for(let y=0;y<256;y+=2){
  for(let x=0;x<256;x+=4){
   const wave=Math.sin(x*0.098+y*0.049)+Math.cos(x*0.049-y*0.147)*0.6;
   const nx=Math.round(128+wave*20);
   const ny=Math.round(128+Math.cos(y*0.12+x*0.05)*18);
   ctx.fillStyle=`rgb(${nx},${ny},248)`;
   ctx.fillRect(x,y,4,2);
  }
 }
 const t=new THREE.CanvasTexture(c);
 t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(10,10);
 t.needsUpdate=true;
 return t;
}

function _sobelNormalFromFBM(S, heightFn, strength){
 const c=document.createElement("canvas");
 c.width=S;c.height=S;
 const ctx=c.getContext("2d");
 const img=ctx.createImageData(S,S);
 const d=img.data;
 const h=new Float32Array(S*S);
 for(let y=0;y<S;y++){
  for(let x=0;x<S;x++) h[y*S+x]=heightFn(x,y,S);
 }
 const mask=S-1;
 for(let y=0;y<S;y++){
  for(let x=0;x<S;x++){
   const hL=h[y*S+((x-1)&mask)], hR=h[y*S+((x+1)&mask)];
   const hU=h[((y-1)&mask)*S+x], hD=h[((y+1)&mask)*S+x];
   const nx=(hL-hR)*strength, ny=(hU-hD)*strength, nz=1.0;
   const inv=1.0/Math.hypot(nx,ny,nz);
   const idx=(y*S+x)*4;
   d[idx]=Math.round((nx*inv*0.5+0.5)*255);
   d[idx+1]=Math.round((ny*inv*0.5+0.5)*255);
   d[idx+2]=Math.round((nz*inv*0.5+0.5)*255);
   d[idx+3]=255;
  }
 }
 ctx.putImageData(img,0,0);
 return c;
}

function createConcretePBRMaps(){
 const S=256;
 const c=_sobelNormalFromFBM(S,(x,y)=>{
  const n1=Math.sin(x*0.14)*Math.cos(y*0.14)*0.35;
  const n2=Math.sin(x*0.41+y*0.29)*0.18;
  const grain=((x*73856093^y*19349663)&255)/255*0.22;
  const seam=(x%64<2||y%64<2)?-0.38:0.0;
  return n1+n2+grain+seam;
 },1.85);
 const norm=new THREE.CanvasTexture(c);
 norm.wrapS=THREE.RepeatWrapping;norm.wrapT=THREE.RepeatWrapping;
 norm.repeat.set(3,3);
 norm.anisotropy=getMaxAniso();
 norm.needsUpdate=true;
 return norm;
}

function createTerrainNormalMap(){
 const S=256;
 const c=_sobelNormalFromFBM(S,(x,y)=>{
  const macro=Math.sin(x*0.073)*Math.cos(y*0.073)*0.45+Math.sin((x+y)*0.11)*0.25;
  const mid=Math.sin(x*0.28+1.2)*Math.cos(y*0.31)*0.20;
  const pebble=((x*374761393^y*668265263)&255)/255*0.16;
  return macro+mid+pebble;
 },2.25);
 const t=new THREE.CanvasTexture(c);
 t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(10,10);
 t.anisotropy=getMaxAniso();
 t.needsUpdate=true;
 return t;
}

function createAlphaLeafClusterTexture(hexA,hexB,blossomHex=null,seedOffset=1){
 const c=document.createElement("canvas");
 c.width=256;c.height=256;
 const ctx=c.getContext("2d");
 ctx.clearRect(0,0,256,256);
 const rng=(n)=>{
  const x=Math.sin((n+seedOffset*37.3)*127.1+311.7)*43758.5453;
  return x-Math.floor(x);
 };
 // Soft interior leaf mass to prevent mipmap alpha collapse without solid rectangle borders
 for(let i=0;i<185;i++){
  const ang=rng(i*3.1)*Math.PI*2;
  const dist=Math.pow(rng(i*5.7),0.60)*106;
  const x=128+Math.cos(ang)*dist;
  const y=128+Math.sin(ang)*dist;
  const rx=9+rng(i*7.3)*12;
  const ry=4.5+rng(i*11.1)*6.5;
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(ang+(rng(i*13.7)-0.5)*1.3);
  ctx.fillStyle=i%3===0?hexB:(i%6===0?"rgba(18,36,16,0.92)":hexA);
  ctx.beginPath();
  ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();
 }
 if(blossomHex){
  for(let b=0;b<54;b++){
   const ang=rng(400+b*4.3)*Math.PI*2;
   const dist=Math.pow(rng(500+b*6.1),0.68)*96;
   ctx.fillStyle=blossomHex;
   ctx.beginPath();
   ctx.arc(128+Math.cos(ang)*dist,128+Math.sin(ang)*dist,3.5+rng(600+b*2.9)*4.8,0,Math.PI*2);
   ctx.fill();
  }
 }
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 t.minFilter=THREE.LinearMipmapLinearFilter;
 t.magFilter=THREE.LinearFilter;
 t.anisotropy=(typeof renderer!=="undefined"&&renderer&&renderer.capabilities)?Math.min(4,renderer.capabilities.getMaxAnisotropy()):2;
 t.needsUpdate=true;
 return t;
}
function createFoliageTexture(hexA,hexB){
 const c=document.createElement("canvas");
 c.width=128;c.height=128;
 const ctx=c.getContext("2d");
 ctx.fillStyle=hexA;ctx.fillRect(0,0,128,128);
 for(let i=0;i<900;i++){
  ctx.fillStyle=i%2===0?hexB:"rgba(10,24,10,0.22)";
  ctx.beginPath();
  ctx.arc(Math.random()*128,Math.random()*128,1.5+Math.random()*2.5,0,Math.PI*2);
  ctx.fill();
 }
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(2,2);t.needsUpdate=true;
 return t;
}

function createRoadPBRMaps(){
 const w=512,h=512;
 const roughC=document.createElement("canvas");
 roughC.width=w;roughC.height=h;
 const rCtx=roughC.getContext("2d");
 const rImg=rCtx.createImageData(w,h);
 const rd=rImg.data;
 const invW=1/w;
 for(let y=0;y<h;y++){
  const v=y*invW;
  for(let x=0;x<w;x++){
   const u=x*invW;
   const idx=(y*w+x)*4;
   const macro=_toroidalFBM(u,v,4,3);
   const meso=_toroidalFBM(u+0.19,v+0.43,20,2);
   const grain=_toroidalHash(x,y,w);
   const tireCenters=[0.19,0.28,0.36,0.44,0.56,0.64,0.72,0.81];
   let tireWear=0;
   for(let ti=0;ti<tireCenters.length;ti++){
    const du=(u-tireCenters[ti])/0.032;
    tireWear+=Math.exp(-du*du);
   }
   tireWear=Math.min(1.0,tireWear);
   const val=Math.max(96,Math.min(244,Math.round(202+(macro-0.5)*34+(meso-0.5)*28+(grain-0.5)*32-tireWear*56)));
   rd[idx]=rd[idx+1]=rd[idx+2]=val;
   rd[idx+3]=255;
  }
 }
 rCtx.putImageData(rImg,0,0);
 const roughTex=new THREE.CanvasTexture(roughC);
 roughTex.wrapS=THREE.RepeatWrapping;roughTex.wrapT=THREE.RepeatWrapping;
 roughTex.repeat.set(1,1);
 roughTex.colorSpace=THREE.NoColorSpace;
 roughTex.minFilter=THREE.LinearMipmapLinearFilter;
 roughTex.magFilter=THREE.LinearFilter;
 roughTex.anisotropy=getMaxAniso();
 roughTex.needsUpdate=true;

 const normS=512;
 const normC=document.createElement("canvas");
 normC.width=normS;normC.height=normS;
 const nCtx=normC.getContext("2d");
 const nImg=nCtx.createImageData(normS,normS);
 const nd=nImg.data;
 const hMap=new Float32Array(normS*normS);
 const invN=1/normS;
 for(let y=0;y<normS;y++){
  const v=y*invN;
  for(let x=0;x<normS;x++){
   const u=x*invN;
   const macro=_toroidalFBM(u,v,8,3)*0.45;
   const agg=_toroidalFBM(u+0.37,v+0.61,48,2)*0.35;
   const fine=_toroidalHash(x,y,normS)*0.20;
   hMap[y*normS+x]=macro+agg+fine;
  }
 }
 const strength=1.95;
 for(let y=0;y<normS;y++){
  const ym=(y-1+normS)%normS,yp=(y+1)%normS;
  for(let x=0;x<normS;x++){
   const xm=(x-1+normS)%normS,xp=(x+1)%normS;
   const dx=(hMap[y*normS+xp]-hMap[y*normS+xm])*strength;
   const dy=(hMap[yp*normS+x]-hMap[ym*normS+x])*strength;
   const invLen=1/Math.hypot(dx,dy,1.0);
   const idx=(y*normS+x)*4;
   nd[idx]=Math.round((-dx*invLen*0.5+0.5)*255);
   nd[idx+1]=Math.round((-dy*invLen*0.5+0.5)*255);
   nd[idx+2]=Math.round((invLen*0.5+0.5)*255);
   nd[idx+3]=255;
  }
 }
 nCtx.putImageData(nImg,0,0);
 const normTex=new THREE.CanvasTexture(normC);
 normTex.wrapS=THREE.RepeatWrapping;normTex.wrapT=THREE.RepeatWrapping;
 normTex.repeat.set(1,1);
 normTex.colorSpace=THREE.NoColorSpace;
 normTex.minFilter=THREE.LinearMipmapLinearFilter;
 normTex.magFilter=THREE.LinearFilter;
 normTex.anisotropy=getMaxAniso();
 normTex.needsUpdate=true;
 return{roughTex,normTex};
}

function createGlowSpriteTexture(){
 const c=document.createElement("canvas");
 c.width=128;c.height=128;
 const ctx=c.getContext("2d");
 const g=ctx.createRadialGradient(64,64,2,64,64,62);
 g.addColorStop(0,"rgba(255,255,255,1)");
 g.addColorStop(0.22,"rgba(255,245,210,0.65)");
 g.addColorStop(0.55,"rgba(255,225,160,0.18)");
 g.addColorStop(1,"rgba(255,200,120,0)");
 ctx.fillStyle=g;
 ctx.fillRect(0,0,128,128);
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 return t;
}

const roadPBR=createRoadPBRMaps();
const waterNormalTex=createWaterNormalMap();
const concreteNormalTex=createConcretePBRMaps();
const terrainNormalTex=createTerrainNormalMap();
const glowSpriteTex=createGlowSpriteTexture();
const waterTexture=createWaterTexture();
function createViaductAsphaltTexture(){
 const S=512;
 const canvas=document.createElement("canvas");
 canvas.width=S;canvas.height=S;
 const ctx=canvas.getContext("2d");
 const img=ctx.createImageData(S,S);
 const d=img.data;
 const invS=1/S;
 for(let y=0;y<S;y++){
  const v=y*invS;
  for(let x=0;x<S;x++){
   const u=x*invS;
   const idx=(y*S+x)*4;
   const macro=_toroidalFBM(u,v,4,3);
   const meso=_toroidalFBM(u+0.23,v+0.41,20,2);
   const grain=_toroidalHash(x,y,S);
   // 2-lane proportional tire-wear tracks (u=0..1 across full deck)
   const tireCenters=[0.22,0.34,0.66,0.78];
   let tireWear=0;
   for(let ti=0;ti<tireCenters.length;ti++){
    const du=(u-tireCenters[ti])/0.045;
    tireWear+=Math.exp(-du*du);
   }
   tireWear=Math.min(1.0,tireWear);
   const stoneMask=grain>0.91?(grain-0.91)*150:(grain<0.07?-(0.07-grain)*110:0);
   const base=86+(macro-0.5)*14+(meso-0.5)*11+(grain-0.5)*7+stoneMask*0.55-tireWear*18.0;
   d[idx]=Math.max(28,Math.min(135,Math.round(base-1)));
   d[idx+1]=Math.max(30,Math.min(137,Math.round(base)));
   d[idx+2]=Math.max(34,Math.min(142,Math.round(base+4)));
   d[idx+3]=255;
  }
 }
 ctx.putImageData(img,0,0);
 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=THREE.RepeatWrapping;
 tex.wrapT=THREE.RepeatWrapping;
 tex.minFilter=THREE.LinearMipmapLinearFilter;
 tex.magFilter=THREE.LinearFilter;
 tex.generateMipmaps=true;
 tex.anisotropy=getMaxAniso();
 tex.needsUpdate=true;
 return tex;
}
const roadTexture=createRoadTexture();
const viaductAsphaltTex=createViaductAsphaltTexture();
const bTex1=createBuildingTexture("#94897a","#6e6355");
const bTex2=createBuildingTexture("#a89b85","#7a6f5d");
const bTex3=createBuildingTexture("#72797c","#4f5558");
const bTexCommercial=createBuildingTexture("#364d63","#1e2d3b",true);
const bTexTerracotta=createBuildingTexture("#9e6349","#6e412e");
const bTexRural=createBuildingTexture("#c9bca4","#8c7a5b");
const bTexResort=createBuildingTexture("#eef2f6","#38bdf8",true);
const bTexHillWood=createBuildingTexture("#8b6a46","#4f3922");
const bTexIndustrial=createBuildingTexture("#5d6670","#333a42");
const beamTexture=createHeadlightBeamTexture();
const lightPoolTexture=createLightPoolTexture();

function material(color,roughness=.8,metalness=0,map=null){
 const opts={color,roughness,metalness,transparent:false,opacity:1.0};
 if(map)opts.map=map;
 return new THREE.MeshStandardMaterial(opts);
}

function createDividerKerbTexture(c1,c2){
 const c=document.createElement("canvas");
 c.width=512;c.height=128;
 const ctx=c.getContext("2d");
 ctx.fillStyle=c1;
 ctx.fillRect(0,0,256,128);
 ctx.fillStyle=c2;
 ctx.fillRect(256,0,256,128);
 // Smooth soft concrete joint seams between kerb blocks (no harsh aliasing)
 const j1=ctx.createLinearGradient(0,0,10,0);
 j1.addColorStop(0,"rgba(0,0,0,0.38)");j1.addColorStop(1,"rgba(0,0,0,0)");
 ctx.fillStyle=j1;ctx.fillRect(0,0,10,128);
 const j2=ctx.createLinearGradient(251,0,261,0);
 j2.addColorStop(0,"rgba(0,0,0,0)");j2.addColorStop(0.5,"rgba(0,0,0,0.42)");j2.addColorStop(1,"rgba(0,0,0,0)");
 ctx.fillStyle=j2;ctx.fillRect(251,0,10,128);
 // Smooth top bevel sunlight highlight & subtle road-splash gradient at base
 const g=ctx.createLinearGradient(0,0,0,128);
 g.addColorStop(0,"rgba(255,255,255,0.18)");
 g.addColorStop(0.16,"rgba(0,0,0,0)");
 g.addColorStop(0.76,"rgba(0,0,0,0.08)");
 g.addColorStop(1,"rgba(0,0,0,0.36)");
 ctx.fillStyle=g;
 ctx.fillRect(0,0,512,128);
 const t=new THREE.CanvasTexture(c);
 t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=THREE.RepeatWrapping;
 t.wrapT=THREE.ClampToEdgeWrapping;
 t.anisotropy=getMaxAniso();
 t.needsUpdate=true;
 return t;
}
const dividerKerbBYTex=createDividerKerbTexture("#d6a528","#26292e");
const dividerKerbBWTex=createDividerKerbTexture("#e4e2dc","#282c32");

const M={
 road:new THREE.MeshStandardMaterial({color:0x787d85,roughness:0.86,metalness:0.04,map:roadTexture,roughnessMap:roadPBR.roughTex,normalMap:roadPBR.normTex,normalScale:new THREE.Vector2(0.35,0.35)}),
 roadVertexDry:new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.78,metalness:0.06,envMapIntensity:0.92,map:roadTexture,roughnessMap:roadPBR.roughTex,normalMap:roadPBR.normTex,normalScale:new THREE.Vector2(0.52,0.52)}),
 roadVertexWet:new THREE.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:0.18,metalness:0.12,clearcoat:0.78,clearcoatRoughness:0.14,map:roadTexture,roughnessMap:roadPBR.roughTex,normalMap:roadPBR.normTex,normalScale:new THREE.Vector2(0.24,0.24),envMapIntensity:1.38}),
 shoulderVertexMat:new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.95,metalness:0.0,map:createOrganicTerrainTexture("#6d6253","#544b3f"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.45,0.45)}),
 asphaltPatchMat:new THREE.MeshStandardMaterial({color:0x1b1e23,roughness:0.93,metalness:0.02,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),
 wetRoad:new THREE.MeshPhysicalMaterial({color:0x5b636e,roughness:0.16,metalness:0.12,clearcoat:0.80,clearcoatRoughness:0.14,map:roadTexture,roughnessMap:roadPBR.roughTex,normalMap:roadPBR.normTex,normalScale:new THREE.Vector2(0.20,0.20),envMapIntensity:1.38}),
 flyoverAsphalt:new THREE.MeshStandardMaterial({color:0x949aa4,roughness:0.82,metalness:0.04,map:viaductAsphaltTex,roughnessMap:roadPBR.roughTex,normalMap:roadPBR.normTex,normalScale:new THREE.Vector2(0.36,0.36)}),
 flyoverConcrete:new THREE.MeshStandardMaterial({color:0x76726a,roughness:0.90,metalness:0.02,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.35,0.35)}),
 flyoverPillar:new THREE.MeshStandardMaterial({color:0x605c54,roughness:0.92,metalness:0.02,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.35,0.35)}),
 sidewalk:new THREE.MeshStandardMaterial({color:0x8e8a80,roughness:0.89,metalness:0.02,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.32,0.32)}),
 roadShoulder:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.95,metalness:0.0,map:createOrganicTerrainTexture("#6d6253","#544b3f"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.45,0.45)}),
 drain:material(0x16181a,.95),
 grass:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.94,metalness:0.0,map:createOrganicTerrainTexture("#3b572e","#4e6e3c"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.4,0.4)}),
 apronVertexMat:new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.94,metalness:0.0,map:createOrganicTerrainTexture("#4d6b3b","#5e7c49"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.45,0.45)}),
 urbanPavedApron:new THREE.MeshStandardMaterial({color:0xd2cec6,roughness:0.88,metalness:0.02,map:createUrbanPavedTexture(),normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.36,0.36)}),
 urbanApronVertexMat:new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.88,metalness:0.02,map:createUrbanPavedTexture(),normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.38,0.38)}),
 forestSoil:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.96,metalness:0.0,map:createOrganicTerrainTexture("#2c3822","#3c492a"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.5,0.5)}),
 ruralSoil:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.94,metalness:0.0,map:createOrganicTerrainTexture("#4e6a32","#658042"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.42,0.42)}),
 coastalSandGrass:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.95,metalness:0.0,map:createOrganicTerrainTexture("#9c8f68","#747c52"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.38,0.38)}),
 coastalShrubMat:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.88,metalness:0.0,alphaTest:0.40,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#3f6e44","#5c915b")}),
 bushDarkMat:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.90,metalness:0.0,alphaTest:0.40,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#1f4222","#346335")}),
 palmFrondMat:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.84,metalness:0.0,alphaTest:0.40,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#2d6332","#4b914b")}),
 grassBladeMat:(()=>{
  const c=document.createElement("canvas");c.width=128;c.height=128;const ctx=c.getContext("2d");
  ctx.clearRect(0,0,128,128);
  for(let b=0;b<28;b++){
   const bx=8+Math.random()*112,bh=55+Math.random()*65,lean=(Math.random()-0.5)*22;
   const g=ctx.createLinearGradient(bx,128,bx+lean,128-bh);
   g.addColorStop(0,"#24421d");g.addColorStop(0.6,"#3e6e2e");g.addColorStop(1,"#6fa346");
   ctx.strokeStyle=g;ctx.lineWidth=3+Math.random()*3;
   ctx.beginPath();ctx.moveTo(bx,128);ctx.quadraticCurveTo(bx+lean*0.4,128-bh*0.5,bx+lean,128-bh);ctx.stroke();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({color:0xffffff,map:t,alphaTest:0.35,side:THREE.DoubleSide,roughness:0.86,metalness:0.0});
 })(),
 hillGrass:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.94,metalness:0.0,map:createOrganicTerrainTexture("#2f4f28","#436634"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.58,0.58)}),
 hillVertexMat:new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:0.93,metalness:0.0,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.62,0.62)}),
 rockFace:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.92,metalness:0.02,map:createOrganicTerrainTexture("#695c4e","#4b453d"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.75,0.75)}),
 bambooGreen:material(0x4c7c32,.75),
 divider:new THREE.MeshStandardMaterial({color:0xb5b0a4,roughness:0.86,metalness:0.02,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.3,0.3)}),
 dividerStripe:material(0x181818,.8),
 dividerKerbBY:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.84,metalness:0.04,map:dividerKerbBYTex,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.32,0.32)}),
 dividerKerbBW:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.84,metalness:0.04,map:dividerKerbBWTex,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.32,0.32)}),
 dividerFenceGreen:new THREE.MeshStandardMaterial({color:0x114b30,roughness:0.45,metalness:0.65}),
 flowerMagenta:new THREE.MeshStandardMaterial({color:0xb02858,roughness:0.84,metalness:0.0}),
 flowerRed:new THREE.MeshStandardMaterial({color:0xb5322c,roughness:0.84,metalness:0.0}),
 flowerAmber:new THREE.MeshStandardMaterial({color:0xc98524,roughness:0.84,metalness:0.0}),
 black:material(0x181a1e,.76,.06),
 steel:material(0x586068,.44,.76),
 white:material(0xe7e0d6,.62,.04),
 glass:new THREE.MeshPhysicalMaterial({color:0x061018,roughness:0.02,metalness:0.16,clearcoat:1.0,clearcoatRoughness:0.02,ior:1.54,reflectivity:1.0,envMapIntensity:2.25}),
 gold:material(0xd4af37,.28,.65),
 tree:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.86,metalness:0.0,alphaTest:0.42,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#2d5731","#488249")}),
 treeLight:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.84,metalness:0.0,alphaTest:0.42,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#3b6b3e","#5a9458")}),
 sirishTree:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.86,metalness:0.0,alphaTest:0.42,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#214a27","#386b3e")}),
 krishnachuraTree:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.82,metalness:0.0,alphaTest:0.42,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#2c5e2e","#3f7a3f","#e63926")}),
 jarulTree:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.84,metalness:0.0,alphaTest:0.42,side:THREE.DoubleSide,map:createAlphaLeafClusterTexture("#2f5e32","#457a47","#9353c9")}),
 potholeMat:new THREE.MeshStandardMaterial({color:0x111316,roughness:0.95,metalness:0.04,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),
 trunk:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.94,metalness:0.0,map:createOrganicTerrainTexture("#5c3e28","#422b1a"),normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.45,0.45)}),
 building1:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.90,metalness:0.04,map:bTex1,roughnessMap:bTex1.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.28,0.28),emissive:0xffd27d,emissiveMap:bTex1.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:0.95}),
 building2:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.90,metalness:0.04,map:bTex2,roughnessMap:bTex2.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.28,0.28),emissive:0xffd27d,emissiveMap:bTex2.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:0.95}),
 building3:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.88,metalness:0.06,map:bTex3,roughnessMap:bTex3.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.28,0.28),emissive:0xffd27d,emissiveMap:bTex3.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:1.0}),
 buildingComm:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.38,metalness:0.55,map:bTexCommercial,roughnessMap:bTexCommercial.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.16,0.16),emissive:0xffde94,emissiveMap:bTexCommercial.userData.emissiveMap,emissiveIntensity:0.15,envMapIntensity:1.30}),
 buildingTerra:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.90,metalness:0.04,map:bTexTerracotta,roughnessMap:bTexTerracotta.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.32,0.32),emissive:0xffd27d,emissiveMap:bTexTerracotta.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:0.9}),
 buildingRural:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.93,metalness:0.02,map:bTexRural,roughnessMap:bTexRural.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.26,0.26),emissive:0xffcf75,emissiveMap:bTexRural.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:0.8}),
 buildingResort:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.50,metalness:0.20,map:bTexResort,roughnessMap:bTexResort.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.16,0.16),emissive:0xffe4a8,emissiveMap:bTexResort.userData.emissiveMap,emissiveIntensity:0.05,envMapIntensity:1.15}),
 buildingHillWood:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.88,metalness:0.02,map:bTexHillWood,roughnessMap:bTexHillWood.userData.roughnessMap,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.24,0.24),emissive:0xffc870,emissiveMap:bTexHillWood.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:0.78}),
 buildingIndustrial:new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.62,metalness:0.38,map:bTexIndustrial,roughnessMap:bTexIndustrial.userData.roughnessMap,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.30,0.30),emissive:0xffd27d,emissiveMap:bTexIndustrial.userData.emissiveMap,emissiveIntensity:0.0,envMapIntensity:0.95}),
 policeBlue:material(0x163d7a,.35,.4),
 policeWhite:material(0xf2f4f8,.4,.2),
 policeBeaconBlue:new THREE.MeshBasicMaterial({color:0x1e90ff}),
 policeBeaconRed:new THREE.MeshBasicMaterial({color:0xff2424}),
 orangeCone:material(0xe8611a,.5,.1),
 red:new THREE.MeshStandardMaterial({color:0xff2820,emissive:0xff2218,emissiveIntensity:1.75,roughness:0.2}),
 tailRunning:new THREE.MeshStandardMaterial({color:0xb81414,emissive:0xd91818,emissiveIntensity:0.85,roughness:0.3}),
 darkRed:new THREE.MeshBasicMaterial({color:0x5a0909}),
 signalGreen:new THREE.MeshStandardMaterial({color:0x16a34a,emissive:0x15803d,emissiveIntensity:0.28,roughness:0.40,metalness:0.12}),
 trafficTail:new THREE.MeshBasicMaterial({color:0xff1e1e}),
 trafficHead:new THREE.MeshBasicMaterial({color:0xfff7dc}),
 headLampOn:new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff6d8,emissiveIntensity:2.0,roughness:0.1}),
 headLampOff:material(0xdce6f0,.2,.4),
 reverseLampOn:new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xeef6ff,emissiveIntensity:1.5,roughness:0.2}),
 amber:new THREE.MeshStandardMaterial({color:0xf59e0b,emissive:0xd97706,emissiveIntensity:0.35,roughness:0.35,metalness:0.18}),
 lamp:new THREE.MeshStandardMaterial({color:0xffe49e,emissive:0xffcb66,emissiveIntensity:1.6,roughness:0.3}),
 lampOff:material(0x706c61,.5,.3),
 streetLampBulb:new THREE.MeshStandardMaterial({color:0xffe49e,emissive:0xffc864,emissiveIntensity:0.0,roughness:0.35}),
 shopSignGlow:new THREE.MeshStandardMaterial({color:0xffe6a3,emissive:0xffc966,emissiveIntensity:0.0,roughness:0.4}),
 streetPool:new THREE.MeshBasicMaterial({
  map:lightPoolTexture,
  transparent:true,
  opacity:0.65,
  blending:THREE.AdditiveBlending,
  depthWrite:false,
  polygonOffset:true,
  polygonOffsetFactor:-2,
  polygonOffsetUnits:-2
 }),
 trafficGlow:new THREE.MeshBasicMaterial({
  color:0xffffff,
  map:(function(){
   if(window._contactShadowTex)return window._contactShadowTex;
   const c=document.createElement("canvas");
   c.width=128;c.height=128;
   const ctx=c.getContext("2d");
   const g=ctx.createRadialGradient(64,64,6,64,64,60);
   g.addColorStop(0.0,"rgba(4,6,10,0.88)");
   g.addColorStop(0.38,"rgba(4,6,10,0.68)");
   g.addColorStop(0.72,"rgba(6,8,12,0.24)");
   g.addColorStop(1.0,"rgba(6,8,12,0.0)");
   ctx.fillStyle=g;
   ctx.fillRect(0,0,128,128);
   const tex=new THREE.CanvasTexture(c);
   tex.colorSpace=THREE.SRGBColorSpace;
   window._contactShadowTex=tex;
   return tex;
  })(),
  transparent:true,
  opacity:0.90,
  blending:THREE.NormalBlending,
  depthWrite:false,
  polygonOffset:true,
  polygonOffsetFactor:-1,
  polygonOffsetUnits:-1
 }),
 patengaKerbAO:new THREE.MeshBasicMaterial({
  map:(function(){
   const c=document.createElement("canvas");c.width=64;c.height=16;
   const ctx=c.getContext("2d");
   const g=ctx.createLinearGradient(0,0,64,0);
   g.addColorStop(0.0,"rgba(8,10,14,0.68)");
   g.addColorStop(0.32,"rgba(10,12,16,0.30)");
   g.addColorStop(1.0,"rgba(10,12,16,0.0)");
   ctx.fillStyle=g;ctx.fillRect(0,0,64,16);
   const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.ClampToEdgeWrapping;t.wrapT=THREE.RepeatWrapping;return t;
  })(),
  transparent:true,
  opacity:0.85,
  depthWrite:false,
  polygonOffset:true,
  polygonOffsetFactor:-2,
  polygonOffsetUnits:-2
 }),
 green:material(0x1b5235,.72,.04),
 legunaTeal:material(0x175e58,.52,.15),
 tarpBlue:material(0x24467a,.88,.02),
 tarpOrange:material(0xb56522,.88,.02),
 puddleWater:new THREE.MeshPhysicalMaterial({
  color:0x16242b,roughness:0.07,metalness:0.12,clearcoat:0.78,clearcoatRoughness:0.08,
  transparent:true,opacity:0.80,envMapIntensity:1.15,
  polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2
 }),
 lake:new THREE.MeshPhysicalMaterial({color:0x11585e,roughness:0.08,metalness:0.10,clearcoat:0.95,clearcoatRoughness:0.05,map:waterTexture,normalMap:waterNormalTex,normalScale:new THREE.Vector2(0.45,0.45),envMapIntensity:1.85,transparent:true,opacity:0.95}),
 hillSlopeDark:new THREE.MeshStandardMaterial({color:0x274524,roughness:0.95,metalness:0.0,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.55,0.55)}),
 hillRockCut:new THREE.MeshStandardMaterial({color:0x87563c,roughness:0.91,metalness:0.02,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.70,0.70)}),
 sand:new THREE.MeshStandardMaterial({color:0xd2bc92,roughness:0.95,metalness:0.0,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.35,0.35)}),
 railSteel:material(0x70777b,.32,.8),
 railSleeper:material(0x493a2c,.95),
 trainGreen:material(0x0b5d2b,.42,.25),
 trainRed:material(0xa82428,.48,.16),
 trainGold:material(0xc49c3b,.38,.48),
 trainGlass:material(0x152b36,.12,.45),
 windowLight:new THREE.MeshBasicMaterial({color:0xe8c97a}),
 line:new THREE.MeshStandardMaterial({color:0xf5f2ea,roughness:0.70,metalness:0.0,emissive:0x1a1a17,emissiveIntensity:0.38,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),
 yellow:new THREE.MeshStandardMaterial({color:0xf0b828,roughness:0.68,metalness:0.0,emissive:0x2a1c02,emissiveIntensity:0.40,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),
 expansionJoint:new THREE.MeshStandardMaterial({color:0x4a525c,roughness:0.46,metalness:0.72,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
 patengaSteel:new THREE.MeshStandardMaterial({color:0xc2cad2,roughness:0.30,metalness:0.80}),
 patengaCasing:new THREE.MeshStandardMaterial({color:0x142233,roughness:0.42,metalness:0.58}),
 patengaBlueFrame:new THREE.MeshStandardMaterial({color:0x0d4a82,roughness:0.42,metalness:0.22}),
 wire:new THREE.LineBasicMaterial({color:0x16181c}),
 distantHill:new THREE.MeshStandardMaterial({color:0x486346,roughness:0.96,metalness:0.0,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.40,0.40)}),
 tinRoof:new THREE.MeshStandardMaterial({color:0x5d6b72,roughness:0.58,metalness:0.42,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.28,0.28)}),
 brickWall:new THREE.MeshStandardMaterial({color:0x854938,roughness:0.93,metalness:0.0,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.45,0.45)}),
 tarpGreen:material(0x1f5434,.88,.02),
 wood:new THREE.MeshStandardMaterial({color:0x6e4a2b,roughness:0.90,metalness:0.02,normalMap:terrainNormalTex,normalScale:new THREE.Vector2(0.35,0.35)})
};

[
 M.trafficGlow.map,waterTexture,waterNormalTex,concreteNormalTex,dividerKerbBYTex,dividerKerbBWTex,terrainNormalTex,roadPBR.roughTex,roadPBR.normTex,glowSpriteTex,
 roadTexture,bTex1,bTex2,bTex3,bTexCommercial,bTexTerracotta,bTexRural,bTexResort,bTexHillWood,bTexIndustrial,beamTexture,lightPoolTexture,
 M.tree.map,M.treeLight.map,M.sirishTree.map,M.krishnachuraTree.map,M.jarulTree.map,
 M.coastalShrubMat.map,M.bushDarkMat.map,M.palmFrondMat.map,M.grassBladeMat.map
].forEach(t=>{if(t)sharedTextures.add(t);});

const boxGeo=new RoundedBoxGeometry(1,1,1,2,0.08);
const sculptedBlockGeoCache=new Map();
function getSculptedBlockGeo(w,h,d){
 const aw=Math.max(0.01,Math.abs(w)),ah=Math.max(0.01,Math.abs(h)),ad=Math.max(0.01,Math.abs(d));
 const rw=Math.round(aw*20)/20,rh=Math.round(ah*20)/20,rd=Math.round(ad*20)/20;
 const key=`${rw}_${rh}_${rd}`;
 let g=sculptedBlockGeoCache.get(key);
 if(!g){
  const minDim=Math.min(rw,rh,rd);
  const rad=Math.min(0.14,Math.max(0.006,minDim*0.16));
  g=new RoundedBoxGeometry(rw,rh,rd,2,rad);
  sculptedBlockGeoCache.set(key,g);
  protectedGeos.add(g);
 }
 return {geo:g,sx:aw/rw,sy:ah/rh,sz:ad/rd};
}
const sphereGeo=new THREE.SphereGeometry(1,14,10);
const cylGeo=new THREE.CylinderGeometry(1,1,1,12);
const coneGeo=new THREE.ConeGeometry(1,1,9);
const trafficGlowGeo=new THREE.PlaneGeometry(1,1);
const streetPoolGeo=new THREE.PlaneGeometry(20,26);
const cityBusBoardGeo=new THREE.PlaneGeometry(2.05,.34);
const billboardPlaneGeo=new THREE.PlaneGeometry(13.5,6.6);
const billboardRoofGeo=new THREE.PlaneGeometry(11.5,5.6);
const puddleGeo=new THREE.PlaneGeometry(1,1);
const shopBannerGeo=new THREE.PlaneGeometry(1,0.92);
const roadsideBoardGeo=new THREE.PlaneGeometry(4.6,1.15);
const rangamatiSignGeo=new THREE.PlaneGeometry(2.4,1.2);

const protectedGeos=new Set([
 boxGeo,sphereGeo,cylGeo,coneGeo,trafficGlowGeo,streetPoolGeo,
 cityBusBoardGeo,billboardPlaneGeo,billboardRoofGeo,puddleGeo,
 shopBannerGeo,roadsideBoardGeo,rangamatiSignGeo
]);
const protectedMats=new Set(Object.values(M));

const ASSET_CLASSIFICATION_REGISTRY=Object.freeze({
 hero:{
  player_vehicle:{scaleUnit:"m",origin:"center_ground",orientation:"-Z_forward",collision:"OBB_playerVehicleDims",lodTiers:[0],disposal:"vehicleBody_rebuild",mobileBudget:{maxTris:14000}},
  glb_vehicle:{scaleUnit:"m",origin:"center_ground",orientation:"-Z_forward",collision:"OBB_customCarDims",lodTiers:[0],disposal:"customGlbProtectedSets",mobileBudget:{maxTris:28000}},
  hero_landmark:{scaleUnit:"m",origin:"ground_anchor",orientation:"road_normal",collision:"corridor_clearance",lodTiers:[0,1,2],disposal:"chunk_disposeGroup",mobileBudget:{maxDrawCallsPerChunk:6}}
 },
 modular:{
  building_urban:{scaleUnit:"m",origin:"base_center",orientation:"road_facing",collision:"corridor_clearance",lodTiers:[1,2],disposal:"chunk_disposeGroup",mobileBudget:{farCullM:1120}},
  building_rural:{scaleUnit:"m",origin:"base_center",orientation:"road_facing",collision:"corridor_clearance",lodTiers:[1,2],disposal:"chunk_disposeGroup",mobileBudget:{farCullM:960}},
  flyover_segment:{scaleUnit:"m",origin:"world_slice",orientation:"road_tangent",collision:"flyover_deck_bounds",lodTiers:[0,1,2],disposal:"chunk_disposeGroup",mobileBudget:{maxSlicesPerChunk:28}},
  street_furniture:{scaleUnit:"m",origin:"base_center",orientation:"road_tangent",collision:"shoulder_clearance",lodTiers:[0,1],disposal:"chunk_disposeGroup_batched",mobileBudget:{instancedThreshold:4}}
 },
 instanced:{
  vegetation_tree:{scaleUnit:"m",origin:"root_base",orientation:"random_yaw",collision:"non_blocking",lodTiers:[0,1],disposal:"chunk_disposeGroup_instanced",mobileBudget:{maxInstancesPerChunk:62}},
  vegetation_understory:{scaleUnit:"m",origin:"root_base",orientation:"random_yaw",collision:"non_blocking",lodTiers:[0],disposal:"chunk_disposeGroup_instanced",mobileBudget:{maxInstancesPerChunk:84}},
  terrain_rock:{scaleUnit:"m",origin:"base_center",orientation:"random_yaw",collision:"non_blocking",lodTiers:[0,1],disposal:"chunk_disposeGroup_instanced",mobileBudget:{maxInstancesPerChunk:18}},
  roadside_prop:{scaleUnit:"m",origin:"base_center",orientation:"road_tangent",collision:"shoulder_clearance",lodTiers:[0,1],disposal:"chunk_disposeGroup_instanced",mobileBudget:{maxInstancesPerChunk:40}}
 }
});

// Cached shared materials for traffic vehicles, pedestrians, and billboards
const trafficPaintCache=new Map();
function getTrafficPaintMat(hex,finish="gloss"){
 const key=hex+"_"+finish;
 if(trafficPaintCache.has(key))return trafficPaintCache.get(key);
 const isComm=(finish==="commercial");
 const mat=new THREE.MeshPhysicalMaterial({
  color:hex,
  roughness:isComm?0.36:0.22,
  metalness:isComm?0.20:0.34,
  clearcoat:isComm?0.44:0.82,
  clearcoatRoughness:isComm?0.22:0.09,
  envMapIntensity:isComm?1.05:1.25
 });
 trafficPaintCache.set(key,mat);
 protectedMats.add(mat);
 return mat;
}

const pedSkinMats=[0xc58e68,0xb37c59,0x996548,0xd49f7d].map(c=>{
 const m=material(c,.8);
 protectedMats.add(m);
 return m;
});
const pedOutfitMats=[0x1d4ed8,0x047857,0xb91c1c,0xd97706,0xf3f4f6,0x374151,0x7c3aed].map(c=>{
 const m=material(c,.85);
 protectedMats.add(m);
 return m;
});
const pedPantMat=material(0x1f2937,.9);
protectedMats.add(pedPantMat);

const billboardMatCache=new Map();
function getBillboardMat(texIdx,tex){
 if(billboardMatCache.has(texIdx))return billboardMatCache.get(texIdx);
 const mat=new THREE.MeshBasicMaterial({map:tex,toneMapped:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 billboardMatCache.set(texIdx,mat);
 protectedMats.add(mat);
 return mat;
}

function addBox(parent,w,h,d,mat,x,y,z,castShadow=true){
 const aw=Math.abs(w),ah=Math.abs(h),ad=Math.abs(d);
 let m;
 // Thin rod-like parts -> smooth cylindrical 3D tubes instead of boxy bars
 if(aw<0.13&&ad<0.13&&ah>aw*1.8){
  m=new THREE.Mesh(cylGeo,mat);
  m.scale.set(aw*0.5,ah,ad*0.5);
 }else if(aw<0.13&&ah<0.13&&ad>aw*1.8){
  m=new THREE.Mesh(cylGeo,mat);
  m.rotation.x=Math.PI*0.5;
  m.scale.set(aw*0.5,ad,ah*0.5);
 }else if(ah<0.13&&ad<0.13&&aw>ah*1.8){
  m=new THREE.Mesh(cylGeo,mat);
  m.rotation.z=Math.PI*0.5;
  m.scale.set(ah*0.5,aw,ad*0.5);
 }else{
  const sb=getSculptedBlockGeo(aw,ah,ad);
  m=new THREE.Mesh(sb.geo,mat);
  m.scale.set(sb.sx,sb.sy,sb.sz);
 }
 m.position.set(x,y,z);
 m.castShadow=castShadow;
 m.receiveShadow=true;
 parent.add(m);
 return m;
}

function addSphere(parent,rx,ry,rz,mat,x,y,z){
 const m=new THREE.Mesh(sphereGeo,mat);
 m.scale.set(rx,ry,rz);
 m.position.set(x,y,z);
 m.castShadow=true;
 parent.add(m);
 return m;
}

function addCylinder(parent,radius,height,mat,x,y,z){
 const m=new THREE.Mesh(cylGeo,mat);
 m.scale.set(radius,height,radius);
 m.position.set(x,y,z);
 m.castShadow=true;
 parent.add(m);
 return m;
}

function isDescendantOf(obj,root){
 let cur=obj;
 while(cur){
  if(cur===root)return true;
  cur=cur.parent;
 }
 return false;
}

function disposeGroup(group){
 if(typeof cleanupPatengaDynamicChunk==="function")cleanupPatengaDynamicChunk(group);
 for(let i=streetLightPools.length-1;i>=0;i--){
  const pool=streetLightPools[i];
  if(!pool||!pool.parent||isDescendantOf(pool,group)){
   streetLightPools.splice(i,1);
  }
 }
 for(let i=streetLightAnchors.length-1;i>=0;i--){
  const a=streetLightAnchors[i];
  if(!a||!a.group||!a.group.parent||isDescendantOf(a.group,group)){
   streetLightAnchors.splice(i,1);
  }
 }
 for(let i=dynamicTollBars.length-1;i>=0;i--){
  const bar=dynamicTollBars[i];
  if(!bar||!bar.pivot||!bar.pivot.parent||isDescendantOf(bar.pivot,group)){
   dynamicTollBars.splice(i,1);
  }
 }
 for(let i=policeCarLights.length-1;i>=0;i--){
  const pl=policeCarLights[i];
  if(!pl||!pl.blue||!pl.blue.parent||isDescendantOf(pl.blue,group)){
   policeCarLights.splice(i,1);
  }
 }
 for(let i=animatedPedestrians.length-1;i>=0;i--){
  const ped=animatedPedestrians[i];
  if(!ped||!ped.group||!ped.group.parent||isDescendantOf(ped.group,group)){
   animatedPedestrians.splice(i,1);
  }
 }
 if(typeof animatedTrafficPolice!=="undefined"){
  for(let i=animatedTrafficPolice.length-1;i>=0;i--){
   const tp=animatedTrafficPolice[i];
   if(!tp||!tp.group||!tp.group.parent||isDescendantOf(tp.group,group)){
    animatedTrafficPolice.splice(i,1);
   }
  }
 }
 for(let i=trafficSignals.length-1;i>=0;i--){
  const sig=trafficSignals[i];
  if(!sig||!sig.group||!sig.group.parent||isDescendantOf(sig.group,group)){
   trafficSignals.splice(i,1);
  }
 }
 for(let i=windSwayObjects.length-1;i>=0;i--){
  const w=windSwayObjects[i];
  if(!w||!w.obj||!w.obj.parent||isDescendantOf(w.obj,group)){
   windSwayObjects.splice(i,1);
  }
 }
 if(typeof waterlogZones!=="undefined"&&typeof chunks!=="undefined"){
  for(let i=waterlogZones.length-1;i>=0;i--){
   const wz=waterlogZones[i];
   if(!wz||!chunks.has(wz.chunkIndex)){
    waterlogZones.splice(i,1);
   }
  }
 }
 if(typeof rotatingRadarDishes!=="undefined"){
  for(let i=rotatingRadarDishes.length-1;i>=0;i--){
   const r=rotatingRadarDishes[i];
   if(!r||!r.parent||isDescendantOf(r,group))rotatingRadarDishes.splice(i,1);
  }
 }
 if(typeof animatedPortTrolleys!=="undefined"){
  for(let i=animatedPortTrolleys.length-1;i>=0;i--){
   const pt=animatedPortTrolleys[i];
   const node=pt&&(pt.trolley||pt.group||pt.mesh);
   if(!node||!node.parent||isDescendantOf(node,group))animatedPortTrolleys.splice(i,1);
  }
 }
 if(typeof lighthouseBeams!=="undefined"){
  for(let i=lighthouseBeams.length-1;i>=0;i--){
   const b=lighthouseBeams[i];
   if(!b||!b.parent||isDescendantOf(b,group))lighthouseBeams.splice(i,1);
  }
 }
 if(typeof kaptaiGondolas!=="undefined"){
  for(let i=kaptaiGondolas.length-1;i>=0;i--){
   const cab=kaptaiGondolas[i];
   if(!cab||!cab.parent||isDescendantOf(cab,group))kaptaiGondolas.splice(i,1);
  }
 }
 if(typeof CHUNK_OWNERSHIP_REGISTRY!=="undefined"&&typeof CHUNK_OWNERSHIP_REGISTRY.onChunkDispose==="function"){
  CHUNK_OWNERSHIP_REGISTRY.onChunkDispose(group);
 }
 group.traverse(o=>{
  if(!o.isMesh&&!o.isLine&&!o.isSprite)return;
  if(o.isInstancedMesh&&typeof o.dispose==="function"){
   o.dispose();
  }
  if(o.geometry&&!protectedGeos.has(o.geometry)){
   o.geometry.dispose();
  }
  if(o.material){
   const disposeMat=(m)=>{
    if(!m||protectedMats.has(m))return;
    for(const slot of ["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){
     const tex=m[slot];
     if(tex&&!sharedTextures.has(tex)&&typeof tex.dispose==="function")tex.dispose();
    }
    m.dispose();
   };
   if(Array.isArray(o.material))o.material.forEach(disposeMat);
   else disposeMat(o.material);
  }
 });
 scene.remove(group);
}

function seeded(n){
 const x=Math.sin(n*127.1+311.7)*43758.5453;
 return x-Math.floor(x);
}

/* =========================================================
   LOCATION SYSTEM
   ========================================================= */

function getArea(meters){
 const km=meters/1000;
 let result=locations[0];
 for(const loc of locations){
  if(km>=loc.km)result=loc;
  else break;
 }
 return result;
}

function getNextLocation(meters){
 const km=meters/1000;
 return locations.find(l=>l.km>km)||null;
}

/* =========================================================
   PLAYER VEHICLE & FRONT-ONLY HEADLAMPS
   ========================================================= */

const player=new THREE.Group();
(function attachCarContactShadow(){
 const csCanv=document.createElement("canvas");
 csCanv.width=128;csCanv.height=256;
 const ctx=csCanv.getContext("2d");
 ctx.clearRect(0,0,128,256);
 const g=ctx.createRadialGradient(64,128,14,64,128,62);
 g.addColorStop(0.0,"rgba(4,8,16,0.72)");
 g.addColorStop(0.45,"rgba(4,8,16,0.44)");
 g.addColorStop(0.78,"rgba(4,8,16,0.14)");
 g.addColorStop(1.0,"rgba(4,8,16,0.0)");
 ctx.save();
 ctx.translate(64,128);ctx.scale(1.0,1.95);ctx.translate(-64,-128);
 ctx.fillStyle=g;ctx.fillRect(0,0,128,256);
 ctx.restore();
 const csTex=new THREE.CanvasTexture(csCanv);
 const csMat=new THREE.MeshBasicMaterial({map:csTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const csMesh=new THREE.Mesh(new THREE.PlaneGeometry(2.65,5.35),csMat);
 csMesh.rotation.x=-Math.PI*0.5;
 csMesh.position.set(0,0.035,0);
 csMesh.renderOrder=1;
 csMesh.castShadow=false;csMesh.receiveShadow=false;
 player.add(csMesh);
})();
(function attachVolumetricHeadlightCones(){
 const cCanv=document.createElement("canvas");
 cCanv.width=64;cCanv.height=128;
 const ctx=cCanv.getContext("2d");
 const g=ctx.createLinearGradient(0,0,0,128);
 g.addColorStop(0.0,"rgba(255,246,214,0.0)");
 g.addColorStop(0.75,"rgba(255,244,206,0.14)");
 g.addColorStop(1.0,"rgba(255,248,225,0.42)");
 ctx.fillStyle=g;ctx.fillRect(0,0,64,128);
 const cTex=new THREE.CanvasTexture(cCanv);
 const cMat=new THREE.MeshBasicMaterial({
  map:cTex,transparent:true,opacity:0.0,depthWrite:false,
  blending:THREE.AdditiveBlending,side:THREE.DoubleSide
 });
 const cGeo=new THREE.ConeGeometry(2.1,26,14,1,true);
 cGeo.rotateX(-Math.PI*0.5);
 const coneL=new THREE.Mesh(cGeo,cMat);coneL.position.set(-0.68,0.68,-14.8);
 const coneR=new THREE.Mesh(cGeo,cMat);coneR.position.set(0.68,0.68,-14.8);
 coneL.castShadow=false;coneR.castShadow=false;
 player.add(coneL);player.add(coneR);
 window._playerHeadFogConesMat=cMat;
})();
scene.add(player);

const vehicleBody=new THREE.Group();
player.add(vehicleBody);

let carPaint=new THREE.MeshPhysicalMaterial({color:vehicles[0].color,roughness:0.18,metalness:0.34,clearcoat:1.0,clearcoatRoughness:0.06,ior:1.52,envMapIntensity:1.38});
let chrome=new THREE.MeshStandardMaterial({color:0xd8dde2,roughness:0.10,metalness:0.94,envMapIntensity:1.55});
let rubber=material(0x1a1c1f,.84,.02);
let interiorMat=material(0x1e2024,.86,.04);
protectedMats.add(rubber);
protectedMats.add(interiorMat);
protectedMats.add(carPaint);
protectedMats.add(chrome);

let wheelMeshes=[];
let headLamps=[];
let brakeLamps=[];
let reverseLamps=[];
let hazardLamps=[];
let brakePressure=0;
let lastReverseBeepTime=0;
let frontWheels=[];

let driver=new THREE.Group();
let driverSkin=material(characters[0].skin);
let driverShirt=material(characters[0].shirt);
protectedMats.add(driverSkin);
protectedMats.add(driverShirt);

const gltfLoader=new GLTFLoader();
const dracoLoader=new DRACOLoader();
dracoLoader.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.181.2/examples/jsm/libs/draco/gltf/");
gltfLoader.setDRACOLoader(dracoLoader);
gltfLoader.setMeshoptDecoder(MeshoptDecoder);

function prepareCustomGLBModel(model){
 const box=new THREE.Box3().setFromObject(model);
 const size=new THREE.Vector3();
 const center=new THREE.Vector3();
 box.getSize(size);

 const maxDim=Math.max(size.x,size.y,size.z)||1;
 const scale=4.8/maxDim;
 model.scale.setScalar(scale);

 if(size.x>size.z){
  model.rotation.y=-Math.PI/2;
 }else{
  model.rotation.y=Math.PI;
 }

 box.setFromObject(model);
 box.getCenter(center);
 model.position.set(-center.x,-box.min.y,-center.z);

 const maxAniso=getMaxAniso();
 model.traverse(child=>{
  if(child.isMesh){
   child.castShadow=true;
   child.receiveShadow=false;
   const mats=Array.isArray(child.material)?child.material:(child.material?[child.material]:[]);
   for(const m of mats){
    if(!m)continue;
    if(m.map){if(m.map.colorSpace!==THREE.SRGBColorSpace)m.map.colorSpace=THREE.SRGBColorSpace;m.map.anisotropy=maxAniso;m.map.needsUpdate=true;}
    if(m.emissiveMap){if(m.emissiveMap.colorSpace!==THREE.SRGBColorSpace)m.emissiveMap.colorSpace=THREE.SRGBColorSpace;m.emissiveMap.anisotropy=maxAniso;m.emissiveMap.needsUpdate=true;}
    for(const nm of [m.normalMap,m.roughnessMap,m.metalnessMap,m.aoMap]){
     if(nm){if(nm.colorSpace!==THREE.NoColorSpace)nm.colorSpace=THREE.NoColorSpace;nm.anisotropy=maxAniso;nm.needsUpdate=true;}
    }
    if(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial){
     m.envMapIntensity=Math.min(1.05,Math.max(m.envMapIntensity||0.85,(m.metalness>0.3||m.roughness<0.45)?1.0:0.75));
    }
    if(m.transparent&&m.opacity<0.92&&!m.alphaTest){
     m.depthWrite=false;
    }
   }
  }
 });

 if(!Number.isFinite(size.x)||!Number.isFinite(size.y)||!Number.isFinite(size.z)||maxDim<=0){
  glbLoadStatus="Invalid GLB geometry; using procedural fallback";
  if($("glbStatusNote"))$("glbStatusNote").textContent=glbLoadStatus;
  return;
 }
 if(customCarModel&&customCarModel!==model){
  for(const g of customGlbProtectedGeos){protectedGeos.delete(g);g.dispose();}
  for(const m of customGlbProtectedMats){protectedMats.delete(m);m.dispose();}
  for(const t of customGlbProtectedTexs){sharedTextures.delete(t);t.dispose();}
  customGlbProtectedGeos.clear();
  customGlbProtectedMats.clear();
  customGlbProtectedTexs.clear();
 }
 customCarModel=model;
 model.traverse(child=>{
  if(!child.isMesh)return;
  if(child.geometry&&!protectedGeos.has(child.geometry)){
   protectedGeos.add(child.geometry);
   customGlbProtectedGeos.add(child.geometry);
  }
  const mats=Array.isArray(child.material)?child.material:(child.material?[child.material]:[]);
  for(const m of mats){
   if(!m)continue;
   if(!protectedMats.has(m)){
    protectedMats.add(m);
    customGlbProtectedMats.add(m);
   }
   for(const texProp of ["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){
    const tex=m[texProp];
    if(tex&&!sharedTextures.has(tex)){
     sharedTextures.add(tex);
     customGlbProtectedTexs.add(tex);
    }
   }
  }
 });
 const finalBox=new THREE.Box3().setFromObject(model);
 const finalSize=new THREE.Vector3();
 finalBox.getSize(finalSize);
 customCarDims={
  halfW:Math.max(0.65,(finalSize.x||2.1)*0.5),
  halfL:Math.max(1.0,(finalSize.z||4.75)*0.5)
 };
 if(vehicles[selectedVehicle]?.type==="glb"&&!running){
  playerVehicleDims={...customCarDims};
 }
 glbLoadStatus="Custom .GLB active";
 if($("glbStatusNote"))$("glbStatusNote").textContent=glbLoadStatus;
 if(initialized&&vehicles[selectedVehicle]?.type==="glb"){
  if(!running){
   buildPlayerVehicle();
   renderOnce();
  }else{
   showToast("CUSTOM .GLB LOADED • READY ON NEXT VEHICLE SWITCH");
  }
 }
}

function loadCustomGLB(){
 const sessionId=glbLoadSessionId;
 return new Promise(resolve=>{
  gltfLoader.load(
   CONFIG.PLAYER_GLB_PATH,
   gltf=>{
    if(userLoadedCustomGlb||sessionId!==glbLoadSessionId){
     resolve(false);
     return;
    }
    prepareCustomGLBModel(gltf.scene);
    resolve(true);
   },
   undefined,
   err=>{
    if(userLoadedCustomGlb||sessionId!==glbLoadSessionId){
     resolve(false);
     return;
    }
    console.warn("player-car.glb not found or blocked (e.g. file:// CORS), using fallback or device picker:",err);
    glbLoadStatus="Default .GLB unavailable (using procedural car or pick .GLB below)";
    if($("glbStatusNote"))$("glbStatusNote").textContent=glbLoadStatus;
    resolve(false);
   }
  );
 });
}

function _getTireTreadNormalMap(){
 if(window._tireTreadNormTex)return window._tireTreadNormTex;
 const c=_sobelNormalFromFBM(128,(x,y)=>{
  const groove=((x+Math.abs(y-64)*0.65)%16)<4?-0.6:0.2;
  const centerSlot=(Math.abs(y-64)<5||(Math.abs(y-34)<3)||(Math.abs(y-94)<3))?-0.7:0.0;
  return groove+centerSlot;
 },2.2);
 const t=new THREE.CanvasTexture(c);
 t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(6,1);
 if(typeof sharedTextures!=="undefined")sharedTextures.add(t);
 window._tireTreadNormTex=t;
 return t;
}
function _makeContouredTireGeo(r,w){
 const hw=w*0.5, ir=r*0.60;
 const pts=[
  new THREE.Vector2(ir,-hw*0.82),
  new THREE.Vector2(r*0.86,-hw*1.04),
  new THREE.Vector2(r*0.98,-hw*0.86),
  new THREE.Vector2(r,-hw*0.62),
  new THREE.Vector2(r,hw*0.62),
  new THREE.Vector2(r*0.98,hw*0.86),
  new THREE.Vector2(r*0.86,hw*1.04),
  new THREE.Vector2(ir,hw*0.82)
 ];
 const g=new THREE.LatheGeometry(pts,28);
 g.rotateZ(Math.PI/2);
 return g;
}
function makeWheel(x,z,r=.42){
 if(typeof rubber!=="undefined"&&!rubber.normalMap){
  rubber.normalMap=_getTireTreadNormalMap();
  rubber.normalScale=new THREE.Vector2(0.7,0.7);
  rubber.roughness=0.78;
  rubber.needsUpdate=true;
 }
 const pivot=new THREE.Group();
 pivot.position.set(x,r,z);
 vehicleBody.add(pivot);

 const tire=new THREE.Mesh(
  _makeContouredTireGeo(r,0.28),
  rubber
 );
 tire.castShadow=true;
 tire.receiveShadow=true;
 pivot.add(tire);

 // Ventilated Brake Disc & Painted Caliper
 const disc=new THREE.Mesh(
  new THREE.CylinderGeometry(r*.48,r*.48,.05,20),
  M.steel
 );
 disc.rotation.z=Math.PI/2;
 pivot.add(disc);
 const caliper=addBox(pivot,0.08,r*.24,r*.18,M.red,x<0?0.04:-0.04,r*.28,-r*.16,false);
 const bGlow=new THREE.Mesh(new THREE.CylinderGeometry(r*.49,r*.49,.055,20),new THREE.MeshBasicMaterial({color:0xff5500,transparent:true,opacity:0}));
 bGlow.rotation.z=Math.PI/2;
 pivot.add(bGlow);
 brakeGlows.push(bGlow);

 const rStyle=vehicleTunes[selectedVehicle]?.rimStyle||"chrome";
 const rimMat=rStyle==="gold"?M.gold:(rStyle==="black"?M.black:chrome);
 const rim=new THREE.Mesh(
  new THREE.CylinderGeometry(r*.58,r*.58,.278,20),
  rimMat
 );
 rim.rotation.z=Math.PI/2;
 pivot.add(rim);

 const centerCap=new THREE.Mesh(new THREE.CylinderGeometry(r*0.16,r*0.16,0.29,14),rimMat);
 centerCap.rotation.z=Math.PI/2;
 pivot.add(centerCap);
 for(let i=0;i<5;i++){
  const angle=i*Math.PI*2/5;
  for(const sub of [-0.14,0.14]){
   const a=angle+sub;
   const spoke=addBox(
    pivot,0.045,0.036,r*0.54,rimMat,
    (x<0?-0.11:0.11),Math.cos(a)*r*0.32,
    Math.sin(a)*r*0.32,false
   );
   spoke.rotation.x=-a+Math.PI*0.5;
  }
 }

 wheelMeshes.push(pivot);
 return pivot;
}

function createHeroCarLoftGeo(width,length,type){
 const hw=width*0.5;
 const hl=length*0.5;
 const isSUV=(type==="suv");
 // 18-station smooth 3-box executive sedan / SUV loft: [zFrac, wScale, yBot, yBelt, crown, archFlare]
 const stations=isSUV?[
  [-1.00, 0.78, 0.34, 0.78, 0.02, 0.00],
  [-0.95, 0.92, 0.32, 0.94, 0.04, 0.02],
  [-0.84, 0.98, 0.31, 1.08, 0.06, 0.04],
  [-0.68, 1.01, 0.31, 1.15, 0.06, 0.07],
  [-0.50, 1.00, 0.31, 1.19, 0.05, 0.05],
  [-0.32, 0.97, 0.31, 1.24, 0.04, 0.01],
  [-0.12, 0.96, 0.31, 1.25, 0.03, 0.00],
  [ 0.14, 0.96, 0.31, 1.26, 0.03, 0.00],
  [ 0.38, 0.98, 0.32, 1.27, 0.03, 0.02],
  [ 0.58, 1.01, 0.33, 1.29, 0.04, 0.06],
  [ 0.74, 1.01, 0.33, 1.29, 0.04, 0.06],
  [ 0.88, 0.96, 0.35, 1.25, 0.03, 0.02],
  [ 0.96, 0.88, 0.37, 1.18, 0.02, 0.00],
  [ 1.00, 0.80, 0.38, 1.10, 0.02, 0.00]
 ]:[
  // True 3-box Executive Sedan (VW Passat / Toyota Premio proportions)
  [-1.00, 0.78, 0.29, 0.66, 0.02, 0.00],
  [-0.95, 0.92, 0.28, 0.80, 0.04, 0.02],
  [-0.84, 0.98, 0.28, 0.90, 0.05, 0.04],
  [-0.68, 1.01, 0.28, 0.96, 0.05, 0.07],
  [-0.50, 1.00, 0.28, 1.00, 0.04, 0.04],
  [-0.30, 0.97, 0.28, 1.04, 0.03, 0.01],
  [-0.10, 0.96, 0.28, 1.05, 0.02, 0.00],
  [ 0.12, 0.96, 0.28, 1.06, 0.02, 0.00],
  [ 0.32, 0.97, 0.29, 1.08, 0.02, 0.01],
  [ 0.52, 1.01, 0.30, 1.12, 0.02, 0.05],
  [ 0.68, 1.01, 0.30, 1.14, 0.02, 0.07],
  [ 0.84, 0.97, 0.32, 1.14, 0.02, 0.02],
  [ 0.95, 0.90, 0.34, 1.12, 0.02, 0.00],
  [ 1.00, 0.83, 0.36, 1.04, 0.01, 0.00]
 ];
 const ringPts=16;
 const positions=[];
 const indices=[];
 const nSt=stations.length;
 for(let i=0;i<nSt;i++){
  const [zf,ws,yb,yt,crown,bulge]=stations[i];
  const z=zf*hl;
  const w=(hw*ws)+(bulge*0.07);
  const ym=(yb+yt)*0.52;
  const ring=[
   [ 0.00*w, yb],
   [ 0.72*w, yb+0.02],
   [ 0.96*w, yb+0.11],
   [ 1.01*w, ym],
   [ 0.98*w, yt-0.08],
   [ 0.90*w, yt],
   [ 0.55*w, yt+crown*0.72],
   [ 0.22*w, yt+crown*0.95],
   [ 0.00*w, yt+crown],
   [-0.22*w, yt+crown*0.95],
   [-0.55*w, yt+crown*0.72],
   [-0.90*w, yt],
   [-0.98*w, yt-0.08],
   [-1.01*w, ym],
   [-0.96*w, yb+0.11],
   [-0.72*w, yb+0.02]
  ];
  for(let j=0;j<ringPts;j++)positions.push(ring[j][0],ring[j][1],z);
 }
 for(let i=0;i<nSt-1;i++){
  for(let j=0;j<ringPts;j++){
   const jn=(j+1)%ringPts;
   const a=i*ringPts+j,b=i*ringPts+jn,c=(i+1)*ringPts+jn,d=(i+1)*ringPts+j;
   indices.push(a,b,c, a,c,d);
  }
 }
 const fCenterIdx=positions.length/3;
 positions.push(0,(stations[0][2]+stations[0][3])*0.5,stations[0][0]*hl);
 const rCenterIdx=positions.length/3;
 positions.push(0,(stations[nSt-1][2]+stations[nSt-1][3])*0.5,stations[nSt-1][0]*hl);
 for(let j=0;j<ringPts;j++){
  const jn=(j+1)%ringPts;
  indices.push(fCenterIdx,j,jn);
  const base=(nSt-1)*ringPts;
  indices.push(rCenterIdx,base+jn,base+j);
 }
 const geo=new THREE.BufferGeometry();
 geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
 geo.setIndex(indices);
 geo.computeVertexNormals();
 return geo;
}

function createHeroCabinGlassGeo(width,length,type){
 const hw=width*0.42;
 const hl=length*0.5;
 const isSUV=(type==="suv");
 // Closed, outward-facing 3D glasshouse: front windshield -> flat roof -> sloped rear window
 const stations=isSUV?[
  [-0.36, 0.94, 1.22, 1.24],
  [-0.14, 0.85, 1.24, 1.86],
  [ 0.25, 0.83, 1.25, 1.88],
  [ 0.66, 0.81, 1.26, 1.84],
  [ 0.84, 0.89, 1.23, 1.25]
 ]:[
  [-0.34, 0.95, 1.03, 1.05],
  [-0.10, 0.84, 1.05, 1.56],
  [ 0.18, 0.83, 1.06, 1.57],
  [ 0.34, 0.85, 1.08, 1.44],
  [ 0.56, 0.91, 1.12, 1.14]
 ];
 const ringPts=8;
 const positions=[];
 const indices=[];
 const nSt=stations.length;
 for(let i=0;i<nSt;i++){
  const [zf,ws,yb,yt]=stations[i];
  const z=zf*hl;
  const w=hw*ws;
  const tw=w*0.84;
  const ring=[
   [ 0.00*w, yb],
   [ 1.00*w, yb+0.01],
   [ tw, yt-0.02],
   [ 0.44*tw, yt],
   [ 0.00*tw, yt+0.01],
   [-0.44*tw, yt],
   [-tw, yt-0.02],
   [-1.00*w, yb+0.01]
  ];
  for(let j=0;j<ringPts;j++)positions.push(ring[j][0],ring[j][1],z);
 }
 for(let i=0;i<nSt-1;i++){
  for(let j=0;j<ringPts;j++){
   const jn=(j+1)%ringPts;
   const a=i*ringPts+j,b=i*ringPts+jn,c=(i+1)*ringPts+jn,d=(i+1)*ringPts+j;
   indices.push(a,b,c, a,c,d);
  }
 }
 // Close front & rear openings cleanly with outward-facing normals
 const fC=positions.length/3;
 positions.push(0,(stations[0][2]+stations[0][3])*0.5,stations[0][0]*hl);
 const rC=positions.length/3;
 positions.push(0,(stations[nSt-1][2]+stations[nSt-1][3])*0.5,stations[nSt-1][0]*hl);
 for(let j=0;j<ringPts;j++){
  const jn=(j+1)%ringPts;
  indices.push(fC,j,jn);
  const base=(nSt-1)*ringPts;
  indices.push(rC,base+jn,base+j);
 }
 const geo=new THREE.BufferGeometry();
 geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
 geo.setIndex(indices);
 geo.computeVertexNormals();
 return geo;
}

function createSculptedCarShell(parent,width,length,type,paintMat){
 if(paintMat){
  paintMat.normalMap=null;
  paintMat.roughnessMap=null;
  paintMat.needsUpdate=true;
 }
 const bodyGeo=createHeroCarLoftGeo(width,length,type);
 const shell=new THREE.Mesh(bodyGeo,paintMat);
 shell.castShadow=true;
 shell.receiveShadow=true;
 parent.add(shell);

 // Dark recessed wheel-arch liners + smooth fender lips proportioned to sedan wheels
 const isTall=(type==="suv"||type==="truck");
 const wR=isTall?0.43:0.36;
 const wZ=isTall?1.52:1.42;
 const wellGeo=new THREE.CylinderGeometry(wR,wR,0.30,18,1,false,0,Math.PI);
 wellGeo.rotateZ(Math.PI/2);
 const wellMat=new THREE.MeshStandardMaterial({color:0x0a0c0f,roughness:0.95,metalness:0.04});
 const archLipGeo=new THREE.TorusGeometry(wR,0.028,8,18,Math.PI);
 archLipGeo.rotateY(Math.PI/2);
 for(const wz of [wZ,-wZ]){
  for(const wx of [-width*0.43,width*0.43]){
   const well=new THREE.Mesh(wellGeo,wellMat);
   well.position.set(wx,wR-0.02,wz);
   parent.add(well);
   const lip=new THREE.Mesh(archLipGeo,paintMat);
   lip.position.set(wx*1.09,wR-0.01,wz);
   parent.add(lip);
  }
 }
}

let driverLeftArmPivot=null;
let driverRightArmPivot=null;
let driverHeadGroup=null;
function getDriverSeatConfig(vType){
 const isCenter=(vType==="bike"||vType==="cng"||vType==="ebike_rick");
 const isBus=(vType==="coach"||vType==="covered_van"||vType==="minibus"||vType==="double_decker");
 let seatX=isCenter?0:(isBus?0.62:0.35);
 let seatY=1.14;
 let seatZ=0.06;
 if(vType==="bike"){seatY=1.22;seatZ=0.08;}
 else if(vType==="cng"||vType==="ebike_rick"){seatY=1.02;seatZ=0.14;}
 else if(vType==="police_car"){seatY=0.84;seatZ=0.08;}
 else if(vType==="chander_gari"){seatY=1.18;seatZ=-0.30;}
 else if(vType==="coach"){seatY=1.38;seatZ=-3.35;}
 else if(vType==="double_decker"){seatY=1.28;seatZ=-3.65;}
 else if(vType==="minibus"){seatY=1.30;seatZ=-2.45;}
 else if(vType==="covered_van"){seatY=1.28;seatZ=-2.25;}
 else if(vType==="glb"&&customCarModel){
  const box=new THREE.Box3().setFromObject(customCarModel);
  const roofY=Number.isFinite(box.max.y)?box.max.y:1.65;
  seatY=THREE.MathUtils.clamp(roofY-0.78,0.72,1.32);
  seatZ=0.08;
 }
 return {seatX,seatY,seatZ,isCenter,isBus};
}
function createSculptedHandMesh(skinMat,isLeft){
 const hg=new THREE.Group();
 const palmShape=new THREE.Shape();
 palmShape.moveTo(-0.026,-0.030);
 palmShape.quadraticCurveTo(0.028,-0.034,0.030,0.0);
 palmShape.quadraticCurveTo(0.028,0.034,0.0,0.036);
 palmShape.quadraticCurveTo(-0.028,0.034,-0.028,0.0);
 palmShape.closePath();
 const palmGeo=new THREE.ExtrudeGeometry(palmShape,{depth:0.014,bevelEnabled:true,bevelThickness:0.006,bevelSize:0.005,bevelSegments:3});
 palmGeo.center();
 const palm=new THREE.Mesh(palmGeo,skinMat);
 palm.rotation.y=isLeft?-Math.PI/2:Math.PI/2;
 hg.add(palm);
 for(let fi=0;fi<4;fi++){
  const fOffY=(fi-1.5)*0.0155;
  const fLen=fi===1||fi===2?0.034:0.029;
  const finger=new THREE.Mesh(new THREE.CapsuleGeometry(0.0062,fLen,4,8),skinMat);
  finger.position.set(isLeft?-0.010:0.010,fOffY,-0.022);
  finger.rotation.x=Math.PI*0.36;
  finger.rotation.z=isLeft?0.35:-0.35;
  hg.add(finger);
 }
 const thumb=new THREE.Mesh(new THREE.CapsuleGeometry(0.007,0.024,4,8),skinMat);
 thumb.position.set(isLeft?-0.008:0.008,0.028,-0.008);
 thumb.rotation.x=-0.35;
 thumb.rotation.z=isLeft?-0.45:0.45;
 hg.add(thumb);
 return hg;
}

function buildDriver(){
 if(driver.parent){
  driver.traverse(o=>{if(o.isMesh&&o.geometry&&!protectedGeos.has(o.geometry))o.geometry.dispose();});
  driver.parent.remove(driver);
 }

 const vType=vehicles[selectedVehicle]?.type||"car";
 const cfg=getDriverSeatConfig(vType);
 const {seatX,seatY,seatZ}=cfg;

 driver=new THREE.Group();
 driverLeftArmPivot=null;
 driverRightArmPivot=null;
 driverHeadGroup=null;
 vehicleBody.add(driver);

 if(vType!=="bike"){
  const seatShape=new THREE.Shape();
  seatShape.moveTo(-0.22,-0.22);seatShape.lineTo(0.22,-0.22);
  seatShape.quadraticCurveTo(0.25,0,0.22,0.24);
  seatShape.lineTo(-0.22,0.24);seatShape.quadraticCurveTo(-0.25,0,-0.22,-0.22);
  const cushionGeo=new THREE.ExtrudeGeometry(seatShape,{depth:0.07,bevelEnabled:true,bevelThickness:0.025,bevelSize:0.02,bevelSegments:3});
  cushionGeo.rotateX(Math.PI/2);
  const cushion=new THREE.Mesh(cushionGeo,interiorMat);
  cushion.position.set(seatX,seatY-0.24,seatZ+0.04);
  driver.add(cushion);

  const backGeo=new THREE.ExtrudeGeometry(seatShape,{depth:0.06,bevelEnabled:true,bevelThickness:0.025,bevelSize:0.02,bevelSegments:3});
  const back=new THREE.Mesh(backGeo,interiorMat);
  back.scale.set(0.96,1.18,1);
  back.position.set(seatX,seatY+0.02,seatZ+0.23);
  back.rotation.x=-0.16;
  driver.add(back);

  const hrGeo=new THREE.CapsuleGeometry(0.08,0.12,6,10);
  const hr=new THREE.Mesh(hrGeo,interiorMat);
  hr.rotation.z=Math.PI/2;
  hr.scale.set(0.85,1,0.65);
  hr.position.set(seatX,seatY+0.38,seatZ+0.26);
  driver.add(hr);
 }

 const torsoGroup=new THREE.Group();
 torsoGroup.position.set(seatX,seatY,seatZ);
 if(vType==="bike")torsoGroup.rotation.x=0.24;
 driver.add(torsoGroup);

 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(0.175,0.36,8,16),driverShirt);
 torso.scale.set(1.06,1,0.78);
 torso.castShadow=true;
 torsoGroup.add(torso);

 for(const side of [-1,1]){
  const sh=new THREE.Mesh(new THREE.SphereGeometry(0.082,12,10),driverShirt);
  sh.position.set(side*0.18,0.16,0);
  torsoGroup.add(sh);
 }
 const collar=new THREE.Mesh(new THREE.CylinderGeometry(0.072,0.088,0.065,16),driverShirt);
 collar.position.set(0,0.24,0);
 torsoGroup.add(collar);

 if(vType!=="bike"){
  const beltCurve=new THREE.CatmullRomCurve3([
   new THREE.Vector3(-0.15,0.22,-0.06),
   new THREE.Vector3(0.0,0.08,-0.155),
   new THREE.Vector3(0.15,-0.14,-0.12)
  ]);
  const beltGeo=new THREE.TubeGeometry(beltCurve,12,0.018,6,false);
  const beltMesh=new THREE.Mesh(beltGeo,M.black);
  beltMesh.scale.set(1,1,0.45);
  torsoGroup.add(beltMesh);
 }

 driverHeadGroup=new THREE.Group();
 driverHeadGroup.position.set(0,0.30,-0.02);
 torsoGroup.add(driverHeadGroup);

 const neck=new THREE.Mesh(new THREE.CylinderGeometry(0.052,0.062,0.10,14),driverSkin);
 neck.position.set(0,0.03,0);
 driverHeadGroup.add(neck);

 if(vType==="bike"){
  const helmet=new THREE.Mesh(new THREE.SphereGeometry(0.172,20,16),carPaint);
  helmet.scale.set(0.94,1.04,1.12);
  helmet.position.set(0,0.19,-0.02);
  driverHeadGroup.add(helmet);
  const visor=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.085,16,1,true,-Math.PI*0.32,Math.PI*0.64),M.glass);
  visor.position.set(0,0.19,-0.03);
  visor.rotation.y=Math.PI;
  driverHeadGroup.add(visor);
 }else{
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.142,20,16),driverSkin);
  head.scale.set(0.90,1.10,0.98);
  head.position.set(0,0.19,-0.01);
  driverHeadGroup.add(head);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(0.148,18,12,0,Math.PI*2,0,Math.PI*0.56),interiorMat);
  hair.scale.set(0.92,1.06,1.02);
  hair.position.set(0,0.20,0.01);
  driverHeadGroup.add(hair);
  for(const sx of [-0.048,0.048]){
   const lens=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.028,0.012,12),M.black);
   lens.rotation.x=Math.PI/2;
   lens.position.set(sx,0.20,-0.142);
   driverHeadGroup.add(lens);
  }
 }

 for(const side of [-1,1]){
  const armPivot=new THREE.Group();
  armPivot.position.set(side*0.195,0.15,-0.02);
  torsoGroup.add(armPivot);

  const upperArm=new THREE.Mesh(new THREE.CapsuleGeometry(0.046,0.21,6,12),driverShirt);
  upperArm.position.set(0,-0.09,-0.12);
  upperArm.rotation.x=Math.PI*0.32;
  armPivot.add(upperArm);

  const foreArm=new THREE.Mesh(new THREE.CapsuleGeometry(0.036,0.21,6,12),driverSkin);
  foreArm.position.set(-side*0.03,-0.05,-0.31);
  foreArm.rotation.x=Math.PI*0.44;
  foreArm.rotation.z=side*0.16;
  armPivot.add(foreArm);

  const hand=createSculptedHandMesh(driverSkin,side===-1);
  hand.position.set(-side*0.045,-0.01,-0.43);
  armPivot.add(hand);

  if(side===-1)driverLeftArmPivot=armPivot;
  else driverRightArmPivot=armPivot;
 }
}
let headlightSpillLight=null;
function syncHeadlightVisuals(){
 const beamMult=highBeam?1.45:1.0;
 const darkFactor=Math.max(streetLightFactor,timeOfDay==="night"?1:(timeOfDay==="evening"?0.55:0.12));
 const weatherBoost=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="fog")?1.22:1.0;
 const spotIntensity=headlights?((16+darkFactor*26)*beamMult*weatherBoost):0;
 const groundThrowOpacity=headlights?((0.08+darkFactor*0.24)*(highBeam?1.25:1.0)):0;

 if(headlightSpillLight){
  headlightSpillLight.visible=headlights;
  headlightSpillLight.intensity=headlights?((8+darkFactor*14)*(highBeam?1.15:1.0)*weatherBoost):0;
  headlightSpillLight.target.updateMatrixWorld();
 }

 for(let i=0;i<headLamps.length;i++){
  const spot=headLamps[i];
  spot.visible=headlights;
  spot.intensity=spotIntensity;
  spot.distance=highBeam?240:145;
  spot.angle=highBeam?0.62:0.80;
  spot.penumbra=0.96;
  spot.decay=1.12;
  spot.target.position.set(spot.position.x*1.25,highBeam?0.05:-0.08,highBeam?-110:-56);
  spot.target.updateMatrixWorld();

  if(headlightCones[i]){
   const lowVisBeam=weather==="fog"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"||(typeof isInKarnaphuliTunnel==="function"&&isInKarnaphuliTunnel(distance));
   headlightCones[i].visible=headlights&&(darkFactor>0.15||lowVisBeam);
   headlightCones[i].scale.set(highBeam?1.30:1.0,highBeam?1.55:1.0,1);
   headlightCones[i].material.opacity=Math.min(0.34,groundThrowOpacity);
  }
  if(headlightBulbs[i]){
   headlightBulbs[i].material=headlights?M.headLampOn:M.headLampOff;
  }
  if(headlightGlows[i]){
   headlightGlows[i].visible=headlights;
   headlightGlows[i].scale.setScalar(highBeam?0.82:0.56);
   headlightGlows[i].material.opacity=highBeam?0.50:0.32;
  }
 }
 if($("lightBtn")){
  $("lightBtn").classList.toggle("active",headlights&&!highBeam);
  $("lightBtn").classList.toggle("highbeam",headlights&&highBeam);
 }
}

function setupVehicleLights(){
 for(const cone of headlightCones){
  if(cone.geometry)cone.geometry.dispose();
  if(cone.material)cone.material.dispose();
 }
 for(const spr of headlightGlows){
  if(spr.material)spr.material.dispose();
 }
 for(let i=player.children.length-1;i>=0;i--){
  const c=player.children[i];
  if(c!==vehicleBody)player.remove(c);
 }
 if(headlightSpillLight&&headlightSpillLight.parent)headlightSpillLight.parent.remove(headlightSpillLight);
 headlightSpillLight=null;
 headLamps=[];
 brakeLamps=[];
 reverseLamps=[];
 hazardLamps=[];
 headlightCones=[];
 headlightBulbs=[];
 headlightGlows=[];
 brakeGlows=[];
 visualDamageParts=[];

 const hw=playerVehicleDims.halfW||1.07;
 const hl=playerVehicleDims.halfL||2.38;
 const lxOff=hw<0.55?[0]:[-hw*0.72,hw*0.72];
 const lightY=hl>3.2?0.92:0.96;

 for(const x of lxOff){
  const spot=new THREE.SpotLight(
   0xfff5dc,0,145,.48,.78,1.35
  );
  spot.castShadow=false;
  spot.position.set(x,lightY,-hl);
  spot.target.position.set(x*1.08,0,-50);

  vehicleBody.add(spot);
  vehicleBody.add(spot.target);
  headLamps.push(spot);

  const coneGeo=new THREE.PlaneGeometry(10.5,42);
  const coneMat=new THREE.MeshBasicMaterial({
   map:beamTexture,
   color:0xfff6d6,
   transparent:true,
   opacity:0.0,
   blending:THREE.AdditiveBlending,
   depthWrite:false,
   polygonOffset:true,
   polygonOffsetFactor:-3,
   polygonOffsetUnits:-3
  });
  const coneMesh=new THREE.Mesh(coneGeo,coneMat);
  coneMesh.rotation.x=-Math.PI/2;
  coneMesh.position.set(x*1.15,0.06,-(hl+20.5));
  coneMesh.visible=false;
  vehicleBody.add(coneMesh);
  headlightCones.push(coneMesh);

  const gSprite=new THREE.Sprite(new THREE.SpriteMaterial({
   map:glowSpriteTex,color:0xfff4d4,transparent:true,opacity:0.35,
   blending:THREE.AdditiveBlending,depthWrite:false
  }));
  gSprite.position.set(x,lightY,-(hl+0.10));
  gSprite.scale.setScalar(hw<0.55?0.48:0.62);
  gSprite.visible=false;
  vehicleBody.add(gSprite);
  headlightGlows.push(gSprite);
 }

 headlightSpillLight=new THREE.SpotLight(0xfff5dc,0,38,1.18,1.0,1.35);
 headlightSpillLight.castShadow=false;
 headlightSpillLight.position.set(0,lightY+0.35,-hl);
 headlightSpillLight.target.position.set(0,-0.35,-14);
 vehicleBody.add(headlightSpillLight);
 vehicleBody.add(headlightSpillLight.target);

 for(const hx of [-hw*0.85,hw*0.85]){
  const hazFront=addBox(
   vehicleBody,.16,.12,.08,M.amber,
   hx,lightY,-(hl+0.02)
  );
  const hazRear=addBox(
   vehicleBody,.16,.12,.08,M.amber,
   hx,lightY,(hl+0.02)
  );
  hazFront.visible=false;
  hazRear.visible=false;
  hazardLamps.push(hazFront,hazRear);
 }

 const pShadow=new THREE.Mesh(trafficGlowGeo,M.trafficGlow);
 pShadow.scale.set(hw*2.35,hl*2.25,1);
 pShadow.rotation.x=-Math.PI/2;
 pShadow.position.set(0,0.035,0);
 player.add(pShadow);
 const nHex=0; // Realistic mode: underglow neon disabled
 if(nHex>0){
  underglowLight=new THREE.PointLight(nHex,2.4,9.5,1.8);
  underglowLight.position.set(0,0.28,0);
  player.add(underglowLight);
 }else{
  underglowLight=null;
 }
}

function attachBangladeshiLicensePlate(parent,vType,dims){
 const isCommercial=["coach","minibus","leguna","truck","covered_van","cng","ebike_rick"].includes(vType);
 const isGov=["police_car","ambulance"].includes(vType);
 const bg=isGov?"#0f2957":(isCommercial?"#14532d":"#f3f4f6");
 const fg=isGov||isCommercial?"#ffffff":"#111827";
 const prefix=isCommercial?"চট্ট মেট্রো-ব":(vType==="bike"?"চট্ট মেট্রো-ল":"চট্ট মেট্রো-গ");
 const plateNum=`${prefix} ১১-৪৭২৯`;
 const tex=getCachedCanvasTexture("bd-plate:"+plateNum+bg,256,64,(ctx)=>{
  ctx.fillStyle=bg;ctx.fillRect(0,0,256,64);
  ctx.strokeStyle=fg;ctx.lineWidth=4;ctx.strokeRect(3,3,250,58);
  ctx.fillStyle=fg;ctx.font="bold 24px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(plateNum,128,33);
 });
 const mat=getCachedCanvasMaterial("bd-plate:"+plateNum+bg,tex);
 const hl=dims.halfL||2.38;
 const pGeo=new THREE.PlaneGeometry(0.54,0.14);
 const frontP=new THREE.Mesh(pGeo,mat);
 frontP.rotation.y=Math.PI;
 frontP.position.set(0,0.46,-(hl+0.04));
 const rearP=new THREE.Mesh(pGeo,mat);
 rearP.position.set(0,0.52,hl+0.04);
 parent.add(frontP,rearP);
}

function buildPlayerVehicle(){
 for(let i=policeCarLights.length-1;i>=0;i--){
  const pl=policeCarLights[i];
  if(!pl||!pl.blue||!pl.blue.parent||isDescendantOf(pl.blue,vehicleBody)){
   policeCarLights.splice(i,1);
  }
 }
 while(vehicleBody.children.length){
  const child=vehicleBody.children[0];
  if(child!==cockpitGroup){
   child.traverse(o=>{
    if(o.isMesh){
     if(o.geometry&&!protectedGeos.has(o.geometry))o.geometry.dispose();
     if(o.material&&!protectedMats.has(o.material)&&o.material!==carPaint&&o.material!==chrome&&o.material!==driverSkin&&o.material!==driverShirt){
      if(Array.isArray(o.material))o.material.forEach(m=>{if(!protectedMats.has(m))m.dispose();});
      else o.material.dispose();
     }
    }
   });
  }
  vehicleBody.remove(child);
 }

 wheelMeshes=[];
 frontWheels=[];
 glbReflectiveMats=[];

 const v=vehicles[selectedVehicle];
 const tune=vehicleTunes[selectedVehicle];
 if(v.type==="glb"&&customCarModel&&customCarDims){
  playerVehicleDims={...customCarDims};
 }else{
  playerVehicleDims={halfW:(v.width||2.12)*0.5,halfL:(v.length||4.75)*0.5};
 }
 setupVehicleLights();

 if(v.type==="glb"&&customCarModel){
  const clone=customCarModel.clone();
  const paintHex=(tune&&Number.isFinite(tune.paintHex))?tune.paintHex:v.color;
  clone.traverse(child=>{
   if(child.isMesh){
    const n=(child.name||"").toLowerCase();
    const mName=(child.material&&child.material.name?child.material.name:"").toLowerCase();
    if(n.includes("wheel")||n.includes("tire")){
     wheelMeshes.push(child);
     if(n.includes("fl")||n.includes("fr")||n.includes("front")){
      frontWheels.push(child);
     }
    }
    const isGlass=n.includes("glass")||n.includes("window")||n.includes("windshield")||mName.includes("glass");
    const isExcluded=isGlass||
     n.includes("wheel")||n.includes("tire")||n.includes("rim")||
     n.includes("chrome")||n.includes("light")||n.includes("lamp")||n.includes("interior")||
     mName.includes("tire")||mName.includes("rubber")||
     mName.includes("chrome")||mName.includes("light")||mName.includes("lamp");
    if(!isExcluded&&child.material){
     const applyPaint=(mat)=>{
      const cm=mat.clone();
      if(cm.color&&(!cm.map||paintHex!==v.color)){
       cm.color.setHex(paintHex);
      }
      if(cm.color)cm.userData.origHex=cm.color.getHex();
      if(cm.isMeshStandardMaterial||cm.isMeshPhysicalMaterial)glbReflectiveMats.push(cm);
      return cm;
     };
     if(Array.isArray(child.material)){
      child.material=child.material.map(applyPaint);
     }else{
      child.material=applyPaint(child.material);
     }
    }else if(isGlass&&child.material){
     const gMats=Array.isArray(child.material)?child.material:[child.material];
     for(const gm of gMats){
      if(gm&&(gm.isMeshStandardMaterial||gm.isMeshPhysicalMaterial))glbReflectiveMats.push(gm);
     }
    }
   }
  });
  const glbHw=playerVehicleDims.halfW||1.06;
  const glbHl=playerVehicleDims.halfL||2.38;
  for(const x of [-glbHw*0.68,glbHw*0.68]){
   const bulb=addBox(vehicleBody,.36,.13,.06,M.headLampOff,x,.92,-(glbHl-0.03));
   headlightBulbs.push(bulb);
   const tail=addBox(vehicleBody,.38,.14,.06,M.darkRed,x,.88,glbHl-0.03);
   brakeLamps.push(tail);
   const rev=addBox(vehicleBody,.18,.10,.06,M.headLampOff,x*0.62,.88,glbHl-0.02);
   reverseLamps.push(rev);
  }
  vehicleBody.add(clone);
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 const fallbackV=v.type==="glb"?vehicles[1]:v;
 const baseHex=tune&&tune.paintHex?tune.paintHex:fallbackV.color;
 carPaint.color.setHex(baseHex);
 ensureSculptedTrafficAssets();
 const SG=SCULPTED_TRAFFIC_CACHE.geos;
 const ST=SCULPTED_TRAFFIC_CACHE.mats;
 const addSculpt=(geo,mat,sx,sy,sz,x,y,z)=>{
  const m=new THREE.Mesh(geo,mat);
  m.scale.set(sx,sy,sz);
  m.position.set(x,y,z);
  m.castShadow=true;m.receiveShadow=true;
  vehicleBody.add(m);
  return m;
 };

 if(fallbackV.type==="cng"){
  addBox(vehicleBody,1.40,.18,2.55,interiorMat,0,.40,0);
  addSculpt(SG.cngNose,carPaint,1.42,0.88,1.15,0,0.24,-0.74);
  addSculpt(SG.curvedTub,carPaint,1.46,0.82,1.62,0,0.24,0.44);
  addSculpt(SG.curvedCanopy,M.tarpGreen,1.40,0.72,1.92,0,1.18,0.16);
  addBox(vehicleBody,1.24,.44,.06,ST.realGlass,0,1.34,-1.14);
  for(const side of [-1,1]){
   for(let b=-1;b<=1;b++)addBox(vehicleBody,.032,.62,.032,M.black,side*.71,1.46,b*.36);
   addBox(vehicleBody,.032,.032,1.36,M.black,side*.71,1.46,0.15);
  }
  addBox(vehicleBody,1.34,.14,.12,M.black,0,.36,-1.30);
  const fBulbL=addBox(vehicleBody,.26,.16,.08,M.headLampOff,0,.78,-1.31);
  headlightBulbs.push(fBulbL,fBulbL);
  for(const x of [-.52,.52]){brakeLamps.push(addBox(vehicleBody,.26,.14,.08,M.darkRed,x,.72,1.31));reverseLamps.push(addBox(vehicleBody,.14,.10,.08,M.headLampOff,x*0.55,.72,1.31));}
  frontWheels.push(makeWheel(0,-1.05,.32));
  makeWheel(-.72,1.02,.32);
  makeWheel(.72,1.02,.32);
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="leguna"){
  addBox(vehicleBody,1.68,.22,4.15,interiorMat,0,.46,0);
  addSculpt(SG.microbusBody,carPaint,1.76,1.05,1.85,0,0.24,-1.15);
  addSculpt(SG.curvedTub,carPaint,1.74,0.92,2.50,0,0.24,0.82);
  addBox(vehicleBody,1.76,.14,4.14,M.yellow,0,.92,0);
  addBox(vehicleBody,1.56,.54,.08,ST.realGlass,0,1.52,-1.96);
  addSculpt(SG.curvedCanopy,M.tarpBlue,1.66,0.68,2.52,0,1.28,0.56);
  addBox(vehicleBody,1.66,.16,.14,M.black,0,.40,-2.10);
  for(const x of [-.66,.66]){
   headlightBulbs.push(addBox(vehicleBody,.34,.16,.08,M.headLampOff,x,.86,-2.1));
   brakeLamps.push(addBox(vehicleBody,.32,.16,.08,M.darkRed,x,.86,2.1));
   reverseLamps.push(addBox(vehicleBody,.16,.10,.08,M.headLampOff,x*0.58,.86,2.1));
  }
  for(const x of [-.88,.88])for(const z of [-1.4,1.38]){
   const w=makeWheel(x,z,.36);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="coach"){
  addBox(vehicleBody,2.42,.30,8.45,interiorMat,0,.54,0);
  addSculpt(SG.busBody,carPaint,2.52,2.55,8.55,0,0.34,0);
  addBox(vehicleBody,2.54,.20,8.40,M.trainGold,0,1.45,0);
  addBox(vehicleBody,2.38,.92,7.35,ST.realGlass,0,2.35,-0.25);
  addBox(vehicleBody,2.32,.92,.10,ST.realGlass,0,2.25,-4.26);
  addBox(vehicleBody,2.46,.22,.16,M.black,0,.52,-4.28);
  addBox(vehicleBody,2.46,.22,.16,M.black,0,.52,4.28);
  for(const x of [-.92,.92]){
   headlightBulbs.push(addBox(vehicleBody,.46,.2,.08,M.headLampOff,x,.92,-4.28));
   brakeLamps.push(addBox(vehicleBody,.46,.2,.08,M.darkRed,x,.95,4.28));
   reverseLamps.push(addBox(vehicleBody,.22,.12,.08,M.headLampOff,x*0.6,.95,4.28));
  }
  for(const sx of [-1,1]){
   const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,0.42,8),M.black);
   arm.rotation.z=sx*Math.PI*0.38;
   arm.position.set(sx*1.32,2.08,-4.08);
   vehicleBody.add(arm);
   const mir=new THREE.Mesh(new THREE.RoundedBoxGeometry(0.14,0.34,0.10,2,0.03),M.black);
   mir.position.set(sx*1.46,1.98,-4.16);
   vehicleBody.add(mir);
   const bez=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.02,6,14),chrome);
   bez.position.set(sx*0.92,0.92,-4.29);
   vehicleBody.add(bez);
  }
  for(const x of [-1.24,1.24])for(const z of [-2.85,1.2,2.85]){
   const w=makeWheel(x,z,.52);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="microbus"){
  addBox(vehicleBody,1.94,.24,4.65,interiorMat,0,.48,0);
  addSculpt(SG.microbusBody,carPaint,2.02,1.88,4.72,0,0.28,0);
  addBox(vehicleBody,1.86,.70,3.38,ST.realGlass,0,1.70,-0.1);
  addBox(vehicleBody,1.96,.16,.14,M.black,0,.46,-2.36);
  addBox(vehicleBody,1.96,.16,.14,M.black,0,.46,2.36);
  for(const x of [-.75,.75]){
   headlightBulbs.push(addBox(vehicleBody,.4,.18,.08,M.headLampOff,x,.92,-2.36));
   brakeLamps.push(addBox(vehicleBody,.38,.18,.08,M.darkRed,x,.92,2.36));
   reverseLamps.push(addBox(vehicleBody,.18,.11,.08,M.headLampOff,x*0.58,.92,2.36));
  }
  for(const x of [-1.02,1.02])for(const z of [-1.52,1.52]){
   const w=makeWheel(x,z,.40);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="ebike_rick"){
  addBox(vehicleBody,1.34,.18,2.60,interiorMat,0,.38,0);
  addSculpt(SG.cngNose,carPaint,1.32,0.84,1.08,0,0.22,-0.74);
  addSculpt(SG.curvedTub,carPaint,1.38,0.78,1.58,0,0.22,0.44);
  addSculpt(SG.curvedCanopy,M.trainRed,1.34,0.72,1.95,0,1.16,0.18);
  addBox(vehicleBody,1.22,.42,.06,ST.realGlass,0,1.30,-1.14);
  headlightBulbs.push(addBox(vehicleBody,.26,.16,.08,M.headLampOff,0,.74,-1.35));
  for(const x of [-.50,.50]){brakeLamps.push(addBox(vehicleBody,.24,.14,.08,M.darkRed,x,.70,1.34));reverseLamps.push(addBox(vehicleBody,.14,.10,.08,M.headLampOff,x*0.52,.70,1.34));}
  frontWheels.push(makeWheel(0,-1.05,.30));
  makeWheel(-.70,1.00,.30);
  makeWheel(.70,1.00,.30);
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="covered_van"){
  addBox(vehicleBody,2.36,.30,7.40,interiorMat,0,.52,0);
  addSculpt(SG.containerBody,carPaint,2.42,2.28,5.15,0,0.68,1.05);
  addSculpt(SG.truckCab,M.white,2.32,1.72,2.18,0,0.34,-2.65);
  addBox(vehicleBody,2.14,.70,.10,ST.realGlass,0,1.76,-3.72);
  addBox(vehicleBody,2.34,.20,.16,M.black,0,.50,-3.76);
  for(const x of [-.86,.86]){
   headlightBulbs.push(addBox(vehicleBody,.42,.18,.08,M.headLampOff,x,.88,-3.76));
   brakeLamps.push(addBox(vehicleBody,.42,.18,.08,M.darkRed,x,.88,3.66));
   reverseLamps.push(addBox(vehicleBody,.20,.12,.08,M.headLampOff,x*0.60,.88,3.66));
  }
  for(const x of [-1.20,1.20])for(const z of [-2.65,1.15,2.75]){
   const w=makeWheel(x,z,.50);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="minibus"){
  addBox(vehicleBody,2.20,.28,6.70,interiorMat,0,.50,0);
  addSculpt(SG.busBody,carPaint,2.28,2.22,6.72,0,0.32,0);
  addBox(vehicleBody,2.30,.16,6.65,M.trainGold,0,1.32,0);
  addBox(vehicleBody,2.14,.82,5.65,ST.realGlass,0,2.08,-0.20);
  addBox(vehicleBody,2.08,.80,.10,ST.realGlass,0,2.02,-3.36);
  addBox(vehicleBody,2.22,.20,.14,M.black,0,.48,-3.40);
  for(const x of [-.82,.82]){
   headlightBulbs.push(addBox(vehicleBody,.42,.18,.08,M.headLampOff,x,.86,-3.40));
   brakeLamps.push(addBox(vehicleBody,.42,.18,.08,M.darkRed,x,.86,3.40));
   reverseLamps.push(addBox(vehicleBody,.18,.11,.08,M.headLampOff,x*0.58,.86,3.40));
  }
  for(const x of [-1.12,1.12])for(const z of [-2.15,2.15]){
   const w=makeWheel(x,z,.46);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="vip_van"){
  addBox(vehicleBody,2.00,.24,5.05,interiorMat,0,.48,0);
  addSculpt(SG.microbusBody,carPaint,2.08,1.98,5.10,0,0.28,0);
  addBox(vehicleBody,1.92,.78,3.78,ST.realGlass,0,1.78,-0.08);
  addBox(vehicleBody,1.24,.28,.08,chrome,0,.84,-2.56);
  for(const x of [-.78,.78]){
   headlightBulbs.push(addBox(vehicleBody,.42,.16,.08,M.headLampOff,x,.92,-2.56));
   brakeLamps.push(addBox(vehicleBody,.42,.16,.08,M.darkRed,x,.92,2.56));
   reverseLamps.push(addBox(vehicleBody,.18,.11,.08,M.headLampOff,x*0.58,.92,2.56));
  }
  for(const x of [-1.04,1.04])for(const z of [-1.62,1.62]){
   const w=makeWheel(x,z,.41);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="double_decker"){
  addBox(vehicleBody,2.48,.32,9.10,interiorMat,0,.54,0);
  addSculpt(SG.busBody,carPaint,2.56,3.68,9.15,0,0.34,0);
  addBox(vehicleBody,2.58,.18,9.05,M.trainGold,0,2.48,0);
  addBox(vehicleBody,2.42,.72,8.05,ST.realGlass,0,1.88,-0.2);
  addBox(vehicleBody,2.40,.72,8.05,ST.realGlass,0,3.45,-0.2);
  addBox(vehicleBody,2.34,.82,.10,ST.realGlass,0,1.82,-4.56);
  addBox(vehicleBody,2.34,.82,.10,ST.realGlass,0,3.42,-4.56);
  for(const x of [-.94,.94]){
   headlightBulbs.push(addBox(vehicleBody,.46,.2,.08,M.headLampOff,x,.88,-4.58));
   brakeLamps.push(addBox(vehicleBody,.46,.2,.08,M.darkRed,x,.92,4.58));
   reverseLamps.push(addBox(vehicleBody,.22,.12,.08,M.headLampOff,x*0.60,.92,4.58));
  }
  for(const x of [-1.26,1.26])for(const z of [-3.05,1.25,3.05]){
   const w=makeWheel(x,z,.52);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="chander_gari"){
  addBox(vehicleBody,1.98,.26,4.75,interiorMat,0,.50,0);
  addSculpt(SG.cngNose,carPaint,1.96,0.92,2.10,0,0.30,-1.35);
  addSculpt(SG.curvedTub,carPaint,2.04,0.88,2.80,0,0.30,0.95);
  addBox(vehicleBody,1.88,.66,.08,ST.realGlass,0,1.64,-0.98);
  addSculpt(SG.curvedCanopy,M.tarpGreen,1.94,0.68,3.15,0,1.42,0.58);
  for(const sx of [-.92,.92])for(const sz of [-0.95,0.6,2.1])addBox(vehicleBody,.07,.72,.07,M.black,sx,1.68,sz);
  addBox(vehicleBody,1.98,.16,.18,M.steel,0,.58,-2.45);
  addBox(vehicleBody,.92,.36,.08,chrome,0,1.06,-2.40);
  for(const x of [-.76,.76]){
   headlightBulbs.push(addBox(vehicleBody,.32,.22,.08,M.headLampOff,x,1.06,-2.40));
   brakeLamps.push(addBox(vehicleBody,.30,.16,.08,M.darkRed,x,.96,2.40));
   reverseLamps.push(addBox(vehicleBody,.16,.10,.08,M.headLampOff,x*0.55,.96,2.40));
  }
  for(const x of [-1.06,1.06])for(const z of [-1.52,1.52]){
   const w=makeWheel(x,z,.46);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="police_car"||fallbackV.type==="ambulance"){
  const isAmb=(fallbackV.type==="ambulance");
  addBox(vehicleBody,1.98,.24,4.85,interiorMat,0,.46,0);
  if(isAmb){
   addSculpt(SG.microbusBody,carPaint,2.06,1.86,4.88,0,0.28,0);
   addBox(vehicleBody,1.86,.70,3.35,ST.realGlass,0,1.68,-0.10);
   addBox(vehicleBody,2.08,.16,4.82,M.red,0,.98,0);
  }else{
   addSculpt(SG.carBody,carPaint,2.08,0.82,4.88,0,0.24,0);
   addSculpt(SG.carCabin,ST.realGlass,1.82,0.68,2.55,0,0.92,0.10);
   addSculpt(SG.carRoof,M.policeWhite,1.52,0.08,1.55,0,1.56,0.12);
  }
  const bLed=addBox(vehicleBody,.36,.12,.18,M.policeBeaconBlue,-0.22,2.14,-0.15);
  const rLed=addBox(vehicleBody,.36,.12,.18,M.policeBeaconRed,0.22,2.14,-0.15);
  policeCarLights.push({blue:bLed,red:rLed});
  for(const x of [-.78,.78]){
   headlightBulbs.push(addBox(vehicleBody,.42,.18,.08,M.headLampOff,x,.94,-2.45));
   brakeLamps.push(addBox(vehicleBody,.42,.16,.08,M.darkRed,x,.94,2.45));
   reverseLamps.push(addBox(vehicleBody,.18,.10,.08,M.headLampOff,x*0.58,.94,2.45));
  }
  for(const x of [-1.06,1.06])for(const z of [-1.55,1.55]){
   const w=makeWheel(x,z,.43);if(z<0)frontWheels.push(w);
  }
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 if(fallbackV.type==="bike"){
  // Sculpted 3D Motorcycle: twin-spar chassis, teardrop tank, contoured seat, front forks, chrome exhaust
  const bikeFrameGeo=new THREE.CapsuleGeometry(0.13,1.12,4,10);
  bikeFrameGeo.rotateX(Math.PI*0.5);
  const bikeFrame=new THREE.Mesh(bikeFrameGeo,M.black);
  bikeFrame.position.set(0,0.62,0.02);
  bikeFrame.castShadow=true;
  vehicleBody.add(bikeFrame);
  const tankGeo=new THREE.CapsuleGeometry(0.16,0.34,6,12);
  tankGeo.rotateX(Math.PI*0.5);
  const bikeTank=new THREE.Mesh(tankGeo,carPaint);
  bikeTank.position.set(0,0.92,-0.22);
  bikeTank.castShadow=true;
  vehicleBody.add(bikeTank);
  const seatGeo=new THREE.RoundedBoxGeometry(0.26,0.12,0.62,2,0.045);
  const bikeSeat=new THREE.Mesh(seatGeo,M.black);
  bikeSeat.position.set(0,0.88,0.28);
  bikeSeat.rotation.x=0.06;
  vehicleBody.add(bikeSeat);
  // Front fork tubes & swept chrome handlebars
  for(const fx of [-0.11,0.11]){
   const fork=new THREE.Mesh(new THREE.CylinderGeometry(0.026,0.024,0.74,8),chrome);
   fork.position.set(fx,0.74,-0.58);
   fork.rotation.x=-0.34;
   vehicleBody.add(fork);
  }
  const hBar=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.74,8),chrome);
  hBar.rotation.z=Math.PI*0.5;
  hBar.position.set(0,1.12,-0.48);
  vehicleBody.add(hBar);
  // Sculpted Chrome Exhaust Pipe
  const exCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0.16,0.52,-0.22),new THREE.Vector3(0.20,0.38,0.18),new THREE.Vector3(0.21,0.44,0.76)]);
  const exPipe=new THREE.Mesh(new THREE.TubeGeometry(exCurve,12,0.036,8,false),chrome);
  vehicleBody.add(exPipe);
  const fBulbB=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.09,0.12,14),M.headLampOff);
  fBulbB.rotation.x=Math.PI*0.5;
  fBulbB.position.set(0,0.98,-0.74);
  vehicleBody.add(fBulbB);
  headlightBulbs.push(fBulbB,fBulbB);
  const rBulbB=new THREE.Mesh(new THREE.RoundedBoxGeometry(0.20,0.09,0.07,2,0.02),M.darkRed);
  rBulbB.position.set(0,0.90,0.82);
  vehicleBody.add(rBulbB);
  brakeLamps.push(rBulbB);
  frontWheels.push(makeWheel(0,-.75,.34));
  makeWheel(0,.75,.34);
  buildDriver();
  if(typeof buildCockpitInterior==="function")buildCockpitInterior();
  syncHeadlightVisuals();
  return;
 }

 let width=1.96,length=4.72,height=.72;

 if(fallbackV.type==="suv"){
  width=2.18;height=.96;length=4.88;
 }
 if(fallbackV.type==="truck"){
  width=2.28;height=.82;length=5.25;
 }

 addBox(vehicleBody,width*0.74,.18,length*0.76,interiorMat,0,.42,0);
 if(fallbackV.type==="truck"){
  addSculpt(SG.truckCab,carPaint,width*0.96,1.58,2.10,0,0.34,-1.52);
  addSculpt(SG.truckCargo,M.tarpBlue,width*0.98,1.55,2.95,0,0.68,1.10);
 }else{
  createSculptedCarShell(vehicleBody,width,length,fallbackV.type,carPaint);
  // Sculpted Side Mirrors on Aerodynamic Stalks + Shark-Fin Antenna
  for(const sx of [-1,1]){
   const stalk=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.028,0.16,8),M.black);
   stalk.rotation.z=sx*Math.PI*0.40;
   stalk.position.set(sx*(width*0.46),1.12,-length*0.18);
   vehicleBody.add(stalk);
   const mShell=new THREE.Mesh(new THREE.CapsuleGeometry(0.062,0.11,4,8),carPaint);
   mShell.rotation.z=Math.PI*0.5;
   mShell.position.set(sx*(width*0.53),1.15,-length*0.17);
   vehicleBody.add(mShell);
   // Flush chrome door handles
   for(const hz of [-0.08,0.64]){
    addBox(vehicleBody,0.035,0.045,0.18,chrome,sx*(width*0.49),0.99,hz);
   }
  }
  const roofH=fallbackV.type==="suv"?1.90:1.64;
  const finAnt=new THREE.Mesh(new THREE.ConeGeometry(0.042,0.15,6),carPaint);
  finAnt.rotation.x=0.45;
  finAnt.position.set(0,roofH+0.05,length*0.16);
  vehicleBody.add(finAnt);
  // Lower rear diffuser + Dual Chrome Exhaust Tips
  addBox(vehicleBody,width*0.78,0.14,0.12,M.black,0,0.40,length*0.495);
  for(const ex of [-width*0.28,width*0.28]){
   const pipe=new THREE.Mesh(cylGeo,chrome);
   pipe.scale.set(0.068,0.20,0.068);
   pipe.rotation.x=Math.PI/2;
   pipe.position.set(ex,0.39,length*0.50+0.05);
   vehicleBody.add(pipe);
  }
  // Chrome trunk garnish & center round emblem (executive sedan look)
  if(fallbackV.type!=="suv"){
   addBox(vehicleBody,width*0.54,0.025,0.03,chrome,0,1.02,length*0.492);
   const emblem=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.025,16),chrome);
   emblem.rotation.x=Math.PI/2;
   emblem.position.set(0,1.04,length*0.496);
   vehicleBody.add(emblem);
  }
 }

 if(tune&&tune.turbo>=2&&fallbackV.type!=="truck"){
  addBox(vehicleBody,width*.82,.07,.28,M.black,0,1.22,2.15);
  addBox(vehicleBody,.08,.18,.16,M.black,-width*.32,1.15,2.15);
  addBox(vehicleBody,.08,.18,.16,M.black,width*.32,1.15,2.15);
 }

 const cabin=new THREE.Group();
 vehicleBody.add(cabin);

 if(fallbackV.type==="truck"){
  addBox(cabin,width*.85,.78,1.55,M.glass,0,1.67,-.55);
  addBox(cabin,width*.88,.14,1.45,carPaint,0,2.08,-.52);
  addBox(vehicleBody,width*.95,.48,.12,carPaint,0,1.42,2.45);
  for(const side of [-1,1]){
   addBox(vehicleBody,.12,.48,2.35,carPaint,side*(width*.44),1.42,1.3);
  }
 }else{
  // Sculpted 3-box tinted glasshouse + painted roof crown + solid C-pillars + dark interior silhouette
  const glassGeo=createHeroCabinGlassGeo(width,length,fallbackV.type);
  const glassMesh=new THREE.Mesh(glassGeo,M.glass);
  glassMesh.castShadow=true;
  glassMesh.receiveShadow=true;
  cabin.add(glassMesh);
  const roofY=fallbackV.type==="suv"?1.89:1.585;
  // Painted roof panel cleanly above glasshouse + interior dark headliner well inside
  addBox(cabin,width*0.58,0.032,length*0.24,carPaint,0,roofY,0.02*length);
  addBox(cabin,width*0.54,0.22,length*0.24,interiorMat,0,roofY-0.28,0.02*length);
  // Flush painted C-pillars flanking rear glass without clipping
  for(const sx of [-1,1]){
   const cPillar=addBox(cabin,0.075,0.46,0.10,carPaint,sx*(width*0.325),1.33,length*0.215);
   cPillar.rotation.x=-0.56;
   cPillar.rotation.z=sx*0.16;
  }
 }

 const _extDashA=addBox(vehicleBody,1.38,.12,.30,interiorMat,0,1.16,-.66);
 _extDashA.userData.isExteriorDash=true;
 const _extDashB=addBox(vehicleBody,.46,.14,.14,chrome,0,1.22,-.82);
 _extDashB.userData.isExteriorDash=true;

 const fBump=addBox(vehicleBody,width*0.86,.13,.10,M.black,0,.36,-length*0.505);
 fBump.userData.baseY=0.36;visualDamageParts.push({mesh:fBump,kind:"frontBumper"});
 const rBump=addBox(vehicleBody,width*0.86,.14,.10,M.black,0,.39,length*0.505);
 rBump.userData.baseY=0.39;visualDamageParts.push({mesh:rBump,kind:"rearBumper"});

 // Front grille + chrome slats cleanly proud of nose (zero Z-fighting)
 addBox(vehicleBody,1.02,.22,.05,M.black,0,.64,-length*0.506);
 for(let i=0;i<4;i++){
  addBox(vehicleBody,.88,.015,.02,chrome,0,.56+i*.045,-length*0.514);
 }
 // Aerodynamic side skirts + LED DRL blades
 for(const side of [-1,1]){
  addBox(vehicleBody,.06,.09,length*0.50,M.black,side*(width*.495),.32,0);
  addBox(vehicleBody,.32,.030,.04,M.headLampOn,side*(width*0.33),.72,-length*0.502);
 }
 // Recessed Projector Headlights & 2-Piece Horizontal LED Tail-Light Clusters (proud of body, zero Z-fighting)
 const tailY=fallbackV.type==="suv"?1.04:0.93;
 for(const side of [-1,1]){
  const hx=side*(width*0.32);
  addBox(vehicleBody,0.42,0.16,0.04,M.black,hx,0.78,-length*0.502);
  const bulb=addBox(vehicleBody,0.36,0.11,0.04,M.headLampOff,hx,0.78,-length*0.508);
  headlightBulbs.push(bulb);
  // Wide 2-piece horizontal sedan tail-lights + reverse bar
  addBox(vehicleBody,0.50,0.15,0.04,M.black,hx,tailY,length*0.502);
  const tail=addBox(vehicleBody,0.44,0.10,0.04,M.darkRed,hx,tailY,length*0.508);
  brakeLamps.push(tail);
  const rev=addBox(vehicleBody,0.18,0.05,0.04,M.headLampOff,hx*0.66,tailY-0.015,length*0.514);
  reverseLamps.push(rev);
 }

 const wRad=(fallbackV.type==="suv"||fallbackV.type==="truck")?0.40:0.33;
 const wTrackX=(fallbackV.type==="suv"||fallbackV.type==="truck")?1.04:0.90;
 const wBaseZ=(fallbackV.type==="suv"||fallbackV.type==="truck")?1.52:1.42;
 for(const x of [-wTrackX,wTrackX]){
  for(const z of [-wBaseZ,wBaseZ]){
   const wheel=makeWheel(x,z,wRad);
   if(z<0)frontWheels.push(wheel);
  }
 }

 attachBangladeshiLicensePlate(vehicleBody,v.type,playerVehicleDims);
 buildDriver();
 if(typeof buildCockpitInterior==="function")buildCockpitInterior();
 syncHeadlightVisuals();
}

/* =========================================================
   CHARACTER & VEHICLE SELECTION
   ========================================================= */

function updateCharacter(){
 const c=characters[selectedCharacter];
 driverSkin.color.setHex(c.skin);
 driverShirt.color.setHex(c.shirt);

 $("menuDriverName").textContent=c.name.toUpperCase();
 $("driverHudName").textContent=c.name.toUpperCase();
 renderAvatar($("menuAvatar"),c);
 renderAvatar($("hudDriverAvatar"),c);
 saveGame();
}

function changeVehicle(index){
 selectedVehicle=clampInt(index,0,vehicles.length-1);
 speed=0;
 velocityX=0;
 buildPlayerVehicle();
 updateMenuSummary();
 saveGame();
 showToast(vehicles[selectedVehicle].name+" SELECTED");
}

/* =========================================================
   TREES, SIRISH CANOPY, TONG TEA STALLS, BAMBOO & HILLS
   ========================================================= */

function addAlphaCanopyCluster(parent,rx,ry,rz,mat,x,y,z){
 const m=new THREE.Mesh(instCanopyGeo,mat);
 m.scale.set(rx,ry,rz);
 m.position.set(x,y,z);
 m.castShadow=(graphicsQuality!=="low");
 m.receiveShadow=true;
 parent.add(m);
 return m;
}

function createTree(parent,x,y,z,seed){
 const va=ensureVegetationAssets();
 const group=new THREE.Group();
 const h=4.6+seeded(seed+5)*1.8;
 const trunk=new THREE.Mesh(va.geos.trunkBroadleaf,M.trunk);
 trunk.scale.set(1.05,h*0.76,1.05);
 trunk.castShadow=(graphicsQuality!=="low");
 trunk.receiveShadow=true;
 group.add(trunk);

 const size=2.3+seeded(seed)*0.95;
 const foliageMat=seeded(seed+3)>0.5?va.mats.mangoLeafMat:M.treeLight;
 const crown=new THREE.Mesh(va.geos.canopyShade,foliageMat);
 crown.position.set(0,h*0.74,0);
 crown.scale.set(size*0.92,size*0.78,size*0.92);
 crown.castShadow=(graphicsQuality!=="low");
 crown.receiveShadow=true;
 group.add(crown);

 group.rotation.y=seeded(seed+7)*Math.PI*2;
 const vScale=0.92+seeded(seed+9)*0.24;
 group.scale.set(vScale,0.94+seeded(seed+11)*0.22,vScale);
 group.position.set(x,y,z);
 parent.add(group);
 windSwayObjects.push({obj:group,phase:seeded(seed)*Math.PI*2,amp:0.014,baseZ:group.rotation.z});
}

function createKrishnachuraTree(parent,x,y,z,seed){
 const va=ensureVegetationAssets();
 const group=new THREE.Group();
 const h=5.0+seeded(seed+3)*1.6;
 const trunk=new THREE.Mesh(va.geos.trunkBroadleaf,M.trunk);
 trunk.scale.set(1.12,h*0.75,1.12);
 trunk.castShadow=(graphicsQuality!=="low");
 group.add(trunk);
 const mat=seeded(seed+5)>0.32?va.mats.krishnachuraLeafMat:va.mats.radhachuraLeafMat;
 const crown=new THREE.Mesh(va.geos.canopyKrishnachura||va.geos.canopyShade,mat);
 crown.position.set(0,h*0.76,0);
 crown.scale.set(2.9,2.1,2.9);
 crown.castShadow=(graphicsQuality!=="low");
 crown.receiveShadow=true;
 group.add(crown);
 group.rotation.y=seeded(seed+9)*Math.PI*2;
 group.position.set(x,y,z);
 parent.add(group);
 windSwayObjects.push({obj:group,phase:seeded(seed)*Math.PI*2,amp:0.014,baseZ:group.rotation.z});
}

function createBanyanTree(parent,x,y,z,seed){
 const va=ensureVegetationAssets();
 const group=new THREE.Group();
 const trunk=new THREE.Mesh(va.geos.trunkBanyan||va.geos.trunkBroadleaf,M.trunk);
 trunk.scale.set(1.4,5.4,1.4);
 trunk.castShadow=(graphicsQuality!=="low");
 group.add(trunk);
 const crown=new THREE.Mesh(va.geos.canopyBanyan||va.geos.canopyShade,va.mats.banyanLeafMat);
 crown.position.set(0,5.2,0);
 crown.scale.set(4.6,3.1,4.6);
 crown.castShadow=(graphicsQuality!=="low");
 crown.receiveShadow=true;
 group.add(crown);
 group.position.set(x,y,z);
 parent.add(group);
 windSwayObjects.push({obj:group,phase:seeded(seed)*Math.PI*2,amp:0.008,baseZ:group.rotation.z});
}

/* Century-old spreading Sirish tree canopy for CRB / Tigerpass */
function createSirishCanopyTree(parent,x,y,z,side,seed){
 const group=new THREE.Group();
 addCylinder(group,.42,5.6,M.trunk,0,2.8,0);
 const arch=addCylinder(group,.24,5.6,M.trunk,-side*2.2,5.6,0);
 arch.rotation.z=side*0.62;
 addAlphaCanopyCluster(group,5.4,2.3,4.8,M.sirishTree,-side*1.8,7.1,0);
 addAlphaCanopyCluster(group,4.3,1.9,3.9,M.tree,-side*4.7,6.8,1.2);
 addAlphaCanopyCluster(group,3.6,2.0,3.6,M.treeLight,side*1.3,6.6,-1.0);
 group.position.set(x,y,z);
 parent.add(group);
 windSwayObjects.push({obj:group,phase:seeded(seed)*Math.PI*2,amp:0.009,baseZ:group.rotation.z});
}

/* Roadside Tong Tea Stall (চায়ের দোকান) with tarp, bench & customer jars */
function createTongTeaStall(parent,x,y,z,angle,seed){
 const group=new THREE.Group();
 const arch=ensureArchitectureAssets();
 const tarpMat=seeded(seed)>.66?M.tarpBlue:(seeded(seed)>.33?M.tarpOrange:M.tarpGreen);
 // Raised chamfered platform, bamboo back wall & wooden counter
 addSculptedExtrude(group,arch,"tong_plat",()=>makeChamferedRectShape(3.8,2.4,0.22),0.14,M.sidewalk,0,0,0,false,true);
 addSculptedExtrude(group,arch,"tong_back",()=>makeChamferedRectShape(3.5,0.14,0.04),2.15,M.bambooGreen,0,0.14,-0.92,false,false);
 addSculptedExtrude(group,arch,"tong_cnt",()=>makeChamferedRectShape(3.4,1.65,0.14),0.96,M.trunk,0,0.14,0.05,true,true);
 for(const px of [-1.5,1.5]){
  addCylinder(group,.06,2.5,M.trunk,px,1.25,-0.9);
  addCylinder(group,.06,2.3,M.trunk,px,1.15,0.9);
 }
 // Sculpted pitched corrugated tin roof + curved fabric tarp awning
 const tinRoof=new THREE.Mesh(getCachedPitchedTinRoofGeo(arch,3.1,2.2,0.38),arch.mats.tinCorrugated);
 tinRoof.position.set(0,2.45,0);tinRoof.castShadow=true;group.add(tinRoof);
 const tarp=new THREE.Mesh(getCachedAwningGeo(arch,3.6),tarpMat);
 tarp.position.set(0,2.32,0.92);group.add(tarp);
 // Tea kettle & glass biscuit jars on counter
 addCylinder(group,.16,.32,M.steel,-0.6,1.28,0.5);
 addCylinder(group,.12,.26,M.glass,0.3,1.25,0.5);
 addCylinder(group,.12,.26,M.glass,0.7,1.25,0.5);
 // Wooden seating bench in front of stall
 addSculptedExtrude(group,arch,"tong_bench",()=>makeChamferedRectShape(2.4,0.48,0.08),0.08,M.trunk,0,0.42,1.55,false,true);
 addCylinder(group,0.05,0.44,M.trunk,-0.95,0.22,1.55,false);
 addCylinder(group,0.05,0.44,M.trunk,0.95,0.22,1.55,false);
 // Small Bengali tea-stall board
 const tTex=getCachedCanvasTexture("tong-tea-board",256,64,(ctx)=>{
  ctx.fillStyle="#143d24";ctx.fillRect(0,0,256,64);
  ctx.strokeStyle="#f2d477";ctx.lineWidth=4;ctx.strokeRect(3,3,250,58);
  ctx.fillStyle="#f2d477";ctx.font="900 22px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText("চা • বিস্কুট • পান",128,32);
 });
 const tBoard=new THREE.Mesh(roadsideBoardGeo,getCachedCanvasMaterial("tong-tea-board",tTex));
 tBoard.scale.set(0.55,0.45,1);
 tBoard.position.set(0,2.78,0.75);
 group.add(tBoard);
 // Kettle spout/handle & warm spherical bulb + festive night-market string lights
 const kSpout=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.035,0.22,6),M.steel);
 kSpout.rotation.z=-0.75;kSpout.position.set(-0.46,1.32,0.5);group.add(kSpout);
 const mainBulb=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),M.streetLampBulb);
 mainBulb.position.set(0,2.22,0.5);group.add(mainBulb);
 const sBulbGeo=new THREE.SphereGeometry(0.055,8,6);
 for(let b=-1.3;b<=1.3;b+=0.65){
  const sb=new THREE.Mesh(sBulbGeo,M.streetLampBulb);
  sb.position.set(b,2.32,1.18);group.add(sb);
 }
 const stallPool=new THREE.Mesh(streetPoolGeo,M.streetPool);
 stallPool.rotation.x=-Math.PI/2;
 stallPool.scale.set(0.55,0.55,1);
 stallPool.position.set(0,0.035,0);
 stallPool.visible=streetLightFactor>0.02;
 group.add(stallPool);
 streetLightPools.push(stallPool);

 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

/* Roadside Fruit & Grocery Stall (ফল ও মুদি দোকান) */
function createFruitGroceryStall(parent,x,y,z,angle,seed){
 const group=new THREE.Group();
 const arch=ensureArchitectureAssets();
 const roofMat=seeded(seed)>.5?arch.mats.tinCorrugated:M.tarpGreen;
 addSculptedExtrude(group,arch,"fruit_plat",()=>makeChamferedRectShape(4.0,2.4,0.22),0.14,M.sidewalk,0,0,0,false,true);
 addSculptedExtrude(group,arch,"fruit_cnt",()=>makeChamferedRectShape(3.6,1.85,0.16),0.90,M.brickWall,0,0.14,0,true,true);
 addSculptedExtrude(group,arch,"fruit_back",()=>makeChamferedRectShape(3.6,0.14,0.04),2.05,M.building2,0,0.14,-0.88,false,false);
 for(const px of [-1.6,1.6]){
  addCylinder(group,.06,2.45,M.trunk,px,1.22,-0.85);
  addCylinder(group,.06,2.25,M.trunk,px,1.12,0.85);
 }
 const fRoof=new THREE.Mesh(getCachedPitchedTinRoofGeo(arch,3.3,2.3,0.36),roofMat);
 fRoof.position.set(0,2.36,0);fRoof.castShadow=true;group.add(fRoof);
 // Colorful fruit baskets & glowing spherical bulb
 addCylinder(group,0.32,0.36,M.yellow,-1.0,1.18,0.35,false);
 addCylinder(group,0.32,0.36,M.orangeCone,0.0,1.18,0.35,false);
 addCylinder(group,0.32,0.36,M.green,1.0,1.18,0.35,false);
 addSphere(group,0.11,0.11,0.11,M.streetLampBulb,0,2.20,0.65,false);
 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

/* Chattogram City Bus Waiting Shed (বাস স্টপ ও যাত্রী ছাউনি) */
function createBusWaitingShed(parent,x,y,z,angle,seed){
 const group=new THREE.Group();
 const arch=ensureArchitectureAssets();
 addSculptedExtrude(group,arch,"bus_plat",()=>makeChamferedRectShape(5.4,2.2,0.24),0.18,M.sidewalk,0,0,0,false,true);
 for(const px of [-2.3,0,2.3]){
  addCylinder(group,0.08,2.6,M.steel,px,1.38,-0.85,false);
 }
 const canopy=new THREE.Mesh(getCachedBusCanopyGeo(arch,5.7,2.45),M.patengaBlueFrame);
 canopy.position.set(0,2.74,0);canopy.castShadow=true;group.add(canopy);
 // Back glass/steel screen & bench
 addSculptedExtrude(group,arch,"bus_screen",()=>makeChamferedRectShape(5.1,0.06,0.02),1.55,M.glass,0,0.42,-0.92,false,false);
 addSculptedExtrude(group,arch,"bus_bench",()=>makeChamferedRectShape(4.2,0.52,0.10),0.10,M.sidewalk,0,0.50,-0.45,false,true);
 for(const bx of [-1.7,1.7])addCylinder(group,0.07,0.50,M.steel,bx,0.26,-0.45,false);
 // Bengali + English Bus Stop Board
 const tex=getCachedCanvasTexture("patenga-bus-stop-shed",1024,256,(ctx,w,h)=>{
  drawPatengaSignCanvas(ctx,w,h,[
   {text:"বাস স্টপ • BUS STOP",yFrac:0.50,size:84,color:PATENGA_SIGN_THEME.header,weight:"900"}
  ]);
 });
 const board=new THREE.Mesh(
  roadsideBoardGeo,
  getCachedCanvasMaterial("patenga-bus-stop-shed",tex)
 );
 board.scale.set(0.75,0.68,1);
 board.position.set(0,3.15,0.15);
 group.add(board);
 addCylinder(group,0.16,0.08,M.streetLampBulb,0,2.62,0.2,false);

 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

/* Roadside Parked CNG / Rickshaw Stand (outside driving lanes) */
function createLocalVehicleStand(parent,x,y,z,angle,seed){
 const group=new THREE.Group();
 const arch=ensureArchitectureAssets();
 const isCngStand=seeded(seed)>0.45;
 for(let k=0;k<2;k++){
  const v=new THREE.Group();
  if(isCngStand){
   addSculptedExtrude(v,arch,"stand_cng_b",()=>makeChamferedRectShape(1.36,2.40,0.28),0.54,M.green,0,0.22,0,false,true);
   const hood=new THREE.Mesh(getCachedBusCanopyGeo(arch,1.30,1.75),M.yellow);
   hood.position.set(0,1.35,0.14);v.add(hood);
   for(const px of [-0.58,0.58])addCylinder(v,0.03,0.72,M.steel,px,1.05,-0.55,false);
   for(const px of [-0.58,0.58])addCylinder(v,0.03,0.72,M.steel,px,1.05,0.85,false);
   addSculptedExtrude(v,arch,"stand_cng_w",()=>makeChamferedRectShape(1.16,0.06,0.02),0.44,M.glass,0,0.76,-1.05,false,false);
   addSphere(v,0.10,0.10,0.08,M.streetLampBulb,0,0.54,-1.20,false);
  }else{
   addSculptedExtrude(v,arch,"stand_rk_b",()=>makeChamferedRectShape(1.26,2.20,0.24),0.44,M.green,0,0.22,0,false,true);
   const rHood=new THREE.Mesh(getCachedBusCanopyGeo(arch,1.22,1.35),k===0?M.trainRed:M.tarpBlue);
   rHood.position.set(0,1.26,0.22);v.add(rHood);
   for(const px of [-0.54,0.54])addCylinder(v,0.025,0.68,M.steel,px,0.96,0.75,false);
   addCylinder(v,0.025,0.72,M.steel,0,0.78,-0.88,false);
  }
  for(const wz of [-0.78,0.78]){
   for(const wx of (wz<0?[0]:[-0.58,0.58])){
    const wh=new THREE.Mesh(cylGeo,M.black);
    wh.scale.set(0.24,0.14,0.24);
    wh.rotation.z=Math.PI/2;
    wh.position.set(wx,0.24,wz);
    v.add(wh);
    const rim=new THREE.Mesh(cylGeo,M.steel);
    rim.scale.set(0.13,0.15,0.13);
    rim.rotation.z=Math.PI/2;
    rim.position.set(wx,0.24,wz);
    v.add(rim);
   }
  }
  v.position.set(0,0,(k-0.5)*3.4);
  group.add(v);
 }
 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

/* Urban Sidewalk Furniture: Bench, Waste Bin, Public Notice Board */
function createStreetFurniture(parent,x,y,z,angle,seed){
 const group=new THREE.Group();
 const arch=ensureArchitectureAssets();
 const kind=Math.floor(seeded(seed)*3);
 if(kind===0){
  // Sculpted concrete park/roadside bench
  addSculptedExtrude(group,arch,"furn_bench",()=>makeChamferedRectShape(1.9,0.52,0.10),0.10,M.sidewalk,0,0.44,0,false,true);
  addSculptedExtrude(group,arch,"furn_bleg",()=>makeChamferedRectShape(0.14,0.46,0.04),0.44,M.flyoverConcrete,-0.75,0,0,false,true);
  addSculptedExtrude(group,arch,"furn_bleg",()=>makeChamferedRectShape(0.14,0.46,0.04),0.44,M.flyoverConcrete,0.75,0,0,false,true);
 }else if(kind===1){
  // Municipal waste bin + bollard
  addCylinder(group,0.24,0.88,M.green,0,0.44,0,false);
  addCylinder(group,0.26,0.10,M.yellow,0,0.90,0,false);
 }else{
  // Public notice board
  addCylinder(group,0.06,2.1,M.steel,-0.65,1.05,0,false);
  addCylinder(group,0.06,2.1,M.steel,0.65,1.05,0,false);
  addSculptedExtrude(group,arch,"furn_nb1",()=>makeChamferedRectShape(1.5,0.10,0.03),0.95,M.policeBlue,0,1.18,0,false,true);
  addSculptedExtrude(group,arch,"furn_nb2",()=>makeChamferedRectShape(1.35,0.04,0.01),0.78,M.white,0,1.26,0.06,false,false);
 }
 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

/* Distant Layered Mountain Ridge Silhouettes for Kaptai & Rangamati */
let _sharedMountainRidgeGeo=null;
function getSharedMountainRidgeGeo(){
 if(_sharedMountainRidgeGeo)return _sharedMountainRidgeGeo;
 const segX=14,segZ=8;
 const pos=[],uv=[],idx=[];
 for(let iz=0;iz<=segZ;iz++){
  const vz=iz/segZ;
  const envZ=Math.sin(vz*Math.PI);
  for(let ix=0;ix<=segX;ix++){
   const ux=ix/segX;
   const envX=Math.sin(ux*Math.PI);
   const ridge=(0.65+0.35*Math.sin(ux*Math.PI*2.4+0.6)+0.22*Math.cos(ux*Math.PI*4.8-0.4));
   const h=Math.max(0,envX*envZ*ridge);
   pos.push((ux-0.5)*2.0,h,(vz-0.5)*1.4);
   uv.push(ux*2,vz*2);
  }
 }
 const stride=segX+1;
 for(let iz=0;iz<segZ;iz++){
  for(let ix=0;ix<segX;ix++){
   const a=iz*stride+ix,b=a+1,c=a+stride,d=c+1;
   idx.push(a,c,b,b,c,d);
  }
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
 g.setIndex(idx);
 g.computeVertexNormals();
 protectedGeos.add(g);
 _sharedMountainRidgeGeo=g;
 return g;
}
function createDistantMountainRidge(parent,x,y,z,seed,scaleW=95,scaleH=68){
 const m=new THREE.Mesh(getSharedMountainRidgeGeo(),M.distantHill);
 m.scale.set(scaleW*0.85,scaleH*0.92,scaleW*0.72);
 m.rotation.y=seeded(seed)*Math.PI*2;
 m.position.set(x,y-6,z);
 m.castShadow=false;
 m.receiveShadow=false;
 m.userData.lodTier=2;
 parent.add(m);
}

function createPalm(parent,x,y,z,seed){
 const va=ensureVegetationAssets();
 const group=new THREE.Group();
 const h=5.6+seeded(seed+2)*1.6;
 const trunk=new THREE.Mesh(va.geos.trunkPalmCurved,M.trunk);
 trunk.scale.set(1.0,h,1.0);
 group.add(trunk);
 const crown=new THREE.Mesh(va.geos.canopyCoconut,M.palmFrondMat);
 crown.position.set(0.10,h+0.1,0);
 crown.scale.set(1.15,1.0,1.15);
 group.add(crown);
 group.rotation.y=seeded(seed)*Math.PI*2;
 group.position.set(x,y,z);
 parent.add(group);
 windSwayObjects.push({obj:group,phase:seeded(seed)*Math.PI*2,amp:0.018,baseZ:group.rotation.z});
}

function createBambooClump(parent,x,y,z,seed){
 const va=ensureVegetationAssets();
 const group=new THREE.Group();
 const h=6.8+seeded(seed+3)*3.2;
 const culms=new THREE.Mesh(va.geos.trunkBambooCluster,M.bambooGreen);
 culms.scale.set(1.15,h,1.15);
 group.add(culms);
 const leaves=new THREE.Mesh(va.geos.canopyBambooLeaves,va.mats.bambooLeafMat);
 leaves.position.set(0,h*0.72,0);
 leaves.scale.set(1.45,h*0.32,1.45);
 group.add(leaves);
 group.rotation.y=seeded(seed)*Math.PI*2;
 group.position.set(x,y,z);
 parent.add(group);
 windSwayObjects.push({obj:group,phase:seeded(seed)*Math.PI*2,amp:0.022,baseZ:group.rotation.z});
}

function createMountainHill(parent,x,y,z,seed,options={}){
 const r=seeded(seed);
 const radX=options.radX||(18+r*14);
 const radY=options.radY||(20+seeded(seed+2)*24);
 const radZ=options.radZ||(24+seeded(seed+4)*16);
 const chunkCenter=options.chunkCenter??0;
 const worldZ=chunkCenter+z;

 // Guarantee the hill base never touches or blocks the road corridor
 const clearance=radX+3.5;
 if(!isClearOfRoadCorridor(x,worldZ,clearance)){
  return false;
 }

 const group=new THREE.Group();
 const segR=(graphicsQuality==="low")?16:30;
 const segH=(graphicsQuality==="low")?9:16;
 const positions=[];
 const uvs=[];
 const colors=[];
 const indices=[];

 const ridgeAngle=seeded(seed+9)*Math.PI*2;
 const secPeakX=Math.cos(ridgeAngle)*0.36;
 const secPeakZ=Math.sin(ridgeAngle)*0.36;
 const surfacePts=[];
 for(let iy=0;iy<=segH;iy++){
  const v=iy/segH; // 0 = base, 1 = ridge crest
  const ringProfile=Math.pow(1-v,0.62);
  for(let ir=0;ir<=segR;ir++){
   const u=ir/segR;
   const theta=u*Math.PI*2;
   const gully=Math.sin(theta*5+seed*1.3+v*2.2)*0.13*(1-v*0.45);
   const ridgeNoise=1.0+0.28*Math.sin(theta*2+ridgeAngle)+0.18*Math.cos(theta*3+seed*1.7)+gully;
   const fbm=terrainFbm2D(Math.cos(theta)*1.6+seed*0.13, Math.sin(theta)*1.6+v*2.1);
   const heightNoise=0.82+0.34*fbm;
   const rx=Math.cos(theta)*radX*ringProfile*ridgeNoise+secPeakX*radX*v*0.42;
   const rz=Math.sin(theta)*radZ*ringProfile*ridgeNoise+secPeakZ*radZ*v*0.42;
   const crestFlatten=(v>0.78)?(0.90+0.10*Math.sin(theta*2+seed)):1.0;
   const py=(v*radY)*heightNoise*crestFlatten*(v===0?0:1);
   positions.push(rx,py,rz);
   uvs.push(u*3,v*3);
   if(v>0.18&&v<0.86&&ir%3===0&&iy%2===1) surfacePts.push([rx,py,rz,v]);
   // Laterite red-earth strata at base -> deep jungle moss -> misty forest crest
   if(v<0.24){
    const t=v/0.24;
    colors.push(THREE.MathUtils.lerp(0.48,0.20,t),THREE.MathUtils.lerp(0.28,0.32,t),THREE.MathUtils.lerp(0.17,0.14,t));
   }else{
    const t=(v-0.24)/0.76;
    colors.push(THREE.MathUtils.lerp(0.20,0.17,t),THREE.MathUtils.lerp(0.32,0.38,t),THREE.MathUtils.lerp(0.14,0.20,t));
   }
  }
 }

 const stride=segR+1;
 for(let iy=0;iy<segH;iy++){
  for(let ir=0;ir<segR;ir++){
   const a=iy*stride+ir;
   const b=a+1;
   const c=a+stride;
   const d=c+1;
   indices.push(a,c,b, b,c,d);
  }
 }

 const geo=new THREE.BufferGeometry();
 geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
 geo.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
 geo.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
 geo.setIndex(indices);
 geo.computeVertexNormals();

 const hillMesh=new THREE.Mesh(geo,M.hillVertexMat);
 hillMesh.castShadow=false;
 hillMesh.receiveShadow=true;
 group.add(hillMesh);

 // Multi-layered Instanced Forest Canopy across hill slopes & ridges (replaces cone rock + 3 sphere balls!)
 if(typeof ensureVegetationAssets==="function"&&surfacePts.length>0){
  const va=ensureVegetationAssets();
  const maxSlopeTrees=(graphicsQuality==="low")?6:14;
  const dummyT=new THREE.Object3D();
  const canopyMats=[];
  const trunkMats=[];
  for(let t=0;t<maxSlopeTrees;t++){
   const pt=surfacePts[Math.floor(seeded(seed+t*19)*surfacePts.length)];
   if(!pt)continue;
   const hT=4.8+seeded(seed+t*23)*3.6;
   dummyT.position.set(pt[0],pt[1]-0.4,pt[2]);
   dummyT.rotation.set(0,seeded(seed+t*7)*Math.PI*2,0);
   dummyT.scale.set(0.85,hT*0.68,0.85);
   dummyT.updateMatrix();
   trunkMats.push(dummyT.matrix.clone());
   dummyT.position.set(pt[0],pt[1]+hT*0.62,pt[2]);
   const cSc=2.6+seeded(seed+t*31)*1.8;
   dummyT.scale.set(cSc,cSc*0.86,cSc);
   dummyT.updateMatrix();
   canopyMats.push(dummyT.matrix.clone());
  }
  if(trunkMats.length>0){
   const imT=new THREE.InstancedMesh(va.geos.trunkBroadleaf,M.trunk,trunkMats.length);
   const imC=new THREE.InstancedMesh(va.geos.canopyGarjan,va.mats.garjanLeafMat,canopyMats.length);
   for(let k=0;k<trunkMats.length;k++){imT.setMatrixAt(k,trunkMats[k]);imC.setMatrixAt(k,canopyMats[k]);}
   imT.instanceMatrix.needsUpdate=true;imC.instanceMatrix.needsUpdate=true;
   imC.castShadow=(graphicsQuality!=="low");imC.receiveShadow=true;
   group.add(imT);group.add(imC);
  }
 }

 group.position.set(x,y-3.5,z);
 parent.add(group);
 return true;
}

function createConvexRoadMirror(parent,x,y,z,angle){
 const group=new THREE.Group();
 addCylinder(group,.07,2.8,M.black,0,1.4,0);
 const rim=new THREE.Mesh(cylGeo,M.orangeCone);
 rim.scale.set(.56,.09,.56);
 rim.rotation.x=Math.PI/2;
 rim.position.set(0,2.7,0);
 group.add(rim);
 const glass=new THREE.Mesh(sphereGeo,M.glass);
 glass.scale.set(.48,.48,.12);
 glass.position.set(0,2.7,.04);
 group.add(glass);
 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

function createStreetFoodCart(parent,x,y,z,angle){
 const group=new THREE.Group();
 addBox(group,2.1,.85,1.25,M.trunk,0,.78,0);
 addBox(group,2.15,.95,1.28,M.glass,0,1.55,0);
 addBox(group,2.3,.12,1.45,M.trainRed,0,2.08,0);
 for(const wx of [-.85,.85]){
  const w=new THREE.Mesh(cylGeo,rubber);
  w.scale.set(.32,.1,.32);w.rotation.z=Math.PI/2;w.position.set(wx,.32,0);
  group.add(w);
 }
 addBox(group,.18,.18,.18,M.lamp,0,1.95,.5);
 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

function createRangamatiSign(parent,x,y,z,angle,seed){
 const signData=rangamatiWarningSigns[Math.floor(seeded(seed)*rangamatiWarningSigns.length)];
 const group=buildPatengaFramedBoard(
  parent,3.8,1.95,
  "patenga-warning:"+signData.bn,
  (ctx,w,h)=>{
   drawHighVisSignCanvas(ctx,w,h,[
    {text:signData.bn,yFrac:0.36,size:86,color:"#b30000",weight:"900"},
    {text:signData.en,yFrac:0.71,size:54,color:"#111111",weight:"900",family:"Arial,sans-serif"}
   ],"warning");
  },
  1280,640,true,3.15,0
 );
 group.position.set(x,y,z);
 group.rotation.y=angle+0.14;
}

/* GIANT REALISTIC BENGALI ADVERTISING BILLBOARDS (WITH CACHED GEOMETRY & MATERIAL) */
function createGiantBillboard(parent,x,y,z,angle,seed,isRooftop=false){
 buildBengaliBillboardTextures();
 const texIdx=Math.floor(seeded(seed)*billboardTextureCache.length);
 const tex=billboardTextureCache[texIdx];
 const bMat=getBillboardMat(texIdx,tex);
 const bGeo=isRooftop?billboardRoofGeo:billboardPlaneGeo;
 const group=new THREE.Group();

 const boardW=isRooftop?11.5:13.5;
 const boardH=isRooftop?5.6:6.6;
 const legH=isRooftop?3.2:7.8;

 const arch=ensureArchitectureAssets();
 const bwKey=isRooftop?"r":"g";
 for(const px of [-boardW*0.32,boardW*0.32]){
  addCylinder(group,.52,.5,M.flyoverConcrete,px,.25,0);
  addCylinder(group,.26,legH,M.steel,px,legH*0.5,0);
 }
 const crossbar=new THREE.Mesh(cylGeo,M.steel);
 crossbar.rotation.z=Math.PI*0.5;crossbar.scale.set(0.14,boardW*0.75,0.14);crossbar.position.set(0,legH*0.65,0);group.add(crossbar);
 addSculptedExtrude(group,arch,`bb_frame_${bwKey}`,()=>makeChamferedRectShape(boardW+0.5,0.38,0.08),boardH+0.5,M.steel,0,legH-0.25,0,true,true);

 const frontFace=new THREE.Mesh(bGeo,bMat);
 frontFace.position.set(0,legH+boardH*0.48,.34);
 group.add(frontFace);

 const backFace=new THREE.Mesh(bGeo,bMat);
 backFace.rotation.y=Math.PI;
 backFace.position.set(0,legH+boardH*0.48,-.34);
 group.add(backFace);

 addSculptedExtrude(group,arch,`bb_hood_${bwKey}`,()=>makeChamferedRectShape(boardW*0.9,0.55,0.10),0.16,M.black,0,legH+boardH+0.26,0.42,false,true);
 for(let lx=-boardW*0.35;lx<=boardW*0.36;lx+=boardW*0.23){
  addSphere(group,0.13,0.09,0.13,M.streetLampBulb,lx,legH+boardH+0.24,0.62,false);
 }

 group.position.set(x,y,z);
 group.rotation.y=angle;
 parent.add(group);
}

/* ANIMATED BANGLADESHI PEDESTRIANS ON SIDEWALKS (CACHED MATERIALS) */
function createPedestrian(parent,x,y,z,angle,seed,meta={}){
 if(!window._pedSharedGeos){
  const gTorso=new THREE.CylinderGeometry(0.21,0.17,0.62,8);
  const gArm=new THREE.CylinderGeometry(0.052,0.040,0.52,6);
  const gLeg=new THREE.CylinderGeometry(0.080,0.055,0.74,7);
  window._pedSharedGeos={torso:gTorso,arm:gArm,leg:gLeg};
  if(typeof protectedGeos!=="undefined"){
   protectedGeos.add(gTorso);protectedGeos.add(gArm);protectedGeos.add(gLeg);
  }
 }
 const pg=window._pedSharedGeos;
 const group=new THREE.Group();
 const skinMat=pedSkinMats[Math.floor(seeded(seed)*pedSkinMats.length)];
 const shirtMat=pedOutfitMats[Math.floor(seeded(seed+3)*pedOutfitMats.length)];
 const styleRoll=seeded(seed+17);
 const isPanjabi=styleRoll>0.64;
 const isLungi=styleRoll<0.22;
 const lowerMat=isLungi?(seeded(seed+23)>0.5?M.tarpBlue:M.tarpGreen):pedPantMat;
 const shoeMat=seeded(seed+29)>0.5?M.black:M.wood;

 // Ground contact shadow
 const pSh=new THREE.Mesh(puddleGeo,M.trafficGlow);
 pSh.rotation.x=-Math.PI/2; pSh.scale.set(0.75,0.75,1); pSh.position.set(0,0.02,0);
 group.add(pSh);

 // Sculpted tapered torso (standard shirt or longer Panjabi/Kurta), neck, head & hair
 const torso=new THREE.Mesh(pg.torso,shirtMat);
 torso.scale.set(1.14,isPanjabi?1.24:1.0,0.68);
 torso.position.set(0,isPanjabi?1.04:1.10,0);
 torso.castShadow=(graphicsQuality!=="low");
 group.add(torso);
 addCylinder(group,0.065,0.14,skinMat,0,1.46,0,false);
 addSphere(group,0.125,0.15,0.135,skinMat,0,1.62,0);
 addSphere(group,0.13,0.09,0.135,M.black,0,1.69,-0.015);

 // Everyday backpack / shoulder bag for commuters & students
 if(seeded(seed+19)>0.70){
  addBox(group,0.26,0.34,0.14,M.black,0,1.12,0.16,false);
 }

 // Tapered arms (animated opposite to legs during walk)
 const armL=new THREE.Mesh(pg.arm,shirtMat);
 armL.position.set(-0.26,1.12,0); armL.rotation.z=0.10; group.add(armL);
 const armR=new THREE.Mesh(pg.arm,shirtMat);
 armR.position.set(0.26,1.12,0); armR.rotation.z=-0.10; group.add(armR);

 // Tapered legs + footwear
 const legL=new THREE.Mesh(pg.leg,lowerMat);
 legL.position.set(-0.10,0.40,0); legL.castShadow=(graphicsQuality!=="low"); group.add(legL);
 addBox(legL,0.10,0.07,0.19,shoeMat,0,-0.36,-0.04,false);
 const legR=new THREE.Mesh(pg.leg,lowerMat);
 legR.position.set(0.10,0.40,0); legR.castShadow=(graphicsQuality!=="low"); group.add(legR);
 addBox(legR,0.10,0.07,0.19,shoeMat,0,-0.36,-0.04,false);

 if(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"){
  addCylinder(group,.02,.85,M.black,.18,1.75,0);
  const umb=new THREE.Mesh(coneGeo,M.policeBlue);
  umb.scale.set(.68,.26,.68);
  umb.position.set(.18,2.18,0);
  group.add(umb);
 }

 const role=meta.role||(meta.canCross?"cross":(seeded(seed+9)>.28?"walk":"shop"));
 const walkDir=seeded(seed+5)>.5?1:-1;
 group.position.set(x,y,z);
 const facingShop=angle+(meta.side>0?-Math.PI/2:Math.PI/2);
 group.rotation.y=(role==="wait_bus"||role==="shop")?facingShop:(angle+(walkDir>0?0:Math.PI));
 parent.add(group);

 animatedPedestrians.push({
  group,legL,legR,armL,armR,
  role,
  phase:seeded(seed)*Math.PI*2,
  walkSpeed:(role==="wait_bus"||role==="shop")?0:(0.85+seeded(seed+15)*0.55),
  walkSpan:3.4+seeded(seed+21)*2.8,
  walkDir,
  baseX:x,
  baseZ:z,
  baseY:y,
  roadAngle:angle,
  side:meta.side||1,
  worldM:meta.worldM||0,
  roadW:meta.roadW||26,
  canCross:Boolean(meta.canCross),
  crossState:"sidewalk",
  crossOffset:0,
  crossSigM:meta.crossSigM||0
 });
}

function createShopBanner(parent,width,depth,seed){
 const label=bengaliShopSigns[Math.floor(seeded(seed)*bengaliShopSigns.length)];
 const tex=getCachedCanvasTexture("patenga-shop-banner:"+label,1024,208,(ctx,w,h)=>{
  drawPatengaSignCanvas(ctx,w,h,[
   {text:label,yFrac:0.50,size:64,color:PATENGA_SIGN_THEME.header,weight:"900"}
  ]);
 });
 const board=new THREE.Mesh(
  shopBannerGeo,
  getCachedCanvasMaterial("patenga-shop-banner:"+label,tex)
 );
 board.scale.set(width*.84,1,1);
 board.position.set(0,2.68,depth/2+.16);
 parent.add(board);
}

const ARCH_ASSETS = { ready: false, mats: {}, geos: {} };
function ensureArchitectureAssets() {
 if (ARCH_ASSETS.ready) return ARCH_ASSETS;
 ARCH_ASSETS.ready = true;
 const MT = ARCH_ASSETS.mats;
 const makeNormalFromHeight = (key, heightFn, strength = 2.0) => {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(256, 256);
  const d = img.data;
  const h = new Float32Array(256 * 256);
  for (let y = 0; y < 256; y++) {
   for (let x = 0; x < 256; x++) {
    h[y * 256 + x] = heightFn(x, y);
   }
  }
  for (let y = 0; y < 256; y++) {
   for (let x = 0; x < 256; x++) {
    const hL = h[y * 256 + ((x + 255) & 255)];
    const hR = h[y * 256 + ((x + 1) & 255)];
    const hU = h[((y + 255) & 255) * 256 + x];
    const hD = h[((y + 1) & 255) * 256 + x];
    let nx = (hL - hR) * strength;
    let ny = (hU - hD) * strength;
    let nz = 1.0;
    const inv = 1.0 / Math.hypot(nx, ny, nz);
    const idx = (y * 256 + x) * 4;
    d[idx] = Math.round((nx * inv * 0.5 + 0.5) * 255);
    d[idx + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
    d[idx + 2] = Math.round((nz * inv * 0.5 + 0.5) * 255);
    d[idx + 3] = 255;
   }
  }
  ctx.putImageData(img, 0, 0);
  const nt = new THREE.CanvasTexture(c);
  nt.wrapS = THREE.RepeatWrapping; nt.wrapT = THREE.RepeatWrapping;
  if (typeof sharedTextures !== "undefined") sharedTextures.add(nt);
  return nt;
 };
 const tinNorm = makeNormalFromHeight("tin-norm", (x, y) => Math.sin((x / 16) * Math.PI * 2) * 0.5 + 0.5, 2.8);
 const bambooNorm = makeNormalFromHeight("bamboo-norm", (x, y) => ((Math.floor(x / 16) + Math.floor(y / 12)) % 2 === 0 ? 0.8 : 0.2) + Math.sin(y * 0.52) * 0.15, 2.2);
 const mudNorm = makeNormalFromHeight("mud-norm", (x, y) => Math.sin(x * 0.19) * Math.cos(y * 0.23) * 0.35 + ((x * 37 + y * 17) % 13) / 26, 1.8);
 const makeMat = (key, drawFn, roughness = 0.85, metalness = 0.05, normTex = null, normScale = 0.45) => {
  const tex = getCachedCanvasTexture(key, 256, 256, drawFn);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
  const opts = { map: tex, roughness, metalness };
  if (normTex) {
   opts.normalMap = normTex;
   opts.normalScale = new THREE.Vector2(normScale, normScale);
  } else if (typeof concreteNormalTex !== "undefined") {
   opts.normalMap = concreteNormalTex;
   opts.normalScale = new THREE.Vector2(0.28, 0.28);
  }
  const m = new THREE.MeshStandardMaterial(opts);
  protectedMats.add(m);
  return m;
 };
 MT.urbanFacade = makeMat("p4-urban-facade", (ctx) => {
  ctx.fillStyle = "#c9c4b8"; ctx.fillRect(0, 0, 256, 256);
  for (let y = 16; y < 240; y += 48) {
   ctx.fillStyle = "#a7a093"; ctx.fillRect(0, y - 6, 256, 6);
   for (let x = 18; x < 236; x += 48) {
    ctx.fillStyle = "#2b3b4b"; ctx.fillRect(x, y, 30, 32);
    ctx.fillStyle = "#486b86"; ctx.fillRect(x + 3, y + 3, 24, 24);
    ctx.fillStyle = "#e0d8c8"; ctx.fillRect(x - 2, y + 30, 34, 4);
   }
  }
 }, 0.80, 0.12);
 MT.resFacade = makeMat("p4-res-facade", (ctx) => {
  ctx.fillStyle = "#d9c5ae"; ctx.fillRect(0, 0, 256, 256);
  for (let y = 18; y < 240; y += 52) {
   ctx.fillStyle = "#b59d82"; ctx.fillRect(0, y - 5, 256, 5);
   for (let x = 20; x < 236; x += 56) {
    ctx.fillStyle = "#333f48"; ctx.fillRect(x, y, 34, 34);
    ctx.fillStyle = "#627b8a"; ctx.fillRect(x + 4, y + 4, 12, 26); ctx.fillRect(x + 18, y + 4, 12, 26);
   }
  }
 }, 0.86, 0.04);
 MT.tinCorrugated = makeMat("p4-tin-corrugated", (ctx) => {
  ctx.fillStyle = "#6b7c87"; ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 8) {
   ctx.fillStyle = (x % 16 === 0) ? "#8597a3" : "#4f5f6a";
   ctx.fillRect(x, 0, 4, 256);
  }
  ctx.fillStyle = "rgba(138, 72, 42, 0.24)";
  ctx.fillRect(0, 40, 256, 44); ctx.fillRect(0, 168, 256, 36);
 }, 0.54, 0.48, tinNorm, 0.95);
 MT.ruralBrickPlaster = makeMat("p4-rural-plaster", (ctx) => {
  ctx.fillStyle = "#d5c7b4"; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "rgba(140, 82, 56, 0.18)";
  ctx.fillRect(0, 196, 256, 60);
  ctx.fillStyle = "#3e4e44"; ctx.fillRect(36, 72, 44, 54); ctx.fillRect(168, 72, 44, 54);
  ctx.fillStyle = "#5c4028"; ctx.fillRect(98, 86, 52, 168);
 }, 0.90, 0.02);
 MT.tinRusty = makeMat("p3r-tin-rusty", (ctx) => {
  ctx.fillStyle = "#7a523f"; ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 8) {
   ctx.fillStyle = (x % 16 === 0) ? "#8f634d" : "#5e3e2e";
   ctx.fillRect(x, 0, 4, 256);
  }
  ctx.fillStyle = "rgba(110, 124, 134, 0.28)";
  ctx.fillRect(0, 16, 256, 56); ctx.fillRect(0, 148, 256, 48);
 }, 0.68, 0.36, tinNorm, 0.85);
 MT.ruralMudWall = makeMat("p3r-mud-wall", (ctx) => {
  ctx.fillStyle = "#9c7c5b"; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#7d5e41"; ctx.fillRect(0, 198, 256, 58);
  ctx.fillStyle = "#4b3622"; ctx.fillRect(42, 82, 38, 46); ctx.fillRect(174, 82, 38, 46);
  ctx.fillStyle = "#3b2817"; ctx.fillRect(104, 96, 48, 158);
 }, 0.95, 0.0, mudNorm, 0.65);
 MT.ruralBambooMat = makeMat("p3r-bamboo-mat", (ctx) => {
  ctx.fillStyle = "#a88f59"; ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 12) {
   ctx.fillStyle = (y % 24 === 0) ? "#8f7543" : "#bfa66d";
   ctx.fillRect(0, y, 256, 6);
  }
  for (let x = 0; x < 256; x += 16) {
   ctx.fillStyle = "rgba(65, 48, 22, 0.22)";
   ctx.fillRect(x, 0, 3, 256);
  }
 }, 0.92, 0.0, bambooNorm, 0.75);
 MT.urbanCream = makeMat("p4u-cream", (ctx) => {
  ctx.fillStyle = "#dfd7c8"; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "rgba(92, 84, 72, 0.14)";
  ctx.fillRect(0, 0, 256, 18); ctx.fillRect(0, 212, 256, 44);
  for (let y = 26; y < 232; y += 52) {
   ctx.fillStyle = "#c2b8a6"; ctx.fillRect(0, y - 5, 256, 5);
   for (let x = 18; x < 236; x += 48) {
    ctx.fillStyle = "#2b3742"; ctx.fillRect(x, y, 30, 32);
    ctx.fillStyle = "#526b7c"; ctx.fillRect(x + 3, y + 3, 11, 26); ctx.fillRect(x + 16, y + 3, 11, 26);
   }
  }
 }, 0.86, 0.04);
 MT.urbanOchre = makeMat("p4u-ochre", (ctx) => {
  ctx.fillStyle = "#d5c199"; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "rgba(95, 78, 52, 0.16)"; ctx.fillRect(0, 206, 256, 50);
  for (let y = 24; y < 230; y += 54) {
   ctx.fillStyle = "#b8a27b"; ctx.fillRect(0, y - 4, 256, 4);
   for (let x = 22; x < 236; x += 52) {
    ctx.fillStyle = "#28323b"; ctx.fillRect(x, y, 32, 32);
    ctx.fillStyle = "#486070"; ctx.fillRect(x + 4, y + 4, 24, 24);
   }
  }
 }, 0.88, 0.03);
 MT.urbanBrick = makeMat("p4u-brick", (ctx) => {
  ctx.fillStyle = "#985240"; ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
   ctx.fillStyle = "rgba(215, 200, 185, 0.25)"; ctx.fillRect(0, y, 256, 2);
  }
  for (let y = 24; y < 232; y += 54) {
   for (let x = 20; x < 236; x += 54) {
    ctx.fillStyle = "#2b2420"; ctx.fillRect(x, y, 30, 34);
    ctx.fillStyle = "#4f626e"; ctx.fillRect(x + 3, y + 3, 24, 28);
   }
  }
 }, 0.90, 0.02);
 MT.urbanCeramic = makeMat("p4u-ceramic", (ctx) => {
  ctx.fillStyle = "#96a4ae"; ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
   ctx.fillStyle = "#7a8994"; ctx.fillRect(0, y, 256, 2);
   for (let x = 16; x < 240; x += 48) {
    ctx.fillStyle = "#2c465c"; ctx.fillRect(x, y + 4, 34, 24);
   }
  }
 }, 0.62, 0.16);
 MT.hayGold = makeMat("p3r-hay-gold", (ctx) => {
  ctx.fillStyle = "#c49a45"; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
   const x = (i * 37) % 256;
   const y = (i * 53) % 256;
   ctx.fillStyle = i % 2 === 0 ? "#dbb55c" : "#9c742b";
   ctx.fillRect(x, y, 3, 18);
  }
 }, 0.96, 0.0);
 return ARCH_ASSETS;
}

// =========================================================================
// STEP 2: ZERO-BOXGEOMETRY ULTRA-REALISTIC CHATTOGRAM URBAN 3D ARCHITECTURE
// =========================================================================
function mergeGeosFast(geos) {
 if (!geos || geos.length === 0) return null;
 if (geos.length === 1) return geos[0];
 let totalVerts = 0;
 const nonIndexed = [];
 for (let i = 0; i < geos.length; i++) {
  const g = geos[i].index ? geos[i].toNonIndexed() : geos[i];
  const pos = g.getAttribute("position");
  if (!pos) continue;
  totalVerts += pos.count;
  nonIndexed.push(g);
 }
 if (totalVerts === 0) return null;
 const posArr = new Float32Array(totalVerts * 3);
 const normArr = new Float32Array(totalVerts * 3);
 const uvArr = new Float32Array(totalVerts * 2);
 let off3 = 0, off2 = 0;
 for (let i = 0; i < nonIndexed.length; i++) {
  const g = nonIndexed[i];
  const p = g.getAttribute("position");
  const n = g.getAttribute("normal");
  const u = g.getAttribute("uv");
  posArr.set(p.array, off3);
  if (n) normArr.set(n.array, off3);
  if (u) uvArr.set(u.array, off2);
  off3 += p.count * 3;
  off2 += p.count * 2;
  if (g !== geos[i]) g.dispose();
 }
 const out = new THREE.BufferGeometry();
 out.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
 out.setAttribute("normal", new THREE.BufferAttribute(normArr, 3));
 out.setAttribute("uv", new THREE.BufferAttribute(uvArr, 2));
 return out;
}

function getCachedUrbanExtrudeGeo(arch, key, shapeFn, depth, bevel=true) {
 if (!arch.geos) arch.geos = {};
 if (!arch.geos.urbanExtrudeCache) arch.geos.urbanExtrudeCache = new Map();
 const hit = arch.geos.urbanExtrudeCache.get(key);
 if (hit) return hit;
 const shape = shapeFn();
 const geo = new THREE.ExtrudeGeometry(shape, {
  depth,
  bevelEnabled: bevel,
  bevelThickness: bevel ? 0.07 : 0,
  bevelSize: bevel ? 0.07 : 0,
  bevelSegments: 1,
  curveSegments: 5
 });
 geo.rotateX(-Math.PI / 2);
 geo.computeVertexNormals();
 arch.geos.urbanExtrudeCache.set(key, geo);
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function makeChamferedRectShape(w, d, c=0.35) {
 const hw = w * 0.5, hd = d * 0.5;
 const ch = Math.min(c, hw * 0.35, hd * 0.35);
 const s = new THREE.Shape();
 s.moveTo(-hw + ch, -hd);
 s.lineTo(hw - ch, -hd);
 s.lineTo(hw, -hd + ch);
 s.lineTo(hw, hd - ch);
 s.lineTo(hw - ch, hd);
 s.lineTo(-hw + ch, hd);
 s.lineTo(-hw, hd - ch);
 s.lineTo(-hw, -hd + ch);
 s.closePath();
 return s;
}

function makeCurvedFacadeShape(w, d, bulge=0.9) {
 const hw = w * 0.5, hd = d * 0.5;
 const s = new THREE.Shape();
 s.moveTo(-hw, -hd);
 s.lineTo(hw, -hd);
 s.lineTo(hw, hd - 0.35);
 s.quadraticCurveTo(0, hd + bulge, -hw, hd - 0.35);
 s.closePath();
 return s;
}

function makeParapetRingShape(w, d, wallT=0.22) {
 const s = makeChamferedRectShape(w, d, 0.30);
 const iw = Math.max(1.0, w - wallT * 2), id = Math.max(1.0, d - wallT * 2);
 const hw = iw * 0.5, hd = id * 0.5, ch = 0.20;
 const hole = new THREE.Path();
 hole.moveTo(-hw + ch, -hd);
 hole.lineTo(hw - ch, -hd);
 hole.lineTo(hw, -hd + ch);
 hole.lineTo(hw, hd - ch);
 hole.lineTo(hw - ch, hd);
 hole.lineTo(-hw + ch, hd);
 hole.lineTo(-hw, hd - ch);
 hole.lineTo(-hw, -hd + ch);
 hole.closePath();
 s.holes.push(hole);
 return s;
}

function getCachedGaziTankGeo(arch) {
 if (arch.geos.gaziTankGeo) return arch.geos.gaziTankGeo;
 const pts = [
  new THREE.Vector2(0.0, 0.0),
  new THREE.Vector2(0.56, 0.0),
  new THREE.Vector2(0.62, 0.14),
  new THREE.Vector2(0.60, 0.42),
  new THREE.Vector2(0.64, 0.52),
  new THREE.Vector2(0.60, 0.62),
  new THREE.Vector2(0.64, 0.78),
  new THREE.Vector2(0.60, 0.94),
  new THREE.Vector2(0.54, 1.12),
  new THREE.Vector2(0.28, 1.24),
  new THREE.Vector2(0.28, 1.32),
  new THREE.Vector2(0.0, 1.32)
 ];
 const geo = new THREE.LatheGeometry(pts, 14);
 geo.computeVertexNormals();
 arch.geos.gaziTankGeo = geo;
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedDishGeo(arch) {
 if (arch.geos.dishGeo) return arch.geos.dishGeo;
 const pts = [
  new THREE.Vector2(0.0, 0.0),
  new THREE.Vector2(0.18, 0.03),
  new THREE.Vector2(0.36, 0.11),
  new THREE.Vector2(0.50, 0.25)
 ];
 const geo = new THREE.LatheGeometry(pts, 12);
 geo.computeVertexNormals();
 arch.geos.dishGeo = geo;
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedAwningGeo(arch, w) {
 const qw = Math.round(w * 2) / 2;
 const key = `awn_${qw}`;
 if (!arch.geos.urbanExtrudeCache) arch.geos.urbanExtrudeCache = new Map();
 const hit = arch.geos.urbanExtrudeCache.get(key);
 if (hit) return hit;
 const shape = new THREE.Shape();
 shape.moveTo(0, 0);
 shape.quadraticCurveTo(0.65, 0.02, 0.95, -0.45);
 shape.lineTo(0.86, -0.50);
 shape.quadraticCurveTo(0.58, -0.06, 0, -0.08);
 shape.closePath();
 const geo = new THREE.ExtrudeGeometry(shape, { depth: qw, bevelEnabled: false, curveSegments: 6 });
 geo.rotateY(Math.PI / 2);
 geo.translate(-qw * 0.5, 0, 0);
 geo.computeVertexNormals();
 arch.geos.urbanExtrudeCache.set(key, geo);
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedIndustrialTrussRoofGeo(arch, w, d, roofH) {
 const qw = Math.round(w * 2) / 2, qd = Math.round(d * 2) / 2, qh = Math.round(roofH * 2) / 2;
 const key = `ind_roof_${qw}_${qd}_${qh}`;
 if (!arch.geos.urbanExtrudeCache) arch.geos.urbanExtrudeCache = new Map();
 const hit = arch.geos.urbanExtrudeCache.get(key);
 if (hit) return hit;
 const hd = qd * 0.5 + 0.55;
 const shape = new THREE.Shape();
 shape.moveTo(-hd, 0);
 shape.quadraticCurveTo(0, qh * 1.45, hd, 0);
 shape.lineTo(hd, -0.14);
 shape.quadraticCurveTo(0, qh * 1.45 - 0.16, -hd, -0.14);
 shape.closePath();
 const geo = new THREE.ExtrudeGeometry(shape, { depth: qw + 0.9, bevelEnabled: false, curveSegments: 10 });
 geo.rotateY(Math.PI / 2);
 geo.translate(-(qw + 0.9) * 0.5, 0, 0);
 geo.computeVertexNormals();
 arch.geos.urbanExtrudeCache.set(key, geo);
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function addSculptedExtrude(parent, arch, key, shapeFn, depth, mat, x, y, z, cast=true, bevel=true) {
 const geo = getCachedUrbanExtrudeGeo(arch, key, shapeFn, depth, bevel);
 const m = new THREE.Mesh(geo, mat);
 m.position.set(x, y, z);
 m.castShadow = cast;
 m.receiveShadow = true;
 parent.add(m);
 return m;
}

function getCachedPitchedTinRoofGeo(arch, w, d, gableH) {
 const qw = Math.round(w * 2) / 2, qd = Math.round(d * 2) / 2, qg = Math.round(gableH * 4) / 4;
 const key = `pitch_roof_${qw}_${qd}_${qg}`;
 if (!arch.geos.urbanExtrudeCache) arch.geos.urbanExtrudeCache = new Map();
 const hit = arch.geos.urbanExtrudeCache.get(key);
 if (hit) return hit;
 const hd = qd * 0.5 + 0.58;
 const shape = new THREE.Shape();
 shape.moveTo(-hd, -0.06);
 shape.lineTo(0, qg);
 shape.lineTo(hd, -0.06);
 shape.lineTo(hd - 0.05, -0.18);
 shape.lineTo(0, qg - 0.13);
 shape.lineTo(-hd + 0.05, -0.18);
 shape.closePath();
 const geo = new THREE.ExtrudeGeometry(shape, { depth: qw + 1.1, bevelEnabled: false, curveSegments: 2 });
 geo.rotateY(Math.PI / 2);
 geo.translate(-(qw + 1.1) * 0.5, 0, 0);
 geo.computeVertexNormals();
 arch.geos.urbanExtrudeCache.set(key, geo);
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedBusCanopyGeo(arch, w, d) {
 const qw = Math.round(w * 2) / 2, qd = Math.round(d * 2) / 2;
 const key = `bus_canopy_${qw}_${qd}`;
 if (!arch.geos.urbanExtrudeCache) arch.geos.urbanExtrudeCache = new Map();
 const hit = arch.geos.urbanExtrudeCache.get(key);
 if (hit) return hit;
 const hd = qd * 0.5;
 const shape = new THREE.Shape();
 shape.moveTo(-hd, 0);
 shape.quadraticCurveTo(0, 0.42, hd, 0.08);
 shape.lineTo(hd, -0.06);
 shape.quadraticCurveTo(0, 0.26, -hd, -0.12);
 shape.closePath();
 const geo = new THREE.ExtrudeGeometry(shape, { depth: qw, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1, curveSegments: 8 });
 geo.rotateY(Math.PI / 2);
 geo.translate(-qw * 0.5, 0, 0);
 geo.computeVertexNormals();
 arch.geos.urbanExtrudeCache.set(key, geo);
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedSkylineTowerGeo() {
 if (window.__skylineTowerGeo) return window.__skylineTowerGeo;
 const s = makeChamferedRectShape(1.0, 0.85, 0.14);
 const geo = new THREE.ExtrudeGeometry(s, { depth: 1.0, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1, curveSegments: 3 });
 geo.rotateX(-Math.PI / 2);
 geo.translate(0, -0.5, 0);
 geo.computeVertexNormals();
 window.__skylineTowerGeo = geo;
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedShipHullGeo(arch) {
 if (arch.geos.shipHullGeo) return arch.geos.shipHullGeo;
 const s = new THREE.Shape();
 s.moveTo(0, -17);
 s.quadraticCurveTo(4.2, -13, 4.2, -5);
 s.lineTo(4.2, 13);
 s.quadraticCurveTo(3.8, 16.5, 2.2, 17);
 s.lineTo(-2.2, 17);
 s.quadraticCurveTo(-3.8, 16.5, -4.2, 13);
 s.lineTo(-4.2, -5);
 s.quadraticCurveTo(-4.2, -13, 0, -17);
 s.closePath();
 const geo = new THREE.ExtrudeGeometry(s, { depth: 4.2, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.25, bevelSegments: 2, curveSegments: 8 });
 geo.rotateX(-Math.PI / 2);
 geo.computeVertexNormals();
 arch.geos.shipHullGeo = geo;
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedTetrapodGeo(arch) {
 if (arch.geos.tetrapodGeo) return arch.geos.tetrapodGeo;
 const geo = new THREE.DodecahedronGeometry(1.35, 0);
 geo.computeVertexNormals();
 arch.geos.tetrapodGeo = geo;
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function getCachedTunnelShellGeo(arch, halfW, segLen) {
 const qhw = Math.round(halfW * 4) / 4, qsl = Math.round(segLen * 4) / 4;
 const key = `tunnel_shell_${qhw}_${qsl}`;
 if (!arch.geos.urbanExtrudeCache) arch.geos.urbanExtrudeCache = new Map();
 const hit = arch.geos.urbanExtrudeCache.get(key);
 if (hit) return hit;
 const outerW = qhw + 0.75, innerW = qhw - 0.15;
 const wallH = 3.2, archH = 6.2;
 const s = new THREE.Shape();
 s.moveTo(-outerW, 0);
 s.lineTo(-outerW, wallH);
 s.quadraticCurveTo(-outerW * 0.92, archH + 0.5, 0, archH + 0.75);
 s.quadraticCurveTo(outerW * 0.92, archH + 0.5, outerW, wallH);
 s.lineTo(outerW, 0);
 s.lineTo(innerW, 0);
 s.lineTo(innerW, wallH);
 s.quadraticCurveTo(innerW * 0.90, archH - 0.15, 0, archH);
 s.quadraticCurveTo(-innerW * 0.90, archH - 0.15, -innerW, wallH);
 s.lineTo(-innerW, 0);
 s.closePath();
 const geo = new THREE.ExtrudeGeometry(s, { depth: qsl, bevelEnabled: false, curveSegments: 10 });
 geo.translate(0, 0, -qsl * 0.5);
 geo.computeVertexNormals();
 arch.geos.urbanExtrudeCache.set(key, geo);
 if (typeof protectedGeos !== "undefined") protectedGeos.add(geo);
 return geo;
}

function buildUltraUrbanChattogramBuilding(building, width, height, depth, cat, bStyle, mat, arch, aProf, index, r, r2, r3, isBgRow=false) {
 const qw = Math.max(4, Math.round(width * 2) / 2);
 const qd = Math.round(depth * 2) / 2;
 const qh = Math.round(height * 2) / 2;

 const uShadow = new THREE.Mesh(puddleGeo, M.trafficGlow);
 uShadow.rotation.x = -Math.PI / 2;
 uShadow.scale.set(qw * 1.32, qd * 1.36, 1);
 uShadow.position.set(0, 0.025, 0);
 building.add(uShadow);

 if (cat === "industrial_shed") {
  const indH = THREE.MathUtils.clamp(qh, 5.5, 9.5);
  addSculptedExtrude(building, arch, `plinth_${qw}_${qd}`, () => makeChamferedRectShape(qw + 1.4, qd + 1.8, 0.4), 0.36, M.sidewalk, 0, -0.04, 0.2, false, true);
  const wainscotH = Math.min(2.2, indH * 0.36);
  addSculptedExtrude(building, arch, `ind_w_${qw}_${qd}_${wainscotH.toFixed(1)}`, () => makeChamferedRectShape(qw, qd, 0.25), wainscotH, arch.mats.urbanBrick, 0, 0.32, 0, true, false);
  addSculptedExtrude(building, arch, `ind_u_${qw}_${qd}_${(indH - wainscotH).toFixed(1)}`, () => makeChamferedRectShape(qw + 0.08, qd + 0.08, 0.25), indH - wainscotH, M.buildingIndustrial, 0, 0.32 + wainscotH, 0, true, false);
  const roofH = Math.max(1.3, qd * 0.16);
  const roofGeo = getCachedIndustrialTrussRoofGeo(arch, qw, qd, roofH);
  const roofMesh = new THREE.Mesh(roofGeo, arch.mats.tinCorrugated);
  roofMesh.position.set(0, 0.32 + indH, 0);
  roofMesh.castShadow = true;
  building.add(roofMesh);
  addCylinder(building, 0.24, 2.6, M.steel, qw * 0.32, 0.32 + indH + roofH * 0.9, -qd * 0.22, false);
  addCylinder(building, 0.24, 2.2, M.steel, -qw * 0.28, 0.32 + indH + roofH * 0.9, -qd * 0.22, false);
  const bayCount = qw > 10.5 ? 3 : 2;
  const bayW = (qw * 0.78) / bayCount;
  for (let b = 0; b < bayCount; b++) {
   const bx = (b - (bayCount - 1) * 0.5) * (bayW + 0.35);
   addSculptedExtrude(building, arch, `bay_${bayW.toFixed(1)}`, () => makeChamferedRectShape(bayW * 0.88, 0.16, 0.05), 2.8, M.steel, bx, 0.32, qd * 0.5 + 0.06, false, false);
  }
  if (seeded(index + 17) > 0.35) createShopBanner(building, qw, qd, index + 41);
  return;
 }

 if (cat === "hillside_terraced") {
  addSculptedExtrude(building, arch, `hill_plinth_${qw}_${qd}`, () => makeChamferedRectShape(qw + 1.3, qd + 1.5, 0.45), 1.4, M.sidewalk, 0, -1.15, 0, false, true);
 } else {
  addSculptedExtrude(building, arch, `u_plinth_${qw}_${qd}`, () => makeChamferedRectShape(qw + 0.9, qd + 1.0, 0.35), 0.28, M.sidewalk, 0, -0.10, 0.1, false, true);
 }

 const isGlassTower = (cat === "glass_tower" || bStyle === "glass_commercial" || bStyle === "highrise_urban");
 const isColonial = (cat === "colonial_civic" || bStyle === "colonial_civic");
 const isRes = (cat === "residential_block");

 if (isGlassTower) {
  const bulge = 0.85 + r2 * 0.65;
  addSculptedExtrude(building, arch, `tower_curv_${qw}_${qd}_${qh}_${bulge.toFixed(1)}`, () => makeCurvedFacadeShape(qw, qd, bulge), qh, mat, 0, 0.18, 0, true, true);
  addSculptedExtrude(building, arch, `glass_curv_${qw}_${qd}_${qh}_${bulge.toFixed(1)}`, () => makeCurvedFacadeShape(qw * 0.92, qd * 0.94, bulge + 0.14), qh * 0.86, M.glass, 0, 0.18 + qh * 0.10, 0.08, false, false);
  const bandCount = Math.min(8, Math.max(3, Math.floor(qh / 4.8)));
  for (let b = 1; b <= bandCount; b++) {
   const by = 0.18 + (qh / (bandCount + 1)) * b;
   addSculptedExtrude(building, arch, `spandrel_${qw}_${qd}_${bulge.toFixed(1)}`, () => makeCurvedFacadeShape(qw * 0.97, qd * 0.97, bulge + 0.18), 0.22, M.steel, 0, by, 0.06, false, false);
  }
  for (const mx of [-qw * 0.45, -qw * 0.15, qw * 0.15, qw * 0.45]) {
   addCylinder(building, 0.14, qh * 0.88, M.steel, mx, 0.18 + qh * 0.50, qd * 0.5 + bulge * 0.45, false);
  }
  const awnGeo = getCachedAwningGeo(arch, qw * 0.82);
  const canopy = new THREE.Mesh(awnGeo, M.steel);
  canopy.position.set(0, 3.6, qd * 0.5 + bulge * 0.55);
  building.add(canopy);
  if (r2 > 0.35) addCylinder(building, 0.11, 5.2, M.steel, 0, 0.18 + qh + 2.6, 0, false);
 } else {
  addSculptedExtrude(building, arch, `core_${qw}_${qd}_${qh}`, () => makeChamferedRectShape(qw, qd, 0.38), qh, mat, 0, 0.18, 0, true, true);
 }

 addSculptedExtrude(building, arch, `cornice_${qw}_${qd}`, () => makeChamferedRectShape(qw + 0.36, qd + 0.36, 0.42), 0.24, M.sidewalk, 0, 0.18 + qh, 0, true, true);
 addSculptedExtrude(building, arch, `parapet_${qw}_${qd}`, () => makeParapetRingShape(qw + 0.24, qd + 0.24, 0.22), 0.62, M.sidewalk, 0, 0.42 + qh, 0, false, true);

 if (qh > 12 && r2 > 0.35) {
  const stepH = 2.8 + r2 * 2.6;
  addSculptedExtrude(building, arch, `bulkhead_${(qw * 0.46).toFixed(1)}_${(qd * 0.48).toFixed(1)}_${stepH.toFixed(1)}`, () => makeChamferedRectShape(qw * 0.46, qd * 0.48, 0.25), stepH, mat, -qw * 0.12, 0.42 + qh, -qd * 0.1, true, true);
  addSculptedExtrude(building, arch, `bulk_cap_${(qw * 0.48).toFixed(1)}_${(qd * 0.50).toFixed(1)}`, () => makeChamferedRectShape(qw * 0.50, qd * 0.52, 0.25), 0.18, M.sidewalk, -qw * 0.12, 0.42 + qh + stepH, -qd * 0.1, false, true);
 }

 const floors = Math.floor(qh / 3.1);
 if (!isBgRow && !isGlassTower && qh > 7.0) {
  const swGeos = [], glGeos = [], stGeos = [];
  const pushGeo = (arr, geo, px, py, pz) => {
   const c = geo.clone();
   c.translate(px, py, pz);
   arr.push(c);
  };
  const maxFl = Math.min(7, floors);
  for (let fl = 1; fl < maxFl; fl++) {
   const fy = 0.18 + fl * 3.0;
   if (isRes || (fl % 2 === 1 && r > 0.42)) {
    pushGeo(swGeos, getCachedUrbanExtrudeGeo(arch, `balc_${(qw * 0.78).toFixed(1)}`, () => makeChamferedRectShape(qw * 0.78, 0.92, 0.22), 0.14, true), 0, fy, qd * 0.5 + 0.42);
    pushGeo(glGeos, getCachedUrbanExtrudeGeo(arch, `balc_gl_${(qw * 0.74).toFixed(1)}`, () => makeChamferedRectShape(qw * 0.74, 0.06, 0.02), 0.72, false), 0, fy + 0.14, qd * 0.5 + 0.84);
   } else {
    pushGeo(swGeos, getCachedUrbanExtrudeGeo(arch, `chajja_${(qw * 0.86).toFixed(1)}`, () => makeChamferedRectShape(qw * 0.86, 0.48, 0.12), 0.10, true), 0, fy + 1.50, qd * 0.5 + 0.22);
    if (r2 > 0.40 && fl <= 4) {
     const acX = (fl % 2 === 1 ? 1 : -1) * qw * 0.28;
     addSculptedExtrude(building, arch, `ac_unit`, () => makeChamferedRectShape(0.76, 0.36, 0.08), 0.54, M.white, acX, fy + 0.55, qd * 0.5 + 0.18, false, false);
    }
   }
  }
  const mergedSw = mergeGeosFast(swGeos);
  if (mergedSw) { const m = new THREE.Mesh(mergedSw, M.sidewalk); m.receiveShadow = true; building.add(m); }
  const mergedGl = mergeGeosFast(glGeos);
  if (mergedGl) { const m = new THREE.Mesh(mergedGl, M.glass); building.add(m); }
  swGeos.forEach(g => g.dispose());
  glGeos.forEach(g => g.dispose());
  addCylinder(building, 0.07, qh * 0.94, M.sidewalk, qw * 0.47, 0.18 + qh * 0.47, qd * 0.47, false);
 }

 const isComm = (r < (aProf?.commercialRatio ?? 0.65)) || cat === "shophouse" || cat === "market_corridor";
 if (isComm && !isGlassTower) {
  addSculptedExtrude(building, arch, `shop_step_${(qw * 0.92).toFixed(1)}`, () => makeChamferedRectShape(qw * 0.92, 0.75, 0.18), 0.22, M.sidewalk, 0, 0.16, qd * 0.5 + 0.36, false, true);
  const colCount = qw > 11 ? 3 : 2;
  for (let c = 0; c < colCount; c++) {
   const cx = (colCount === 1) ? 0 : (-qw * 0.44 + (qw * 0.88) * (c / (colCount - 1)));
   addCylinder(building, 0.17, 2.7, M.sidewalk, cx, 0.18 + 1.35, qd * 0.5 + 0.28, false);
  }
  const shopCount = qw > 11 ? 2 : 1;
  const bayW = (qw * 0.82) / shopCount;
  for (let s = 0; s < shopCount; s++) {
   const bx = (shopCount === 1) ? 0 : ((s === 0 ? -0.5 : 0.5) * (bayW + 0.35));
   addSculptedExtrude(building, arch, `shutter_${bayW.toFixed(1)}`, () => makeChamferedRectShape(bayW * 0.90, 0.12, 0.03), 2.15, (s === 1 && r3 > 0.52) ? M.glass : M.steel, bx, 0.38, qd * 0.5 + 0.10, false, false);
  }
  const awnMat = (cat === "market_corridor") ? M.green : (r2 > 0.5 ? M.tarpBlue : M.tarpOrange);
  const awnMesh = new THREE.Mesh(getCachedAwningGeo(arch, qw * 0.92), awnMat);
  awnMesh.position.set(0, 2.75, qd * 0.5 + 0.18);
  building.add(awnMesh);
  if (seeded(index + 11) > 0.15) createShopBanner(building, qw, qd, index + 31);
 }

 if (isColonial) {
  const colH = Math.min(qh * 0.82, 5.4);
  for (let ci = 0; ci < 4; ci++) { const px = (-0.36 + ci * 0.24) * qw;
   addCylinder(building, 0.21, colH, M.white, px, 0.18 + colH * 0.5, qd * 0.5 + 0.42, false);
   addCylinder(building, 0.30, 0.22, M.white, px, 0.18 + colH, qd * 0.5 + 0.42, false);
  }
  addSculptedExtrude(building, arch, `col_beam_${qw}`, () => makeChamferedRectShape(qw * 0.96, 0.82, 0.18), 0.32, M.buildingTerra, 0, 0.18 + colH + 0.12, qd * 0.5 + 0.38, false, true);
 }

 if (!isComm && !isGlassTower && r3 > 0.86 && (cat === "residential_block" || cat === "market_corridor")) {
  addSphere(building, 1.48, 1.25, 1.48, M.white, 0, 0.42 + qh + 0.6, 0, false);
  addCylinder(building, 0.34, 5.6, M.white, qw * 0.34, 0.42 + qh + 2.8, qd * 0.28, false);
  addSphere(building, 0.42, 0.52, 0.42, M.gold, qw * 0.34, 0.42 + qh + 5.75, qd * 0.28, false);
 }

 if (qh > 8.5 && seeded(index) > 0.34) {
  const tankMesh = new THREE.Mesh(getCachedGaziTankGeo(arch), r2 > 0.5 ? M.policeBlue : M.black);
  tankMesh.position.set(-qw * 0.22, 0.42 + qh, -qd * 0.15);
  building.add(tankMesh);
 }
 if (qh > 11 && r > 0.55) {
  addCylinder(building, 0.05, 1.2, M.steel, qw * 0.26, 0.42 + qh + 0.6, -qd * 0.22, false);
  const dish = new THREE.Mesh(getCachedDishGeo(arch), M.white);
  dish.position.set(qw * 0.26, 0.42 + qh + 1.15, -qd * 0.22);
  dish.rotation.x = 0.72;
  building.add(dish);
 }
 if (qh > 24 && qw >= 13.5 && qd >= 9.0 && seeded(index + 9) > 0.66) {
  const chunkZOff = (parent && parent.position) ? parent.position.z : 0;
  const worldZ = chunkZOff + z;
  if (typeof isBillboardPlacementSafe !== "function" || isBillboardPlacementSafe(x, y + qh + 0.42, worldZ, 5.75, y + qh + 9.4, roadAngle || 0, parent, true)) {
   createGiantBillboard(building, 0, 0.42 + qh + 0.2, qd * 0.25, 0, index * 13, true);
  }
 }
}

function createBuilding(parent,x,y,z,index,area,roadAngle=null,side=null){
 const arch=ensureArchitectureAssets();
 const r=seeded(index*19+Math.round(z));
 const r2=seeded(index*37+Math.round(x));
 const r3=seeded(index*53+Math.round(x+z));
 const aProf=(area?.zone&&typeof ZONE_ARCHITECTURE_PROFILES!=="undefined"&&ZONE_ARCHITECTURE_PROFILES[area.zone])?ZONE_ARCHITECTURE_PROFILES[area.zone]:(area?.theme&&typeof BRANCH_ARCHITECTURE_PROFILES!=="undefined"&&BRANCH_ARCHITECTURE_PROFILES[area.theme])?BRANCH_ARCHITECTURE_PROFILES[area.theme]:(typeof getArchitectureProfileAt==="function"?getArchitectureProfileAt(Math.max(0,-z)):null);
 const bProf=typeof getZoneProfileById==="function"?getZoneProfileById(area.zone):null;
 const bStyle=bProf?.buildingStyle||"";

 // Resolve category & dimensions from centralized architecture profile
 const cats=aProf?.categories||["shophouse"];
 const cat=cats[Math.floor(r3*cats.length)%cats.length];
 const hRng=aProf?.heightRange||[8,22];
 const fp=aProf?.footprint||[7.5,14.0,8.0,13.5];
 let height=THREE.MathUtils.lerp(hRng[0],hRng[1],r);
 let width=THREE.MathUtils.lerp(fp[0],fp[1],r2);
 let depth=THREE.MathUtils.lerp(fp[2],fp[3],seeded(index*7+z));
 if(!(width>0.5&&height>0.5&&depth>0.5))return new THREE.Group();

 if(cat==="rural_tin_home"||cat==="homestead_compound"||cat==="agri_shed"){
  height=THREE.MathUtils.lerp(3.4,5.6,r);
  width=THREE.MathUtils.lerp(5.8,9.2,r2);
  depth=THREE.MathUtils.lerp(5.6,8.8,r3);
 }else if(cat==="machang_stilt"||cat==="hill_tin_home"){
  height=THREE.MathUtils.lerp(3.6,6.2,r);
  width=THREE.MathUtils.lerp(5.6,8.8,r2);
  depth=THREE.MathUtils.lerp(5.6,8.5,r3);
 }

 const materials=[M.building1,M.building2,M.building3,M.buildingComm,M.buildingTerra];
 let mat=materials[Math.floor(r*materials.length)];
 if(cat==="glass_tower"){
  mat=M.buildingComm;
 }else if(cat==="colonial_civic"||bStyle==="colonial_civic"){
  mat=r>0.42?arch.mats.urbanBrick:arch.mats.urbanOchre;
 }else if(cat==="commercial_midrise"||cat==="shophouse"||cat==="market_corridor"){
  mat=r>0.72?arch.mats.urbanCream:(r>0.46?arch.mats.urbanOchre:(r>0.24?arch.mats.urbanFacade:(r>0.12?arch.mats.urbanBrick:M.building1)));
 }else if(cat==="residential_block"){
  mat=r>0.62?arch.mats.urbanCream:(r>0.30?arch.mats.resFacade:arch.mats.urbanOchre);
 }else if(cat==="coastal_resort"||cat==="guesthouse"||cat==="beach_cafe"){
  mat=r>0.28?M.buildingResort:arch.mats.resFacade;
 }else if(cat==="machang_stilt"||cat==="hill_tin_home"||cat==="forest_outpost"){
  mat=r>0.35?M.buildingHillWood:M.buildingTerra;
 }else if(cat==="rural_tin_home"||cat==="homestead_compound"||cat==="agri_shed"){
  mat=r>0.42?arch.mats.ruralBrickPlaster:(r>0.20?M.buildingRural:M.buildingTerra);
 }else if(cat==="industrial_shed"){
  mat=M.buildingIndustrial;
 }

 const building=new THREE.Group();

 // 1. Rural Homesteads, 5 Regional House Types (A-E) & Compound Composition (Phase 03)
 if(cat==="rural_tin_home"||cat==="homestead_compound"||cat==="agri_shed"){
  const zId=area.zone||"raozan";
  // Select House Type A (Tin-Roof), B (Mud-Wall), C (Brick Rural), D (Semi-Modern), E (Elevated/Waterside)
  let houseType="A";
  if(cat==="agri_shed") houseType="A";
  else if(zId==="hathazari"){ houseType=r<0.32?"D":(r<0.62?"C":"A"); }
  else if(zId==="raozan"||zId==="patiya"){ houseType=r<0.30?"B":(r<0.55?"E":(r<0.78?"A":"C")); }
  else if(zId==="dohazari"||zId==="chakaria"){ houseType=r<0.38?"E":(r<0.68?"B":"A"); }
  else { houseType=r<0.28?"B":(r<0.52?"C":"A"); }

  const tinMat=(r2>0.48)?arch.mats.tinRusty:arch.mats.tinCorrugated;
  const wallMat=houseType==="B"?arch.mats.ruralMudWall:(houseType==="C"?M.brickWall:(houseType==="D"?arch.mats.resFacade:(houseType==="E"?arch.mats.ruralBambooMat:mat)));
  const baseLift=houseType==="E"?1.15:0.46;

  const qw=Math.round(width*2)/2, qd=Math.round(depth*2)/2, qh=Math.round(height*2)/2;
  if(houseType==="E"){
   for(const sx of [-qw*0.42,0,qw*0.42]){
    for(const sz of [-qd*0.38,qd*0.38]){
     addCylinder(building,0.10,baseLift+0.2,M.trunk,sx,(baseLift+0.1)*0.5,sz,false);
    }
   }
   addSculptedExtrude(building,arch,`r_deck_${qw}_${qd}`,()=>makeChamferedRectShape(qw+0.8,qd+1.2,0.22),0.18,M.trunk,0,baseLift-0.09,0.2,false,true);
   for(let st=0;st<3;st++){
    addSculptedExtrude(building,arch,`r_step`,()=>makeChamferedRectShape(1.2,0.34,0.06),0.14,M.trunk,0,0.15+st*0.32,qd*0.5+1.15-st*0.26,false,false);
   }
  }else{
   addSculptedExtrude(building,arch,`r_plinth_${qw}_${qd}_${baseLift.toFixed(2)}`,()=>makeChamferedRectShape(qw+1.4,qd+1.8,0.28),baseLift,houseType==="B"?arch.mats.ruralMudWall:M.brickWall,0,0,0,false,true);
  }

  addSculptedExtrude(building,arch,`r_core_${qw}_${qd}_${qh}`,()=>makeChamferedRectShape(qw,qd,0.20),qh,wallMat,0,baseLift,0,true,true);

  if(houseType==="D"){
   addSculptedExtrude(building,arch,`r_rcorn_${qw}_${qd}`,()=>makeChamferedRectShape(qw+0.6,qd+0.6,0.25),0.22,M.sidewalk,0,baseLift+qh,0,false,true);
   addSculptedExtrude(building,arch,`r_rpara_${qw}_${qd}`,()=>makeParapetRingShape(qw+0.5,qd+0.5,0.16),0.45,M.sidewalk,0,baseLift+qh+0.22,0,false,true);
   const rTank=new THREE.Mesh(getCachedGaziTankGeo(arch),M.policeBlue);
   rTank.position.set(qw*0.28,baseLift+qh+0.22,-qd*0.2);
   building.add(rTank);
   addSculptedExtrude(building,arch,`r_rbalc_${qw}`,()=>makeChamferedRectShape(qw*0.86,1.2,0.18),0.12,M.sidewalk,0,baseLift+qh*0.52,qd*0.5+0.55,false,true);
  }else{
   const gableH=Math.max(0.85, qd*0.18);
   if(!arch.geos.gableShapeCache) arch.geos.gableShapeCache=new Map();
   const gKey=`${qw.toFixed(1)}_${qd.toFixed(1)}_${gableH.toFixed(2)}`;
   let gableGeo=arch.geos.gableShapeCache.get(gKey);
   if(!gableGeo){
    const hw=qw*0.5, hd=qd*0.5;
    const pos=new Float32Array([
     -hw,0,-hd, -hw,0,hd, -hw,gableH,0,
      hw,0,hd,   hw,0,-hd, hw,gableH,0
    ]);
    gableGeo=new THREE.BufferGeometry();
    gableGeo.setAttribute("position",new THREE.BufferAttribute(pos,3));
    gableGeo.computeVertexNormals();
    arch.geos.gableShapeCache.set(gKey,gableGeo);
    if(typeof protectedGeos!=="undefined")protectedGeos.add(gableGeo);
   }
   const gableMesh=new THREE.Mesh(gableGeo,wallMat);
   gableMesh.position.y=baseLift+qh;
   gableMesh.castShadow=true;
   building.add(gableMesh);

   const roofMesh=new THREE.Mesh(getCachedPitchedTinRoofGeo(arch,qw,qd,gableH),tinMat);
   roofMesh.position.set(0,baseLift+qh,0);
   roofMesh.castShadow=true;
   building.add(roofMesh);
   const ridgeCap=new THREE.Mesh(cylGeo,tinMat);
   ridgeCap.rotation.z=Math.PI*0.5;
   ridgeCap.scale.set(0.14,qw+1.16,0.14);
   ridgeCap.position.set(0,baseLift+qh+gableH+0.02,0);
   building.add(ridgeCap);

   // 3D Recessed Front Door & Shuttered Windows
   const doorH=Math.min(qh*0.72, 2.05);
   addSculptedExtrude(building,arch,`r_door_f_${doorH.toFixed(1)}`,()=>makeChamferedRectShape(1.08,0.14,0.03),doorH,M.trunk,0,baseLift,qd*0.5+0.02,false,false);
   addSculptedExtrude(building,arch,`r_door_p_${doorH.toFixed(1)}`,()=>makeChamferedRectShape(0.92,0.16,0.02),doorH-0.12,arch.mats.ruralMudWall,0,baseLift+0.06,qd*0.5+0.04,false,false);
   for(const wx of [-qw*0.30, qw*0.30]){
    addSculptedExtrude(building,arch,`r_win_f`,()=>makeChamferedRectShape(0.98,0.12,0.03),0.96,M.trunk,wx,baseLift+qh*0.54-0.48,qd*0.5+0.02,false,false);
    addSculptedExtrude(building,arch,`r_win_g`,()=>makeChamferedRectShape(0.78,0.14,0.02),0.78,M.black,wx,baseLift+qh*0.54-0.39,qd*0.5+0.03,false,false);
    addSculptedExtrude(building,arch,`r_win_s`,()=>makeChamferedRectShape(0.22,0.08,0.02),0.82,M.bambooGreen,wx-0.46,baseLift+qh*0.54-0.41,qd*0.5+0.08,false,false);
    addSculptedExtrude(building,arch,`r_win_s`,()=>makeChamferedRectShape(0.22,0.08,0.02),0.82,M.bambooGreen,wx+0.46,baseLift+qh*0.54-0.41,qd*0.5+0.08,false,false);
   }
  }

  const hShadow=new THREE.Mesh(puddleGeo,M.trafficGlow);
  hShadow.rotation.x=-Math.PI/2;
  hShadow.scale.set(qw*1.45,qd*1.65,1);
  hShadow.position.set(0,0.03,0.4);
  building.add(hShadow);
  addSculptedExtrude(building,arch,`r_ver_${qw}`,()=>makeChamferedRectShape(qw*0.92,1.65,0.18),0.14,M.trunk,0,baseLift-0.02,qd*0.5+0.82,false,true);
  for(const vx of [-qw*0.38,0,qw*0.38]){
   addCylinder(building,0.08,qh*0.74,houseType==="C"?M.sidewalk:M.bambooGreen,vx,baseLift+qh*0.37,qd*0.5+1.45,false);
  }
  if(houseType!=="D"){
   const vAwn=new THREE.Mesh(getCachedAwningGeo(arch,qw*0.98),tinMat);
   vAwn.position.set(0,baseLift+qh*0.76,qd*0.5+0.35);
   building.add(vAwn);
  }

  if(cat==="homestead_compound"||r3>0.36){
   const shedSide=r2>0.5?1:-1;
   const shX=shedSide*(qw*0.78+1.6);
   addSculptedExtrude(building,arch,`r_shed_w`,()=>makeChamferedRectShape(2.9,2.6,0.16),2.1,arch.mats.ruralBambooMat,shX,0,-qd*0.1,false,true);
   const sRoof=new THREE.Mesh(getCachedPitchedTinRoofGeo(arch,2.6,2.4,0.42),arch.mats.tinRusty);
   sRoof.position.set(shX,2.10,-qd*0.1);
   building.add(sRoof);
   if(r>0.25){
    addSculptedExtrude(building,arch,`r_fence_${qw}`,()=>makeChamferedRectShape(qw*1.35,0.10,0.02),0.88,arch.mats.ruralBambooMat,0,0,qd*0.5+2.65,false,false);
   }
   if(r2>0.35){
    const hayX=-shedSide*(qw*0.65+1.4);
    addCylinder(building,0.95,0.65,arch.mats.hayGold,hayX,0.32,qd*0.2,false);
    const hayTop=new THREE.Mesh(new THREE.ConeGeometry(1.05,1.55,8),arch.mats.hayGold);
    hayTop.position.set(hayX,1.40,qd*0.2);
    building.add(hayTop);
   }
   if(r3>0.48){
    addSculptedExtrude(building,arch,`r_tw_pad`,()=>makeChamferedRectShape(1.0,1.0,0.18),0.12,M.sidewalk,-shedSide*1.6,0,qd*0.5+1.8,false,true);
    addCylinder(building,0.06,0.82,M.steel,-shedSide*1.6,0.47,qd*0.5+1.8,false);
   }
  }
 }else if(cat==="machang_stilt"||cat==="hill_tin_home"||cat==="hill_market"){
  // 2. Hill & Rangamati Stilt / Veranda Homes (Sculpted 3D)
  const qw=Math.round(width*2)/2, qd=Math.round(depth*2)/2, qh=Math.round(height*2)/2;
  const stiltH=cat==="machang_stilt"?2.6:1.25;
  addSculptedExtrude(building,arch,`h_ret_${qw}_${qd}`,()=>makeChamferedRectShape(qw+1.0,qd+1.2,0.35),1.4,M.sidewalk,0,-1.25,0,false,true);
  for(const sx of [-qw*0.40,0,qw*0.40]){
   for(const sz of [-qd*0.38,qd*0.38]){
    addCylinder(building,0.13,stiltH+0.8,M.trunk,sx,(stiltH+0.4)*0.5-0.4,sz,false);
   }
  }
  addSculptedExtrude(building,arch,`h_deck_${qw}_${qd}`,()=>makeChamferedRectShape(qw+0.8,qd+1.4,0.22),0.22,M.trunk,0,stiltH-0.11,0.35,false,true);
  addSculptedExtrude(building,arch,`h_core_${qw}_${qd}_${qh}`,()=>makeChamferedRectShape(qw,qd,0.24),qh,mat,0,stiltH,0,true,true);
  const vRail=new THREE.Mesh(cylGeo,M.bambooGreen);
  vRail.rotation.z=Math.PI*0.5;vRail.scale.set(0.05,qw+0.6,0.05);vRail.position.set(0,stiltH+0.95,qd*0.5+0.92);
  building.add(vRail);
  const hRoof=new THREE.Mesh(getCachedPitchedTinRoofGeo(arch,qw,qd,Math.max(0.9,qd*0.20)),arch.mats.tinCorrugated);
  hRoof.position.set(0,stiltH+qh,0);hRoof.castShadow=true;
  building.add(hRoof);
  if(cat==="hill_market"){
   createShopBanner(building,qw,qd,index+31);
  }
 }else if(cat==="industrial_shed"&&typeof URBAN_METRO_CORE_ZONES!=="undefined"&&URBAN_METRO_CORE_ZONES.has(area?.zone)){
  buildUltraUrbanChattogramBuilding(building,width,height,depth,cat,bStyle,mat,arch,aProf,index,r,r2,r3,Boolean(area?._isBgRow));
 }else if(cat==="industrial_shed"){
  // 2B. Industrial Warehouse / Garment & Factory Shed (Sculpted 3D)
  const qw=Math.round(width*2)/2, qd=Math.round(depth*2)/2;
  const indH=Math.round(THREE.MathUtils.clamp(height,5.2,9.2)*2)/2;
  const indShadow=new THREE.Mesh(puddleGeo,M.trafficGlow);
  indShadow.rotation.x=-Math.PI/2;
  indShadow.scale.set(qw*1.36,qd*1.42,1);
  indShadow.position.set(0,0.025,0);
  building.add(indShadow);
  addSculptedExtrude(building,arch,`ind_apron_${qw}_${qd}`,()=>makeChamferedRectShape(qw+1.4,qd+1.8,0.38),0.36,M.sidewalk,0,0,0.3,false,true);
  const wainscotH=Math.round(Math.min(2.2,indH*0.36)*2)/2;
  addSculptedExtrude(building,arch,`ind_w_${qw}_${qd}_${wainscotH}`,()=>makeChamferedRectShape(qw,qd,0.25),wainscotH,arch.mats.urbanBrick,0,0.36,0,true,false);
  addSculptedExtrude(building,arch,`ind_u_${qw}_${qd}_${(indH-wainscotH).toFixed(1)}`,()=>makeChamferedRectShape(qw+0.08,qd+0.08,0.25),indH-wainscotH,M.buildingIndustrial,0,0.36+wainscotH,0,true,false);
  const roofH=Math.max(1.2,qd*0.15);
  const iRoof=new THREE.Mesh(getCachedIndustrialTrussRoofGeo(arch,qw,qd,roofH),arch.mats.tinCorrugated);
  iRoof.position.set(0,0.36+indH,0);iRoof.castShadow=true;
  building.add(iRoof);
  addSculptedExtrude(building,arch,`ind_vent_${qw}`,()=>makeChamferedRectShape(qw*0.72,1.15,0.16),0.58,arch.mats.tinRusty,0,0.36+indH+roofH*0.85,0,false,true);
  const bayCount=qw>10.5?3:2;
  const bayW=(qw*0.80)/bayCount;
  for(let b=0;b<bayCount;b++){
   const bx=(b-(bayCount-1)*0.5)*(bayW+0.35);
   addSculptedExtrude(building,arch,`ind_bay_${bayW.toFixed(1)}`,()=>makeChamferedRectShape(bayW*0.88,0.14,0.04),2.8,M.steel,bx,0.36,qd*0.5+0.08,false,false);
   addSculptedExtrude(building,arch,`ind_hd_${bayW.toFixed(1)}`,()=>makeChamferedRectShape(bayW*0.92,0.55,0.08),0.18,arch.mats.tinRusty,bx,0.36+2.84,qd*0.5+0.28,false,true);
  }
  addSculptedExtrude(building,arch,`ind_wall_${qw}`,()=>makeChamferedRectShape(qw*1.12,0.26,0.06),1.5,M.brickWall,0,0,qd*0.5+1.35,false,true);
  addCylinder(building,0.24,1.9,M.sidewalk,-1.9,0.95,qd*0.5+1.36,false);
  addCylinder(building,0.24,1.9,M.sidewalk,1.9,0.95,qd*0.5+1.36,false);
  addCylinder(building,0.22,2.4,M.steel,qw*0.32,0.36+indH+roofH+0.9,-qd*0.22,false);
  if(seeded(index+17)>0.35){
   createShopBanner(building,qw,qd,index+41);
  }
 }else if(typeof URBAN_METRO_CORE_ZONES!=="undefined"&&URBAN_METRO_CORE_ZONES.has(area?.zone)){
  buildUltraUrbanChattogramBuilding(building,width,height,depth,cat,bStyle,mat,arch,aProf,index,r,r2,r3,Boolean(area?._isBgRow));
 }else{
  // 3. Coastal, CU Gate & Non-Metro Multi-Storey Buildings (Sculpted 3D)
  const qw=Math.round(width*2)/2, qd=Math.round(depth*2)/2, qh=Math.round(height*2)/2;
  const uShadow=new THREE.Mesh(puddleGeo,M.trafficGlow);
  uShadow.rotation.x=-Math.PI/2;
  uShadow.scale.set(qw*1.32,qd*1.36,1);
  uShadow.position.set(0,0.025,0);
  building.add(uShadow);
  if(cat==="hillside_terraced"){
   addSculptedExtrude(building,arch,`nm_hill_${qw}_${qd}`,()=>makeChamferedRectShape(qw+1.2,qd+1.4,0.42),1.6,M.sidewalk,0,-1.25,0,false,true);
   addSculptedExtrude(building,arch,`nm_hstep_${qw}`,()=>makeChamferedRectShape(qw*0.42,1.3,0.18),0.45,M.sidewalk,0,0,qd*0.5+0.65,false,true);
  }
  if(cat==="glass_tower"||bStyle==="glass_commercial"||bStyle==="highrise_urban"){
   const bulge=0.75+r2*0.55;
   addSculptedExtrude(building,arch,`nm_gt_${qw}_${qd}_${qh}_${bulge.toFixed(1)}`,()=>makeCurvedFacadeShape(qw,qd,bulge),qh,mat,0,0,0,true,true);
   addSculptedExtrude(building,arch,`nm_gg_${qw}_${qd}_${qh}_${bulge.toFixed(1)}`,()=>makeCurvedFacadeShape(qw*0.90,qd*0.92,bulge+0.12),qh*0.84,M.glass,0,qh*0.10,0.06,false,false);
   const bandCount=Math.min(6,Math.max(2,Math.floor(qh/5.5)));
   for(let b=1;b<=bandCount;b++){
    addSculptedExtrude(building,arch,`nm_gb_${qw}_${qd}_${bulge.toFixed(1)}`,()=>makeCurvedFacadeShape(qw*0.95,qd*0.95,bulge+0.16),0.22,M.steel,0,(qh/(bandCount+1))*b,0.04,false,false);
   }
   for(const fx of [-qw*0.44,qw*0.44]){
    addCylinder(building,0.13,qh*0.86,M.steel,fx,qh*0.5,qd*0.5+bulge*0.4,false);
   }
   if(r2>0.55)addCylinder(building,0.10,4.2,M.steel,0,qh+2.2,0,false);
  }else{
   addSculptedExtrude(building,arch,`nm_core_${qw}_${qd}_${qh}`,()=>makeChamferedRectShape(qw,qd,0.36),qh,mat,0,0,0,true,true);
  }
  addSculptedExtrude(building,arch,`nm_corn_${qw}_${qd}`,()=>makeChamferedRectShape(qw+0.32,qd+0.32,0.40),0.26,M.sidewalk,0,qh,0,true,true);
  addSculptedExtrude(building,arch,`nm_para_${qw}_${qd}`,()=>makeParapetRingShape(qw+0.20,qd+0.20,0.20),0.56,M.sidewalk,0,qh+0.26,0,false,true);

  if(qh>16&&r2>0.42){
   const stepH=Math.round((3.2+r2*3.8)*2)/2;
   addSculptedExtrude(building,arch,`nm_bulk_${qw}_${qd}_${stepH}`,()=>makeChamferedRectShape(qw*0.58,qd*0.62,0.25),stepH,mat,0,qh+0.26,0,true,true);
   addSculptedExtrude(building,arch,`nm_bcap_${qw}_${qd}`,()=>makeChamferedRectShape(qw*0.60,qd*0.64,0.25),0.22,M.sidewalk,0,qh+0.26+stepH,0,false,true);
  }
  const floors=Math.floor(qh/3.1);
  if(qh>7.5){
   for(let floor=1;floor<Math.min(11,floors);floor++){
    const fy=floor*3.0;
    if(cat==="residential_block"||cat==="coastal_resort"){
     if(floor%2===1||r>0.45){
      addSculptedExtrude(building,arch,`nm_balc_${qw}`,()=>makeChamferedRectShape(qw*0.82,0.88,0.20),0.14,M.sidewalk,0,fy,qd*0.5+0.42,false,true);
      addSculptedExtrude(building,arch,`nm_bgl_${qw}`,()=>makeChamferedRectShape(qw*0.80,0.06,0.02),0.68,M.glass,0,fy+0.14,qd*0.5+0.82,false,false);
      const rail=new THREE.Mesh(cylGeo,M.steel);
      rail.rotation.z=Math.PI*0.5;rail.scale.set(0.045,qw*0.82,0.045);rail.position.set(0,fy+0.84,qd*0.5+0.82);
      building.add(rail);
     }
    }else{
     addSculptedExtrude(building,arch,`nm_chaj_${qw}`,()=>makeChamferedRectShape(qw*0.90,0.46,0.12),0.10,M.sidewalk,0,fy+1.48,qd*0.5+0.22,false,true);
     addCylinder(building,0.09,1.45,M.sidewalk,-qw*0.44,fy+0.82,qd*0.5+0.10,false);
     addCylinder(building,0.09,1.45,M.sidewalk,qw*0.44,fy+0.82,qd*0.5+0.10,false);
     if(r2>0.34&&floor<=6){
      const acX=(floor%3===1?1:-1)*qw*0.28;
      addSculptedExtrude(building,arch,`ac_unit`,()=>makeChamferedRectShape(0.76,0.36,0.08),0.54,M.white,acX,fy+0.55,qd*0.5+0.20,false,false);
      const fan=new THREE.Mesh(cylGeo,M.black);
      fan.rotation.x=Math.PI*0.5;fan.scale.set(0.18,0.06,0.18);fan.position.set(acX-0.12,fy+0.82,qd*0.5+0.39);
      building.add(fan);
     }
    }
   }
   addCylinder(building,0.07,qh*0.94,M.sidewalk,qw*0.48,qh*0.47,qd*0.48,false);
  }
  const isComm=(r < (aProf?.commercialRatio ?? 0.6)) || cat==="shophouse" || cat==="market_corridor" || cat==="beach_cafe";
  if(isComm){
   const shopCount=qw>11?2:1;
   const bayW=(qw*0.86)/shopCount;
   addSculptedExtrude(building,arch,`nm_sstep_${qw}`,()=>makeChamferedRectShape(qw*0.94,0.72,0.18),0.22,M.sidewalk,0,0,qd*0.5+0.36,false,true);
   for(const cx of [-qw*0.46,qw*0.46]){
    addCylinder(building,0.17,2.6,M.sidewalk,cx,1.30,qd*0.5+0.14,false);
   }
   for(let s=0;s<shopCount;s++){
    const bx=(shopCount===1)?0:((s===0?-0.5:0.5)*(bayW+0.35));
    addSculptedExtrude(building,arch,`nm_shut_${bayW.toFixed(1)}`,()=>makeChamferedRectShape(bayW*0.92,0.12,0.03),2.1,(s===1&&r3>0.55)?M.glass:M.steel,bx,0.22,qd*0.5+0.12,false,false);
   }
   const awningMat=(cat==="market_corridor")?M.green:(r2>0.5?M.tarpBlue:M.tarpOrange);
   const awnMesh=new THREE.Mesh(getCachedAwningGeo(arch,qw*0.92),awningMat);
   awnMesh.position.set(0,2.65,qd*0.5+0.18);
   building.add(awnMesh);
   if(seeded(index+11)>.18){
    createShopBanner(building,qw,qd,index+31);
   }
  }else if(r2>0.32||cat==="campus_academic"||cat==="colonial_civic"){
   addSculptedExtrude(building,arch,`nm_bwall_${qw}`,()=>makeChamferedRectShape(qw*1.08,0.28,0.06),1.55,M.brickWall,0,0,qd*0.5+1.2,false,true);
   addCylinder(building,0.26,1.95,M.sidewalk,-1.4,0.98,qd*0.5+1.22,false);
   addCylinder(building,0.26,1.95,M.sidewalk,1.4,0.98,qd*0.5+1.22,false);
  }
  if(cat==="colonial_civic"||bStyle==="colonial_civic"||bStyle==="college_commercial"){
   const colH=Math.min(qh*0.85,5.6);
   addSculptedExtrude(building,arch,`nm_cbase_${qw}_${qd}`,()=>makeChamferedRectShape(qw*1.04,qd*1.06,0.35),0.34,M.sidewalk,0,0,0.18,false,true);
   for(let ci=0;ci<4;ci++){const px=(-0.36+ci*0.24)*qw;
    addCylinder(building,0.22,colH,M.white,px,colH*0.5+0.2,qd*0.5+0.38,false);
    addCylinder(building,0.31,0.22,M.white,px,colH+0.2,qd*0.5+0.38,false);
   }
   addSculptedExtrude(building,arch,`nm_cbeam_${qw}`,()=>makeChamferedRectShape(qw*0.98,0.82,0.18),0.32,M.buildingTerra,0,colH+0.22,qd*0.5+0.38,false,true);
   addSculptedExtrude(building,arch,`nm_cped_${qw}`,()=>makeChamferedRectShape(qw*0.42,0.28,0.08),0.85,arch.mats.urbanBrick,0,qh+0.26,qd*0.5+0.04,false,true);
  }else if(cat==="coastal_resort"||cat==="guesthouse"||bStyle==="beach_resorts"){
   const rAwn=new THREE.Mesh(getCachedAwningGeo(arch,qw*0.92),M.tarpBlue);
   rAwn.position.set(0,qh+0.28,qd*0.5+0.15);
   building.add(rAwn);
  }
  if(!isComm&&r3>0.86&&(cat==="residential_block"||cat==="market_corridor")){
   addSphere(building,1.45,1.2,1.45,M.white,0,qh+0.85,0,false);
   addCylinder(building,0.34,5.4,M.white,qw*0.34,qh+2.7,qd*0.28,false);
   addSphere(building,0.42,0.52,0.42,M.gold,qw*0.34,qh+5.55,qd*0.28,false);
  }
  if(qh>9&&seeded(index)>.38){
   const tankMesh=new THREE.Mesh(getCachedGaziTankGeo(arch),r2>0.5?M.policeBlue:M.black);
   tankMesh.position.set(-qw*0.22,qh+0.26,-qd*0.15);
   building.add(tankMesh);
  }
  if(qh>11&&r>0.62){
   addCylinder(building,0.05,1.2,M.steel,qw*0.28,qh+0.85,-qd*0.22,false);
   const dish=new THREE.Mesh(getCachedDishGeo(arch),M.white);
   dish.position.set(qw*0.28,qh+1.40,-qd*0.22);
   dish.rotation.x=0.72;
   building.add(dish);
  }
  if(qh>24&&seeded(index+9)>.66){
   createGiantBillboard(building,0,qh+.2,qd*.25,0,index*13,true);
  }
 }
 const resolvedSide=side!==null?side:(x<getRoadCenterX(z)?-1:1);
 const resolvedAngle=roadAngle!==null?roadAngle:getRoadTangentAngle(z);
 const ruralYawJitter=(cat==="rural_tin_home"||cat==="homestead_compound")?(r2-0.5)*0.48:0;
 building.rotation.y=(resolvedSide<0?Math.PI/2:-Math.PI/2)+resolvedAngle+ruralYawJitter;
 building.position.set(x,y,z);
 parent.add(building);
}

/* =========================================================
   TRAFFIC POLICE CHECKPOINTS, TOLL PLAZAS, RADARS & ROADWORKS
   ========================================================= */

function createPoliceCheckpoint3D(cp,parent,chunkCenter){
 const group=new THREE.Group();
 const worldZ=-cp.meters;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const _cpDeckY=getFlyoverDeckY(cp.meters);const baseY=getBaseRoadY(cp.meters)+(_cpDeckY>0.5?_cpDeckY:0);

 const arch=ensureArchitectureAssets();
 if(typeof ensureSculptedTrafficAssets==="function")ensureSculptedTrafficAssets();
 buildPatengaCurvedGantry(
  group,25.2,6.8,18.0,2.35,
  "patenga-cp:"+cp.id,
  (ctx,w,h)=>{
   drawPatengaSignCanvas(ctx,w,h,[
    {text:`পুলিশ চেকপোস্ট • ধীরে চলুন (${cp.limitKmh} KM/H)`,yFrac:0.34,size:78,color:PATENGA_SIGN_THEME.header,weight:"900"},
    {text:`${cp.name} • কাগজপত্র প্রস্তুত রাখুন`,yFrac:0.65,size:56,color:PATENGA_SIGN_THEME.primary,weight:"800"},
    {text:"CHATTOGRAM METROPOLITAN & HIGHWAY POLICE",yFrac:0.86,size:34,color:PATENGA_SIGN_THEME.sub,weight:"700",family:"Arial,sans-serif"}
   ]);
  },
  2048,384,0
 );

 const SG=(typeof SCULPTED_TRAFFIC_CACHE!=="undefined"&&SCULPTED_TRAFFIC_CACHE.geos)?SCULPTED_TRAFFIC_CACHE.geos:null;
 for(const side of [-1,1]){
  const pCar=new THREE.Group();
  if(SG&&SG.carBody&&SG.carCabin&&SG.carRoof){
   const pcBody=new THREE.Mesh(SG.carBody,M.policeWhite);
   pcBody.scale.set(1.92,0.72,4.35);pcBody.position.set(0,0.22,0);pcBody.castShadow=true;pCar.add(pcBody);
   const pcCab=new THREE.Mesh(SG.carCabin,M.glass);
   pcCab.scale.set(1.66,0.58,2.25);pcCab.position.set(0,0.84,0.08);pCar.add(pcCab);
   const pcRoof=new THREE.Mesh(SG.carRoof,M.policeBlue);
   pcRoof.scale.set(1.40,0.07,1.30);pcRoof.position.set(0,1.40,0.10);pCar.add(pcRoof);
  }else{
   addSculptedExtrude(pCar,arch,"pcar_b",()=>makeChamferedRectShape(1.95,4.2,0.35),0.75,M.policeWhite,0,0.30,0,true,true);
   addSculptedExtrude(pCar,arch,"pcar_c",()=>makeChamferedRectShape(1.70,2.1,0.30),0.68,M.policeBlue,0,1.02,-0.1,true,true);
  }
  const blueBeacon=new THREE.Mesh(cylGeo,M.policeBeaconBlue);
  blueBeacon.scale.set(0.18,0.16,0.12);blueBeacon.position.set(-0.36,1.52,-0.05);pCar.add(blueBeacon);
  const redBeacon=new THREE.Mesh(cylGeo,M.policeBeaconRed);
  redBeacon.scale.set(0.18,0.16,0.12);redBeacon.position.set(0.36,1.52,-0.05);pCar.add(redBeacon);
  policeCarLights.push({blue:blueBeacon,red:redBeacon});

  for(const wx of [-0.92,0.92])for(const wz of [-1.35,1.35]){
   const pw=new THREE.Mesh(cylGeo,rubber);
   pw.scale.set(0.35,0.18,0.35);pw.rotation.z=Math.PI/2;pw.position.set(wx,0.35,wz);
   pCar.add(pw);
  }
  pCar.position.set(side*10.4,0,2.5);
  pCar.rotation.y=side*0.26;
  group.add(pCar);

  addSculptedExtrude(group,arch,"cp_booth",()=>makeChamferedRectShape(2.2,2.2,0.28),2.7,M.policeBlue,side*13.8,0,0,true,true);
  addSculptedExtrude(group,arch,"cp_broof",()=>makeChamferedRectShape(2.4,2.4,0.32),0.26,M.policeWhite,side*13.8,2.68,0,false,true);
  addCylinder(group,.14,5.4,M.steel,side*13.8,2.7,-2.2);
  addSphere(group,0.28,0.14,0.20,M.lamp,side*13.4,5.3,-2.2,false);

  const officer=new THREE.Group();
  addCylinder(officer,0.20,0.68,M.policeBlue,0,1.12,0,true);
  addCylinder(officer,0.21,0.24,M.amber,0,1.22,0,false);
  addSphere(officer,.16,.19,.16,pedSkinMats[0],0,1.66,0);
  addCylinder(officer,.19,.1,M.policeWhite,0,1.84,0);
  addCylinder(officer,0.075,0.68,M.policeBlue,-0.11,0.42,0,false);
  addCylinder(officer,0.075,0.68,M.policeBlue,0.11,0.42,0,false);
  officer.position.set(side*8.6,0,-1.2);
  officer.rotation.y=-side*0.5;
  group.add(officer);

  for(let c=-3;c<=3;c++){
   const coneX=side*(12.4-Math.abs(c)*0.15);
   addCylinder(group,.22,.72,M.orangeCone,coneX,.36,c*4.4);
  }
 }

 group.position.set(roadX,baseY,worldZ-chunkCenter);
 group.rotation.y=roadAngle;
 parent.add(group);
}

function createTollPlaza3D(tp,parent,chunkCenter){
 const group=new THREE.Group();
 const worldZ=-tp.meters;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const baseY=getBaseRoadY(tp.meters);

 const arch=ensureArchitectureAssets();
 addSculptedExtrude(group,arch,"tp_canopy",()=>makeChamferedRectShape(29.0,7.8,0.65),1.75,M.patengaBlueFrame,0,5.42,0,true,true);
 addSculptedExtrude(group,arch,"tp_trim",()=>makeChamferedRectShape(29.3,8.1,0.68),0.24,M.patengaSteel,0,7.17,0,false,true);
 addSculptedExtrude(group,arch,"tp_trim",()=>makeChamferedRectShape(29.3,8.1,0.68),0.24,M.patengaSteel,0,5.20,0,false,true);

 const tex=getCachedCanvasTexture("patenga-tp:"+tp.id,2048,384,(ctx,w,h)=>{
  drawPatengaSignCanvas(ctx,w,h,[
   {text:`টোল প্লাজা • ${tp.name}`,yFrac:0.34,size:82,color:PATENGA_SIGN_THEME.header,weight:"900"},
   {text:`টোল প্রদান করুন • ফাস্ট-ট্যাগ ও ক্যাশ (${tp.fee} টাকা)`,yFrac:0.66,size:58,color:PATENGA_SIGN_THEME.primary,weight:"800"},
   {text:"RHD ELECTRONIC TOLL COLLECTION LANE",yFrac:0.87,size:34,color:PATENGA_SIGN_THEME.sub,weight:"700",family:"Arial,sans-serif"}
  ]);
 });
 const tollSignMat=getCachedCanvasMaterial("patenga-tp:"+tp.id,tex);
 const tollSignGeo=new THREE.PlaneGeometry(28.2,1.6);
 const signFace=new THREE.Mesh(tollSignGeo,tollSignMat);
 signFace.position.set(0,6.3,3.94);
 const signFaceBack=new THREE.Mesh(tollSignGeo,tollSignMat);
 signFaceBack.rotation.y=Math.PI;
 signFaceBack.position.set(0,6.3,-3.94);
 group.add(signFace,signFaceBack);

 const islandXs=[-12.5,-4.5,4.5,12.5];
 for(const ix of islandXs){
  addSculptedExtrude(group,arch,"tp_isl",()=>makeChamferedRectShape(1.45,7.0,0.35),5.42,M.flyoverConcrete,ix,0,0,true,true);
  addSculptedExtrude(group,arch,"tp_ibnd",()=>makeChamferedRectShape(1.55,7.2,0.38),0.32,M.gold,ix,1.14,0,false,true);
  addSculptedExtrude(group,arch,"tp_igls",()=>makeChamferedRectShape(1.2,2.3,0.18),1.35,M.glass,ix,1.68,0,false,false);
  addCylinder(group,.74,1.12,M.yellow,ix,.56,3.7);
  addCylinder(group,.74,1.12,M.yellow,ix,.56,-3.7);
  addCylinder(group,.14,1.05,M.steel,ix,.52,4.65);
 }

 const laneCenters=[-8.5,0,8.5];
 for(const lx of laneCenters){
  const pivot=new THREE.Group();
  pivot.position.set(lx-2.1,1.18,2.2);
  const armR=new THREE.Mesh(cylGeo,M.red);armR.rotation.z=Math.PI*0.5;armR.scale.set(0.06,4.1,0.06);armR.position.set(2.05,0,0);pivot.add(armR);
  const armW1=new THREE.Mesh(cylGeo,M.white);armW1.rotation.z=Math.PI*0.5;armW1.scale.set(0.07,1.2,0.07);armW1.position.set(1.2,0,0);pivot.add(armW1);
  const armW2=new THREE.Mesh(cylGeo,M.white);armW2.rotation.z=Math.PI*0.5;armW2.scale.set(0.07,1.2,0.07);armW2.position.set(3.1,0,0);pivot.add(armW2);
  group.add(pivot);
  dynamicTollBars.push({pivot,meters:tp.meters});
  addSphere(group,0.28,0.22,0.12,M.signalGreen,lx,4.9,3.92,false);
 }

 group.position.set(roadX,baseY,worldZ-chunkCenter);
 group.rotation.y=roadAngle;
 parent.add(group);
}

function createSpeedTrap3D(st,parent,chunkCenter){
 const group=new THREE.Group();
 const worldZ=-st.meters;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const baseY=getBaseRoadY(st.meters);

 const arch=ensureArchitectureAssets();
 addCylinder(group,.16,5.2,M.black,13.6,2.6,0);
 addSculptedExtrude(group,arch,"st_cam",()=>makeChamferedRectShape(0.75,0.65,0.12),0.95,M.white,13.6,4.35,0,true,true);
 const lens=new THREE.Mesh(cylGeo,M.policeBeaconRed);
 lens.rotation.x=Math.PI*0.5;lens.scale.set(0.18,0.14,0.18);lens.position.set(13.6,5.0,0.34);group.add(lens);

 const spBoard=buildPatengaFramedBoard(
  group,2.8,1.4,
  "patenga-speed-trap:"+st.id,
  (ctx,w,h)=>{
   drawPatengaSignCanvas(ctx,w,h,[
    {text:"সর্বোচ্চ গতি সীমা",yFrac:0.32,size:68,color:PATENGA_SIGN_THEME.header,weight:"900"},
    {text:`MAX ${st.limitKmh} KM/H`,yFrac:0.68,size:112,color:PATENGA_SIGN_THEME.primary,weight:"900",family:"Arial,sans-serif"}
   ]);
  },
  1024,512,false,3.3,0
 );
 spBoard.position.set(-13.8,0,0);

 group.position.set(roadX,baseY,worldZ-chunkCenter);
 group.rotation.y=roadAngle;
 parent.add(group);
}

function createConstructionZone3D(cz,parent,chunkCenter){
 const group=new THREE.Group();
 const midM=(cz.startM+cz.endM)*0.5;
 const len=cz.endM-cz.startM;
 const worldZ=-midM;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const baseY=getBaseRoadY(midM);
 const side=cz.blockedSide;

 const arch=ensureArchitectureAssets();
 addSculptedExtrude(group,arch,`cz_trench_${Math.round(len)}`,()=>makeChamferedRectShape(4.2,len*0.85,0.35),0.15,M.drain,side*9.6,-0.02,0,false,false);
 const coneCount=Math.floor(len/12);
 for(let i=0;i<=coneCount;i++){
  const lz=-len*0.46+i*(len*0.92/coneCount);
  addCylinder(group,.26,.85,M.orangeCone,side*7.2,.42,lz);
  if(i%3===0){
   addSphere(group,0.16,0.16,0.16,M.amber,side*7.2,.95,lz,false);
  }
 }

 // Sculpted 3D Excavator / Road-Roller
 addSculptedExtrude(group,arch,"cz_track",()=>makeChamferedRectShape(2.7,4.3,0.45),0.55,M.black,side*9.8,0.05,0,true,true);
 addSculptedExtrude(group,arch,"cz_exc_b",()=>makeChamferedRectShape(2.4,3.4,0.35),1.25,M.yellow,side*9.8,0.60,0.15,true,true);
 addSculptedExtrude(group,arch,"cz_exc_c",()=>makeChamferedRectShape(1.5,1.6,0.22),1.25,M.glass,side*9.8,1.85,-0.35,true,true);
 const boom=new THREE.Mesh(cylGeo,M.yellow);
 boom.rotation.x=0.65;boom.scale.set(0.18,2.8,0.18);boom.position.set(side*9.8,2.4,1.65);group.add(boom);

 group.position.set(roadX,baseY,worldZ-chunkCenter);
 group.rotation.y=roadAngle;
 parent.add(group);
}

/* =========================================================
   CHITTAGONG HIGHWAY SIGNBOARDS & FLYOVER GANTRIES
   ========================================================= */

function createSign(loc,parent,worldMeters,chunkCenter){
 const worldZ=-worldMeters;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const baseRoadY=getBaseRoadY(worldMeters);
 const deckY=getFlyoverDeckY(worldMeters);
 const baseY=baseRoadY+(deckY>0.5?deckY:0);
 const signSpan=(deckY>0.5)?14.5:(getZoneRoadWidth(worldMeters)+2.8);
 const signW=Math.min(14.5,signSpan-2.4);

 const group=buildPatengaCurvedGantry(
  parent,signSpan,7.1,signW,3.1,
  "patenga-dest-sign:"+loc.name+":"+(loc.bn||""),
  (ctx,w,h)=>{
   drawPatengaSignCanvas(ctx,w,h,[
    {text:(loc.bn||"চট্টগ্রাম")+" • স্বাগতম",yFrac:0.32,size:88,color:PATENGA_SIGN_THEME.header,weight:"900"},
    {text:loc.name+"  |  CHATTOGRAM CORRIDOR",yFrac:0.60,size:58,color:PATENGA_SIGN_THEME.primary,weight:"800",family:"Arial,sans-serif"},
    {text:"চট্টগ্রাম সড়ক ও জনপথ বিভাগ",yFrac:0.82,size:44,color:PATENGA_SIGN_THEME.sub,weight:"700"}
   ]);
  },
  2048,512,baseY
 );
 group.position.set(roadX,0,worldZ-chunkCenter);
 group.rotation.y=roadAngle;
 if(deckY>0.5){
  group.rotation.x=getFlyoverSlope(worldMeters);
 }
}

function createTrussGantry(parent, spanW, clearH, signW, signH, texKey, drawFn, matTower, matTrim, baseY=0){
 const g=new THREE.Group();
 const halfSpan=spanW*0.5;
 const colDepth=0.45;
 const colTopY=baseY+clearH+signH*0.5+0.4;
 const towerH=colTopY-baseY;

 for(const s of [-1,1]){
  const tx=s*halfSpan;
  const plinth=new THREE.Mesh(new THREE.CylinderGeometry(0.46,0.54,0.45,8),M.flyoverConcrete);
  plinth.position.set(tx,baseY+0.22,0);
  g.add(plinth);
  for(const dz of [-colDepth*0.5,colDepth*0.5]){
   const chord=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.13,towerH,10),matTower);
   chord.position.set(tx,baseY+towerH*0.5,dz);
   g.add(chord);
  }
  const diagLen=Math.hypot(colDepth,1.25);
  const diagAng=Math.atan2(colDepth,1.25);
  for(let y=baseY+0.7;y<colTopY-0.5;y+=1.25){
   const dMesh=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,diagLen,6),matTower);
   dMesh.position.set(tx,y+0.6,0);
   dMesh.rotation.x=(((Math.round(y/1.25))%2===0)?1:-1)*diagAng;
   g.add(dMesh);
  }
 }

 const beamYTop=baseY+clearH+signH*0.5+0.22;
 const beamYBot=baseY+clearH-signH*0.5-0.22;
 for(const by of [beamYBot,beamYTop]){
  for(const bz of [-0.26,0.26]){
   const hChord=new THREE.Mesh(new THREE.CylinderGeometry(0.085,0.085,spanW+0.4,8),matTower);
   hChord.rotation.z=Math.PI*0.5;
   hChord.position.set(0,by,bz);
   g.add(hChord);
  }
 }
 const trussStep=1.8;
 const trussSpan=beamYTop-beamYBot;
 for(let bx=-halfSpan+0.6;bx<halfSpan-0.6;bx+=trussStep){
  const vStrut=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,trussSpan,6),matTower);
  vStrut.position.set(bx,(beamYTop+beamYBot)*0.5,-0.26);
  g.add(vStrut);
  const dStrut=new THREE.Mesh(new THREE.CylinderGeometry(0.038,0.038,Math.hypot(trussStep,trussSpan),6),matTower);
  dStrut.position.set(bx+trussStep*0.5,(beamYTop+beamYBot)*0.5,-0.26);
  dStrut.rotation.z=Math.atan2(trussStep,trussSpan);
  g.add(dStrut);
 }

 const frameShape=new THREE.Shape();
 const fw=signW*0.5+0.18,fh=signH*0.5+0.18;
 frameShape.moveTo(-fw,-fh);frameShape.lineTo(fw,-fh);frameShape.lineTo(fw,fh);frameShape.lineTo(-fw,fh);frameShape.closePath();
 const frameGeo=new THREE.ExtrudeGeometry(frameShape,{depth:0.18,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2});
 const frameMesh=new THREE.Mesh(frameGeo,matTrim);
 frameMesh.position.set(0,baseY+clearH,-0.02);
 g.add(frameMesh);

 const tex=getCachedCanvasTexture(texKey,1280,240,drawFn);
 const mat=getCachedCanvasMaterial(texKey,tex);
 const frontFace=new THREE.Mesh(new THREE.PlaneGeometry(signW,signH),mat);
 frontFace.position.set(0,baseY+clearH,0.28);
 g.add(frontFace);
 const backFace=new THREE.Mesh(new THREE.PlaneGeometry(signW,signH),mat);
 backFace.position.set(0,baseY+clearH,-0.12);
 backFace.rotation.y=Math.PI;
 g.add(backFace);

 parent.add(g);
 return g;
}

function createFlyoverPortalSign(flyoverObj,parent,chunkCenter){
 const worldMeters=flyoverObj.startM-15;
 const worldZ=-worldMeters;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const baseRoadY=getBaseRoadY(worldMeters);
 const spanW=(flyoverObj.width||13.2)+3.0;

 const g=buildPatengaCurvedGantry(
  parent,spanW,6.9,Math.min(13.8,spanW-1.8),2.8,
  "patenga-flyover-portal:"+flyoverObj.name,
  (ctx,w,h)=>{
   drawPatengaSignCanvas(ctx,w,h,[
    {text:`${flyoverObj.bn || flyoverObj.name}`,yFrac:0.32,size:82,color:PATENGA_SIGN_THEME.header,weight:"900"},
    {text:flyoverObj.name,yFrac:0.59,size:52,color:PATENGA_SIGN_THEME.primary,weight:"800",family:"Arial,sans-serif"},
    {text:"▲ মাঝের লেন: ফ্লাইওভার   |   ◀ ▶ পাশের লেন: নিচের সড়ক",yFrac:0.82,size:46,color:PATENGA_SIGN_THEME.sub,weight:"700"}
   ]);
  },
  2048,512,baseRoadY
 );
 g.position.set(roadX,0,worldZ-chunkCenter);
 g.rotation.y=roadAngle;
}

/* =========================================================
   REALISTIC 4-WAY INTERSECTIONS (CHOWRASTA)
   ========================================================= */


const HIGHWAY_GANTRY_SIGN_DATA={
 5500:{bn:"↑ কোতোয়ালী • নিউমার্কেট",en:"KOTOWALI • NEW MARKET",route:"N1"},
 7200:{bn:"↑ টাইগারপাস • লালখান বাজার",en:"TIGERPASS • LALKHAN BAZAR",route:"N1"},
 9500:{bn:"↑ ওয়াসা • জিইসি মোড়",en:"WASA • GEC CIRCLE",route:"N1"},
 11200:{bn:"↑ ২ নং গেট • ষোলশহর",en:"2 NO. GATE • SHOLASHAHAR",route:"N106"},
 12800:{bn:"↑ মুরাদপুর • বহদ্দারহাট",en:"MURADPUR • BAHADDARHAT",route:"N1"},
 14500:{bn:"↑ অক্সিজেন • কাপ্তাই সংযোগ",en:"OXYGEN • KAPTAI LINK",route:"R160"},
 16500:{bn:"↑ বহদ্দারহাট • কালুরঘাট",en:"BAHADDARHAT • KALURGHAT",route:"R160"},
 18500:{bn:"↑ কুয়াইশ • মদুনাঘাট",en:"KUAISH • MODUNAGHAT",route:"R160"},
 20800:{bn:"↑ বায়েজিদ • হাটহাজারী",en:"BAYAZID • HATHAZARI",route:"N106"},
 25000:{bn:"↑ হাটহাজারী • রাউজান",en:"HATHAZARI • RAOZAN",route:"N106"},
 35000:{bn:"↑ রাঙ্গামাটি • কাপ্তাই",en:"RANGAMATI • KAPTAI",route:"R160"}
};
const HIGHWAY_GANTRY_TEX_CACHE=new Map();
let HIGHWAY_GANTRY_SHARED=null;

function getHighwayGantryTexture(jm){
 if(HIGHWAY_GANTRY_TEX_CACHE.has(jm))return HIGHWAY_GANTRY_TEX_CACHE.get(jm);
 const info=HIGHWAY_GANTRY_SIGN_DATA[jm]||{bn:"↑ চট্টগ্রাম হাইওয়ে",en:"CHATTOGRAM HIGHWAY",route:"N1"};
 const canvas=document.createElement("canvas");
 canvas.width=1024;
 canvas.height=320;
 const ctx=canvas.getContext("2d");

 ctx.fillStyle="#0d4f32";
 ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.strokeStyle="#e2e8f0";
 ctx.lineWidth=10;
 ctx.strokeRect(12,12,canvas.width-24,canvas.height-24);

 // Route shield pill on left
 ctx.fillStyle="#facc15";
 ctx.beginPath();
 ctx.roundRect(36,42,152,86,14);
 ctx.fill();
 ctx.fillStyle="#111827";
 ctx.font="900 46px system-ui, sans-serif";
 ctx.textAlign="center";
 ctx.textBaseline="middle";
 ctx.fillText(info.route,112,86);

 // Bengali & English directional text
 ctx.textAlign="left";
 ctx.fillStyle="#ffffff";
 ctx.font="800 54px 'Noto Sans Bengali', system-ui, sans-serif";
 ctx.fillText(info.bn,216,105);

 ctx.fillStyle="#fde047";
 ctx.font="700 34px system-ui, sans-serif";
 ctx.fillText(info.en+"   ↑   ↑",216,205);

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.anisotropy=4;
 HIGHWAY_GANTRY_TEX_CACHE.set(jm,tex);
 return tex;
}

function createHighwayDirectionalGantry(parent,worldMeters,chunkCenter){
 if(!HIGHWAY_GANTRY_SHARED){
  HIGHWAY_GANTRY_SHARED={
   poleGeo:new THREE.CylinderGeometry(0.16,0.20,7.6,10),
   plinthGeo:new THREE.CylinderGeometry(0.36,0.42,0.55,10),
   beamGeo:new THREE.CylinderGeometry(0.11,0.11,1.0,8),
   strutGeo:new THREE.CylinderGeometry(0.05,0.05,0.72,6),
   boardGeo:new THREE.PlaneGeometry(6.4,2.0),
   backMat:new THREE.MeshStandardMaterial({color:0x334155,roughness:0.65,metalness:0.45})
  };
 }
 const f=getRoadFrame(worldMeters);
 const rw=getZoneRoadWidth(worldMeters);
 const span=rw+3.0;
 const halfSpan=span*0.5;
 const lz=f.z-chunkCenter;

 const gantry=new THREE.Group();
 const s=HIGHWAY_GANTRY_SHARED;

 for(const side of [-1,1]){
  const plinth=new THREE.Mesh(s.plinthGeo,M.flyoverConcrete);
  plinth.position.set(side*halfSpan,0.275,0);
  gantry.add(plinth);

  const pole=new THREE.Mesh(s.poleGeo,M.steel);
  pole.position.set(side*halfSpan,3.8,0);
  gantry.add(pole);
 }

 // Upper & lower horizontal truss chords
 for(const by of [6.55,7.25]){
  const beam=new THREE.Mesh(s.beamGeo,M.steel);
  beam.rotation.z=Math.PI*0.5;
  beam.scale.set(1,span,1);
  beam.position.set(0,by,0);
  gantry.add(beam);
 }

 // Vertical truss web struts
 const strutCount=Math.max(4,Math.floor(span/2.8));
 for(let i=0;i<=strutCount;i++){
  const sx=-halfSpan+0.6+(i/strutCount)*(span-1.2);
  const strut=new THREE.Mesh(s.strutGeo,M.steel);
  strut.position.set(sx,6.9,0);
  gantry.add(strut);
 }

 // Highway green directional signboard facing approaching player (+Z)
 const tex=getHighwayGantryTexture(worldMeters);
 const signMat=new THREE.MeshStandardMaterial({map:tex,roughness:0.35,metalness:0.08});
 const frontBoard=new THREE.Mesh(s.boardGeo,signMat);
 frontBoard.position.set(0,6.85,0.16);
 gantry.add(frontBoard);

 const backBoard=new THREE.Mesh(s.boardGeo,s.backMat);
 backBoard.rotation.y=Math.PI;
 backBoard.position.set(0,6.85,-0.16);
 gantry.add(backBoard);

 gantry.position.set(f.cx,f.y,lz);
 gantry.rotation.y=f.angle;
 parent.add(gantry);
}

function createRealisticIntersection(parent,worldMeters,chunkCenter){
 const group=new THREE.Group();
 const worldZ=-worldMeters;
 const roadX=getRoadCenterX(worldZ);
 const roadAngle=getRoadTangentAngle(worldZ);
 const baseRoadY=getBaseRoadY(worldMeters);

 group.userData.roadSurfaceRole="intersection_group";
 const iRoad=addBox(group,110,.06,24,(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi")?M.wetRoad:M.road,0,baseRoadY+.02,0,false);iRoad.userData.roadSurfaceRole="intersection";
 addBox(group,110,.26,2.2,M.sidewalk,0,baseRoadY+.04,-13.1,false);
 addBox(group,110,.26,2.2,M.sidewalk,0,baseRoadY+.04,13.1,false);
 addBox(group,42,.03,.16,M.yellow,-36,baseRoadY+.065,0,false);
 addBox(group,42,.03,.16,M.yellow,36,baseRoadY+.065,0,false);

 for(let i=-5;i<=5;i++){
  addBox(group,1.1,.025,3.2,M.line,i*2.1,baseRoadY+.065,-14.5,false);
  addBox(group,1.1,.025,3.2,M.line,i*2.1,baseRoadY+.065,14.5,false);
  addBox(group,3.2,.025,1.1,M.line,-15.5,baseRoadY+.065,i*2.0,false);
  addBox(group,3.2,.025,1.1,M.line,15.5,baseRoadY+.065,i*2.0,false);
 }

 addBox(group,11,.06,.45,M.white,-6.2,baseRoadY+.065,17.2,false);
 addBox(group,11,.06,.45,M.white,6.2,baseRoadY+.065,-17.2,false);
 for(const [ax,az,dir] of [[-4.5,21.5,1],[-8.5,21.5,1],[4.5,-21.5,-1],[8.5,-21.5,-1]]){
  addBox(group,0.22,0.03,2.4,M.line,ax,baseRoadY+0.062,az,false);
  const headL=addBox(group,0.20,0.03,0.9,M.line,ax-0.28,baseRoadY+0.062,az-dir*0.95,false);
  headL.rotation.y=dir*0.65;
  const headR=addBox(group,0.20,0.03,0.9,M.line,ax+0.28,baseRoadY+0.062,az-dir*0.95,false);
  headR.rotation.y=-dir*0.65;
 }

 const sigRecord={group,worldMeters,redLights:[],amberLights:[],greenLights:[]};
 const corners=[
  [-14.2,-14.2,0],
  [14.2,-14.2,0],
  [-14.2,14.2,Math.PI],
  [14.2,14.2,Math.PI]
 ];
 const arch=ensureArchitectureAssets();
 for(const [cx,cz,rot] of corners){
  const pole=new THREE.Group();
  addCylinder(pole,0.14,6.2,M.black,0,3.1,0,true);
  const arm=new THREE.Mesh(cylGeo,M.black);
  arm.rotation.z=Math.PI*0.5;arm.scale.set(0.09,3.6,0.09);arm.position.set(cx<0?1.7:-1.7,6.0,0);pole.add(arm);

  const boxX=cx<0?2.6:-2.6;
  addSculptedExtrude(pole,arch,"sig_box",()=>makeChamferedRectShape(0.55,0.45,0.10),1.55,M.black,boxX,4.58,0,false,true);

  const redLight=new THREE.Mesh(sphereGeo,M.red);
  redLight.scale.set(.14,.14,.14);
  redLight.position.set(boxX,5.82,.25);
  const amberLight=new THREE.Mesh(sphereGeo,M.amber);
  amberLight.scale.set(.14,.14,.14);
  amberLight.position.set(boxX,5.35,.25);
  const greenLight=new THREE.Mesh(sphereGeo,M.signalGreen);
  greenLight.scale.set(.14,.14,.14);
  greenLight.position.set(boxX,4.88,.25);

  sigRecord.redLights.push(redLight);
  sigRecord.amberLights.push(amberLight);
  sigRecord.greenLights.push(greenLight);

  pole.add(redLight,amberLight,greenLight);
  pole.position.set(cx,baseRoadY,cz);
  pole.rotation.y=rot;
  group.add(pole);
 }
 trafficSignals.push(sigRecord);

 const cosA=Math.cos(roadAngle),sinA=Math.sin(roadAngle);
 for(let bi=0;bi<4;bi++){
  const [bx,bz,bh,bmat]=[[-28,-26,14,M.building1],[28,-26,16,M.building2],[-28,26,12,M.building3],[28,26,15,M.building1]][bi];
  const wx=roadX+bx*cosA+bz*sinA;
  const wz=worldZ-bx*sinA+bz*cosA;
  if(isClearOfRoadCorridor(wx,wz,9.5)){
   addSculptedExtrude(group,arch,`int_b_${bh}`,()=>makeChamferedRectShape(16,16,0.65),bh,bmat,bx,baseRoadY,bz,true,true);
   addSculptedExtrude(group,arch,"int_bcorn",()=>makeChamferedRectShape(16.5,16.5,0.70),0.32,M.sidewalk,bx,baseRoadY+bh,bz,false,true);
   addSculptedExtrude(group,arch,"int_bpara",()=>makeParapetRingShape(16.3,16.3,0.28),0.60,M.sidewalk,bx,baseRoadY+bh+0.32,bz,false,true);
   for(const fy of [3.5,7.0,10.5]){
    if(fy<bh-1.5){
     addSculptedExtrude(group,arch,"int_chaj",()=>makeChamferedRectShape(16.6,16.6,0.65),0.14,M.sidewalk,bx,baseRoadY+fy,bz,false,false);
    }
   }
   const tank=new THREE.Mesh(getCachedGaziTankGeo(arch),bi%2===0?M.policeBlue:M.black);
   tank.position.set(bx-2.8,baseRoadY+bh+0.32,bz-2.2);
   group.add(tank);
  }
 }

 group.position.set(roadX,0,worldZ-chunkCenter);
 group.rotation.y=roadAngle;
 parent.add(group);
}

/* =========================================================
   CONTINUOUS SMOOTH BUFFERGEOMETRY FLYOVER RAMP BUILDER
   ========================================================= */

function getHammerheadCapGeo(width, depth){
 if(!window._capGeoCache)window._capGeoCache={};
 const key=width.toFixed(2)+"_"+depth.toFixed(2);
 if(window._capGeoCache[key])return window._capGeoCache[key];
 const hw=width*0.5;
 const s=new THREE.Shape();
 s.moveTo(-1.15,-0.55);
 s.lineTo(1.15,-0.55);
 s.lineTo(hw,0.18);
 s.lineTo(hw,0.52);
 s.lineTo(-hw,0.52);
 s.lineTo(-hw,0.18);
 s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:depth,bevelEnabled:true,bevelThickness:0.06,bevelSize:0.05,bevelSegments:2});
 g.translate(0,0,-depth*0.5);
 protectedGeos.add(g);
 window._capGeoCache[key]=g;
 return g;
}

function createRealisticFlyoverPier(parent, x, baseY, z, deckH, deckWidth, angle, style, withAlpona, withUnderLamp){
 const isWide=(deckWidth>=12.0);
 const colR=isWide?0.74:(deckWidth>=9.5?0.82:0.56);
 const girderDepth=isWide?1.32:(deckWidth>=9.5?1.45:1.05);
 const capTopY=baseY+deckH-girderDepth-0.14;
 const colH=Math.max(1.2,capTopY-baseY-0.52);
 if(colH<0.8)return;

 const pierGrp=new THREE.Group();
 pierGrp.position.set(x,0,z);
 pierGrp.rotation.y=angle;

 // Octagonal Pile Cap / Plinth Footing
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(colR*1.38,colR*1.52,0.44,8),M.flyoverConcrete);
 plinth.position.y=baseY+0.22;
 plinth.castShadow=false;plinth.receiveShadow=true;
 pierGrp.add(plinth);

 // Chamfered Octagonal Pier Column
 const col=new THREE.Mesh(new THREE.CylinderGeometry(colR*1.04,colR*0.98,colH,8),M.flyoverPillar);
 col.position.y=baseY+0.44+colH*0.5;
 col.castShadow=(graphicsQuality==="ultra");col.receiveShadow=true;
 pierGrp.add(col);

 // Flared Column Capital transition
 const flare=new THREE.Mesh(new THREE.CylinderGeometry(colR*1.35,colR*1.04,0.65,8),M.flyoverPillar);
 flare.position.y=baseY+0.44+colH-0.25;
 pierGrp.add(flare);

 // Yellow-Black Reflective Safety Band at base
 const bandB=new THREE.Mesh(new THREE.CylinderGeometry(colR*1.03,colR*1.03,0.75,8),M.black);
 bandB.position.y=baseY+0.88;
 pierGrp.add(bandB);
 const bandY=new THREE.Mesh(new THREE.CylinderGeometry(colR*1.045,colR*1.045,0.26,8),M.amber);
 bandY.position.y=baseY+1.12;
 pierGrp.add(bandY);

 // Synced Chattogram Alpona Mural directly on the pier column
 if(withAlpona&&typeof getFlyoverAlponaMaterial==="function"&&colH>2.6&&graphicsQuality!=="low"){
  const wrap=new THREE.Mesh(new THREE.CylinderGeometry(colR*1.05,colR*1.05,Math.min(2.1,colH*0.42),12),getFlyoverAlponaMaterial());
  wrap.position.y=baseY+2.55;
  pierGrp.add(wrap);
 }

 // Sculpted Tapered Hammerhead Pier Cap (rotated perpendicular to road)
 const capW=isWide?deckWidth*0.76:(deckWidth>=9.5?deckWidth*0.74:deckWidth*0.72);
 const capMesh=new THREE.Mesh(getHammerheadCapGeo(capW,1.65),M.flyoverConcrete);
 capMesh.position.y=capTopY-0.52;
 capMesh.castShadow=false;capMesh.receiveShadow=true;
 pierGrp.add(capMesh);

 // Elastomeric Bearing Pads between Pier Cap and Box-Girder Soffit
 const bearOff=capW*0.28;
 for(const bx of [-bearOff,bearOff]){
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.46,0.16,8),M.black);
  pad.position.set(bx,capTopY+0.07,0);
  pierGrp.add(pad);
 }

 // Recessed Underpass LED Luminaire
 if(withUnderLamp){
  const housing=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.32,0.12,10),M.steel);
  housing.position.set(0,baseY+deckH-girderDepth-0.06,0);
  pierGrp.add(housing);
  const bulb=new THREE.Mesh(new THREE.CylinderGeometry(0.20,0.20,0.06,10),M.streetLampBulb);
  bulb.position.set(0,baseY+deckH-girderDepth-0.11,0);
  pierGrp.add(bulb);
  const underPool=new THREE.Mesh(streetPoolGeo,M.streetPool);
  underPool.rotation.x=-Math.PI/2;
  underPool.position.set(0,baseY+0.03,0);
  underPool.visible=streetLightFactor>0.02;
  pierGrp.add(underPool);
  streetLightPools.push(underPool);
 }

 parent.add(pierGrp);
}

function createCurvedLightPole(parent, x, y, z, angle, sideSign, poleH=5.4, reach=1.85){
 if(!window._poleGeoCache)window._poleGeoCache={};
 const key=`${poleH}_${reach}_${sideSign}`;
 let cg=window._poleGeoCache[key];
 if(!cg){
  const mastGeo=new THREE.CylinderGeometry(0.075,0.12,poleH*0.78,8);
  const curve=new THREE.CatmullRomCurve3([
   new THREE.Vector3(0,poleH*0.76,0),
   new THREE.Vector3(-sideSign*reach*0.25,poleH*0.95,0),
   new THREE.Vector3(-sideSign*reach*0.72,poleH*1.01,0),
   new THREE.Vector3(-sideSign*reach,poleH*0.97,0)
  ]);
  const armGeo=new THREE.TubeGeometry(curve,6,0.055,6,false);
  const headGeo=new THREE.CylinderGeometry(0.18,0.24,0.11,8);
  const lensGeo=new THREE.CylinderGeometry(0.14,0.16,0.05,8);
  protectedGeos.add(mastGeo);protectedGeos.add(armGeo);protectedGeos.add(headGeo);protectedGeos.add(lensGeo);
  cg=window._poleGeoCache[key]={mastGeo,armGeo,headGeo,lensGeo};
 }
 const pole=new THREE.Group();
 const mast=new THREE.Mesh(cg.mastGeo,M.steel);
 mast.position.y=poleH*0.39;
 pole.add(mast);

 const arm=new THREE.Mesh(cg.armGeo,M.steel);
 pole.add(arm);

 const head=new THREE.Mesh(cg.headGeo,M.steel);
 head.scale.set(1.6,1.0,0.85);
 head.position.set(-sideSign*reach,poleH*0.96,0);
 pole.add(head);

 const lens=new THREE.Mesh(cg.lensGeo,M.streetLampBulb);
 lens.scale.set(1.5,1.0,0.8);
 lens.position.set(-sideSign*reach,poleH*0.94,0);
 pole.add(lens);

 const fPool=new THREE.Mesh(streetPoolGeo,M.streetPool);
 fPool.rotation.x=-Math.PI/2;
 fPool.position.set(-sideSign*(reach+1.1),0.035,0);
 fPool.visible=streetLightFactor>0.02;
 pole.add(fPool);
 streetLightPools.push(fPool);

 pole.position.set(x,y,z);
 pole.rotation.y=angle;
 parent.add(pole);
 return pole;
}

function buildProfiledViaductRibbon(parent, samples, width, deckMat, opts={}){
 if(samples.length<2)return;
 const hw=width*0.5;
 const girderDepth=opts.girderDepth||1.32;
 const botHalfW=hw*(opts.botRatio||0.54);
 const wingThick=0.22;
 const njToe=hw-0.44;
 const njKnee=hw-0.30;
 const njTopIn=hw-0.20;
 const njH=0.92;
 const railY=njH+0.16;

 const deckPos=[],deckUv=[],deckIdx=[];
 const girderPos=[],girderIdx=[];
 const lWallPos=[],lWallIdx=[],rWallPos=[],rWallIdx=[];
 const lRailPos=[],lRailIdx=[],rRailPos=[],rRailIdx=[];
 const cLinePos=[],cLineIdx=[],eLinePos=[],eLineIdx=[];

 for(let i=0;i<samples.length;i++){
  const s=samples[i];
  const {cx,y,lz,rx,rz}=s;
  const vCoord=(s.v!==undefined)?s.v:i*1.2;

  // 1. Driving Deck Surface (single 0..1 U mapping so tire tracks align cleanly)
  deckPos.push(cx-rx*njToe,y,lz-rz*njToe, cx+rx*njToe,y,lz+rz*njToe);
  deckUv.push(0,vCoord, 1,vCoord);

  // 2. Trapezoidal Box-Girder + Cantilever Wings (8-point cross section)
  const wingUnderY=y-wingThick;
  const soffitY=y-girderDepth;
  const neckHalfW=hw*0.72;
  girderPos.push(
   cx-rx*hw,y,lz-rz*hw,
   cx-rx*hw,wingUnderY,lz-rz*hw,
   cx-rx*neckHalfW,wingUnderY-0.14,lz-rz*neckHalfW,
   cx-rx*botHalfW,soffitY,lz-rz*botHalfW,
   cx+rx*botHalfW,soffitY,lz+rz*botHalfW,
   cx+rx*neckHalfW,wingUnderY-0.14,lz+rz*neckHalfW,
   cx+rx*hw,wingUnderY,lz+rz*hw,
   cx+rx*hw,y,lz+rz*hw
  );

  // 3. New Jersey Concrete Crash Barriers (5-point profile each side)
  lWallPos.push(
   cx-rx*hw,y-0.02,lz-rz*hw,
   cx-rx*hw,y+njH,lz-rz*hw,
   cx-rx*njTopIn,y+njH,lz-rz*njTopIn,
   cx-rx*njKnee,y+0.28,lz-rz*njKnee,
   cx-rx*njToe,y,lz-rz*njToe
  );
  rWallPos.push(
   cx+rx*njToe,y,lz+rz*njToe,
   cx+rx*njKnee,y+0.28,lz+rz*njKnee,
   cx+rx*njTopIn,y+njH,lz+rz*njTopIn,
   cx+rx*hw,y+njH,lz+rz*hw,
   cx+rx*hw,y-0.02,lz+rz*hw
  );

  // 4. Galvanized Steel Top Tubular Crash Rail (ribbon strip)
  const railCenter=hw-0.10;
  lRailPos.push(
   cx-rx*(railCenter+0.05),y+railY,lz-rz*(railCenter+0.05),
   cx-rx*(railCenter-0.05),y+railY,lz-rz*(railCenter-0.05),
   cx-rx*(railCenter-0.05),y+railY+0.08,lz-rz*(railCenter-0.05),
   cx-rx*(railCenter+0.05),y+railY+0.08,lz-rz*(railCenter+0.05)
  );
  rRailPos.push(
   cx+rx*(railCenter-0.05),y+railY,lz+rz*(railCenter-0.05),
   cx+rx*(railCenter+0.05),y+railY,lz+rz*(railCenter+0.05),
   cx+rx*(railCenter+0.05),y+railY+0.08,lz+rz*(railCenter+0.05),
   cx+rx*(railCenter-0.05),y+railY+0.08,lz+rz*(railCenter-0.05)
  );

  // 5. Center Line (Double Yellow for 2-way flyover, Dashed White for 1-way loop) & Edge Lines (open at Y-mouth)
  const dy=y+0.028;
  const isOneWay=Boolean(opts.isOneWayRamp);
  cLinePos.push(
   cx-rx*0.22,dy,lz-rz*0.22, cx-rx*0.06,dy,lz-rz*0.06,
   cx+rx*0.06,dy,lz+rz*0.06, cx+rx*0.22,dy,lz+rz*0.22
  );
  const edgeOff=njToe-0.22;
  eLinePos.push(
   cx-rx*(edgeOff+0.11),dy,lz-rz*(edgeOff+0.11), cx-rx*(edgeOff-0.11),dy,lz-rz*(edgeOff-0.11),
   cx+rx*(edgeOff-0.11),dy,lz+rz*(edgeOff-0.11), cx+rx*(edgeOff+0.11),dy,lz+rz*(edgeOff+0.11)
  );

  if(i<samples.length-1){
   const b2=i*2;
   deckIdx.push(b2,b2+1,b2+2, b2+1,b2+3,b2+2);

   const b8=i*8;
   for(let k=0;k<7;k++){
    girderIdx.push(b8+k,b8+8+k,b8+k+1, b8+k+1,b8+8+k,b8+8+k+1);
   }

   const sNext=samples[i+1];
   const b5=i*5;
   if(!s.noLWall&&!sNext.noLWall){
    for(let k=0;k<4;k++)lWallIdx.push(b5+k,b5+k+1,b5+5+k, b5+k+1,b5+5+k+1,b5+5+k);
   }
   if(!s.noRWall&&!sNext.noRWall){
    for(let k=0;k<4;k++)rWallIdx.push(b5+k,b5+k+1,b5+5+k, b5+k+1,b5+5+k+1,b5+5+k);
   }

   const b4=i*4;
   if(!s.noLWall&&!sNext.noLWall){
    lRailIdx.push(
     b4+0,b4+1,b4+4, b4+1,b4+5,b4+4,
     b4+1,b4+2,b4+5, b4+2,b4+6,b4+5,
     b4+2,b4+3,b4+6, b4+3,b4+7,b4+6,
     b4+3,b4+0,b4+7, b4+0,b4+4,b4+7
    );
   }
   if(!s.noRWall&&!sNext.noRWall){
    rRailIdx.push(
     b4+0,b4+1,b4+4, b4+1,b4+5,b4+4,
     b4+1,b4+2,b4+5, b4+2,b4+6,b4+5,
     b4+2,b4+3,b4+6, b4+3,b4+7,b4+6,
     b4+3,b4+0,b4+7, b4+0,b4+4,b4+7
    );
   }
   if(!isOneWay){
    cLineIdx.push(b4+0,b4+1,b4+4, b4+1,b4+5,b4+4, b4+2,b4+3,b4+6, b4+3,b4+7,b4+6);
   }else{
    // 1-way ramp: crisp dashed white center lane divider (skip inside Y-bifurcation mouth)
    const dashPhase=((s.v||0)*9.0)%7.5;
    if(dashPhase<3.2&&!s.noLWall&&!s.noRWall){
     cLineIdx.push(b4+1,b4+2,b4+5, b4+2,b4+6,b4+5);
    }
   }
   if(!s.noLWall&&!sNext.noLWall){
    eLineIdx.push(b4+0,b4+1,b4+4, b4+1,b4+5,b4+4);
   }
   if(!s.noRWall&&!sNext.noRWall){
    eLineIdx.push(b4+2,b4+3,b4+6, b4+3,b4+7,b4+6);
   }
  }
 }

 const mk=(pos,idx,mat,uv,castS=false,recvS=false)=>{
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  if(uv)g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m=new THREE.Mesh(g,mat);
  m.castShadow=castS;m.receiveShadow=recvS;
  parent.add(m);
  return m;
 };

 const dMesh=mk(deckPos,deckIdx,deckMat,deckUv,false,true);
 dMesh.userData.roadSurfaceRole="flyover";
 mk(girderPos,girderIdx,M.flyoverPillar,null,false,true).userData.roadSurfaceRole="flyover_struct";
 mk(lWallPos,lWallIdx,M.flyoverConcrete,null,false,true).userData.roadSurfaceRole="flyover_struct";
 mk(rWallPos,rWallIdx,M.flyoverConcrete,null,false,true).userData.roadSurfaceRole="flyover_struct";
 mk(lRailPos,lRailIdx,M.steel,null,false,false).userData.roadSurfaceRole="flyover_struct";
 mk(rRailPos,rRailIdx,M.steel,null,false,false).userData.roadSurfaceRole="flyover_struct";
 if(cLineIdx.length>0)mk(cLinePos,cLineIdx,opts.isOneWayRamp?M.line:M.yellow).userData.roadSurfaceRole="flyover_marking";
 mk(eLinePos,eLineIdx,M.line).userData.roadSurfaceRole="flyover_marking";

 // Steel rail stanchion posts every ~3 samples
 const stanchionGeo=new THREE.CylinderGeometry(0.04,0.04,0.18,6);
 for(let i=0;i<samples.length;i+=3){
  const s=samples[i];
  const rc=hw-0.10;
  for(const side of [-1,1]){
   if((side===-1&&s.noLWall)||(side===1&&s.noRWall))continue;
   const st=new THREE.Mesh(stanchionGeo,M.steel);
   st.position.set(s.cx+s.rx*side*rc,s.y+njH+0.09,s.lz+s.rz*side*rc);
   parent.add(st);
  }
 }
}

function buildContinuousFlyoverStrip(startM,endM,chunkCenter,steps,deckMat){
 const group=new THREE.Group();
 const midM=(startM+endM)*0.5;
 const fz=getFlyoverZone(midM);
 const flyW=(fz&&fz.width)?fz.width:CONFIG.FLYOVER_WIDTH;
 const halfW=flyW*0.5;
 const samples=[];

 for(let i=0;i<=steps;i++){
  const m=THREE.MathUtils.lerp(startM,endM,i/steps);
  const worldZ=-m;
  const cx=getRoadCenterX(worldZ);
  const ang=getRoadTangentAngle(worldZ);
  const deckY=getBaseRoadY(m)+getFlyoverDeckY(m);
  let noLWall=false,noRWall=false;
  if(typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
   for(const lp of DRIVABLE_FLYOVER_LOOPS){
    const inFwd=(m>=lp.mStart-4&&m<=lp.mStart+62);
    const inRev=(lp.rejoinFlyover&&m>=lp.mEnd-62&&m<=lp.mEnd+4);
    if(inFwd||inRev){
     const l0=lp.latFn(inRev?1:0);
     if(l0<0)noLWall=true;
     else noRWall=true;
    }
   }
  }
  samples.push({
   cx,y:deckY,lz:worldZ-chunkCenter,
   rx:Math.cos(ang),rz:-Math.sin(ang),
   v:m*0.11,
   noLWall,noRWall
  });
 }

 buildProfiledViaductRibbon(group,samples,flyW,deckMat,{girderDepth:1.32,botRatio:0.54});

 // Discrete 2-lane crisp white dashed dividers on flyover
 const flyDashPos=[],flyDashIdx=[];
 for(let dm=startM;dm<endM-1.5;dm+=8){
  const m1=dm,m2=Math.min(endM,dm+3.5);
  const df1=getRoadFrame(m1),df2=getRoadFrame(m2);
  const dy1=df1.y+getFlyoverDeckY(m1)+0.028;
  const dy2=df2.y+getFlyoverDeckY(m2)+0.028;
  const lz1=df1.z-chunkCenter,lz2=df2.z-chunkCenter;
  for(const off of [-3.15,3.15]){
   const b=flyDashPos.length/3;
   flyDashPos.push(
    df1.cx+df1.rightX*(off-0.085),dy1,lz1+df1.rightZ*(off-0.085),
    df1.cx+df1.rightX*(off+0.085),dy1,lz1+df1.rightZ*(off+0.085),
    df2.cx+df2.rightX*(off-0.085),dy2,lz2+df2.rightZ*(off-0.085),
    df2.cx+df2.rightX*(off+0.085),dy2,lz2+df2.rightZ*(off+0.085)
   );
   flyDashIdx.push(b,b+1,b+2, b+1,b+3,b+2);
  }
 }
 if(flyDashPos.length>0){
  const fDashGeo=new THREE.BufferGeometry();
  fDashGeo.setAttribute("position",new THREE.Float32BufferAttribute(flyDashPos,3));
  fDashGeo.setIndex(flyDashIdx);
  fDashGeo.computeVertexNormals();
  const fDashMesh=new THREE.Mesh(fDashGeo,M.line);fDashMesh.userData.roadSurfaceRole="flyover_marking";group.add(fDashMesh);
 }

 // Reflective Cat's Eyes (octagonal studs, no BoxGeometry) every 12m
 const edgeStudOff=halfW-0.66;
 const dashStart=Math.ceil(startM/12)*12;
 const studGeo=new THREE.CylinderGeometry(0.08,0.10,0.045,6);
 for(let dm=dashStart;dm<endM-1;dm+=12){
  const df1=getRoadFrame(dm);
  const dy1=df1.y+getFlyoverDeckY(dm)+0.036;
  const lz1=df1.z-chunkCenter;
  const studC=new THREE.Mesh(studGeo,M.amber);
  studC.position.set(df1.cx,dy1,lz1);
  group.add(studC);
  for(const off of [-3.15,3.15,-edgeStudOff,edgeStudOff]){
   const stud=new THREE.Mesh(studGeo,M.headLampOn);
   stud.position.set(df1.cx+df1.rightX*off,dy1,lz1+df1.rightZ*off);
   group.add(stud);
  }
 }

 // Realistic 3D Piers, Hammerhead Caps, Bearings, Synced Alpona & Underpass LEDs
 for(let i=3;i<steps-2;i+=4){
  const m=THREE.MathUtils.lerp(startM,endM,i/steps);
  const worldZ=-m;
  const cx=getRoadCenterX(worldZ);
  const ang=getRoadTangentAngle(worldZ);
  const baseRoadY=getBaseRoadY(m);
  const relDeckY=getFlyoverDeckY(m);
  const localZ=worldZ-chunkCenter;
  if(relDeckY>2.6&&!isIntersectionAt(m)){
   const curFz=getFlyoverZone(m);
   const withAlpona=(i%8===3);
   createRealisticFlyoverPier(group,cx,baseRoadY,localZ,relDeckY,flyW,ang,curFz?curFz.style:"akhtaruzzaman",withAlpona,true);
  }
 }

 return group;
}


/* =========================================================
   CONTINUOUS BUFFERGEOMETRY ROAD & HILL-SHOULDER BUILDER
   ========================================================= */


const BIOME_GROUND_COLORS={
 patenga_coastal:[0.34,0.52,0.26],
 urban_bazaar:[0.74,0.72,0.68],
 historic_civic:[0.76,0.74,0.69],
 urban_academic:[0.75,0.74,0.70],
 urban_hill_pass:[0.70,0.68,0.63],
 urban_expressway:[0.78,0.76,0.72],
 civic_boulevard:[0.77,0.76,0.72],
 modern_cbd:[0.80,0.78,0.75],
 transit_interchange:[0.76,0.75,0.71],
 dense_urban:[0.73,0.71,0.67],
 terminal_junction:[0.74,0.72,0.68],
 industrial_suburban:[0.72,0.71,0.68],
 university_suburban:[0.42,0.60,0.34],
 rural_agricultural:[0.50,0.66,0.32],
 foothill_plantation:[0.40,0.60,0.28],
 hill_foothills:[0.36,0.52,0.24],
 mountain_cliff:[0.38,0.46,0.23],
 mountain_lake:[0.34,0.50,0.23],
 n1_highway:[0.48,0.62,0.34],
 river_agro_industrial:[0.48,0.58,0.34],
 tropical_wildlife_forest:[0.25,0.39,0.20],
 coastal_plain:[0.64,0.62,0.46],
 coastal_resort_cbd:[0.72,0.66,0.48],
 marine_coast:[0.82,0.74,0.54]
};

const ROAD_BIOME_TINTS={
 patenga_coastal:[0.64,0.66,0.69],
 urban_bazaar:[0.58,0.61,0.66],
 historic_civic:[0.60,0.63,0.68],
 urban_academic:[0.61,0.64,0.69],
 urban_hill_pass:[0.63,0.63,0.64],
 urban_expressway:[0.58,0.61,0.66],
 civic_boulevard:[0.58,0.61,0.66],
 modern_cbd:[0.56,0.59,0.65],
 transit_interchange:[0.58,0.61,0.66],
 dense_urban:[0.60,0.62,0.67],
 terminal_junction:[0.60,0.62,0.66],
 industrial_suburban:[0.65,0.65,0.68],
 university_suburban:[0.63,0.65,0.68],
 rural_agricultural:[0.70,0.69,0.66],
 foothill_plantation:[0.70,0.69,0.66],
 hill_foothills:[0.68,0.66,0.63],
 mountain_cliff:[0.70,0.67,0.63],
 mountain_lake:[0.66,0.66,0.65],
 n1_highway:[0.64,0.66,0.70],
 river_agro_industrial:[0.69,0.68,0.65],
 tropical_wildlife_forest:[0.58,0.60,0.57],
 coastal_plain:[0.70,0.70,0.67],
 coastal_resort_cbd:[0.66,0.69,0.72],
 marine_coast:[0.73,0.73,0.73]
};
const SHOULDER_BIOME_TINTS={
 patenga_coastal:[0.58,0.54,0.44],
 urban_bazaar:[0.72,0.70,0.66],
 historic_civic:[0.74,0.71,0.67],
 urban_academic:[0.73,0.72,0.68],
 urban_hill_pass:[0.68,0.64,0.58],
 urban_expressway:[0.76,0.75,0.72],
 civic_boulevard:[0.75,0.74,0.71],
 modern_cbd:[0.78,0.77,0.74],
 transit_interchange:[0.74,0.73,0.69],
 dense_urban:[0.71,0.69,0.65],
 terminal_junction:[0.72,0.70,0.66],
 industrial_suburban:[0.70,0.68,0.64],
 university_suburban:[0.48,0.49,0.38],
 rural_agricultural:[0.52,0.48,0.34],
 foothill_plantation:[0.50,0.45,0.33],
 hill_foothills:[0.56,0.41,0.29],
 mountain_cliff:[0.58,0.40,0.28],
 mountain_lake:[0.50,0.42,0.31],
 n1_highway:[0.50,0.48,0.40],
 river_agro_industrial:[0.52,0.47,0.36],
 tropical_wildlife_forest:[0.40,0.36,0.26],
 coastal_plain:[0.56,0.52,0.39],
 coastal_resort_cbd:[0.68,0.62,0.46],
 marine_coast:[0.76,0.70,0.52]
};
function getBlendedBiomeTableColor(table,meters){
 const tr=typeof getZoneTransitionAtDistance==="function"?getZoneTransitionAtDistance(meters):null;
 const curBiome=tr?.current?.profile?.biome||"urban_bazaar";
 const c0=table[curBiome]||table.urban_bazaar;
 if(!tr||!tr.inTransition||!tr.next)return c0;
 const c1=table[tr.next.biome]||c0;
 const w=tr.weight;
 return[c0[0]+(c1[0]-c0[0])*w,c0[1]+(c1[1]-c0[1])*w,c0[2]+(c1[2]-c0[2])*w];
}
function syncActiveChunkRoadMaterials(){
 const isWet=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const isHeavy=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 if(M.roadVertexWet){
  M.roadVertexWet.roughness=isWet?(isHeavy?0.13:0.19):0.35;
  M.roadVertexWet.envMapIntensity=isWet?(timeOfDay==="night"?0.78:1.28):0.9;
 }
 if(M.wetRoad){
  M.wetRoad.roughness=isWet?(isHeavy?0.13:0.19):0.35;
 }
 for(const grp of chunks.values()){
  grp.traverse(obj=>{
   if(!obj.isMesh)return;
   if(obj.userData.roadSurfaceRole==="main"){
    obj.material=isWet?M.roadVertexWet:M.roadVertexDry;
   }else if(obj.userData.roadSurfaceRole==="flyover"){
    obj.material=isWet?M.wetRoad:M.flyoverAsphalt;
   }else if(obj.userData.roadSurfaceRole==="intersection"||obj.userData.roadSurfaceRole==="branch"){
    obj.material=isWet?M.wetRoad:M.road;
   }else if(obj.userData.isMonsoonPuddle){
    obj.visible=isWet;
   }
  });
 }
}

const URBAN_METRO_CORE_ZONES=new Set(["newmarket","kotwali","chawkbazar","tigerpass","lalkhan","wasa","gec","2nogate","muradpur","bahaddarhat","oxygen"]);
function isUrbanMetroZoneAt(meters){
 if(meters<4000||meters>30200)return false;
 const z=typeof getZoneAtDistance==="function"?getZoneAtDistance(meters)?.location?.zone:null;
 return z?URBAN_METRO_CORE_ZONES.has(z):false;
}
function getApronBiomeTint(meters){
 const tr=typeof getZoneTransitionAtDistance==="function"?getZoneTransitionAtDistance(meters):null;
 const curBiome=tr?.current?.profile?.biome||"urban_bazaar";
 const c0=BIOME_GROUND_COLORS[curBiome]||BIOME_GROUND_COLORS.urban_bazaar;
 if(!tr||!tr.inTransition||!tr.next){
  return c0;
 }
 const c1=BIOME_GROUND_COLORS[tr.next.biome]||c0;
 const w=tr.weight;
 return[
  c0[0]+(c1[0]-c0[0])*w,
  c0[1]+(c1[1]-c0[1])*w,
  c0[2]+(c1[2]-c0[2])*w
 ];
}
function getPotholeAtDistance(meters){
 if(meters<80)return false;
 const prof=typeof getZoneEnvironment==="function"?getZoneEnvironment(meters):null;
 const risk=prof&&Number.isFinite(prof.potholeRisk)?prof.potholeRisk:0.12;
 if(risk<=0.06)return false;
 const spacing=THREE.MathUtils.lerp(360,115,THREE.MathUtils.clamp((risk-0.06)/0.24,0,1));
 return Math.abs((meters%spacing)-(spacing*0.5))<1.35;
}

function getDividerProfile(meters){
 const area=getArea(meters);
 if(!area||!area.divider)return{style:"none",halfW:0.42,height:0,hasGrill:false,hasMedianLamps:false,hasBlinkers:false,isNewMarket:area&&area.zone==="newmarket"};
 if(area.zone==="patenga"){
  return{style:"patenga_coastal",halfW:0.46,height:0.58,hasGrill:false,hasMedianLamps:false,hasBlinkers:false,isNewMarket:false};
 }
 if(area.zone==="coxsbazar"){
  return{style:"patenga_coastal",halfW:0.46,height:0.52,hasGrill:false,hasMedianLamps:true,hasBlinkers:false,isNewMarket:false};
 }
 if(area.zone==="wasa"||area.zone==="gec"||area.zone==="lalkhan"||area.zone==="chawkbazar"){
  return{style:"boulevard",halfW:0.56,height:0.42,hasGrill:true,hasMedianLamps:true,hasBlinkers:false,isNewMarket:false};
 }
 if(area.zone==="2nogate"||area.zone==="muradpur"||area.zone==="bahaddarhat"||area.zone==="kotwali"||area.zone==="tigerpass"){
  return{style:"jersey",halfW:0.44,height:0.62,hasGrill:true,hasMedianLamps:false,hasBlinkers:true,isNewMarket:false};
 }
 return{style:"highway",halfW:0.44,height:0.40,hasGrill:false,hasMedianLamps:false,hasBlinkers:true,isNewMarket:false};
}

function getDividerHalfWidth(meters){
 const p=getDividerProfile(meters);
 return p.style==="none"?0.42:(p.halfW+0.08);
}

const instGrillRailGeo=new THREE.CylinderGeometry(0.028,0.028,2.0,8);instGrillRailGeo.rotateX(Math.PI*0.5);
const instGrillPicketGeo=new THREE.CylinderGeometry(0.016,0.016,0.58,8);
const instGrillPostGeo=new THREE.CylinderGeometry(0.048,0.052,0.84,10);
const instMedianHedgeGeo=new THREE.DodecahedronGeometry(0.42,1);
const instMedianFlowerGeo=new THREE.DodecahedronGeometry(0.24,0);
const instMedianPalmTrunkGeo=new THREE.CylinderGeometry(0.08,0.13,1.0,6);
const instMedianPalmCrownGeo=new THREE.ConeGeometry(0.95,0.65,6);
protectedGeos.add(instGrillRailGeo);
protectedGeos.add(instGrillPicketGeo);
protectedGeos.add(instGrillPostGeo);
protectedGeos.add(instMedianHedgeGeo);
protectedGeos.add(instMedianFlowerGeo);
protectedGeos.add(instMedianPalmTrunkGeo);
protectedGeos.add(instMedianPalmCrownGeo);


/* =========================================================================
   PATENGA DEDICATED ULTRA-REALISTIC 3D COASTAL WORLD (ZERO-COPY, ZERO-BOX)
   100% Bespoke Textures, Materials, Trees, Bay of Bengal Sea, Golden Beach,
   Checkered Sidewalk, Maroon Railing, Dual-LED Poles & Sculpted V-Hull Ships
   ========================================================================= */
let _patengaAssets = null;
const _patengaSurfs = [];
const _patengaShips = [];
const _patengaGulls = [];
let _patengaTime = 0;
let _patengaOceanGain = null;
let _patengaOceanFilter = null;

function cleanupPatengaDynamicChunk(group){
 for(let i=_patengaSurfs.length-1;i>=0;i--){
  if(!_patengaSurfs[i].mesh||isDescendantOf(_patengaSurfs[i].mesh,group))_patengaSurfs.splice(i,1);
 }
 for(let i=_patengaShips.length-1;i>=0;i--){
  if(!_patengaShips[i].mesh||isDescendantOf(_patengaShips[i].mesh,group))_patengaShips.splice(i,1);
 }
 for(let i=_patengaGulls.length-1;i>=0;i--){
  if(!_patengaGulls[i].mesh||isDescendantOf(_patengaGulls[i].mesh,group))_patengaGulls.splice(i,1);
 }
}

function updatePatengaDynamicWorld(dt){
 const nowT=performance.now()*0.001;
 if(typeof _patengaAssets!=="undefined"&&_patengaAssets&&_patengaAssets.seaUniforms){
  _patengaAssets.seaUniforms.uSeaTime.value=nowT;
 }
 // 1. Tidal Surf Wave Wash (auto-prune unloaded chunk meshes)
 if(window._patengaSurfMeshes&&window._patengaSurfMeshes.length){
  for(let i=window._patengaSurfMeshes.length-1;i>=0;i--){
   const sw=window._patengaSurfMeshes[i];
   if(!sw||!sw.parent){window._patengaSurfMeshes.splice(i,1);continue;}
   const phase=nowT*1.35+(sw.userData.phase||0);
   sw.position.x=(sw.userData.baseX||0)+Math.sin(phase)*2.1;
   sw.material.opacity=0.46+Math.sin(phase)*0.24;
  }
 }
 // 2. Gentle Ship & Channel Buoy Bobbing
 if(window._patengaShipMeshes&&window._patengaShipMeshes.length){
  for(let i=window._patengaShipMeshes.length-1;i>=0;i--){
   const sh=window._patengaShipMeshes[i];
   if(!sh||!sh.parent){window._patengaShipMeshes.splice(i,1);continue;}
   const ph=nowT*0.7+(sh.userData.bobPhase||0);
   sh.position.y=(sh.userData.baseY||0)+Math.sin(ph)*0.32;
   sh.rotation.z=Math.sin(ph*0.8)*0.024;
   sh.rotation.x=Math.cos(ph*0.6)*0.015;
  }
 }
 // 3. Gliding Coastal Seagulls
 if(window._patengaSeagulls&&window._patengaSeagulls.length){
  for(let i=window._patengaSeagulls.length-1;i>=0;i--){
   const g=window._patengaSeagulls[i];
   if(!g||!g.parent){window._patengaSeagulls.splice(i,1);continue;}
   const ph=nowT*1.1+(g.userData.phase||0);
   g.position.x=(g.userData.baseX||0)+Math.sin(ph*0.55)*14;
   g.position.y=(g.userData.baseY||18)+Math.sin(ph*1.4)*1.4;
   g.rotation.z=Math.sin(ph*2.6)*0.22;
  }
 }
 // 3B. Animated Low-Flying Landing Airliners (Shah Amanat Airport Approach)
 if(window._patengaAirliners&&window._patengaAirliners.length){
  for(let i=window._patengaAirliners.length-1;i>=0;i--){
   const pl=window._patengaAirliners[i];
   if(!pl||!pl.parent){window._patengaAirliners.splice(i,1);continue;}
   const u=((nowT*0.038+(pl.userData.phase||0))%1.0);
   const span=(u-0.5)*460;
   const bank=Math.sin(nowT*0.65+(pl.userData.phase||0)*4.0)*0.04;
   pl.position.set((pl.userData.baseX||140)-span*0.42,(pl.userData.baseY||64)-u*36,(pl.userData.baseZ||0)+span*0.85);
   pl.rotation.set(0.055,pl.userData.yaw||-2.65,bank);
   if(pl.userData.lndGlow)pl.userData.lndGlow.material.opacity=0.65+0.35*Math.sin(nowT*6.0);
  }
 }
 // 3C. Lighthouse Rotating Beam & Strolling Promenade Pedestrians
 if(window._patengaBeams&&window._patengaBeams.length){
  for(let i=window._patengaBeams.length-1;i>=0;i--){
   const bm=window._patengaBeams[i];
   if(!bm||!bm.parent){window._patengaBeams.splice(i,1);continue;}
   bm.rotation.y=(nowT*0.95)%(Math.PI*2);
  }
 }
 if(window._patengaWalkers&&window._patengaWalkers.length){
  for(let i=window._patengaWalkers.length-1;i>=0;i--){
   const wk=window._patengaWalkers[i];
   if(!wk||!wk.parent){window._patengaWalkers.splice(i,1);continue;}
   const ph=nowT*3.2+(wk.userData.phase||0);
   if(wk.userData.legL)wk.userData.legL.rotation.x=Math.sin(ph)*0.28;
   if(wk.userData.legR)wk.userData.legR.rotation.x=-Math.sin(ph)*0.28;
   if(wk.userData.armL)wk.userData.armL.rotation.x=-Math.sin(ph)*0.22;
   if(wk.userData.armR)wk.userData.armR.rotation.x=Math.sin(ph)*0.22;
  }
 }
 // 4. Spatial Ocean Surf & Coastal Breeze Audio (Web Audio API)
 const actx=(typeof audioContext!=="undefined"&&audioContext)?audioContext:null;
 if(actx&&actx.state==="running"&&typeof distance!=="undefined"){
  if(!_patengaOceanGain){
   try{
    const bufSize=actx.sampleRate*2;
    const buf=actx.createBuffer(1,bufSize,actx.sampleRate);
    const data=buf.getChannelData(0);
    let b0=0,b1=0,b2=0;
    for(let i=0;i<bufSize;i++){
     const w=Math.random()*2-1;
     b0=0.99765*b0+w*0.099046;
     b1=0.96300*b1+w*0.2965164;
     b2=0.57000*b2+w*1.0526913;
     data[i]=(b0+b1+b2+w*0.1848)*0.06;
    }
    const srcNode=actx.createBufferSource();
    srcNode.buffer=buf;
    srcNode.loop=true;
    _patengaOceanFilter=actx.createBiquadFilter();
    _patengaOceanFilter.type="lowpass";
    _patengaOceanFilter.frequency.value=340;
    _patengaOceanGain=actx.createGain();
    _patengaOceanGain.gain.value=0;
    srcNode.connect(_patengaOceanFilter);
    _patengaOceanFilter.connect(_patengaOceanGain);
    _patengaOceanGain.connect(actx.destination);
    srcNode.start();
   }catch(e){}
  }
  if(_patengaOceanGain&&_patengaOceanFilter){
   const inPatenga=distance<4050?THREE.MathUtils.clamp(1-(distance-3600)/450,0,1):0;
   const waveSwell=0.55+0.45*Math.sin(_patengaTime*0.95);
   const targetVol=inPatenga*0.055*waveSwell;
   _patengaOceanGain.gain.setTargetAtTime(targetVol,actx.currentTime,0.12);
   _patengaOceanFilter.frequency.setTargetAtTime(240+waveSwell*280,actx.currentTime,0.12);
  }
 }
}

function buildPatengaTetrapodGeometry(){
 // Authentic 4-legged beveled concrete coastal Tetrapod with hub + rounded tip caps
 const legLen=1.22,rTop=0.21,rBot=0.36;
 const dirs=[
  new THREE.Vector3(0,1,0),
  new THREE.Vector3(0.9428,-0.3333,0),
  new THREE.Vector3(-0.4714,-0.3333,0.8165),
  new THREE.Vector3(-0.4714,-0.3333,-0.8165)
 ];
 const pos=[],norm=[],idx=[];
 const up=new THREE.Vector3(0,1,0);
 let vOff=0;
 const pushPart=(geom)=>{
  const p=geom.attributes.position,n=geom.attributes.normal,ix=geom.index;
  for(let i=0;i<p.count;i++){
   pos.push(p.getX(i),p.getY(i),p.getZ(i));
   norm.push(n.getX(i),n.getY(i),n.getZ(i));
  }
  if(ix){for(let i=0;i<ix.count;i++)idx.push(ix.getX(i)+vOff);}
  else{for(let i=0;i<p.count;i++)idx.push(vOff+i);}
  vOff+=p.count;
  geom.dispose();
 };
 pushPart(new THREE.IcosahedronGeometry(0.36,1));
 for(const d of dirs){
  const cyl=new THREE.CylinderGeometry(rTop,rBot,legLen,10);
  cyl.translate(0,legLen*0.44,0);
  const cap=new THREE.SphereGeometry(rTop*0.96,8,6);
  cap.translate(0,legLen*0.94,0);
  const q=new THREE.Quaternion().setFromUnitVectors(up,d.clone().normalize());
  cyl.applyQuaternion(q);
  cap.applyQuaternion(q);
  pushPart(cyl);
  pushPart(cap);
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute("normal",new THREE.Float32BufferAttribute(norm,3));
 g.setIndex(idx);
 g.computeVertexNormals();
 return g;
}

function buildPatengaCoastalRockGeo(seedVal,rx=1.0,ry=0.68,rz=0.92){
 const g=new THREE.IcosahedronGeometry(1.0,2);
 const p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const vx=p.getX(i),vy=p.getY(i),vz=p.getZ(i);
  const n1=Math.sin(vx*2.7+seedVal)*Math.cos(vz*2.3-seedVal*0.7);
  const n2=Math.sin(vy*4.1+vx*3.3+seedVal*1.9)*0.14;
  const disp=0.78+0.24*n1+n2;
  const flatBot=vy<-0.25?0.68:1.0;
  p.setXYZ(i,vx*rx*disp,vy*ry*disp*flatBot,vz*rz*disp);
 }
 g.computeVertexNormals();
 return g;
}

function createPatengaRealisticHuman(pa,seed,pose="walk"){
 const grp=new THREE.Group();
 const shirtMat=pa.touristShirtMats[Math.abs(Math.floor(seed))%pa.touristShirtMats.length];
 const pantMat=pa.humanPantMats[Math.abs(Math.floor(seed*3))%pa.humanPantMats.length];
 const hairMat=pa.humanHairMats[Math.abs(Math.floor(seed*5))%pa.humanHairMats.length];
 const skinMat=pa.touristHeadMat;

 // Shoes + Legs (hip -> knee -> ankle)
 const stride=(pose==="walk")?0.26:(pose==="sit"?0.0:0.05);
 const legLX=-0.10,legRX=0.10;
 for(const [lx,dir] of [[legLX,1],[legRX,-1]]){
  const leg=new THREE.Group();
  const thigh=new THREE.Mesh(pa.humanThighGeo,pantMat);
  thigh.position.y=-0.20;
  leg.add(thigh);
  const calf=new THREE.Mesh(pa.humanCalfGeo,pantMat);
  calf.position.set(0,-0.56,pose==="sit"?0.18:0);
  if(pose==="sit")calf.rotation.x=-Math.PI*0.42;
  leg.add(calf);
  const shoe=new THREE.Mesh(pa.humanShoeGeo,pa.poleMat);
  shoe.position.set(0,pose==="sit"?-0.70:-0.78,pose==="sit"?0.36:0.05);
  leg.add(shoe);
  leg.position.set(lx,0.82,0);
  if(pose==="sit")leg.rotation.x=-Math.PI*0.48;
  else leg.rotation.x=stride*dir;
  if(pose==="walk"){if(dir===1)grp.userData.legL=leg;else grp.userData.legR=leg;}
  grp.add(leg);
 }

 // Sculpted Pelvis & Torso
 const pelvis=new THREE.Mesh(pa.humanPelvisGeo,pantMat);
 pelvis.position.y=0.84;
 grp.add(pelvis);

 const torso=new THREE.Mesh(pa.humanTorsoGeo,shirtMat);
 torso.position.y=1.14;
 torso.castShadow=true;
 grp.add(torso);

 // Shoulders & Arms
 for(const [ax,side] of [[-0.22,-1],[0.22,1]]){
  const arm=new THREE.Group();
  const uArm=new THREE.Mesh(pa.humanArmGeo,shirtMat);
  uArm.position.y=-0.16;
  arm.add(uArm);
  const fArm=new THREE.Mesh(pa.humanForearmGeo,skinMat);
  fArm.position.y=-0.38;
  arm.add(fArm);
  arm.position.set(ax,1.36,0);
  if(pose==="lean"){
   arm.rotation.x=-0.65;
   arm.rotation.z=side*0.10;
  }else if(pose==="walk"){
   arm.rotation.x=stride*side*0.85;
   arm.rotation.z=side*0.08;
   if(side===-1)grp.userData.armL=arm;else grp.userData.armR=arm;
  }else{
   arm.rotation.z=side*0.12;
  }
  grp.add(arm);
 }

 // Neck, Head & Hair/Cap
 const neck=new THREE.Mesh(pa.humanNeckGeo,skinMat);
 neck.position.y=1.46;
 grp.add(neck);

 const head=new THREE.Mesh(pa.humanHeadGeo,skinMat);
 head.position.y=1.59;
 head.scale.set(0.92,1.06,0.98);
 head.castShadow=true;
 grp.add(head);

 const hair=new THREE.Mesh(pa.humanHairGeo,hairMat);
 hair.position.set(0,1.63,-0.01);
 grp.add(hair);

 const sc=0.94+seeded(seed*19)*0.12;
 grp.scale.set(sc,sc,sc);
 return grp;
}

function ensurePatengaAssets(){
 if(_patengaAssets)return _patengaAssets;

 // 1. Crisp 8x8 Square Checkered Terracotta & Charcoal Paver Texture (Photo 1)
 const pCan=document.createElement("canvas");
 pCan.width=512;pCan.height=512;
 const pCtx=pCan.getContext("2d");
 const bCan=document.createElement("canvas");
 bCan.width=512;bCan.height=512;
 const bCtx=bCan.getContext("2d");

 const N=8,step=512/N;
 pCtx.fillStyle="#24272c";pCtx.fillRect(0,0,512,512);
 bCtx.fillStyle="#181818";bCtx.fillRect(0,0,512,512);
 for(let r=0;r<N;r++){
  for(let c=0;c<N;c++){
   const isTerra=((r+c)%2===0);
   const h1=Math.sin(r*17.3+c*31.7)*0.5+0.5;
   const h2=Math.cos(r*29.1-c*13.4)*0.5+0.5;
   if(isTerra){
    const rr=Math.round(196+h1*22);
    const gg=Math.round(96+h2*16);
    const bb=Math.round(66+h1*12);
    pCtx.fillStyle=`rgb(${rr},${gg},${bb})`;
   }else{
    const vv=Math.round(52+h1*16);
    pCtx.fillStyle=`rgb(${vv},${vv+4},${vv+9})`;
   }
   const pad=2.5;
   pCtx.fillRect(c*step+pad,r*step+pad,step-pad*2,step-pad*2);
   const bv=Math.round(195+h2*40);
   bCtx.fillStyle=`rgb(${bv},${bv},${bv})`;
   bCtx.fillRect(c*step+pad,r*step+pad,step-pad*2,step-pad*2);
  }
 }
 for(let i=0;i<2600;i++){
  const gx=(Math.sin(i*12.9898)*43758.5453%1+1)%1*512;
  const gy=(Math.sin(i*78.233)*29183.123%1+1)%1*512;
  pCtx.fillStyle=(i%2===0)?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.055)";
  pCtx.fillRect(gx,gy,2,2);
 }
 const paverTex=new THREE.CanvasTexture(pCan);
 paverTex.wrapS=paverTex.wrapT=THREE.RepeatWrapping;
 paverTex.colorSpace=THREE.SRGBColorSpace;
 paverTex.anisotropy=16;

 const paverBump=new THREE.CanvasTexture(bCan);
 paverBump.wrapS=paverBump.wrapT=THREE.RepeatWrapping;

 // 2. Dedicated Patenga Golden-Beige Wet-to-Dry Coastal Sand Texture
 const sCan=document.createElement("canvas");
 sCan.width=256;sCan.height=256;
 const sCtx=sCan.getContext("2d");
 const sg=sCtx.createLinearGradient(0,0,256,0);
 sg.addColorStop(0,"#9e8b6a");
 sg.addColorStop(0.35,"#bfa982");
 sg.addColorStop(1,"#d6c39c");
 sCtx.fillStyle=sg;sCtx.fillRect(0,0,256,256);
 for(let i=0;i<4200;i++){
  const sx=(Math.sin(i*31.7)*81723.1%1+1)%1*256;
  const sy=(Math.cos(i*17.3)*49123.7%1+1)%1*256;
  sCtx.fillStyle=(i%3===0)?"rgba(245,232,205,0.14)":"rgba(115,96,68,0.11)";
  sCtx.fillRect(sx,sy,2,2);
 }
 const sandTex=new THREE.CanvasTexture(sCan);
 sandTex.wrapS=THREE.ClampToEdgeWrapping;
 sandTex.wrapT=THREE.RepeatWrapping;
 sandTex.colorSpace=THREE.SRGBColorSpace;

 const srCan=document.createElement("canvas");srCan.width=128;srCan.height=64;
 const srCtx=srCan.getContext("2d");
 const srg=srCtx.createLinearGradient(0,0,128,0);
 srg.addColorStop(0.0,"rgb(62,62,62)");
 srg.addColorStop(0.28,"rgb(115,115,115)");
 srg.addColorStop(0.55,"rgb(235,235,235)");
 srg.addColorStop(1.0,"rgb(245,245,245)");
 srCtx.fillStyle=srg;srCtx.fillRect(0,0,128,64);
 const sandRoughTex=new THREE.CanvasTexture(srCan);
 sandRoughTex.wrapS=THREE.ClampToEdgeWrapping;sandRoughTex.wrapT=THREE.RepeatWrapping;

 // 3. Dedicated Bay of Bengal Sea Normal Map (Light Blue Day, Deep Navy Night)
 const wCan=document.createElement("canvas");
 wCan.width=256;wCan.height=256;
 const wCtx=wCan.getContext("2d");
 wCtx.fillStyle="rgb(128,128,255)";wCtx.fillRect(0,0,256,256);
 for(let y=0;y<256;y+=2){
  for(let x=0;x<256;x+=2){
   const nx=128+Math.round(Math.sin(x*0.15+y*0.08)*18+Math.cos(x*0.28-y*0.18)*12);
   const ny=128+Math.round(Math.cos(y*0.19+x*0.09)*18+Math.sin(y*0.33)*10);
   wCtx.fillStyle=`rgb(${nx},${ny},245)`;
   wCtx.fillRect(x,y,2,2);
  }
 }
 const seaNormalTex=new THREE.CanvasTexture(wCan);
 seaNormalTex.wrapS=seaNormalTex.wrapT=THREE.RepeatWrapping;
 seaNormalTex.repeat.set(22,22);

 // 4. Dedicated Weathered Concrete Texture
 const cCan=document.createElement("canvas");
 cCan.width=512;cCan.height=256;
 const cCtx=cCan.getContext("2d");
 cCtx.fillStyle="#82868a";cCtx.fillRect(0,0,512,256);
 for(let x=0;x<512;x+=64){
  cCtx.fillStyle="rgba(35,38,42,0.42)";cCtx.fillRect(x,0,3,256);
  cCtx.fillStyle="rgba(220,224,228,0.15)";cCtx.fillRect(x+3,0,2,256);
 }
 for(let i=0;i<2200;i++){
  const gx=(Math.sin(i*41.23)*91823.1%1+1)%1*512;
  const gy=(Math.sin(i*19.87)*47123.7%1+1)%1*256;
  cCtx.fillStyle=(i%3===0)?"rgba(255,255,255,0.06)":"rgba(20,22,25,0.07)";
  cCtx.fillRect(gx,gy,2,2);
 }
 const tideGrad=cCtx.createLinearGradient(0,165,0,256);
 tideGrad.addColorStop(0,"rgba(28,36,28,0)");
 tideGrad.addColorStop(1,"rgba(24,32,24,0.42)");
 cCtx.fillStyle=tideGrad;cCtx.fillRect(0,165,512,91);
 const concreteTex=new THREE.CanvasTexture(cCan);
 concreteTex.wrapS=concreteTex.wrapT=THREE.RepeatWrapping;
 concreteTex.colorSpace=THREE.SRGBColorSpace;

 // 5. Warm Streetlight Pool Texture
 const gCan=document.createElement("canvas");
 gCan.width=128;gCan.height=128;
 const gCtx=gCan.getContext("2d");
 const gg=gCtx.createRadialGradient(64,64,2,64,64,62);
 gg.addColorStop(0,"rgba(255,220,165,0.85)");
 gg.addColorStop(0.45,"rgba(255,195,125,0.38)");
 gg.addColorStop(1,"rgba(255,180,100,0.0)");
 gCtx.fillStyle=gg;gCtx.fillRect(0,0,128,128);
 const poolTex=new THREE.CanvasTexture(gCan);
 poolTex.colorSpace=THREE.SRGBColorSpace;

 // 6. Bengali Patenga Highway Gantry Board Texture (Ultra-Sharp 2048x512)
 const sbCan=document.createElement("canvas");
 sbCan.width=2048;sbCan.height=512;
 const sbCtx=sbCan.getContext("2d");
 drawPatengaSignCanvas(sbCtx,2048,512,[
  {text:"পতেঙ্গা সমুদ্র সৈকত • স্বাগতম",yFrac:0.32,size:92,color:PATENGA_SIGN_THEME.header,weight:"900"},
  {text:"PATENGA SEA BEACH  |  NEW MARKET 4 KM  •  MAX 70 KM/H",yFrac:0.59,size:58,color:PATENGA_SIGN_THEME.primary,weight:"800",family:"Arial,sans-serif"},
  {text:"চট্টগ্রাম উপকূলীয় মহাসড়ক • বঙ্গোপসাগর",yFrac:0.81,size:46,color:PATENGA_SIGN_THEME.sub,weight:"700"}
 ]);
 const signTex=new THREE.CanvasTexture(sbCan);
 signTex.colorSpace=THREE.SRGBColorSpace;
 signTex.minFilter=THREE.LinearMipmapLinearFilter;
 signTex.magFilter=THREE.LinearFilter;
 signTex.generateMipmaps=true;
 signTex.anisotropy=getMaxAniso();
 signTex.needsUpdate=true;

 // 7. Dedicated Materials
 const paverMat=new THREE.MeshStandardMaterial({map:paverTex,bumpMap:paverBump,bumpScale:0.048,roughness:0.72,metalness:0.04});
 const sandMat=new THREE.MeshStandardMaterial({map:sandTex,roughnessMap:sandRoughTex,roughness:0.92,metalness:0.02});
 const seaUniforms={uSeaTime:{value:0}};
 const seaMat=new THREE.MeshPhysicalMaterial({
  color:timeOfDay==="night"?0x05101d:(timeOfDay==="evening"?0x3b678a:0x5ca4d4),
  roughness:timeOfDay==="night"?0.11:0.13,
  metalness:0.08,
  clearcoat:0.86,
  clearcoatRoughness:0.10,
  normalMap:seaNormalTex,
  normalScale:new THREE.Vector2(0.48,0.48),
  envMapIntensity:1.35
 });
 seaMat.onBeforeCompile=(shader)=>{
  shader.uniforms.uSeaTime=seaUniforms.uSeaTime;
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nvarying vec3 vPatengaWorldPos;')
   .replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvPatengaWorldPos=(modelMatrix*vec4(transformed,1.0)).xyz;');
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nuniform float uSeaTime;\nvarying vec3 vPatengaWorldPos;')
   .replace('#include <color_fragment>','#include <color_fragment>\n'
    +'float shoreDist=clamp(abs(vPatengaWorldPos.x+34.0)/110.0,0.0,1.0);\n'
    +'vec3 shallowCol=vec3(0.46,0.78,0.88);\n'
    +'diffuseColor.rgb=mix(shallowCol,diffuseColor.rgb,smoothstep(0.0,0.55,shoreDist));\n'
    +'float w1=sin(vPatengaWorldPos.x*0.32+uSeaTime*1.8+sin(vPatengaWorldPos.z*0.09)*1.5);\n'
    +'float w2=sin(vPatengaWorldPos.x*0.65-uSeaTime*2.3+vPatengaWorldPos.z*0.18);\n'
    +'float crest=smoothstep(0.68,0.96,w1*0.6+w2*0.4)*(1.0-smoothstep(0.08,0.48,shoreDist));\n'
    +'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.95,0.98,1.0),crest*0.58);\n'
    +'float glint=pow(max(0.0,sin(vPatengaWorldPos.x*0.9+vPatengaWorldPos.z*0.35+uSeaTime*2.8)),12.0);\n'
    +'diffuseColor.rgb+=vec3(0.28,0.34,0.40)*glint*(0.35+0.65*shoreDist);');
 };
 const patengaSmoothDivTex=(()=>{
  const c=document.createElement("canvas");c.width=512;c.height=128;
  const ctx=c.getContext("2d");
  const wg=ctx.createLinearGradient(0,0,0,128);
  wg.addColorStop(0,"#f2f3f5");
  wg.addColorStop(0.18,"#e8eaee");
  wg.addColorStop(0.82,"#d4d7dc");
  wg.addColorStop(1,"#9da2aa");
  ctx.fillStyle=wg;ctx.fillRect(0,0,256,128);
  const bg=ctx.createLinearGradient(0,0,0,128);
  bg.addColorStop(0,"#2a2e35");
  bg.addColorStop(0.22,"#21252b");
  bg.addColorStop(0.85,"#171a1f");
  bg.addColorStop(1,"#101216");
  ctx.fillStyle=bg;ctx.fillRect(256,0,256,128);
  for(let i=0;i<2400;i++){
   const gx=(Math.sin(i*19.37)*71823.1%1+1)%1*512;
   const gy=(Math.cos(i*43.11)*39127.7%1+1)%1*128;
   ctx.fillStyle=(i%2===0)?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.065)";
   ctx.fillRect(gx,gy,2,2);
  }
  ctx.fillStyle="rgba(255,255,255,0.14)";ctx.fillRect(0,0,512,3);
  ctx.fillStyle="rgba(8,10,12,0.55)";ctx.fillRect(0,0,3,128);ctx.fillRect(254,0,4,128);
  ctx.fillStyle="rgba(255,255,255,0.12)";ctx.fillRect(3,0,2,128);ctx.fillRect(258,0,2,128);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.anisotropy=getMaxAniso();return t;
 })();
 const patengaDivTopTex=(()=>{
  const c=document.createElement("canvas");c.width=128;c.height=512;
  const ctx=c.getContext("2d");
  // flipY=true: v in [0,0.5) maps to y in [256,512) (white), v in [0.5,1.0) maps to y in [0,256) (charcoal)
  const wg=ctx.createLinearGradient(0,0,128,0);
  wg.addColorStop(0,"#d8dce1");
  wg.addColorStop(0.16,"#eef0f3");
  wg.addColorStop(0.84,"#eef0f3");
  wg.addColorStop(1,"#d8dce1");
  ctx.fillStyle=wg;ctx.fillRect(0,256,128,256);
  const bg=ctx.createLinearGradient(0,0,128,0);
  bg.addColorStop(0,"#191c22");
  bg.addColorStop(0.16,"#252930");
  bg.addColorStop(0.84,"#252930");
  bg.addColorStop(1,"#191c22");
  ctx.fillStyle=bg;ctx.fillRect(0,0,128,256);
  for(let i=0;i<2400;i++){
   const gx=(Math.sin(i*23.71)*61823.3%1+1)%1*128;
   const gy=(Math.cos(i*37.19)*49127.9%1+1)%1*512;
   ctx.fillStyle=(i%2===0)?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.06)";
   ctx.fillRect(gx,gy,2,2);
  }
  ctx.fillStyle="rgba(8,10,12,0.52)";ctx.fillRect(0,0,128,3);ctx.fillRect(0,254,128,4);
  ctx.fillStyle="rgba(255,255,255,0.12)";ctx.fillRect(0,3,128,2);ctx.fillRect(0,258,128,2);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.ClampToEdgeWrapping;t.wrapT=THREE.RepeatWrapping;t.anisotropy=getMaxAniso();return t;
 })();
 const dividerSideMat=new THREE.MeshStandardMaterial({map:patengaSmoothDivTex,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.36,0.36),roughness:0.78,metalness:0.03});
 const dividerTopMat=new THREE.MeshStandardMaterial({map:patengaDivTopTex,normalMap:concreteNormalTex,normalScale:new THREE.Vector2(0.36,0.36),roughness:0.74,metalness:0.03});
 const seaWallMat=new THREE.MeshStandardMaterial({map:concreteTex,roughness:0.88,metalness:0.04});
 const tetrapodMat=new THREE.MeshStandardMaterial({color:0x8e9296,roughness:0.92,metalness:0.04});
 const railingMat=new THREE.MeshStandardMaterial({color:0x7e2a23,roughness:0.42,metalness:0.56});
 const poleMat=new THREE.MeshStandardMaterial({color:0x14171c,roughness:0.34,metalness:0.72});
 const lampTopMat=new THREE.MeshStandardMaterial({color:0xfff6e5,emissive:0xffecd2,emissiveIntensity:streetLightFactor*4.2,roughness:0.25});
 const lampArmMat=new THREE.MeshStandardMaterial({color:0xfff0d4,emissive:0xffd89e,emissiveIntensity:streetLightFactor*3.8,roughness:0.22});
 const poolMat=new THREE.MeshBasicMaterial({map:poolTex,transparent:true,opacity:streetLightFactor*0.62,depthWrite:false,blending:THREE.AdditiveBlending});
 const surfFoamTex=(()=>{
  const c=document.createElement("canvas");c.width=256;c.height=256;
  const ctx=c.getContext("2d");
  const g=ctx.createLinearGradient(0,0,256,0);
  g.addColorStop(0,"rgba(255,255,255,0.0)");
  g.addColorStop(0.28,"rgba(235,246,252,0.72)");
  g.addColorStop(0.55,"rgba(255,255,255,0.95)");
  g.addColorStop(0.85,"rgba(240,250,255,0.68)");
  g.addColorStop(1,"rgba(255,255,255,0.0)");
  ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
  for(let i=0;i<900;i++){
   const fx=(Math.sin(i*17.3)*81723.1%1+1)%1*256;
   const fy=(Math.cos(i*29.1)*49123.7%1+1)%1*256;
   const fr=2+(Math.sin(i*7.7)*0.5+0.5)*7;
   ctx.fillStyle=(i%3===0)?"rgba(255,255,255,0.45)":"rgba(150,210,230,0.22)";
   ctx.beginPath();ctx.arc(fx,fy,fr,0,Math.PI*2);ctx.fill();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.ClampToEdgeWrapping;t.wrapT=THREE.RepeatWrapping;return t;
 })();
 const surfMat=new THREE.MeshStandardMaterial({map:surfFoamTex,color:0xf7fbff,roughness:0.42,metalness:0.02,transparent:true,opacity:0.84,depthWrite:false});
 const patengaBarkTex=(()=>{
  const c=document.createElement("canvas");c.width=256;c.height=256;
  const ctx=c.getContext("2d");
  ctx.fillStyle="#4c3d2e";ctx.fillRect(0,0,256,256);
  for(let x=0;x<256;x+=4){
   const n=(Math.sin(x*0.73)*0.5+0.5);
   ctx.fillStyle=n>0.5?"rgba(26,18,12,0.34)":"rgba(112,92,70,0.22)";
   ctx.fillRect(x,0,2,256);
  }
  for(let i=0;i<1800;i++){
   const gx=(Math.sin(i*17.13)*81723.1%1+1)%1*256;
   const gy=(Math.cos(i*31.71)*49123.7%1+1)%1*256;
   ctx.fillStyle=(i%2===0)?"rgba(22,16,10,0.28)":"rgba(130,112,86,0.16)";
   ctx.fillRect(gx,gy,2,6);
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
 })();
 const patengaLeafSolidTex=(()=>{
  const c=document.createElement("canvas");c.width=256;c.height=256;
  const ctx=c.getContext("2d");
  ctx.fillStyle="#295924";ctx.fillRect(0,0,256,256);
  const cols=["#1e461b","#2d6328","#3a7830","#4b8c38","#173715"];
  for(let i=0;i<900;i++){
   const lx=(Math.sin(i*12.9898)*43758.5453%1+1)%1*256;
   const ly=(Math.sin(i*78.233)*29183.123%1+1)%1*256;
   const rx=5+(Math.sin(i*3.7)*0.5+0.5)*7;
   const ry=3+(Math.cos(i*5.3)*0.5+0.5)*4;
   ctx.save();ctx.translate(lx,ly);ctx.rotate((i*1.17)%3.14);
   ctx.fillStyle=cols[i%cols.length];
   ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();
   ctx.restore();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
 })();
 const patengaFoliageTex=(()=>{
  const c=document.createElement("canvas");c.width=512;c.height=512;
  const ctx=c.getContext("2d");
  ctx.clearRect(0,0,512,512);
  const cols=["#1a4118","#245420","#2f6928","#3d7e32","#52963c","#1d481a"];
  for(let i=0;i<780;i++){
   const ang=(Math.sin(i*19.31)*0.5+0.5)*Math.PI*2;
   const rad=Math.pow((Math.sin(i*47.17)*0.5+0.5),0.68)*215;
   const lx=256+Math.cos(ang)*rad;
   const ly=256+Math.sin(ang)*rad;
   const rx=12+(Math.sin(i*7.1)*0.5+0.5)*14;
   const ry=6+(Math.cos(i*11.3)*0.5+0.5)*7;
   ctx.save();ctx.translate(lx,ly);ctx.rotate(ang+(Math.sin(i*2.3)*0.6));
   ctx.fillStyle=cols[i%cols.length];
   ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();
   ctx.restore();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=getMaxAniso();return t;
 })();
 const barkMat=new THREE.MeshStandardMaterial({map:patengaBarkTex,roughness:0.92,metalness:0.02});
 const leafMat1=new THREE.MeshStandardMaterial({map:patengaLeafSolidTex,color:0xd8ecd0,roughness:0.82,metalness:0.02});
 const leafMat2=new THREE.MeshStandardMaterial({map:patengaLeafSolidTex,color:0xf2ffe6,roughness:0.78,metalness:0.02});
 const leafSprayMat=new THREE.MeshStandardMaterial({map:patengaFoliageTex,alphaTest:0.42,side:THREE.DoubleSide,roughness:0.76,metalness:0.02});
 leafSprayMat.onBeforeCompile=(shader)=>{
  shader.uniforms.uSeaTime=seaUniforms.uSeaTime;
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nuniform float uSeaTime;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 wInstPos=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nwInstPos=instanceMatrix*wInstPos;\n#endif\nfloat swayPhase=wInstPos.x*0.35+wInstPos.z*0.28+uSeaTime*1.65;\ntransformed.x+=sin(swayPhase)*0.11;\ntransformed.z+=cos(swayPhase*0.85)*0.08;');
 };
 const shipHullDarkMat=new THREE.MeshStandardMaterial({color:0x1d2632,roughness:0.55,metalness:0.35});
 const shipHullRedMat=new THREE.MeshStandardMaterial({color:0x8e2b24,roughness:0.60,metalness:0.24});
 const shipWhiteMat=new THREE.MeshStandardMaterial({color:0xedf1f5,roughness:0.52,metalness:0.15});
 const shipBlueMat=new THREE.MeshStandardMaterial({color:0x244f7a,roughness:0.55,metalness:0.22});
 const shipGreenMat=new THREE.MeshStandardMaterial({color:0x28664b,roughness:0.55,metalness:0.22});
 const shipDeckMat=new THREE.MeshStandardMaterial({color:0x4f565e,roughness:0.78,metalness:0.18});
 const shipLightMat=new THREE.MeshStandardMaterial({color:0xffe4a8,emissive:0xffcf70,emissiveIntensity:streetLightFactor*3.4,roughness:0.2});
 const dividerStudMat=new THREE.MeshStandardMaterial({color:0xffb830,emissive:0xff9810,emissiveIntensity:1.1,roughness:0.25,metalness:0.3});
 const signMat=new THREE.MeshBasicMaterial({map:signTex,toneMapped:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const gantrySteelMat=new THREE.MeshStandardMaterial({color:0xb8c0c8,roughness:0.38,metalness:0.72});
 const bldgWallMat=new THREE.MeshStandardMaterial({color:0xf2efe9,roughness:0.78,metalness:0.04});
 const bldgNavyMat=new THREE.MeshStandardMaterial({color:0x1f3d5c,roughness:0.65,metalness:0.15});
 const bldgRoofMat=new THREE.MeshStandardMaterial({color:0x8c3b2b,roughness:0.68,metalness:0.18});
 const bldgWoodMat=new THREE.MeshStandardMaterial({color:0x6b472b,roughness:0.82,metalness:0.04});
 const bldgWindowMat=new THREE.MeshStandardMaterial({color:0x88b4cc,emissive:0xffd494,emissiveIntensity:streetLightFactor*2.4,roughness:0.18,metalness:0.45});
 const horizonMat=new THREE.MeshStandardMaterial({color:0x6b7c8a,roughness:0.9,metalness:0.05,transparent:true,opacity:0.55});
 const makeUmbStripeTex=(hexA,hexB)=>{
  const c=document.createElement("canvas");c.width=512;c.height=128;
  const ctx=c.getContext("2d");
  const gores=12,gw=512/gores;
  for(let gi=0;gi<gores;gi++){
   ctx.fillStyle=(gi%2===0)?hexA:hexB;
   ctx.fillRect(gi*gw,0,gw+1,128);
   ctx.fillStyle="rgba(0,0,0,0.12)";
   ctx.fillRect(gi*gw,0,2,128);
  }
  ctx.fillStyle="rgba(0,0,0,0.18)";ctx.fillRect(0,114,512,14);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;return t;
 };
 const umbRedMat=new THREE.MeshStandardMaterial({map:makeUmbStripeTex("#c8322b","#f4f1e8"),side:THREE.DoubleSide,roughness:0.68,metalness:0.02});
 const umbBlueMat=new THREE.MeshStandardMaterial({map:makeUmbStripeTex("#1e5fa8","#f4f1e8"),side:THREE.DoubleSide,roughness:0.68,metalness:0.02});
 const umbYellowMat=new THREE.MeshStandardMaterial({map:makeUmbStripeTex("#e39d1c","#1b6d7c"),side:THREE.DoubleSide,roughness:0.68,metalness:0.02});
 const umbTealMat=new THREE.MeshStandardMaterial({map:makeUmbStripeTex("#19788e","#f5f2ea"),side:THREE.DoubleSide,roughness:0.68,metalness:0.02});
 const cafeTableMat=new THREE.MeshStandardMaterial({color:0x8a5832,roughness:0.65,metalness:0.05});
 const chairMat=new THREE.MeshStandardMaterial({color:0x1f6299,roughness:0.55,metalness:0.06});
 const touristShirtMats=[
  new THREE.MeshStandardMaterial({color:0x2c6db2,roughness:0.8}),
  new THREE.MeshStandardMaterial({color:0xc94f3d,roughness:0.8}),
  new THREE.MeshStandardMaterial({color:0xeadfc8,roughness:0.8}),
  new THREE.MeshStandardMaterial({color:0x2f7d58,roughness:0.8})
 ];
 const touristHeadMat=new THREE.MeshStandardMaterial({color:0xa87654,roughness:0.75});

 // 8. Sculpted 3D Geometries (ZERO BoxGeometry!)
 const postGeo=new THREE.CylinderGeometry(0.046,0.050,1.02,10);
 const finialGeo=new THREE.SphereGeometry(0.056,10,8);
 const picketGeo=new THREE.CylinderGeometry(0.015,0.015,0.90,8);
 const dividerStudGeo=new THREE.CylinderGeometry(0.065,0.085,0.045,8);

 const basePts=[new THREE.Vector2(0.21,0),new THREE.Vector2(0.20,0.08),new THREE.Vector2(0.15,0.18),new THREE.Vector2(0.135,0.42),new THREE.Vector2(0.125,0.48)];
 const lampBaseGeo=new THREE.LatheGeometry(basePts,16);
 const lampPoleGeo=new THREE.CylinderGeometry(0.058,0.124,6.75,16);
 const lampTopTubeGeo=new THREE.CylinderGeometry(0.056,0.056,0.92,14);
 const armCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(0,6.05,0),
  new THREE.Vector3(0.65,6.42,0),
  new THREE.Vector3(1.45,6.72,0),
  new THREE.Vector3(1.92,6.82,0)
 ]);
 const lampArmGeo=new THREE.TubeGeometry(armCurve,14,0.036,10,false);
 const headShape=new THREE.Shape();
 headShape.moveTo(-0.36,0);
 headShape.quadraticCurveTo(-0.36,0.11,0,0.12);
 headShape.quadraticCurveTo(0.42,0.11,0.42,0);
 headShape.quadraticCurveTo(0.42,-0.08,0,-0.08);
 headShape.quadraticCurveTo(-0.36,-0.08,-0.36,0);
 const lampHeadGeo=new THREE.ExtrudeGeometry(headShape,{depth:0.26,bevelEnabled:true,bevelThickness:0.03,bevelSize:0.03,bevelSegments:3});
 lampHeadGeo.center();
 const lampEmitterGeo=new THREE.CylinderGeometry(0.20,0.18,0.035,14);
 const poolPlaneGeo=new THREE.PlaneGeometry(7.2,7.2);

 const tetrapodGeo=buildPatengaTetrapodGeometry();

 // Gantry Arch & Board
 const gantryPillarGeo=new THREE.CylinderGeometry(0.22,0.28,6.8,12);
 const gantryArchCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(-13.2,6.6,0),
  new THREE.Vector3(-6.5,7.4,0),
  new THREE.Vector3(0,7.6,0),
  new THREE.Vector3(6.5,7.4,0),
  new THREE.Vector3(13.2,6.6,0)
 ]);
 const gantryArchGeo=new THREE.TubeGeometry(gantryArchCurve,18,0.18,10,false);
 const gantryBoardGeo=new THREE.PlaneGeometry(12.5,3.1);

 // Promenade Bench (curved wooden seat + backrest + iron legs, zero boxes)
 const makeRoundedRect=(w,d,r)=>{
  const hw=w*0.5,hd=d*0.5;
  const s=new THREE.Shape();
  s.moveTo(-hw+r,-hd);s.lineTo(hw-r,-hd);s.quadraticCurveTo(hw,-hd,hw,-hd+r);
  s.lineTo(hw,hd-r);s.quadraticCurveTo(hw,hd,hw-r,hd);
  s.lineTo(-hw+r,hd);s.quadraticCurveTo(-hw,hd,-hw,hd-r);
  s.lineTo(-hw,-hd+r);s.quadraticCurveTo(-hw,-hd,-hw+r,-hd);
  return s;
 };
 const benchSeatGeo=new THREE.ExtrudeGeometry(makeRoundedRect(0.62,1.85,0.08),{depth:0.08,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:2});
 benchSeatGeo.rotateX(Math.PI/2);
 const benchLegGeo=new THREE.CylinderGeometry(0.04,0.05,0.48,8);
 const umbCanopyGeo=(()=>{
  const pts=[
   new THREE.Vector2(0.001,0.58),
   new THREE.Vector2(0.45,0.52),
   new THREE.Vector2(1.05,0.38),
   new THREE.Vector2(1.58,0.16),
   new THREE.Vector2(1.86,0.0),
   new THREE.Vector2(1.88,-0.16)
  ];
  const g=new THREE.LatheGeometry(pts,12);
  g.computeVertexNormals();
  return g;
 })();
 const umbPoleGeo=new THREE.CylinderGeometry(0.032,0.038,2.52,8);
 const cafeTableGeo=(()=>{
  const pts=[
   new THREE.Vector2(0.28,0.0),new THREE.Vector2(0.28,0.04),
   new THREE.Vector2(0.045,0.06),new THREE.Vector2(0.04,0.72),
   new THREE.Vector2(0.52,0.73),new THREE.Vector2(0.54,0.77),
   new THREE.Vector2(0.001,0.77)
  ];
  const g=new THREE.LatheGeometry(pts,14);
  g.computeVertexNormals();
  return g;
 })();
 const cafeChairGeo=(()=>{
  const pts=[
   new THREE.Vector2(0.22,0.0),new THREE.Vector2(0.20,0.04),
   new THREE.Vector2(0.04,0.06),new THREE.Vector2(0.04,0.42),
   new THREE.Vector2(0.24,0.44),new THREE.Vector2(0.25,0.47),
   new THREE.Vector2(0.001,0.47)
  ];
  const g=new THREE.LatheGeometry(pts,10);
  g.computeVertexNormals();
  return g;
 })();

 // Sculpted Multi-Part 3D Human Geometries & Coastal Rocks
 const humanThighGeo=new THREE.CylinderGeometry(0.072,0.058,0.40,8);
 const humanCalfGeo=new THREE.CylinderGeometry(0.054,0.042,0.38,8);
 const humanShoeGeo=new THREE.ExtrudeGeometry(makeRoundedRect(0.09,0.20,0.035),{depth:0.06,bevelEnabled:true,bevelThickness:0.012,bevelSize:0.012,bevelSegments:1});
 humanShoeGeo.rotateX(Math.PI/2);
 const humanPelvisGeo=new THREE.CylinderGeometry(0.14,0.13,0.16,10);
 const humanTorsoGeo=new THREE.CylinderGeometry(0.175,0.138,0.48,12);
 const humanArmGeo=new THREE.CylinderGeometry(0.048,0.040,0.28,8);
 const humanForearmGeo=new THREE.CylinderGeometry(0.038,0.030,0.24,8);
 const humanNeckGeo=new THREE.CylinderGeometry(0.046,0.052,0.09,8);
 const humanHeadGeo=new THREE.SphereGeometry(0.115,12,10);
 const humanHairGeo=new THREE.SphereGeometry(0.120,10,8,0,Math.PI*2,0,Math.PI*0.58);
 const humanPantMats=[
  new THREE.MeshStandardMaterial({color:0x1f2a38,roughness:0.86}),
  new THREE.MeshStandardMaterial({color:0x3c3732,roughness:0.86}),
  new THREE.MeshStandardMaterial({color:0x2c4257,roughness:0.84}),
  new THREE.MeshStandardMaterial({color:0x1b1d22,roughness:0.88})
 ];
 const humanHairMats=[
  new THREE.MeshStandardMaterial({color:0x181514,roughness:0.85}),
  new THREE.MeshStandardMaterial({color:0x2b211a,roughness:0.82}),
  new THREE.MeshStandardMaterial({color:0xc93b2b,roughness:0.75})
 ];
 const rockGeoA=buildPatengaCoastalRockGeo(1.3,1.25,0.72,1.08);
 const rockGeoB=buildPatengaCoastalRockGeo(4.7,0.95,0.58,1.15);
 const wetRockMat=new THREE.MeshStandardMaterial({color:0x363b40,roughness:0.42,metalness:0.08});
 const dryRockMat=new THREE.MeshStandardMaterial({color:0x6e6a62,roughness:0.90,metalness:0.03});

 // Gliding Seagull (ExtrudeGeometry V-wing)
 const gullShape=new THREE.Shape();
 gullShape.moveTo(-0.85,0.08);
 gullShape.quadraticCurveTo(-0.42,0.22,0,0.02);
 gullShape.quadraticCurveTo(0.42,0.22,0.85,0.08);
 gullShape.quadraticCurveTo(0.42,0.14,0,-0.04);
 gullShape.quadraticCurveTo(-0.42,0.14,-0.85,0.08);
 const gullGeo=new THREE.ExtrudeGeometry(gullShape,{depth:0.22,bevelEnabled:false});

 // Bespoke Patenga Coastal Tree & Bush Geometries
 const trunkGeo=new THREE.CylinderGeometry(0.16,0.28,3.8,10);
 const branchGeo=new THREE.CylinderGeometry(0.06,0.13,2.2,8);
 const canopyGeo=new THREE.IcosahedronGeometry(1.75,2);
 const cPos=canopyGeo.attributes.position;
 for(let i=0;i<cPos.count;i++){
  const vx=cPos.getX(i),vy=cPos.getY(i),vz=cPos.getZ(i);
  const n=0.84+0.28*Math.sin(vx*2.3+vy*3.1)*Math.cos(vz*2.7);
  cPos.setXYZ(i,vx*n*1.22,vy*n*0.78,vz*n*1.18);
 }
 canopyGeo.computeVertexNormals();
 const leafSprayGeo=(()=>{
  const pts=[],norms=[],uvs=[],idx=[];
  const planes=[
   {ry:0,rx:0.18,y:0,s:1.0},
   {ry:Math.PI*0.35,rx:-0.16,y:0.22,s:0.94},
   {ry:-Math.PI*0.35,rx:0.12,y:-0.15,s:0.92}
  ];
  for(const pl of planes){
   const p=new THREE.PlaneGeometry(4.4*pl.s,3.2*pl.s,2,2);
   const pos=p.getAttribute("position");
   for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i);
    pos.setZ(i,-(x*x+y*y)*0.045);
   }
   p.rotateX(-Math.PI*0.38+pl.rx);
   p.rotateY(pl.ry);
   p.translate(0,pl.y,0);
   p.computeVertexNormals();
   const gg=p.toNonIndexed();
   const gp=gg.getAttribute("position"),gn=gg.getAttribute("normal"),gu=gg.getAttribute("uv");
   const base=pts.length/3;
   for(let i=0;i<gp.count;i++){
    pts.push(gp.getX(i),gp.getY(i),gp.getZ(i));
    norms.push(gn.getX(i),gn.getY(i),gn.getZ(i));
    uvs.push(gu.getX(i),gu.getY(i));
    idx.push(base+i);
   }
   p.dispose();gg.dispose();
  }
  const mg=new THREE.BufferGeometry();
  mg.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
  mg.setAttribute("normal",new THREE.Float32BufferAttribute(norms,3));
  mg.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
  mg.setIndex(idx);
  return mg;
 })();
 const wallPillarGeo=new THREE.CylinderGeometry(0.16,0.18,2.15,10);

 // TRUE LOFTED 3D V-HULL CARGO SHIP GEOMETRY
 const buildLoftedHullGeo=(len,maxW,h)=>{
  const stations=[
   {z:-0.50,w:0.42,keelW:0.25,yTop:1.0,yBot:0.0},
   {z:-0.36,w:0.88,keelW:0.65,yTop:0.96,yBot:0.0},
   {z:-0.12,w:1.00,keelW:0.82,yTop:0.92,yBot:0.0},
   {z:0.15, w:1.00,keelW:0.80,yTop:0.94,yBot:0.0},
   {z:0.35, w:0.72,keelW:0.38,yTop:1.04,yBot:0.04},
   {z:0.50, w:0.04,keelW:0.01,yTop:1.22,yBot:0.18}
  ];
  const pos=[],idx=[];
  for(let si=0;si<stations.length;si++){
   const st=stations[si];
   const zz=st.z*len;
   const tw=st.w*maxW*0.5,kw=st.keelW*maxW*0.5;
   const yt=st.yTop*h,yb=st.yBot*h;
   pos.push(-tw,yt,zz, -kw,yb+h*0.18,zz, 0,yb,zz, kw,yb+h*0.18,zz, tw,yt,zz);
  }
  for(let si=0;si<stations.length-1;si++){
   const a=si*5,b=(si+1)*5;
   for(let k=0;k<4;k++){
    idx.push(a+k,a+k+1,b+k, a+k+1,b+k+1,b+k);
   }
   idx.push(a,b,a+4, a+4,b,b+4);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
 };
 const shipHullGeo=buildLoftedHullGeo(54,11.5,5.0);
 const boatHullGeo=buildLoftedHullGeo(11.5,3.2,1.45);

 const shipBridgeTier1=new THREE.CylinderGeometry(3.4,4.2,2.6,6);
 const shipBridgeTier2=new THREE.CylinderGeometry(2.6,3.2,2.2,6);
 const shipWheelhouse=new THREE.CylinderGeometry(3.2,2.4,1.6,6);
 const shipRadarCone=new THREE.CylinderGeometry(0.18,0.65,2.2,8);
 const shipFunnelGeo=new THREE.CylinderGeometry(0.72,1.08,3.6,12);
 const shipMastGeo=new THREE.CylinderGeometry(0.10,0.22,7.2,8);
 const shipCargoTankGeo=new THREE.CylinderGeometry(1.55,1.55,6.8,14);
 shipCargoTankGeo.rotateZ(Math.PI/2);
 const shipCranePedGeo=new THREE.CylinderGeometry(0.32,0.44,3.8,10);
 const craneCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0,4.5,6.5)]);
 const shipCraneJibGeo=new THREE.TubeGeometry(craneCurve,6,0.16,8,false);
 const shipLightGeo=new THREE.SphereGeometry(0.30,8,6);
 const boatCanopyGeo=new THREE.CylinderGeometry(1.05,1.05,3.6,10,1,false,0,Math.PI);
 boatCanopyGeo.rotateZ(Math.PI/2);
 boatCanopyGeo.rotateY(Math.PI/2);

 const cafePlinthGeo=new THREE.ExtrudeGeometry(makeRoundedRect(10.5,7.2,0.5),{depth:0.45,bevelEnabled:true,bevelThickness:0.08,bevelSize:0.08,bevelSegments:2});
 cafePlinthGeo.rotateX(Math.PI/2);
 const cafeBodyGeo=new THREE.ExtrudeGeometry(makeRoundedRect(7.4,5.2,0.4),{depth:3.1,bevelEnabled:true,bevelThickness:0.1,bevelSize:0.1,bevelSegments:2});
 cafeBodyGeo.rotateX(Math.PI/2);
 const cafeRoofGeo=new THREE.ConeGeometry(6.8,2.2,4);
 cafeRoofGeo.rotateY(Math.PI/4);
 const cafeColGeo=new THREE.CylinderGeometry(0.14,0.16,3.2,10);
 const cafeWinGeo=new THREE.ExtrudeGeometry(makeRoundedRect(5.8,4.0,0.2),{depth:1.4,bevelEnabled:false});
 cafeWinGeo.rotateX(Math.PI/2);
 const cgBodyGeo=new THREE.CylinderGeometry(3.2,3.6,5.8,8);
 const cgDeckGeo=new THREE.CylinderGeometry(4.2,3.8,0.65,8);
 const cgDomeGeo=new THREE.SphereGeometry(1.1,12,8,0,Math.PI*2,0,Math.PI*0.55);
 const cgMastGeo=new THREE.CylinderGeometry(0.08,0.18,5.2,8);
 const kioskBaseGeo=new THREE.CylinderGeometry(2.1,2.25,2.4,10);
 const kioskRoofGeo=new THREE.ConeGeometry(2.85,1.45,10);
 const silTowerGeo=new THREE.CylinderGeometry(1.8,2.8,26,8);
 const silTankGeo=new THREE.CylinderGeometry(6.5,6.8,9,14);


 // 9. Masterclass Assets: Jhau Pine, Coconut Palm, Sampan, I Love Patenga, Fuchka Cart, Airliner, Lighthouse, Buoys
 const jhauGeo=(()=>{
  const pts=[],norms=[],uvs=[],idx=[];
  const pushG=(g,ty=0,sc=1)=>{
   const gg=g.index?g.toNonIndexed():g;
   const p=gg.getAttribute("position"),n=gg.getAttribute("normal");
   const base=pts.length/3;
   for(let i=0;i<p.count;i++){pts.push(p.getX(i)*sc,p.getY(i)*sc+ty,p.getZ(i)*sc);norms.push(n.getX(i),n.getY(i),n.getZ(i));uvs.push(0,0);}
   for(let i=0;i<p.count;i++)idx.push(base+i);
   gg.dispose();
  };
  for(let tier=0;tier<5;tier++){
   const r=Math.max(0.6,2.15-tier*0.35), h=3.2-tier*0.25;
   const c=new THREE.ConeGeometry(r,h,7);
   pushG(c,4.2+tier*1.75,1.0);
   c.dispose();
  }
  const mg=new THREE.BufferGeometry();
  mg.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
  mg.setAttribute("normal",new THREE.Float32BufferAttribute(norms,3));
  mg.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
  mg.setIndex(idx);
  mg.computeVertexNormals();
  return mg;
 })();
 const palmTrunkGeo=(()=>{
  const curve=new THREE.CatmullRomCurve3([
   new THREE.Vector3(0,0,0),new THREE.Vector3(-0.35,2.4,0.15),
   new THREE.Vector3(-0.95,5.0,0.35),new THREE.Vector3(-1.45,7.4,0.45)
  ]);
  const g=new THREE.TubeGeometry(curve,10,0.24,7,false);
  g.computeVertexNormals();
  return g;
 })();
 const palmCrownGeo=(()=>{
  const pts=[],norms=[],uvs=[],idx=[];
  for(let f=0;f<8;f++){
   const ang=(f/8)*Math.PI*2;
   const frond=new THREE.ConeGeometry(0.48,3.4,5);
   frond.translate(0,1.7,0);
   frond.rotateX(1.18);
   frond.rotateY(ang);
   frond.translate(-1.45,7.35,0.45);
   const gg=frond.toNonIndexed();
   const p=gg.getAttribute("position"),n=gg.getAttribute("normal");
   const base=pts.length/3;
   for(let i=0;i<p.count;i++){pts.push(p.getX(i),p.getY(i),p.getZ(i));norms.push(n.getX(i),n.getY(i),n.getZ(i));uvs.push(0,0);}
   for(let i=0;i<p.count;i++)idx.push(base+i);
   frond.dispose();gg.dispose();
  }
  const mg=new THREE.BufferGeometry();
  mg.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
  mg.setAttribute("normal",new THREE.Float32BufferAttribute(norms,3));
  mg.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
  mg.setIndex(idx);mg.computeVertexNormals();
  return mg;
 })();
 const sampanHullGeo=(()=>{
  const pts=[
   new THREE.Vector2(0.01,-3.1),new THREE.Vector2(0.32,-2.4),new THREE.Vector2(0.92,-1.1),
   new THREE.Vector2(1.05,0.0),new THREE.Vector2(0.95,1.2),new THREE.Vector2(0.38,2.5),new THREE.Vector2(0.01,3.2)
  ];
  const g=new THREE.LatheGeometry(pts,10);
  g.rotateX(Math.PI*0.5);
  g.scale(1.0,0.52,1.0);
  g.computeVertexNormals();
  return g;
 })();
 const sampanCanopyGeo=(()=>{
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-0.78,0.22,0),new THREE.Vector3(0,1.02,0),new THREE.Vector3(0.78,0.22,0)]);
  const g=new THREE.TubeGeometry(curve,8,0.68,6,false);
  g.scale(1.0,1.0,1.45);
  return g;
 })();
 const heartGeo=(()=>{
  const s=new THREE.Shape();
  s.moveTo(0,-0.45);
  s.bezierCurveTo(0.55,-0.15,0.75,0.42,0.38,0.68);
  s.bezierCurveTo(0.14,0.82,0,0.56,0,0.42);
  s.bezierCurveTo(0,0.56,-0.14,0.82,-0.38,0.68);
  s.bezierCurveTo(-0.75,0.42,-0.55,-0.15,0,-0.45);
  const g=new THREE.ExtrudeGeometry(s,{depth:0.22,bevelEnabled:true,bevelThickness:0.05,bevelSize:0.04,bevelSegments:2});
  g.center();
  return g;
 })();
 const iLoveTex=(()=>{
  const c=document.createElement("canvas");c.width=512;c.height=128;
  const ctx=c.getContext("2d");
  const gr=ctx.createLinearGradient(0,0,512,128);
  gr.addColorStop(0,"#0f2d46");gr.addColorStop(1,"#164e63");
  ctx.fillStyle=gr;ctx.fillRect(0,0,512,128);
  ctx.strokeStyle="#f8fafc";ctx.lineWidth=6;ctx.strokeRect(8,8,496,112);
  ctx.fillStyle="#ffffff";ctx.font="900 44px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText("I ♥ PATENGA",256,48);
  ctx.fillStyle="#fde047";ctx.font="bold 24px 'Noto Sans Bengali',sans-serif";
  ctx.fillText("পতেঙ্গা সমুদ্র সৈকত • চট্টগ্রাম",256,94);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
 })();
 const iLoveMat=new THREE.MeshStandardMaterial({map:iLoveTex,roughness:0.38,metalness:0.12});
 const heartRedMat=new THREE.MeshStandardMaterial({color:0xdc2626,roughness:0.32,metalness:0.15,emissive:0x450a0a,emissiveIntensity:0.35});
 const jhauMat=new THREE.MeshStandardMaterial({color:0x1f4e2a,roughness:0.84,metalness:0.02});
 const palmLeafMat=new THREE.MeshStandardMaterial({color:0x2e6f2c,roughness:0.76,metalness:0.04});
 palmLeafMat.onBeforeCompile=(shader)=>{
  shader.uniforms.uSeaTime=seaUniforms.uSeaTime;
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nuniform float uSeaTime;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 pInstPos=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\npInstPos=instanceMatrix*pInstPos;\n#endif\nfloat pSway=sin(pInstPos.x*0.25+pInstPos.z*0.22+uSeaTime*1.45);\ntransformed.x+=pSway*max(0.0,(transformed.y-5.5)*0.06);\ntransformed.z+=cos(pInstPos.z*0.28+uSeaTime*1.25)*max(0.0,(transformed.y-5.5)*0.04);');
 };
 const sampanWoodMat=new THREE.MeshStandardMaterial({color:0x7c4a26,roughness:0.82,metalness:0.05});
 const sampanTrimMat=new THREE.MeshStandardMaterial({color:0x0284c7,roughness:0.55,metalness:0.12});
 const sampanBambooMat=new THREE.MeshStandardMaterial({color:0xb8965c,roughness:0.86,metalness:0.02});
 const planeLiveryTex=(()=>{
  const c=document.createElement("canvas");c.width=1024;c.height=512;
  const ctx=c.getContext("2d");
  // Glossy pearl-white upper fuselage & subtle silver-grey lower belly
  const bg=ctx.createLinearGradient(0,0,0,512);
  bg.addColorStop(0.0,"#ffffff");
  bg.addColorStop(0.55,"#f8fafc");
  bg.addColorStop(0.76,"#e2e8f0");
  bg.addColorStop(1.0,"#cbd5e1");
  ctx.fillStyle=bg;ctx.fillRect(0,0,1024,512);
  // Biman-inspired emerald green & crimson cheatline along fuselage
  ctx.fillStyle="#047857";ctx.fillRect(0,268,1024,18);
  ctx.fillStyle="#dc2626";ctx.fillRect(0,286,1024,7);
  // Passenger cabin window row (dark tinted oval windows with subtle sky reflection)
  for(let wx=150;wx<890;wx+=17){
   if(wx>440&&wx<470)continue; // wingbox / overwing exit gap
   ctx.fillStyle="#0f172a";
   ctx.beginPath();ctx.roundRect(wx,228,9,14,4);ctx.fill();
   ctx.fillStyle="rgba(186,230,253,0.45)";
   ctx.fillRect(wx+2,230,4,5);
  }
  // Cabin doors & service hatches
  for(const dx of [125,452,895]){
   ctx.strokeStyle="rgba(71,85,105,0.65)";ctx.lineWidth=2;
   ctx.strokeRect(dx,212,20,48);
  }
  // Cockpit wrap-around dark windshield mask near nose
  ctx.fillStyle="#090d16";
  ctx.beginPath();ctx.roundRect(44,210,58,28,6);ctx.fill();
  ctx.beginPath();ctx.roundRect(922,210,58,28,6);ctx.fill();
  const t=new THREE.CanvasTexture(c);
  t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=getMaxAniso();
  return t;
 })();
 const planeBodyMat=new THREE.MeshPhysicalMaterial({color:0xffffff,map:planeLiveryTex,roughness:0.22,metalness:0.24,clearcoat:0.88,clearcoatRoughness:0.08,envMapIntensity:1.45});
 const planeWingMat=new THREE.MeshPhysicalMaterial({color:0xf1f5f9,roughness:0.26,metalness:0.30,clearcoat:0.75,clearcoatRoughness:0.12,envMapIntensity:1.35});
 const planeTailMat=new THREE.MeshPhysicalMaterial({color:0x047857,roughness:0.28,metalness:0.22,clearcoat:0.82,clearcoatRoughness:0.10,envMapIntensity:1.35});
 const planeDarkMat=new THREE.MeshStandardMaterial({color:0x0f172a,roughness:0.75,metalness:0.25});
 const planeChromeMat=new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:0.16,metalness:0.92});
 const buoyRedMat=new THREE.MeshStandardMaterial({color:0xdc2626,roughness:0.42,metalness:0.30});
 const buoyGreenMat=new THREE.MeshStandardMaterial({color:0x16a34a,roughness:0.42,metalness:0.30});
 const beaconGlowMat=new THREE.MeshStandardMaterial({color:0xfef08a,emissive:0xfacc15,emissiveIntensity:2.8,roughness:0.2});
 const lhRedMat=new THREE.MeshStandardMaterial({color:0xb91c1c,roughness:0.55,metalness:0.1});
 const lhBeamMat=new THREE.MeshBasicMaterial({color:0xfffbeb,transparent:true,opacity:0.24,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
 const archPlaqueGeo=new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape();s.moveTo(-4.8,-0.75);s.lineTo(4.8,-0.75);s.lineTo(5.1,0.75);s.lineTo(-5.1,0.75);s.closePath();return s;})(),{depth:0.24,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2});
 archPlaqueGeo.center();
 const archTubeGeo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-4.2,0,0),new THREE.Vector3(-3.8,4.6,0),new THREE.Vector3(0,6.2,0),new THREE.Vector3(3.8,4.6,0),new THREE.Vector3(4.2,0,0)]),16,0.22,8,false);
 const wingGeo=(()=>{
  const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-3.4,15.2);s.lineTo(-4.8,15.2);s.lineTo(-2.4,0);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:0.26,bevelEnabled:true,bevelThickness:0.06,bevelSize:0.06,bevelSegments:3});
  g.rotateX(Math.PI*0.5);return g;
 })();
 const fuselageGeo=(()=>{
  const pts=[
   new THREE.Vector2(0.01,-14.2),new THREE.Vector2(0.42,-13.4),new THREE.Vector2(1.05,-11.6),
   new THREE.Vector2(1.58,-8.8),new THREE.Vector2(1.78,-5.5),new THREE.Vector2(1.80,4.5),
   new THREE.Vector2(1.68,8.2),new THREE.Vector2(1.18,11.4),new THREE.Vector2(0.55,13.2),new THREE.Vector2(0.01,14.0)
  ];
  const g=new THREE.LatheGeometry(pts,24);g.rotateX(Math.PI*0.5);return g;
 })();
 const tailFinGeo=(()=>{
  const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-3.1,0);s.lineTo(-4.6,4.8);s.lineTo(-2.4,4.8);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:0.20,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2});
  g.rotateY(Math.PI*0.5);return g;
 })();
 const hStabGeo=(()=>{
  const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-1.4,4.8);s.lineTo(-2.4,4.8);s.lineTo(-1.2,0);s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:0.14,bevelEnabled:true,bevelThickness:0.03,bevelSize:0.03,bevelSegments:2});
  g.rotateX(Math.PI*0.5);return g;
 })();

 for(const g of [postGeo,finialGeo,picketGeo,dividerStudGeo,lampBaseGeo,lampPoleGeo,lampTopTubeGeo,lampArmGeo,lampHeadGeo,lampEmitterGeo,poolPlaneGeo,tetrapodGeo,rockGeoA,rockGeoB,jhauGeo,palmTrunkGeo,palmCrownGeo,sampanHullGeo,sampanCanopyGeo,heartGeo,archPlaqueGeo,archTubeGeo,wingGeo,fuselageGeo,tailFinGeo,gantryPillarGeo,gantryArchGeo,gantryBoardGeo,benchSeatGeo,benchLegGeo,umbCanopyGeo,umbPoleGeo,cafeTableGeo,cafeChairGeo,humanThighGeo,humanCalfGeo,humanShoeGeo,humanPelvisGeo,humanTorsoGeo,humanArmGeo,humanForearmGeo,humanNeckGeo,humanHeadGeo,humanHairGeo,gullGeo,trunkGeo,branchGeo,canopyGeo,leafSprayGeo,wallPillarGeo,shipHullGeo,boatHullGeo,shipBridgeTier1,shipBridgeTier2,shipWheelhouse,shipRadarCone,shipFunnelGeo,shipMastGeo,shipCargoTankGeo,shipCranePedGeo,shipCraneJibGeo,shipLightGeo,boatCanopyGeo,cafePlinthGeo,cafeBodyGeo,cafeRoofGeo,cafeColGeo,cafeWinGeo,cgBodyGeo,cgDeckGeo,cgDomeGeo,cgMastGeo,kioskBaseGeo,kioskRoofGeo,silTowerGeo,silTankGeo]){
  protectedGeos.add(g);
 }
 for(const m of [paverMat,sandMat,seaMat,iLoveMat,heartRedMat,jhauMat,palmLeafMat,sampanWoodMat,sampanTrimMat,sampanBambooMat,planeBodyMat,planeWingMat,planeTailMat,planeDarkMat,planeChromeMat,hStabGeo,buoyRedMat,buoyGreenMat,beaconGlowMat,lhRedMat,lhBeamMat,dividerSideMat,dividerTopMat,seaWallMat,tetrapodMat,wetRockMat,dryRockMat,railingMat,poleMat,lampTopMat,lampArmMat,poolMat,surfMat,barkMat,leafMat1,leafMat2,leafSprayMat,shipHullDarkMat,shipHullRedMat,shipWhiteMat,shipBlueMat,shipGreenMat,shipDeckMat,shipLightMat,dividerStudMat,signMat,gantrySteelMat,bldgWallMat,bldgNavyMat,bldgRoofMat,bldgWoodMat,bldgWindowMat,horizonMat,umbRedMat,umbBlueMat,umbYellowMat,umbTealMat,cafeTableMat,chairMat,touristHeadMat,...touristShirtMats,...humanPantMats,...humanHairMats]){
  protectedMats.add(m);
 }

 _patengaAssets={
  paverMat,sandMat,seaMat,seaNormalTex,dividerSideMat,dividerTopMat,seaWallMat,tetrapodMat,railingMat,poleMat,lampTopMat,lampArmMat,poolMat,surfMat,seaUniforms,barkMat,leafMat1,leafMat2,leafSprayMat,leafSprayGeo,
  shipHullDarkMat,shipHullRedMat,shipWhiteMat,shipBlueMat,shipGreenMat,shipDeckMat,shipLightMat,dividerStudGeo,dividerStudMat,signMat,gantrySteelMat,
  bldgWallMat,bldgNavyMat,bldgRoofMat,bldgWoodMat,bldgWindowMat,horizonMat,umbRedMat,umbBlueMat,umbYellowMat,umbTealMat,cafeTableMat,chairMat,touristShirtMats,touristHeadMat,humanPantMats,humanHairMats,wetRockMat,dryRockMat,
  jhauGeo,palmTrunkGeo,palmCrownGeo,sampanHullGeo,sampanCanopyGeo,heartGeo,iLoveMat,heartRedMat,jhauMat,palmLeafMat,sampanWoodMat,sampanTrimMat,sampanBambooMat,planeBodyMat,planeWingMat,planeTailMat,planeDarkMat,planeChromeMat,hStabGeo,buoyRedMat,buoyGreenMat,beaconGlowMat,lhRedMat,lhBeamMat,archPlaqueGeo,archTubeGeo,wingGeo,fuselageGeo,tailFinGeo,
  postGeo,finialGeo,picketGeo,lampBaseGeo,lampPoleGeo,lampTopTubeGeo,lampArmGeo,lampHeadGeo,lampEmitterGeo,poolPlaneGeo,tetrapodGeo,rockGeoA,rockGeoB,gantryPillarGeo,gantryArchGeo,gantryBoardGeo,benchSeatGeo,benchLegGeo,umbCanopyGeo,umbPoleGeo,cafeTableGeo,cafeChairGeo,humanThighGeo,humanCalfGeo,humanShoeGeo,humanPelvisGeo,humanTorsoGeo,humanArmGeo,humanForearmGeo,humanNeckGeo,humanHeadGeo,humanHairGeo,gullGeo,trunkGeo,branchGeo,canopyGeo,wallPillarGeo,
  shipHullGeo,boatHullGeo,shipBridgeTier1,shipBridgeTier2,shipWheelhouse,shipRadarCone,shipFunnelGeo,shipMastGeo,shipCargoTankGeo,shipCranePedGeo,shipCraneJibGeo,shipLightGeo,boatCanopyGeo,
  cafePlinthGeo,cafeBodyGeo,cafeRoofGeo,cafeColGeo,cafeWinGeo,cgBodyGeo,cgDeckGeo,cgDomeGeo,cgMastGeo,kioskBaseGeo,kioskRoofGeo,silTowerGeo,silTankGeo
 };
 return _patengaAssets;
}

function buildPatengaCoastalWorld(group,startM,endM,chunkCenter){
 if(startM>=4000)return;
 const pEnd=Math.min(endM,4000);
 const pStart=Math.max(startM,0);
 if(pEnd<=pStart)return;

 const pa=ensurePatengaAssets();
 const steps=Math.max(8,Math.round((pEnd-pStart)/4));

 const makeStrip=(posArr,uvArr,idxArr,mat,castSh=false,recvSh=true)=>{
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.Float32BufferAttribute(posArr,3));
  geo.setAttribute("uv",new THREE.Float32BufferAttribute(uvArr,2));
  geo.setIndex(idxArr);
  geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,mat);
  mesh.castShadow=castSh;
  mesh.receiveShadow=recvSh;
  group.add(mesh);
  return mesh;
 };

 const curbPos=[],curbUv=[],curbIdx=[];
 const rCurbPos=[],rCurbUv=[],rCurbIdx=[];
 const swPos=[],swUv=[],swIdx=[];
 const dwPos=[],dwUv=[],dwIdx=[];
 const trPos=[],trUv=[],trIdx=[];
 const brPos=[],brUv=[],brIdx=[];
 const iwPos=[],iwUv=[],iwIdx=[];
 const beachPos=[],beachUv=[],beachIdx=[];
 const surfPos=[],surfUv=[],surfIdx=[];
 const surf2Pos=[],surf2Uv=[],surf2Idx=[];

 const roadEdge=12.00;
 const swIn=12.16;
 const swOut=16.56;
 const swYOff=0.20;
 const dwOut=16.84;
 const dwTopY=0.56;
 const iwIn=14.65;
 const iwOut=14.92;
 const iwTopY=2.05;

 for(let i=0;i<=steps;i++){
  const m=THREE.MathUtils.lerp(pStart,pEnd,i/steps);
  const f=getRoadFrame(m);
  const lz=f.z-chunkCenter;
  const uTile=m/2.2;

  const kerbTile=m*0.55;
  const kerbLip=roadEdge+0.06;
  const kerbBack=swIn+0.06;
  const isPatCross=isIntersectionAt(m)||isBlockedRoadFeatureAt(m);
  const lcTop=isPatCross?(f.y-0.55):(f.y+swYOff);
  const lcLip=isPatCross?(f.y-0.55):(f.y+swYOff-0.01);
  const lcBot=isPatCross?(f.y-0.58):(f.y+0.008);
  curbPos.push(
   f.cx-f.rightX*kerbBack,lcTop,lz-f.rightZ*kerbBack,
   f.cx-f.rightX*kerbLip,lcLip,lz-f.rightZ*kerbLip,
   f.cx-f.rightX*roadEdge,lcBot,lz-f.rightZ*roadEdge
  );
  curbUv.push(0,kerbTile, 0.55,kerbTile, 1,kerbTile);

  const rcTop=isPatCross?(f.y-0.55):(f.y+0.24);
  const rcLip=isPatCross?(f.y-0.55):(f.y+0.235);
  rCurbPos.push(
   f.cx+f.rightX*roadEdge,lcBot,lz+f.rightZ*roadEdge,
   f.cx+f.rightX*kerbLip,rcLip,lz+f.rightZ*kerbLip,
   f.cx+f.rightX*kerbBack,rcTop,lz+f.rightZ*kerbBack
  );
  rCurbUv.push(0,kerbTile, 0.45,kerbTile, 1,kerbTile);

  swPos.push(
   f.cx-f.rightX*swOut,f.y+swYOff,lz-f.rightZ*swOut,
   f.cx-f.rightX*swIn,f.y+swYOff,lz-f.rightZ*swIn
  );
  swUv.push(0,uTile, 2.0,uTile);

  dwPos.push(
   f.cx-f.rightX*swOut,f.y+swYOff,lz-f.rightZ*swOut,
   f.cx-f.rightX*swOut,f.y+dwTopY,lz-f.rightZ*swOut,
   f.cx-f.rightX*dwOut,f.y+dwTopY,lz-f.rightZ*dwOut,
   f.cx-f.rightX*dwOut,f.y-0.55,lz-f.rightZ*dwOut
  );
  dwUv.push(uTile*0.5,0, uTile*0.5,0.4, uTile*0.5,0.6, uTile*0.5,1);

  const rMid=(swOut+dwOut)*0.5;
  const rx=f.cx-f.rightX*rMid,rz=lz-f.rightZ*rMid;
  const rw=0.042;
  const topR=f.y+dwTopY+0.96;
  const botR=f.y+dwTopY+0.09;
  trPos.push(
   rx-f.rightX*rw,topR-0.025,rz-f.rightZ*rw,
   rx-f.rightX*rw,topR+0.025,rz-f.rightZ*rw,
   rx+f.rightX*rw,topR+0.025,rz+f.rightZ*rw,
   rx+f.rightX*rw,topR-0.025,rz+f.rightZ*rw
  );
  trUv.push(uTile,0, uTile,0.3, uTile,0.6, uTile,1);

  brPos.push(
   rx-f.rightX*rw,botR-0.022,rz-f.rightZ*rw,
   rx-f.rightX*rw,botR+0.022,rz-f.rightZ*rw,
   rx+f.rightX*rw,botR+0.022,rz+f.rightZ*rw,
   rx+f.rightX*rw,botR-0.022,rz+f.rightZ*rw
  );
  brUv.push(uTile,0, uTile,0.3, uTile,0.6, uTile,1);

  iwPos.push(
   f.cx+f.rightX*iwIn,f.y-0.1,lz+f.rightZ*iwIn,
   f.cx+f.rightX*iwIn,f.y+iwTopY,lz+f.rightZ*iwIn,
   f.cx+f.rightX*iwOut,f.y+iwTopY,lz+f.rightZ*iwOut,
   f.cx+f.rightX*iwOut,f.y-0.1,lz+f.rightZ*iwOut
  );
  iwUv.push(uTile*0.4,1, uTile*0.4,0.2, uTile*0.4,0.1, uTile*0.4,1);

  // Golden Sandy Beach (u=0 wet edge -> u=1 dry promenade edge)
  const beachOuter=42.0+Math.sin(m*0.035)*3.2;
  beachPos.push(
   f.cx-f.rightX*beachOuter,f.y-1.62,lz-f.rightZ*beachOuter,
   f.cx-f.rightX*dwOut,f.y-0.32,lz-f.rightZ*dwOut
  );
  beachUv.push(0,uTile*0.35, 1,uTile*0.35);

  const surfWave=Math.sin(m*0.09)*1.1;
  surfPos.push(
   f.cx-f.rightX*(39.5+surfWave),f.y-1.32,lz-f.rightZ*(39.5+surfWave),
   f.cx-f.rightX*(35.8+surfWave),f.y-1.26,lz-f.rightZ*(35.8+surfWave)
  );
  surfUv.push(0,uTile*0.4, 1,uTile*0.4);

  const w2=Math.cos(m*0.07)*1.4;
  surf2Pos.push(
   f.cx-f.rightX*(47.5+w2),f.y-1.35,lz-f.rightZ*(47.5+w2),
   f.cx-f.rightX*(44.8+w2),f.y-1.32,lz-f.rightZ*(44.8+w2)
  );
  surf2Uv.push(0,uTile*0.3, 1,uTile*0.3);

  if(i<steps){
   const b3=i*3;
   curbIdx.push(
    b3,b3+1,b3+3, b3+1,b3+4,b3+3,
    b3+1,b3+2,b3+4, b3+2,b3+5,b3+4
   );
   rCurbIdx.push(
    b3,b3+1,b3+3, b3+1,b3+4,b3+3,
    b3+1,b3+2,b3+4, b3+2,b3+5,b3+4
   );
   const b2=i*2;
   swIdx.push(b2,b2+1,b2+2, b2+1,b2+3,b2+2);
   beachIdx.push(b2,b2+1,b2+2, b2+1,b2+3,b2+2);
   surfIdx.push(b2,b2+1,b2+2, b2+1,b2+3,b2+2);
   surf2Idx.push(b2,b2+1,b2+2, b2+1,b2+3,b2+2);

   const b4=i*4;
   for(let fSide=0;fSide<3;fSide++){
    const a=b4+fSide,b=b4+fSide+1,c=b4+4+fSide,d=b4+4+fSide+1;
    dwIdx.push(a,b,c, b,d,c);
    trIdx.push(a,b,c, b,d,c);
    brIdx.push(a,b,c, b,d,c);
    iwIdx.push(a,b,c, b,d,c);
   }
  }
 }

 makeStrip(curbPos,curbUv,curbIdx,pa.dividerTopMat,false,true);
 makeStrip(rCurbPos,rCurbUv,rCurbIdx,pa.dividerTopMat,false,true);
 makeStrip(swPos,swUv,swIdx,pa.paverMat,false,true);
 makeStrip(dwPos,dwUv,dwIdx,pa.seaWallMat,true,true);
 makeStrip(trPos,trUv,trIdx,pa.railingMat,true,false);
 makeStrip(brPos,brUv,brIdx,pa.railingMat,true,false);
 makeStrip(iwPos,iwUv,iwIdx,pa.seaWallMat,true,true);
 makeStrip(beachPos,beachUv,beachIdx,pa.sandMat,false,true);

 const midM=(pStart+pEnd)*0.5;
 const mf=getRoadFrame(midM);
 const surf1Mesh=makeStrip(surfPos,surfUv,surfIdx,pa.surfMat,false,false);
 const surf2Mesh=makeStrip(surf2Pos,surf2Uv,surf2Idx,pa.surfMat,false,false);
 _patengaSurfs.push({mesh:surf1Mesh,baseX:0,baseZ:0,rightX:mf.rightX,rightZ:mf.rightZ,phase:pStart*0.02});
 _patengaSurfs.push({mesh:surf2Mesh,baseX:0,baseZ:0,rightX:mf.rightX,rightZ:mf.rightZ,phase:pStart*0.02+1.6});

 // 2. Light Blue Bay of Bengal Ocean Surface on -1 side
 const seaLen=Math.max(40,(pEnd-pStart)+32);
 const seaMesh=new THREE.Mesh(new THREE.PlaneGeometry(460,seaLen),pa.seaMat);
 seaMesh.rotation.x=-Math.PI/2;
 seaMesh.rotation.z=mf.angle;
 seaMesh.position.set(mf.cx-mf.rightX*262,mf.y-1.38,(mf.z-chunkCenter)-mf.rightZ*262);
 seaMesh.receiveShadow=true;
 group.add(seaMesh);

 // 3. Instanced Maroon Railing Posts, Finials, Pickets, Inland Wall Pillars & 4-Legged Concrete Tetrapods!
 const postMatrices=[],finialMatrices=[],picketMatrices=[],wallPillarMatrices=[],tetraMatrices=[];
 const dummy=new THREE.Object3D();
 const rMid=(swOut+dwOut)*0.5;
 for(let pm=Math.ceil(pStart/2)*2;pm<pEnd;pm+=2){
  const f=getRoadFrame(pm);
  const lz=f.z-chunkCenter;
  const px=f.cx-f.rightX*rMid,pz=lz-f.rightZ*rMid;
  dummy.position.set(px,f.y+dwTopY+0.50,pz);
  dummy.rotation.set(0,f.angle,0);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  postMatrices.push(dummy.matrix.clone());

  dummy.position.set(px,f.y+dwTopY+1.03,pz);
  dummy.updateMatrix();
  finialMatrices.push(dummy.matrix.clone());

  if(pm%4===0){
   dummy.position.set(f.cx+f.rightX*(iwIn+0.13),f.y+1.02,lz+f.rightZ*(iwIn+0.13));
   dummy.updateMatrix();
   wallPillarMatrices.push(dummy.matrix.clone());
  }
 }
 for(let km=Math.ceil(pStart/0.22)*0.22;km<pEnd;km+=0.22){
  const f=getRoadFrame(km);
  const lz=f.z-chunkCenter;
  dummy.position.set(f.cx-f.rightX*rMid,f.y+dwTopY+0.51,lz-f.rightZ*rMid);
  dummy.rotation.set(0,f.angle,0);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  picketMatrices.push(dummy.matrix.clone());
 }
 // Iconic Patenga 4-legged Concrete Tetrapods + Natural Wet/Dry Coastal Rock Clusters along seawall & surf!
 const wetRockMats=[],dryRockMats=[];
 for(let tm=pStart+2;tm<pEnd-2;tm+=2.6){
  const f=getRoadFrame(tm);
  const lz=f.z-chunkCenter;
  const tOff=17.9+seeded(tm*13)*4.2;
  const sc=0.84+seeded(tm*29)*0.36;
  const embedY=f.y-0.78-seeded(tm*17)*0.22;
  dummy.position.set(f.cx-f.rightX*tOff,embedY,lz-f.rightZ*tOff);
  dummy.rotation.set(seeded(tm*3)*1.3,seeded(tm*7)*6.28,seeded(tm*11)*1.3);
  dummy.scale.set(sc,sc,sc);
  dummy.updateMatrix();
  tetraMatrices.push(dummy.matrix.clone());

  // Natural coastal boulder clusters embedded in sand & waterline
  if(seeded(tm*43)>0.32){
   const rOff=21.5+seeded(tm*53)*14.5;
   const rSc=0.65+seeded(tm*61)*0.95;
   const rY=f.y-(rOff>28?1.25:0.75)-seeded(tm*19)*0.18;
   dummy.position.set(f.cx-f.rightX*rOff,rY,lz-f.rightZ*rOff);
   dummy.rotation.set((seeded(tm*5)-0.5)*0.4,seeded(tm*23)*6.28,(seeded(tm*31)-0.5)*0.4);
   dummy.scale.set(rSc,rSc*(0.75+seeded(tm*37)*0.4),rSc);
   dummy.updateMatrix();
   if(rOff>28.5)wetRockMats.push(dummy.matrix.clone());
   else dryRockMats.push(dummy.matrix.clone());
  }
 }

 const addInst=(geo,mat,mats,cast=true)=>{
  if(!mats.length)return;
  const im=new THREE.InstancedMesh(geo,mat,mats.length);
  for(let i=0;i<mats.length;i++)im.setMatrixAt(i,mats[i]);
  im.instanceMatrix.needsUpdate=true;
  im.castShadow=cast;
  im.receiveShadow=true;
  group.add(im);
 };
 addInst(pa.postGeo,pa.railingMat,postMatrices,true);
 addInst(pa.finialGeo,pa.railingMat,finialMatrices,false);
 addInst(pa.picketGeo,pa.railingMat,picketMatrices,false);
 addInst(pa.wallPillarGeo,pa.seaWallMat,wallPillarMatrices,true);
 addInst(pa.tetrapodGeo,pa.tetrapodMat,tetraMatrices,true);
 addInst(pa.rockGeoA,pa.wetRockMat,wetRockMats,true);
 addInst(pa.rockGeoB,pa.dryRockMat,dryRockMats,true);

 // 4. Sleek Black Dual-LED Coastal Streetlights along Promenade (InstancedMesh every 20m for 60 FPS!)
 const lBaseMats=[],lPoleMats=[],lTopMats=[],lArmMats=[],lHeadMats=[],lEmitMats=[],lPoolMats=[];
 const _poleBaseM=new THREE.Matrix4(),_polePartM=new THREE.Matrix4(),_poleLocalM=new THREE.Matrix4();
 const pushPolePart=(arr,lx,ly,lz,rx=0)=>{
  _poleLocalM.makeRotationX(rx);
  _poleLocalM.setPosition(lx,ly,lz);
  _polePartM.multiplyMatrices(_poleBaseM,_poleLocalM);
  arr.push(_polePartM.clone());
 };
 for(let lm=Math.ceil((pStart+4)/20)*20;lm<pEnd-2;lm+=20){
  const f=getRoadFrame(lm);
  const lz=f.z-chunkCenter;
  const px=f.cx-f.rightX*(swOut-0.42),py=f.y+swYOff,pz=lz-f.rightZ*(swOut-0.42);
  _poleBaseM.makeRotationY(f.angle);
  _poleBaseM.setPosition(px,py,pz);
  lBaseMats.push(_poleBaseM.clone());
  lArmMats.push(_poleBaseM.clone());
  pushPolePart(lPoleMats,0,3.45,0);
  pushPolePart(lTopMats,0,7.25,0);
  pushPolePart(lHeadMats,1.98,6.84,0);
  pushPolePart(lEmitMats,2.02,6.76,0);
  if(streetLightFactor>0.02)pushPolePart(lPoolMats,1.65,0.03,0,-Math.PI/2);
  streetLightAnchors.push({group:null,x:px,y:f.y+6.8,z:f.z-f.rightZ*(swOut-0.42)});
 }
 addInst(pa.lampBaseGeo,pa.poleMat,lBaseMats,true);
 addInst(pa.lampPoleGeo,pa.poleMat,lPoleMats,true);
 addInst(pa.lampTopTubeGeo,pa.lampTopMat,lTopMats,false);
 addInst(pa.lampArmGeo,pa.poleMat,lArmMats,true);
 addInst(pa.lampHeadGeo,pa.poleMat,lHeadMats,false);
 addInst(pa.lampEmitterGeo,pa.lampArmMat,lEmitMats,false);
 addInst(pa.poolPlaneGeo,pa.poolMat,lPoolMats,false);

 // 5. Lively Promenade Umbrella Cafes, Seating, Tourists & Sandy Beach Umbrellas (InstancedMesh for 60 FPS!)
 const umbPoleMats=[],umbRedMats=[],umbBlueMats=[],umbYellowMats=[],umbTealMats=[],cafeTableMats=[],cafeChairMats=[];
 const umbBuckets=[umbBlueMats,umbRedMats,umbYellowMats,umbTealMats];
 for(let um=Math.ceil((pStart+4)/9)*9;um<pEnd-4;um+=9){
  const f=getRoadFrame(um);
  const lz=f.z-chunkCenter;
  const uOff=14.95+seeded(um*7)*0.45;
  const ux=f.cx-f.rightX*uOff,uz=lz-f.rightZ*uOff;
  const uy=f.y+swYOff;
  const rotY=seeded(um*13)*6.28;

  dummy.position.set(ux,uy+1.26,uz);
  dummy.rotation.set(0,rotY,0);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  umbPoleMats.push(dummy.matrix.clone());

  dummy.position.set(ux,uy+2.26,uz);
  dummy.rotation.set((seeded(um*3)-0.5)*0.06,rotY,(seeded(um*5)-0.5)*0.06);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  umbBuckets[Math.floor(um/9)%4].push(dummy.matrix.clone());

  // Wooden cafe table & 3 coastal chairs around the umbrella pole
  dummy.position.set(ux,uy,uz);
  dummy.rotation.set(0,rotY,0);
  dummy.scale.set(1,1,1);
  dummy.updateMatrix();
  cafeTableMats.push(dummy.matrix.clone());

  for(let ci=0;ci<3;ci++){
   const cAng=rotY+ci*(Math.PI*2/3);
   dummy.position.set(ux+Math.cos(cAng)*0.82,uy,uz+Math.sin(cAng)*0.82);
   dummy.rotation.set(0,cAng,0);
   dummy.scale.set(1,1,1);
   dummy.updateMatrix();
   cafeChairMats.push(dummy.matrix.clone());
  }

  // Secondary row of beach umbrellas down on the golden sand (every 18m)
  if(Math.floor(um/9)%2===0){
   const bOff=22.5+seeded(um*19)*5.2;
   const bx=f.cx-f.rightX*bOff,bz=lz-f.rightZ*bOff;
   const by=f.y-0.68;
   const bRot=seeded(um*23)*6.28;
   dummy.position.set(bx,by+1.24,bz);
   dummy.rotation.set(0,bRot,0);
   dummy.scale.set(1.05,1.05,1.05);
   dummy.updateMatrix();
   umbPoleMats.push(dummy.matrix.clone());

   dummy.position.set(bx,by+2.24,bz);
   dummy.rotation.set((seeded(um*11)-0.5)*0.08,bRot,0);
   dummy.scale.set(1.08,1.08,1.08);
   dummy.updateMatrix();
   umbBuckets[(Math.floor(um/9)+2)%4].push(dummy.matrix.clone());
  }
 }
 addInst(pa.umbPoleGeo,pa.bldgWoodMat,umbPoleMats,true);
 addInst(pa.umbCanopyGeo,pa.umbBlueMat,umbBlueMats,true);
 addInst(pa.umbCanopyGeo,pa.umbRedMat,umbRedMats,true);
 addInst(pa.umbCanopyGeo,pa.umbYellowMat,umbYellowMats,true);
 addInst(pa.umbCanopyGeo,pa.umbTealMat,umbTealMats,true);
 addInst(pa.cafeTableGeo,pa.cafeTableMat,cafeTableMats,true);
 addInst(pa.cafeChairGeo,pa.chairMat,cafeChairMats,true);

 // Promenade Wood-Iron Benches & Multi-Part 3D Tourists (every 27m)
 for(let bm=Math.ceil((pStart+10)/27)*27;bm<pEnd-6;bm+=27){
  const f=getRoadFrame(bm);
  const lz=f.z-chunkCenter;
  if(Math.floor(bm/27)%2===0){
   const bench=new THREE.Group();
   const seat=new THREE.Mesh(pa.benchSeatGeo,pa.bldgWoodMat);seat.position.y=0.48;bench.add(seat);
   for(const bz of [-0.72,0.72]){
    const leg=new THREE.Mesh(pa.benchLegGeo,pa.poleMat);leg.position.set(0,0.24,bz);bench.add(leg);
   }
   bench.position.set(f.cx-f.rightX*(swOut-0.85),f.y+swYOff,lz-f.rightZ*(swOut-0.85));
   bench.rotation.y=f.angle;
   group.add(bench);
  }

  const posePick=(Math.floor(bm/27)%3===0)?"lean":((Math.floor(bm/27)%3===1)?"walk":"sit");
  const tGrp=createPatengaRealisticHuman(pa,bm,posePick);
  if(posePick==="sit"){
   const nearUm=Math.round((bm-4)/9)*9+4;
   const uf=getRoadFrame(nearUm);
   const ulz=uf.z-chunkCenter;
   const uOffN=14.95+seeded(nearUm*7)*0.45;
   const uxN=uf.cx-uf.rightX*uOffN,uzN=ulz-uf.rightZ*uOffN;
   const cAngN=seeded(nearUm*13)*6.28;
   tGrp.position.set(uxN+Math.cos(cAngN)*0.82,uf.y+swYOff+0.02,uzN+Math.sin(cAngN)*0.82);
   tGrp.rotation.y=Math.atan2(-Math.cos(cAngN),-Math.sin(cAngN));
  }else if(posePick==="lean"){
   tGrp.position.set(f.cx-f.rightX*(swOut-0.45),f.y+swYOff,lz-f.rightZ*(swOut-0.45));
   tGrp.rotation.y=f.angle+Math.PI*0.5;
  }else{
   tGrp.position.set(f.cx-f.rightX*(swIn+1.15),f.y+swYOff,lz-f.rightZ*(swIn+1.15));
   tGrp.rotation.y=f.angle+(Math.floor(bm)%2===0?0:Math.PI);
   if(!window._patengaWalkers)window._patengaWalkers=[];
   tGrp.userData.phase=seeded(bm)*6.28;
   window._patengaWalkers.push(tGrp);
  }
  group.add(tGrp);
 }

 // 6. Patenga Welcome Highway Gantries (m = 90m, 2000m, 3400m)
 for(const gm of [90, 2000, 3400]){
  if(gm>=pStart&&gm<pEnd){
   const gf=getRoadFrame(gm);
   const glz=gf.z-chunkCenter;
   const gGrp=new THREE.Group();
   const pL=new THREE.Mesh(pa.gantryPillarGeo,pa.gantrySteelMat);pL.position.set(-13.2,3.4,0);gGrp.add(pL);
   const pR=new THREE.Mesh(pa.gantryPillarGeo,pa.gantrySteelMat);pR.position.set(13.2,3.4,0);gGrp.add(pR);
   const arch=new THREE.Mesh(pa.gantryArchGeo,pa.gantrySteelMat);gGrp.add(arch);
   const pCaseGeo=_getPatengaGeo("pat_g_case",()=>{
    const s=new THREE.Shape();const hw=6.42,hh=1.72,r=0.14;
    s.moveTo(-hw+r,-hh);s.lineTo(hw-r,-hh);s.quadraticCurveTo(hw,-hh,hw,-hh+r);
    s.lineTo(hw,hh-r);s.quadraticCurveTo(hw,hh,hw-r,hh);
    s.lineTo(-hw+r,hh);s.quadraticCurveTo(-hw,hh,-hw,hh-r);
    s.lineTo(-hw,-hh+r);s.quadraticCurveTo(-hw,-hh,-hw+r,-hh);
    const eg=new THREE.ExtrudeGeometry(s,{depth:0.22,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:2});
    eg.center();return eg;
   });
   const pCase=new THREE.Mesh(pCaseGeo,M.patengaCasing);pCase.position.set(0,6.65,0);gGrp.add(pCase);
   const brd=new THREE.Mesh(pa.gantryBoardGeo,pa.signMat);brd.position.set(0,6.65,0.22);gGrp.add(brd);
   const brdBack=new THREE.Mesh(pa.gantryBoardGeo,pa.signMat);brdBack.rotation.y=Math.PI;brdBack.position.set(0,6.65,-0.22);gGrp.add(brdBack);
   gGrp.position.set(gf.cx,gf.y,glz);
   gGrp.rotation.y=gf.angle;
   group.add(gGrp);
  }
 }

 // 7. Bespoke Patenga Coastal Flora: Dense Overhanging Shade Avenue + Backdrop Jhau Pines & Palms on Inland (+1) Side
 const trunkMats=[],branchMats=[],leaf1Mats=[],leaf2Mats=[],leafSprayMats=[],jhauMats=[],palmMats=[];
 // 7a. Front-Row Lush Overhanging Shade-Tree Avenue (casts dappled leaf shadows across the right carriageway!)
 for(let am=pStart+3;am<pEnd-3;am+=8.5){
  const f=getRoadFrame(am);
  const lz=f.z-chunkCenter;
  const off=15.35+seeded(am*13)*1.15;
  const tx=f.cx+f.rightX*off,tz=lz+f.rightZ*off;
  if(!isClearOfRoadCorridor(tx,chunkCenter+tz,3.2))continue;
  const hSc=1.18+seeded(am*17)*0.42;
  const cSc=1.45+seeded(am*23)*0.48;

  // Sturdy sculpted trunk leaning slightly roadward
  dummy.position.set(tx,f.y+1.9*hSc,tz);
  dummy.rotation.set((seeded(am*3)-0.5)*0.06,f.angle,(seeded(am*7)-0.3)*0.08);
  dummy.scale.set(hSc*1.08,hSc*1.08,hSc*1.08);
  dummy.updateMatrix();
  trunkMats.push(dummy.matrix.clone());

  // 3 structural limbs fanning out + overhanging roadward (-rightX)
  for(let bi=0;bi<3;bi++){
   const ang=f.angle+(bi===0?Math.PI:(bi===1?0.7:-0.8))+(seeded(am*11+bi)-0.5)*0.45;
   dummy.position.set(tx+Math.cos(ang)*0.85,f.y+3.45*hSc,tz+Math.sin(ang)*0.85);
   dummy.rotation.set(0.55,ang,0);
   dummy.scale.set(0.95,0.95*hSc,0.95);
   dummy.updateMatrix();
   branchMats.push(dummy.matrix.clone());
  }

  // Main upper crown + roadward overhanging sub-crown
  dummy.position.set(tx-f.rightX*0.85,f.y+5.1*hSc,tz-f.rightZ*0.85);
  dummy.rotation.set(0,seeded(am*29)*6.28,0);
  dummy.scale.set(cSc*1.42,cSc*0.92,cSc*1.38);
  dummy.updateMatrix();
  leaf1Mats.push(dummy.matrix.clone());

  dummy.position.set(tx-f.rightX*2.45,f.y+4.45*hSc,tz-f.rightZ*2.45);
  dummy.rotation.set(0,seeded(am*31)*6.28,0);
  dummy.scale.set(cSc*1.12,cSc*0.78,cSc*1.12);
  dummy.updateMatrix();
  leaf2Mats.push(dummy.matrix.clone());

  // Alpha-tested dappled foliage sprays overhanging the right kerb & outer lane
  for(let si=0;si<3;si++){
   const roadReach=1.2+si*1.35+seeded(am*41+si)*0.8;
   const alongOff=(si-1)*1.75;
   const sx=tx-f.rightX*roadReach+Math.sin(f.angle)*alongOff;
   const sz=tz-f.rightZ*roadReach+Math.cos(f.angle)*alongOff;
   dummy.position.set(sx,f.y+(4.2+si*0.55)*hSc,sz);
   dummy.rotation.set((seeded(am*5+si)-0.5)*0.22,seeded(am*19+si)*6.28,(seeded(am*7+si)-0.5)*0.22);
   const sSc=cSc*(0.92+seeded(am*37+si)*0.32);
   dummy.scale.set(sSc,sSc*0.88,sSc);
   dummy.updateMatrix();
   leafSprayMats.push(dummy.matrix.clone());
  }
 }
 // 7b. Secondary & Deep Backdrop Flora (Canopy Trees, Jhau Pines, Coconut Palms)
 for(let tm=pStart+5;tm<pEnd-4;tm+=7.5){
  const f=getRoadFrame(tm);
  const lz=f.z-chunkCenter;
  const layers=[21.5+seeded(tm*23)*4.8, 30.5+seeded(tm*31)*8.5];
  for(let li=0;li<layers.length;li++){
   const off=layers[li];
   const tx=f.cx+f.rightX*off,tz=lz+f.rightZ*off;
   if(!isClearOfRoadCorridor(tx,chunkCenter+tz,3.8))continue;
   const roll=seeded(tm*(13+li*11));
   const hSc=1.0+seeded(tm*(11+li*7))*0.65;
   const cSc=1.25+seeded(tm*(19+li*5))*0.75;
   if(roll<0.34){
    dummy.position.set(tx,f.y,tz);
    dummy.rotation.set(0,seeded(tm*3+li)*6.28,0);
    dummy.scale.set(hSc*0.95,hSc*1.05,hSc*0.95);
    dummy.updateMatrix();
    jhauMats.push(dummy.matrix.clone());
    dummy.position.set(tx,f.y+1.8*hSc,tz);
    dummy.scale.set(hSc*0.75,hSc,hSc*0.75);
    dummy.updateMatrix();
    trunkMats.push(dummy.matrix.clone());
   }else if(roll<0.62){
    dummy.position.set(tx,f.y,tz);
    dummy.rotation.set(0,f.angle+(seeded(tm*41+li)-0.5)*0.65,0);
    dummy.scale.set(hSc*0.95,hSc*(0.92+seeded(tm*29+li)*0.3),hSc*0.95);
    dummy.updateMatrix();
    palmMats.push(dummy.matrix.clone());
   }else{
    dummy.position.set(tx,f.y+1.8*hSc,tz);
    dummy.rotation.set((seeded(tm+li)-0.5)*0.08,seeded(tm*3+li)*6.28,(seeded(tm*7+li)-0.5)*0.08);
    dummy.scale.set(hSc*0.9,hSc,hSc*0.9);
    dummy.updateMatrix();
    trunkMats.push(dummy.matrix.clone());

    dummy.position.set(tx,f.y+4.8*hSc,tz);
    dummy.rotation.set(0,seeded(tm*29+li)*6.28,0);
    dummy.scale.set(cSc*1.4,cSc*1.05,cSc*1.4);
    dummy.updateMatrix();
    if((Math.floor(tm)+li)%2===0)leaf1Mats.push(dummy.matrix.clone());
    else leaf2Mats.push(dummy.matrix.clone());

    dummy.position.set(tx,f.y+4.9*hSc,tz);
    dummy.rotation.set(0,seeded(tm*37+li)*6.28,0);
    dummy.scale.set(cSc*1.05,cSc*0.9,cSc*1.05);
    dummy.updateMatrix();
    leafSprayMats.push(dummy.matrix.clone());
   }
  }
 }
 addInst(pa.trunkGeo,pa.barkMat,trunkMats,true);
 addInst(pa.branchGeo,pa.barkMat,branchMats,true);
 addInst(pa.canopyGeo,pa.leafMat1,leaf1Mats,true);
 addInst(pa.canopyGeo,pa.leafMat2,leaf2Mats,true);
 addInst(pa.leafSprayGeo,pa.leafSprayMat,leafSprayMats,true);
 addInst(pa.jhauGeo,pa.jhauMat,jhauMats,true);
 addInst(pa.palmTrunkGeo,pa.barkMat,palmMats,true);
 addInst(pa.palmCrownGeo,pa.palmLeafMat,palmMats,true);

 // 8. Multi-Class Bay of Bengal Anchorage Fleet + Animated Buoyancy + Fishing Trawlers
 for(let sm=Math.ceil((pStart+18)/48)*48;sm<pEnd-8;sm+=48){
  const f=getRoadFrame(sm);
  const lz=f.z-chunkCenter;
  const distOut=98+seeded(sm*11)*175;
  const ship=new THREE.Group();

  const hullMats=[pa.shipHullDarkMat,pa.shipBlueMat,pa.shipGreenMat];
  const hull=new THREE.Mesh(pa.shipHullGeo,hullMats[Math.floor(seeded(sm*7)*3)]);
  hull.position.y=0.8;ship.add(hull);
  const keel=new THREE.Mesh(pa.shipHullGeo,pa.shipHullRedMat);
  keel.scale.set(0.985,0.34,0.985);keel.position.y=0.05;ship.add(keel);

  const b1=new THREE.Mesh(pa.shipBridgeTier1,pa.shipWhiteMat);b1.position.set(0,6.6,-15.5);ship.add(b1);
  const b2=new THREE.Mesh(pa.shipBridgeTier2,pa.shipWhiteMat);b2.position.set(0,8.9,-15.8);ship.add(b2);
  const wh=new THREE.Mesh(pa.shipWheelhouse,pa.shipWhiteMat);wh.position.set(0,10.6,-15.2);ship.add(wh);
  const rad=new THREE.Mesh(pa.shipRadarCone,pa.shipWhiteMat);rad.position.set(0,12.4,-15.4);ship.add(rad);
  const funnel=new THREE.Mesh(pa.shipFunnelGeo,pa.shipHullRedMat);funnel.position.set(0,9.4,-19.8);ship.add(funnel);
  const mast=new THREE.Mesh(pa.shipMastGeo,pa.shipWhiteMat);mast.position.set(0,11.2,17.5);ship.add(mast);

  for(let ti=0;ti<3;ti++){
   const tank=new THREE.Mesh(pa.shipCargoTankGeo,ti===1?pa.shipWhiteMat:pa.shipDeckMat);
   tank.position.set(0,5.6,-4.0+ti*8.2);ship.add(tank);
  }
  for(let ci=0;ci<2;ci++){
   const cz=-1.0+ci*10.5;
   const ped=new THREE.Mesh(pa.shipCranePedGeo,pa.shipWhiteMat);ped.position.set(2.2,6.8,cz);ship.add(ped);
   const jib=new THREE.Mesh(pa.shipCraneJibGeo,pa.shipWhiteMat);jib.position.set(2.2,8.4,cz);ship.add(jib);
  }
  const nav1=new THREE.Mesh(pa.shipLightGeo,pa.shipLightMat);nav1.position.set(0,14.8,17.5);ship.add(nav1);
  const nav2=new THREE.Mesh(pa.shipLightGeo,pa.shipLightMat);nav2.position.set(0,13.6,-15.4);ship.add(nav2);

  const sy=f.y-1.65;
  ship.position.set(f.cx-f.rightX*distOut,sy,lz-f.rightZ*distOut);
  ship.rotation.y=f.angle+Math.PI*0.44+(seeded(sm*19)-0.5)*0.40;
  const sc=0.78+seeded(sm*23)*0.46;
  ship.scale.set(sc,sc,sc);
  group.add(ship);
  _patengaShips.push({mesh:ship,baseY:sy,phase:sm*0.17});

  // Wooden Fishing Trawler closer to surf
  const bDist=55+seeded(sm*37)*28;
  const boat=new THREE.Group();
  const bHull=new THREE.Mesh(pa.boatHullGeo,pa.shipHullRedMat);bHull.position.y=0.2;boat.add(bHull);
  const bCanopy=new THREE.Mesh(pa.boatCanopyGeo,pa.shipBlueMat);bCanopy.position.set(0,1.55,-0.8);boat.add(bCanopy);
  const bLight=new THREE.Mesh(pa.shipLightGeo,pa.shipLightMat);bLight.scale.set(0.55,0.55,0.55);bLight.position.set(0,2.7,-0.8);boat.add(bLight);
  const by=f.y-1.45;
  boat.position.set(f.cx-f.rightX*bDist,by,lz-f.rightZ*bDist);
  boat.rotation.y=f.angle+Math.PI*0.52+(seeded(sm*41)-0.5)*0.55;
  group.add(boat);
  _patengaShips.push({mesh:boat,baseY:by,phase:sm*0.31});
 }

 // 9. Gliding Seagulls above the sea & surf
 for(let gi=0;gi<3;gi++){
  const gm=THREE.MathUtils.lerp(pStart+20,pEnd-20,(gi+0.5)/3);
  const gf=getRoadFrame(gm);
  const glz=gf.z-chunkCenter;
  const gull=new THREE.Mesh(pa.gullGeo,pa.shipWhiteMat);
  const cx=gf.cx-gf.rightX*(45+gi*18),cz=glz-gf.rightZ*(45+gi*18),by=gf.y+12+gi*3.5;
  gull.position.set(cx,by,cz);
  group.add(gull);
  _patengaGulls.push({mesh:gull,cx,cz,baseY:by,rad:14+gi*6,speed:0.45+gi*0.12,phase:gi*2.1});
 }

 // 10. Distant Horizon Port & Jetty Silhouettes across Patenga Coastline
 for(const hm of [300, 1450, 2850]){
  if(pStart<hm+50&&pEnd>hm-50){
   const hf=getRoadFrame(hm);
   const hz=(hf.z-chunkCenter)-hf.rightZ*395;
   const hx=hf.cx-hf.rightX*395;
   const horGrp=new THREE.Group();
   const s1=new THREE.Mesh(pa.silTowerGeo,pa.horizonMat);s1.position.set(0,12,0);horGrp.add(s1);
   const s2=new THREE.Mesh(pa.silTankGeo,pa.horizonMat);s2.position.set(-14,4,8);horGrp.add(s2);
   const s3=new THREE.Mesh(pa.silTankGeo,pa.horizonMat);s3.position.set(16,4,-6);horGrp.add(s3);
   horGrp.position.set(hx,hf.y-1.5,hz);
   group.add(horGrp);
  }
 }

 // 10b. Instanced Beachfront Tea/Snack Stalls (-1 seaward edge) & Inland Coastal Resort Skyline (+1 behind trees)
 const stallBaseMats=[],stallRoofMats=[],resortPlinthMats=[],resortWallMats=[],resortNavyMats=[],resortWinMats=[],resortRoofMats=[];
 for(let km=Math.ceil((pStart+14)/42)*42;km<pEnd-8;km+=42){
  const f=getRoadFrame(km);
  const lz=f.z-chunkCenter;
  const kOff=18.25+seeded(km*17)*0.85;
  const kx=f.cx-f.rightX*kOff,kz=lz-f.rightZ*kOff;
  const ky=f.y-0.14;
  dummy.position.set(kx,ky+1.1,kz);
  dummy.rotation.set(0,f.angle+seeded(km*7)*0.4,0);
  dummy.scale.set(0.88,0.88,0.88);
  dummy.updateMatrix();
  stallBaseMats.push(dummy.matrix.clone());

  dummy.position.set(kx,ky+2.75,kz);
  dummy.scale.set(0.95,0.92,0.95);
  dummy.updateMatrix();
  stallRoofMats.push(dummy.matrix.clone());
 }
 for(let rm=Math.ceil((pStart+24)/65)*65;rm<pEnd-12;rm+=65){
  const f=getRoadFrame(rm);
  const lz=f.z-chunkCenter;
  const rOff=32.5+seeded(rm*29)*5.5;
  const rx=f.cx+f.rightX*rOff,rz=lz+f.rightZ*rOff;
  if(!isClearOfRoadCorridor(rx,chunkCenter+rz,11.0))continue;
  const sc=1.05+seeded(rm*13)*0.32;
  const ry=f.y-0.05;
  const rRot=f.angle-Math.PI*0.5;

  dummy.position.set(rx,ry+0.45,rz);
  dummy.rotation.set(0,rRot,0);
  dummy.scale.set(sc*1.25,1.0,sc*1.25);
  dummy.updateMatrix();
  resortPlinthMats.push(dummy.matrix.clone());

  dummy.position.set(rx,ry+3.55,rz);
  dummy.scale.set(sc*1.18,1.05,sc*1.18);
  dummy.updateMatrix();
  resortWallMats.push(dummy.matrix.clone());

  if(Math.floor(rm/65)%2===0){
   dummy.position.set(rx,ry+6.65,rz);
   dummy.scale.set(sc*0.98,0.95,sc*0.98);
   dummy.updateMatrix();
   resortNavyMats.push(dummy.matrix.clone());
  }

  const winY=Math.floor(rm/65)%2===0?4.6:2.8;
  dummy.position.set(rx-f.rightX*0.6,ry+winY,rz-f.rightZ*0.6);
  dummy.scale.set(sc*1.12,Math.floor(rm/65)%2===0?1.75:1.05,sc*1.12);
  dummy.updateMatrix();
  resortWinMats.push(dummy.matrix.clone());

  const roofY=Math.floor(rm/65)%2===0?8.2:4.85;
  dummy.position.set(rx,ry+roofY,rz);
  dummy.scale.set(sc*1.16,1.0,sc*1.16);
  dummy.updateMatrix();
  resortRoofMats.push(dummy.matrix.clone());
 }
 addInst(pa.kioskBaseGeo,pa.bldgWoodMat,stallBaseMats,true);
 addInst(pa.kioskRoofGeo,pa.bldgRoofMat,stallRoofMats,true);
 addInst(pa.cafePlinthGeo,pa.dividerSideMat,resortPlinthMats,true);
 addInst(pa.cafeBodyGeo,pa.bldgWallMat,resortWallMats,true);
 addInst(pa.cafeBodyGeo,pa.bldgNavyMat,resortNavyMats,true);
 addInst(pa.cafeWinGeo,pa.bldgWindowMat,resortWinMats,false);
 addInst(pa.cafeRoofGeo,pa.bldgRoofMat,resortRoofMats,true);

 // 11. Authentic Patenga Coastal Architecture (set cleanly behind tree belt on +1 inland side, ZERO BoxGeometry!)
 const patengaStructs=[
  {m:650, kind:"cafe", off:36.0},
  {m:1320, kind:"resort", off:42.0},
  {m:1980, kind:"cafe", off:35.5},
  {m:2400, kind:"watchtower", off:39.0},
  {m:3120, kind:"resort", off:41.5},
  {m:3640, kind:"kiosk", off:34.5}
 ];
 for(const ps of patengaStructs){
  if(ps.m<pStart||ps.m>=pEnd)continue;
  const f=getRoadFrame(ps.m);
  const lz=f.z-chunkCenter;
  const bx=f.cx+f.rightX*ps.off,bz=lz+f.rightZ*ps.off;
  if(!isClearOfRoadCorridor(bx,chunkCenter+bz,14.0))continue;
  const bGrp=new THREE.Group();
  if(ps.kind==="cafe"){
   const pl=new THREE.Mesh(pa.cafePlinthGeo,pa.dividerSideMat);pl.position.y=0.45;bGrp.add(pl);
   const bd=new THREE.Mesh(pa.cafeBodyGeo,pa.bldgWallMat);bd.position.y=3.55;bGrp.add(bd);
   const wn=new THREE.Mesh(pa.cafeWinGeo,pa.bldgWindowMat);wn.position.set(-0.6,2.7,0);bGrp.add(wn);
   const rf=new THREE.Mesh(pa.cafeRoofGeo,pa.bldgRoofMat);rf.position.y=4.7;bGrp.add(rf);
   for(const cx of [-4.4,4.4]){
    for(const cz of [-2.9,2.9]){
     const col=new THREE.Mesh(pa.cafeColGeo,pa.bldgWoodMat);col.position.set(cx,2.0,cz);bGrp.add(col);
    }
   }
  }else if(ps.kind==="resort"){
   const pl=new THREE.Mesh(pa.cafePlinthGeo,pa.dividerSideMat);pl.scale.set(1.45,1.0,1.45);pl.position.y=0.45;bGrp.add(pl);
   const f1=new THREE.Mesh(pa.cafeBodyGeo,pa.bldgWallMat);f1.scale.set(1.35,1.0,1.35);f1.position.y=3.55;bGrp.add(f1);
   const f2=new THREE.Mesh(pa.cafeBodyGeo,pa.bldgNavyMat);f2.scale.set(1.12,0.92,1.12);f2.position.y=6.55;bGrp.add(f2);
   const wn=new THREE.Mesh(pa.cafeWinGeo,pa.bldgWindowMat);wn.scale.set(1.25,1.8,1.25);wn.position.set(-0.8,4.6,0);bGrp.add(wn);
   const rf=new THREE.Mesh(pa.cafeRoofGeo,pa.bldgRoofMat);rf.scale.set(1.28,1.05,1.28);rf.position.y=8.1;bGrp.add(rf);
  }else if(ps.kind==="watchtower"){
   const bod=new THREE.Mesh(pa.cgBodyGeo,pa.bldgWallMat);bod.scale.set(1.0,1.55,1.0);bod.position.y=4.5;bGrp.add(bod);
   const dk=new THREE.Mesh(pa.cgDeckGeo,pa.bldgNavyMat);dk.position.y=9.4;bGrp.add(dk);
   const dm=new THREE.Mesh(pa.cgDomeGeo,pa.bldgWallMat);dm.position.y=9.8;bGrp.add(dm);
   const ms=new THREE.Mesh(pa.cgMastGeo,pa.bldgNavyMat);ms.position.set(0,13.2,0);bGrp.add(ms);
   const bl=new THREE.Mesh(pa.shipLightGeo,pa.shipLightMat);bl.scale.set(1.4,1.4,1.4);bl.position.set(0,15.8,0);bGrp.add(bl);
  }else{
   const kb=new THREE.Mesh(pa.kioskBaseGeo,pa.bldgWallMat);kb.position.y=1.2;bGrp.add(kb);
   const kr=new THREE.Mesh(pa.kioskRoofGeo,pa.bldgRoofMat);kr.position.y=3.1;bGrp.add(kr);
   const kl=new THREE.Mesh(pa.shipLightGeo,pa.bldgWindowMat);kl.position.set(-1.6,2.1,0);bGrp.add(kl);
  }
  bGrp.position.set(bx,f.y-0.05,bz);
  bGrp.rotation.y=f.angle-Math.PI*0.5;
  group.add(bGrp);
 }

 // 12. Masterclass Patenga Landmarks: "I Love Patenga" Archway, Sampan Boats, Fuchka/Dab Carts, Channel Buoys, Airport Approach & Lighthouse (ZERO BoxGeometry!)
 // 12A. "I LOVE PATENGA" Monument & Sea-Beach Welcome Archway (m = 320m, 1650m)
 for(const am of [320,1650]){
  if(am>=startM&&am<endM){
   const f=getRoadFrame(am);const rw=getZoneRoadWidth(am);
   const px=f.cx-f.rightX*(rw*0.5+4.6), pz=(f.z-chunkCenter)-f.rightZ*(rw*0.5+4.6);
   const ag=new THREE.Group();
   const arch=new THREE.Mesh(pa.archTubeGeo,pa.railingMat);ag.add(arch);
   const pl=new THREE.Mesh(pa.archPlaqueGeo,pa.iLoveMat);pl.position.set(0,5.35,0);ag.add(pl);
   const plinth=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.4,0.45,12),pa.seaWallMat);plinth.position.set(0,0.22,-3.6);ag.add(plinth);
   const heart=new THREE.Mesh(pa.heartGeo,pa.heartRedMat);heart.scale.set(1.5,1.5,1.5);heart.position.set(0,1.65,-3.6);ag.add(heart);
   ag.position.set(px,f.y,pz);ag.rotation.y=f.angle+Math.PI*0.5;group.add(ag);
  }
 }

 // 12B. Traditional Chattogram Sampan Boats on Sand & Shallow Surf (m = 420, 1180, 2050, 2950)
 for(const sm of [420,1180,2050,2950]){
  if(sm>=startM&&sm<endM){
   const f=getRoadFrame(sm);const rw=getZoneRoadWidth(sm);
   const sOff=rw*0.5+23.5;
   const sx=f.cx-f.rightX*sOff, sz=(f.z-chunkCenter)-f.rightZ*sOff;
   const sg=new THREE.Group();
   const hull=new THREE.Mesh(pa.sampanHullGeo,pa.sampanWoodMat);sg.add(hull);
   const trim=new THREE.Mesh(pa.sampanHullGeo,pa.sampanTrimMat);trim.scale.set(1.03,0.38,1.01);trim.position.y=0.22;sg.add(trim);
   const canopy=new THREE.Mesh(pa.sampanCanopyGeo,pa.sampanBambooMat);canopy.position.set(0,0.12,-0.2);sg.add(canopy);
   sg.position.set(sx,f.y-0.55,sz);sg.rotation.set(0.06,f.angle+0.42,0.08);
   group.add(sg);
  }
 }

 // 12C. Fuchka, Chotpoti & Green Coconut (Dab) Street Carts along Promenade
 for(let cm=Math.max(180,Math.ceil(startM/260)*260);cm<endM;cm+=260){
  const f=getRoadFrame(cm);const rw=getZoneRoadWidth(cm);
  const cx=f.cx-f.rightX*(rw*0.5+6.1), cz=(f.z-chunkCenter)-f.rightZ*(rw*0.5+6.1);
  const cg=new THREE.Group();
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.88,0.72,10),pa.sampanTrimMat);base.position.y=0.68;cg.add(base);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.12,0.10,10),pa.bldgWallMat);top.position.y=1.08;cg.add(top);
  const umb=new THREE.Mesh(new THREE.ConeGeometry(1.45,0.52,8),pa.umbRedMat);umb.position.y=2.45;cg.add(umb);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.5,6),pa.poleMat);pole.position.y=1.75;cg.add(pole);
  for(const wx of [-0.75,0.75]){
   const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.12,10),pa.poleMat);wh.rotation.z=Math.PI*0.5;wh.position.set(wx,0.28,0);cg.add(wh);
  }
  for(let d=0;d<4;d++){
   const dab=new THREE.Mesh(new THREE.SphereGeometry(0.14,7,6),pa.palmLeafMat);dab.position.set(-0.35+d*0.22,1.24,0.25);cg.add(dab);
  }
  cg.position.set(cx,f.y+0.02,cz);cg.rotation.y=f.angle;group.add(cg);
 }

 // 12D. Offshore Channel Navigation Buoys (bobbing in Bay of Bengal)
 for(const bm of [500,1400,2300,3300]){
  if(bm>=startM&&bm<endM){
   const f=getRoadFrame(bm);const rw=getZoneRoadWidth(bm);
   const bx=f.cx-f.rightX*(rw*0.5+85), bz=(f.z-chunkCenter)-f.rightZ*(rw*0.5+85);
   const bg2=new THREE.Group();
   const bMat=(bm%1000===500)?pa.buoyRedMat:pa.buoyGreenMat;
   const floatDrum=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.45,1.2,10),bMat);bg2.add(floatDrum);
   const tower=new THREE.Mesh(new THREE.ConeGeometry(0.85,2.4,6),bMat);tower.position.y=1.8;bg2.add(tower);
   const beacon=new THREE.Mesh(new THREE.SphereGeometry(0.28,8,6),pa.beaconGlowMat);beacon.position.y=3.1;bg2.add(beacon);
   bg2.position.set(bx,f.y-1.05,bz);bg2.userData.baseY=f.y-1.05;bg2.userData.bobPhase=seeded(bm)*6.28;
   group.add(bg2);
   if(!window._patengaShipMeshes)window._patengaShipMeshes=[];
   window._patengaShipMeshes.push(bg2);
  }
 }

 // 12E. Shah Amanat Airport Runway Approach Lights & Low-Flying Landing Airliner (m = 1100..2300)
 for(let am=Math.max(1100,Math.ceil(startM/180)*180);am<=Math.min(endM-1,2250);am+=180){
  const f=getRoadFrame(am);const rw=getZoneRoadWidth(am);
  const ax=f.cx+f.rightX*(rw*0.5+28), az=(f.z-chunkCenter)+f.rightZ*(rw*0.5+28);
  const app=new THREE.Group();
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.20,9.5,6),pa.gantrySteelMat);mast.position.y=4.75;app.add(mast);
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,3.6,6),pa.gantrySteelMat);bar.rotation.z=Math.PI*0.5;bar.position.y=9.4;app.add(bar);
  for(const lx of [-1.4,0,1.4]){
   const blb=new THREE.Mesh(new THREE.SphereGeometry(0.24,8,6),pa.beaconGlowMat);blb.position.set(lx,9.55,0);app.add(blb);
  }
  app.position.set(ax,f.y,az);app.rotation.y=f.angle;group.add(app);
 }
 if(1680>=startM&&1680<endM){
  const f=getRoadFrame(1680);
  const plane=new THREE.Group();
  const body=new THREE.Mesh(pa.fuselageGeo,pa.planeBodyMat);plane.add(body);
  // Swept-back main wings with slight dihedral + blended winglets + flap-track fairings
  const lWing=new THREE.Mesh(pa.wingGeo,pa.planeWingMat);
  lWing.position.set(0,-0.28,1.2);lWing.rotation.z=0.045;plane.add(lWing);
  const rWing=new THREE.Mesh(pa.wingGeo,pa.planeWingMat);
  rWing.scale.y=-1;rWing.rotation.z=Math.PI-0.045;rWing.position.set(0,-0.28,1.2);plane.add(rWing);
  for(const sx of [-1,1]){
   // Upward blended winglet
   const wl=new THREE.Mesh(new THREE.BoxGeometry(0.14,1.65,1.25),pa.planeTailMat);
   wl.position.set(sx*15.2,0.72,-2.6);wl.rotation.z=sx*-0.22;wl.rotation.x=-0.35;plane.add(wl);
   // Flap-track fairings under wing
   for(const fz of [5.8,9.8]){
    const pod=new THREE.Mesh(new THREE.CapsuleGeometry(0.16,1.15,4,8),pa.planeWingMat);
    pod.rotation.x=Math.PI*0.5;pod.position.set(sx*fz,-0.46,-0.9-fz*0.2);plane.add(pod);
   }
   // High-bypass turbofan engine nacelle (cowling + chrome intake lip + dark fan + exhaust cone)
   const ex=sx*5.1, ey=-1.05, ez=0.8;
   const cowl=new THREE.Mesh(new THREE.CylinderGeometry(0.78,0.68,3.2,16),pa.planeWingMat);
   cowl.rotation.x=Math.PI*0.5;cowl.position.set(ex,ey,ez);plane.add(cowl);
   const lip=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.08,8,18),pa.planeChromeMat);
   lip.position.set(ex,ey,ez+1.58);plane.add(lip);
   const fan=new THREE.Mesh(new THREE.CylinderGeometry(0.68,0.68,0.2,14),pa.planeDarkMat);
   fan.rotation.x=Math.PI*0.5;fan.position.set(ex,ey,ez+1.48);plane.add(fan);
   const noz=new THREE.Mesh(new THREE.ConeGeometry(0.45,1.1,12),pa.planeDarkMat);
   noz.rotation.x=-Math.PI*0.5;noz.position.set(ex,ey,ez-1.85);plane.add(noz);
   // Wingtip navigation lights (Red port, Green starboard)
   const navMat=new THREE.MeshBasicMaterial({color:sx<0?0xff2222:0x22ff55});
   const navDot=new THREE.Mesh(new THREE.SphereGeometry(0.22,8,8),navMat);
   navDot.position.set(sx*15.25,0.05,-2.5);plane.add(navDot);
  }
  // Vertical tail fin + red/green stripe + horizontal stabilizers
  const tail=new THREE.Mesh(pa.tailFinGeo,pa.planeTailMat);tail.position.set(0,1.15,-10.2);plane.add(tail);
  const hStabL=new THREE.Mesh(pa.hStabGeo,pa.planeWingMat);hStabL.position.set(0,0.45,-11.0);plane.add(hStabL);
  const hStabR=new THREE.Mesh(pa.hStabGeo,pa.planeWingMat);hStabR.scale.y=-1;hStabR.rotation.z=Math.PI;hStabR.position.set(0,0.45,-11.0);plane.add(hStabR);
  // Deployed landing gear for airport approach
  for(const [gx,gz] of [[0,9.8],[-2.2,-0.6],[2.2,-0.6]]){
   const strut=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,1.5,6),pa.planeChromeMat);
   strut.position.set(gx,-1.85,gz);plane.add(strut);
   const tire=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.38,0.24,10),pa.planeDarkMat);
   tire.rotation.z=Math.PI*0.5;tire.position.set(gx,-2.55,gz);plane.add(tire);
  }
  // Bright landing headlight sprite on nose gear
  const lndGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowSpriteTex,color:0xfff6d6,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false}));
  lndGlow.scale.set(5.5,5.5,1);lndGlow.position.set(0,-1.8,10.2);plane.add(lndGlow);

  const px=f.cx+f.rightX*95, pz=(f.z-chunkCenter)+f.rightZ*95;
  plane.position.set(px,f.y+58,pz);
  plane.userData={baseX:px,baseY:f.y+58,baseZ:pz,yaw:f.angle-2.45,phase:0.25,lndGlow};
  group.add(plane);
  if(!window._patengaAirliners)window._patengaAirliners=[];
  window._patengaAirliners.push(plane);
 }

 // 12F. Patenga Coastal Lighthouse Tower (m = 2400m)
 if(2400>=startM&&2400<endM){
  const f=getRoadFrame(2400);const rw=getZoneRoadWidth(2400);
  const lx=f.cx+f.rightX*(rw*0.5+36), lz=(f.z-chunkCenter)+f.rightZ*(rw*0.5+36);
  const lh=new THREE.Group();
  const base=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.8,2.2,12),pa.seaWallMat);base.position.y=1.1;lh.add(base);
  for(let seg=0;seg<5;seg++){
   const rB=3.4-seg*0.36, rT=3.4-(seg+1)*0.36;
   const band=new THREE.Mesh(new THREE.CylinderGeometry(rT,rB,4.2,14),seg%2===0?pa.lhRedMat:pa.bldgWallMat);
   band.position.y=2.2+2.1+seg*4.2;lh.add(band);
  }
  const gal=new THREE.Mesh(new THREE.CylinderGeometry(2.1,1.7,0.7,14),pa.railingMat);gal.position.y=23.5;lh.add(gal);
  const lantern=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,2.2,12),pa.beaconGlowMat);lantern.position.y=24.8;lh.add(lantern);
  const cap=new THREE.Mesh(new THREE.ConeGeometry(1.55,1.6,12),pa.lhRedMat);cap.position.y=26.7;lh.add(cap);
  const beamHolder=new THREE.Group();beamHolder.position.y=24.9;
  const beamCone=new THREE.Mesh(new THREE.ConeGeometry(7.5,58,12,1,true),pa.lhBeamMat);
  beamCone.rotation.z=Math.PI*0.5;beamCone.position.x=29;beamHolder.add(beamCone);
  lh.add(beamHolder);
  if(!window._patengaBeams)window._patengaBeams=[];
  window._patengaBeams.push(beamHolder);
  lh.position.set(lx,f.y,lz);group.add(lh);
 }
}

function buildContinuousRoadGeometry(startM,endM,chunkCenter,steps,roadMat,isMountain,hasDividerAt){
 const group=new THREE.Group();
 const roadPos=[],roadCol=[],roadUvs=[],roadIdx=[],roadProfAttr=[],roadMetaAttr=[];
 const leftLinePos=[],leftLineIdx=[],leftYellowIdx=[],rightLinePos=[],rightLineIdx=[],rightYellowIdx=[];
 const leftApronPos=[],leftApronCol=[],leftApronUvs=[],leftApronIdx=[],rightApronPos=[],rightApronCol=[],rightApronUvs=[],rightApronIdx=[];
 const leftShoulderPos=[],leftShoulderCol=[],leftShoulderUvs=[],leftShoulderIdx=[],rightShoulderPos=[],rightShoulderCol=[],rightShoulderUvs=[],rightShoulderIdx=[];
 const leftCurbPos=[],leftCurbIdx=[],rightCurbPos=[],rightCurbIdx=[];
 const skirtPos=[],skirtIdx=[];
 const centerYellowPos=[],centerYellowIdx=[];
 const laneDashPos=[],laneDashIdx=[];

 // 14-band high-density lateral terrain distances (dense 4m-50m slope bands + 420m far ridge closure!)
 const APRON_BANDS=[0, 1.4, 3.2, 5.8, 9.2, 14.0, 21.0, 32.0, 48.0, 72.0, 104.0, 146.0, 198.0, 260.0, 340.0, 420.0];
 const bandCount=APRON_BANDS.length; // 8 vertices per slice per side

 for(let i=0;i<=steps;i++){
  const t=i/steps;
  const m=THREE.MathUtils.lerp(startM,endM,t);
  const f=getRoadFrame(m);
  const localZ=f.z-chunkCenter;
  const rw=getZoneRoadWidth(m);
  const halfW=rw*0.5;
  const y=f.y;
  const env=resolveEnvironmentAt(m);
  const mtnW=env.weights.mountain;

  // 5-Vertex Cambered & Banked Asphalt Ribbon (Camber Crown + Mountain Superelevation)
  const rTint=getBlendedBiomeTableColor(ROAD_BIOME_TINTS,m);
  const rVar=0.96+0.06*Math.sin(m*0.045);
  const rsw=env.roadSurfaceWeights;
  const isBridgeDeck=getFlyoverDeckY(m)>0.05?1.0:0.0;
  const vCoord=m*0.08;
  const latFracs=[-1.0,-0.5,0.0,0.5,1.0];
  for(let li=0;li<5;li++){
   const lfFrac=latFracs[li];
   const lOff=halfW*lfFrac;
   const ly=y+getRoadSurfaceDeltaY(m,lOff);
   roadPos.push(f.cx+f.rightX*lOff,ly,localZ+f.rightZ*lOff);
   roadCol.push(rTint[0]*rVar,rTint[1]*rVar,rTint[2]*rVar);
   roadProfAttr.push(rsw[0],rsw[1],rsw[2],rsw[3]);
   roadMetaAttr.push(isBridgeDeck,lfFrac);
   roadUvs.push((lfFrac+1.0)*0.5,vCoord);
  }

  // Solid White Edge Lines (strictly flush with cambered/banked road surface)
  const lEdgeY=y+getRoadSurfaceDeltaY(m,-(halfW-0.44))+0.026;
  const rEdgeY=y+getRoadSurfaceDeltaY(m,(halfW-0.44))+0.026;
  leftLinePos.push(
   f.cx-f.rightX*(halfW-0.34),lEdgeY,localZ-f.rightZ*(halfW-0.34),
   f.cx-f.rightX*(halfW-0.54),lEdgeY,localZ-f.rightZ*(halfW-0.54)
  );
  rightLinePos.push(
   f.cx+f.rightX*(halfW-0.54),rEdgeY,localZ+f.rightZ*(halfW-0.54),
   f.cx+f.rightX*(halfW-0.34),rEdgeY,localZ+f.rightZ*(halfW-0.34)
  );

  // Smooth per-slice Curb (urban only; hill roads transition flush into laterite red-earth shoulder!)
  const curbW=THREE.MathUtils.lerp(2.4,0.28,mtnW);
  const curbH=THREE.MathUtils.lerp(0.22,0.015,mtnW);
  const cIn=halfW+0.05;
  const cOut=halfW+curbW;
  let openLeftCurb=false,openRightCurb=false;
  if(isIntersectionAt(m)){
   openLeftCurb=true;
   openRightCurb=true;
  }
  if((m>=7690&&m<=7855)||(m>=10945&&m<=11110)){
   openLeftCurb=true;
  }
  for(const br of BRANCH_ROUTES){
   const inMouth=(m>=br.entryM-16&&m<=br.entryM+115)||(m>=br.exitM-115&&m<=br.exitM+28);
   if(inMouth){
    if(br.side<0)openLeftCurb=true;
    else openRightCurb=true;
   }
  }
  const isPatengaSlice=env.zoneId==="patenga";
  const lBankY=y+getRoadSurfaceDeltaY(m,-halfW);
  const rBankY=y+getRoadSurfaceDeltaY(m,halfW);
  const lCurbTop=(openLeftCurb||isPatengaSlice)?(lBankY-3.6):(lBankY+curbH);
  const lCurbBot=(openLeftCurb||isPatengaSlice)?(lBankY-3.8):(lBankY-0.12);
  const rCurbTop=openRightCurb?(rBankY-0.35):(rBankY+curbH);
  const rCurbBot=openRightCurb?(rBankY-0.45):(rBankY-0.12);
  leftCurbPos.push(
   f.cx-f.rightX*cOut,lCurbBot,localZ-f.rightZ*cOut,
   f.cx-f.rightX*cIn,lCurbBot,localZ-f.rightZ*cIn,
   f.cx-f.rightX*cIn,lCurbTop,localZ-f.rightZ*cIn,
   f.cx-f.rightX*cOut,lCurbTop,localZ-f.rightZ*cOut
  );
  rightCurbPos.push(
   f.cx+f.rightX*cIn,rCurbBot,localZ+f.rightZ*cIn,
   f.cx+f.rightX*cOut,rCurbBot,localZ+f.rightZ*cOut,
   f.cx+f.rightX*cOut,rCurbTop,localZ+f.rightZ*cOut,
   f.cx+f.rightX*cIn,rCurbTop,localZ+f.rightZ*cIn
  );

  // Dusty Soil / Gravel Road Shoulders with world-space UVs (Phase 02-D)
  const shIn=cOut;
  const shOut=cOut+1.65;
  const apIn=shOut;
  const shDrop=THREE.MathUtils.lerp(0.14,0.03,mtnW);
  const leftInnerY=(openLeftCurb||isPatengaSlice)?(lBankY-3.9):(lBankY-shDrop);
  const rightInnerY=openRightCurb?(rBankY-0.55):(rBankY-shDrop);
  const shTintRaw=getBlendedBiomeTableColor(SHOULDER_BIOME_TINTS,m);
  const shTint=[
   THREE.MathUtils.lerp(shTintRaw[0],0.56,mtnW*0.72),
   THREE.MathUtils.lerp(shTintRaw[1],0.34,mtnW*0.72),
   THREE.MathUtils.lerp(shTintRaw[2],0.22,mtnW*0.72)
  ];
  const lShOutX=f.cx-f.rightX*shOut, lShOutZ=localZ-f.rightZ*shOut;
  const lShInX=f.cx-f.rightX*shIn, lShInZ=localZ-f.rightZ*shIn;
  const rShInX=f.cx+f.rightX*shIn, rShInZ=localZ+f.rightZ*shIn;
  const rShOutX=f.cx+f.rightX*shOut, rShOutZ=localZ+f.rightZ*shOut;
  leftShoulderPos.push(lShOutX,leftInnerY-0.02,lShOutZ, lShInX,leftInnerY,lShInZ);
  leftShoulderCol.push(shTint[0],shTint[1],shTint[2], shTint[0],shTint[1],shTint[2]);
  leftShoulderUvs.push(lShOutX*0.08,(chunkCenter+lShOutZ)*0.08, lShInX*0.08,(chunkCenter+lShInZ)*0.08);
  rightShoulderPos.push(rShInX,rightInnerY,rShInZ, rShOutX,rightInnerY-0.02,rShOutZ);
  rightShoulderCol.push(shTint[0],shTint[1],shTint[2], shTint[0],shTint[1],shTint[2]);
  rightShoulderUvs.push(rShInX*0.08,(chunkCenter+rShInZ)*0.08, rShOutX*0.08,(chunkCenter+rShOutZ)*0.08);

  // Continuous 7-Band World-Space Terrain Apron (Phase 02-B: chunk-seamless, zero abrupt pops)
  const bTint=getApronBiomeTint(m);
  const isUrbanSlice=isUrbanMetroZoneAt(m);
  const isTigerpassSlice=env.zoneId==="tigerpass";
  for(let bIdx=bandCount-1;bIdx>=0;bIdx--){
   const dOut=apIn+APRON_BANDS[bIdx];
   const wx=f.cx-f.rightX*dOut;
   const wz=f.z-f.rightZ*dOut;
   const lz=localZ-f.rightZ*dOut;
   let vy;
   if(bIdx===0){
    vy=leftInnerY-0.02;
   }else{
    const baseOff=getContinuousTerrainOffset(wx,wz,m,-1,dOut,rw,env);
    vy=isPatengaSlice?(y-4.2):(openLeftCurb?THREE.MathUtils.lerp(y-0.58,y+baseOff,THREE.MathUtils.smoothstep(APRON_BANDS[bIdx],0,14)):(y+baseOff));
   }
   const shade=isUrbanSlice?(0.93+0.09*terrainNoise2D(wx*0.03,wz*0.03)):(0.90+0.14*terrainNoise2D(wx*0.025,wz*0.025));
   let cR=bTint[0],cG=bTint[1],cB=bTint[2];
   if(isUrbanSlice){
    const grassPatch=THREE.MathUtils.clamp(0.45+0.55*terrainNoise2D(wx*0.022,wz*0.022),0,1);
    if(bIdx===3||bIdx===4){
     cR=THREE.MathUtils.lerp(cR,0.62,0.32*grassPatch);cG=THREE.MathUtils.lerp(cG,0.65,0.32*grassPatch);cB=THREE.MathUtils.lerp(cB,0.50,0.32*grassPatch);
    }else if(bIdx===5||bIdx===6){
     cR=THREE.MathUtils.lerp(cR,0.40,0.68*grassPatch);cG=THREE.MathUtils.lerp(cG,0.56,0.68*grassPatch);cB=THREE.MathUtils.lerp(cB,0.31,0.68*grassPatch);
    }else if(bIdx>=7){
     const hT=THREE.MathUtils.smoothstep(bIdx,6,11);
     cR=THREE.MathUtils.lerp(cR,0.28,0.78+0.22*hT);cG=THREE.MathUtils.lerp(cG,0.48,0.78+0.22*hT);cB=THREE.MathUtils.lerp(cB,0.22,0.78+0.22*hT);
    }
   }
   if((env.zoneId==="kaptai"||env.zoneId==="ghagra_sitapahar"||env.zoneId==="rangamati"||env.zoneId==="chunati"||isTigerpassSlice)&&bIdx<=2){
    const shT=1.0-(bIdx*0.32);
    cR=THREE.MathUtils.lerp(cR,0.52,shT);cG=THREE.MathUtils.lerp(cG,0.31,shT);cB=THREE.MathUtils.lerp(cB,0.19,shT);
   }
   if(isTigerpassSlice&&bIdx>=5){
    const hT=THREE.MathUtils.smoothstep(bIdx,4,10);
    cR=THREE.MathUtils.lerp(cR,0.32,hT);cG=THREE.MathUtils.lerp(cG,0.50,hT);cB=THREE.MathUtils.lerp(cB,0.24,hT);
   }
   leftApronPos.push(wx,vy,lz);
   leftApronUvs.push(wx*(isUrbanSlice?0.09:0.04),wz*(isUrbanSlice?0.09:0.04));
   leftApronCol.push(cR*shade,cG*shade,cB*shade);
  }
  for(let bIdx=0;bIdx<bandCount;bIdx++){
   const dOut=apIn+APRON_BANDS[bIdx];
   const wx=f.cx+f.rightX*dOut;
   const wz=f.z+f.rightZ*dOut;
   const lz=localZ+f.rightZ*dOut;
   let vy;
   if(bIdx===0){
    vy=rightInnerY-0.02;
   }else{
    const baseOff=getContinuousTerrainOffset(wx,wz,m,1,dOut,rw,env);
    vy=openRightCurb?THREE.MathUtils.lerp(y-0.58,y+baseOff,THREE.MathUtils.smoothstep(APRON_BANDS[bIdx],0,14)):(y+baseOff);
   }
   const shade=isUrbanSlice?(0.93+0.09*terrainNoise2D(wx*0.03,wz*0.03)):(0.90+0.14*terrainNoise2D(wx*0.025,wz*0.025));
   let cR=bTint[0],cG=bTint[1],cB=bTint[2];
   if(isUrbanSlice){
    const grassPatch=THREE.MathUtils.clamp(0.45+0.55*terrainNoise2D(wx*0.022,wz*0.022),0,1);
    if(bIdx===3||bIdx===4){
     cR=THREE.MathUtils.lerp(cR,0.62,0.32*grassPatch);cG=THREE.MathUtils.lerp(cG,0.65,0.32*grassPatch);cB=THREE.MathUtils.lerp(cB,0.50,0.32*grassPatch);
    }else if(bIdx===5||bIdx===6){
     cR=THREE.MathUtils.lerp(cR,0.40,0.68*grassPatch);cG=THREE.MathUtils.lerp(cG,0.56,0.68*grassPatch);cB=THREE.MathUtils.lerp(cB,0.31,0.68*grassPatch);
    }else if(bIdx>=7){
     const hT=THREE.MathUtils.smoothstep(bIdx,6,11);
     cR=THREE.MathUtils.lerp(cR,0.28,0.78+0.22*hT);cG=THREE.MathUtils.lerp(cG,0.48,0.78+0.22*hT);cB=THREE.MathUtils.lerp(cB,0.22,0.78+0.22*hT);
    }
   }
   if(isTigerpassSlice&&bIdx>=5){
    const hT=THREE.MathUtils.smoothstep(bIdx,4,10);
    cR=THREE.MathUtils.lerp(cR,0.32,hT);cG=THREE.MathUtils.lerp(cG,0.50,hT);cB=THREE.MathUtils.lerp(cB,0.24,hT);
   }else if((env.zoneId==="marinedrive"||env.zoneId==="inani")&&bIdx>=2){
    const hT=THREE.MathUtils.smoothstep(bIdx,1,4);
    cR=THREE.MathUtils.lerp(cR,0.28,hT);cG=THREE.MathUtils.lerp(cG,0.48,hT);cB=THREE.MathUtils.lerp(cB,0.20,hT);
   }
   rightApronPos.push(wx,vy,lz);
   rightApronUvs.push(wx*(isUrbanSlice?0.09:0.04),wz*(isUrbanSlice?0.09:0.04));
   rightApronCol.push(cR*shade,cG*shade,cB*shade);
  }

  // Road Embankment Skirt so elevated hill roads never float
  const skirtBottom=Math.min(-1.2,y-18.0);
  skirtPos.push(
   f.cx-f.rightX*(halfW+0.8),skirtBottom,localZ-f.rightZ*(halfW+0.8),
   f.cx-f.rightX*(halfW+0.8),y-0.05,localZ-f.rightZ*(halfW+0.8),
   f.cx+f.rightX*(halfW+0.8),y-0.05,localZ+f.rightZ*(halfW+0.8),
   f.cx+f.rightX*(halfW+0.8),skirtBottom,localZ+f.rightZ*(halfW+0.8)
  );

  if(i<steps){
   const br5=i*5;
   for(let lk=0;lk<4;lk++){
    roadIdx.push(br5+lk,br5+lk+1,br5+5+lk, br5+lk+1,br5+5+lk+1,br5+5+lk);
   }
   const b=i*2;
   if(m<4000){
    leftYellowIdx.push(b,b+1,b+2, b+1,b+3,b+2);
    rightYellowIdx.push(b,b+1,b+2, b+1,b+3,b+2);
   }else{
    leftLineIdx.push(b,b+1,b+2, b+1,b+3,b+2);
    rightLineIdx.push(b,b+1,b+2, b+1,b+3,b+2);
   }
   leftShoulderIdx.push(b,b+1,b+2, b+1,b+3,b+2);
   rightShoulderIdx.push(b,b+1,b+2, b+1,b+3,b+2);
   const ab=i*bandCount;
   for(let k=0;k<bandCount-1;k++){
    leftApronIdx.push(ab+k,ab+k+1,ab+bandCount+k, ab+k+1,ab+bandCount+k+1,ab+bandCount+k);
    rightApronIdx.push(ab+k,ab+k+1,ab+bandCount+k, ab+k+1,ab+bandCount+k+1,ab+bandCount+k);
   }

   const b4=i*4;
   leftCurbIdx.push(
    b4+2,b4+6,b4+3, b4+3,b4+6,b4+7,
    b4+1,b4+5,b4+2, b4+2,b4+5,b4+6,
    b4+3,b4+7,b4+0, b4+0,b4+7,b4+4
   );
   rightCurbIdx.push(
    b4+2,b4+6,b4+3, b4+3,b4+6,b4+7,
    b4+1,b4+5,b4+2, b4+2,b4+5,b4+6,
    b4+3,b4+7,b4+0, b4+0,b4+7,b4+4
   );
   skirtIdx.push(
    b4+0,b4+4,b4+1, b4+1,b4+4,b4+5,
    b4+2,b4+6,b4+3, b4+3,b4+6,b4+7
   );
  }
 }

 const makeMesh=(pos,idx,mat,uv=null,cast=false,recv=true,col=null)=>{
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  if(uv)g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  if(col)g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m=new THREE.Mesh(g,mat);
  m.castShadow=cast;
  m.receiveShadow=recv;
  group.add(m);
  return m;
 };

 const mainRoadMesh=makeMesh(roadPos,roadIdx,roadMat,roadUvs,false,true,roadCol);
 mainRoadMesh.geometry.setAttribute("aRoadProfile",new THREE.Float32BufferAttribute(roadProfAttr,4));
 mainRoadMesh.geometry.setAttribute("aRoadMeta",new THREE.Float32BufferAttribute(roadMetaAttr,2));
 mainRoadMesh.userData.roadSurfaceRole="main";
 if(leftLineIdx.length>0)makeMesh(leftLinePos,leftLineIdx,M.line,null,false,false).userData.roadSurfaceRole="road_marking";
 if(leftYellowIdx.length>0)makeMesh(leftLinePos,leftYellowIdx,M.yellow,null,false,false).userData.roadSurfaceRole="road_marking";
 if(rightLineIdx.length>0)makeMesh(rightLinePos,rightLineIdx,M.line,null,false,false).userData.roadSurfaceRole="road_marking";
 if(rightYellowIdx.length>0)makeMesh(rightLinePos,rightYellowIdx,M.yellow,null,false,false).userData.roadSurfaceRole="road_marking";
 makeMesh(leftCurbPos,leftCurbIdx,isMountain?M.flyoverConcrete:M.sidewalk,null,false,true).userData.roadSurfaceRole="road_struct";
 makeMesh(rightCurbPos,rightCurbIdx,isMountain?M.flyoverConcrete:M.sidewalk,null,false,true).userData.roadSurfaceRole="road_struct";
 makeMesh(leftShoulderPos,leftShoulderIdx,M.shoulderVertexMat,leftShoulderUvs,false,true,leftShoulderCol).userData.roadSurfaceRole="road_struct";
 makeMesh(rightShoulderPos,rightShoulderIdx,M.shoulderVertexMat,rightShoulderUvs,false,true,rightShoulderCol).userData.roadSurfaceRole="road_struct";
 const useUrbanApronMat=isUrbanMetroZoneAt((startM+endM)*0.5);
 const activeApronMat=useUrbanApronMat?M.urbanApronVertexMat:M.apronVertexMat;
 makeMesh(leftApronPos,leftApronIdx,activeApronMat,leftApronUvs,false,true,leftApronCol).userData.roadSurfaceRole="road_apron";
 makeMesh(rightApronPos,rightApronIdx,activeApronMat,rightApronUvs,false,true,rightApronCol).userData.roadSurfaceRole="road_apron";
 makeMesh(skirtPos,skirtIdx,isMountain?M.rockFace:M.flyoverConcrete,null,false,false).userData.roadSurfaceRole="road_struct";

 // Discrete Crisp Lane Dashes, Double/Dashed Center Yellow Lines & Cat's Eyes (ZERO vertex-dipping!)
 const pushQuad=(posArr,idxArr,f1,f2,lz1,lz2,y1,y2,off,halfThick)=>{
  const base=posArr.length/3;
  posArr.push(
   f1.cx+f1.rightX*(off-halfThick),y1,lz1+f1.rightZ*(off-halfThick),
   f1.cx+f1.rightX*(off+halfThick),y1,lz1+f1.rightZ*(off+halfThick),
   f2.cx+f2.rightX*(off-halfThick),y2,lz2+f2.rightZ*(off-halfThick),
   f2.cx+f2.rightX*(off+halfThick),y2,lz2+f2.rightZ*(off+halfThick)
  );
  idxArr.push(base,base+1,base+2, base+1,base+3,base+2);
 };

 // 1. White Dashed Lane Lines (3.5m dash + 4.5m gap = 8m) — active both on open road AND under elevated flyover!
 for(let dm=startM;dm<endM-1.5;dm+=8){
  const m1=dm,m2=Math.min(endM,dm+3.5);
  const midM=(m1+m2)*0.5;
  const fDeckY=getFlyoverDeckY(midM);
  if(isIntersectionAt(midM)||isBlockedRoadFeatureAt(midM)||(fDeckY>0.05&&fDeckY<=2.2))continue;
  const rw=getZoneRoadWidth(midM);
  if(rw<24)continue;
  const f1=getRoadFrame(m1),f2=getRoadFrame(m2);
  const lz1=f1.z-chunkCenter,lz2=f2.z-chunkCenter;
  const laneLineOffsets=(fDeckY>2.2)
   ?((rw>=27)?[-9.5,-5.3,5.3,9.5]:[-6.6,6.6])
   :((rw>=27)?[-9.4,-5.2,5.2,9.4]:[-6.4,6.4]);
  const dashHalf=(midM<4000)?0.105:0.09;
  for(const off of laneLineOffsets){
   const y1=f1.y+getRoadSurfaceDeltaY(m1,off)+0.028;
   const y2=f2.y+getRoadSurfaceDeltaY(m2,off)+0.028;
   pushQuad(laneDashPos,laneDashIdx,f1,f2,lz1,lz2,y1,y2,off,dashHalf);
   if(Math.round(dm)%16===0&&graphicsQuality!=="low"){
    const stud=addBox(group,0.13,0.04,0.18,M.headLampOn,f1.cx+f1.rightX*off,y1+0.01,lz1+f1.rightZ*off,false);
    stud.rotation.y=f1.angle;
   }
  }
 }

 // 2. Center Yellow Markings (Median Edge Lines, Under-Flyover Enclosure Edge Lines, Double Solid Yellow, or Dashed Passing Yellow)
 for(let ym=startM;ym<endM-0.5;ym+=4){
  const m1=ym,m2=Math.min(endM,ym+4);
  const midM=(m1+m2)*0.5;
  const fDeckY=getFlyoverDeckY(midM);
  const underFlyIsland=(fDeckY>2.2&&!isIntersectionAt(midM)&&!isBlockedRoadFeatureAt(midM)&&(midM%160)>=10);
  const divType=hasDividerAt(midM);
  if(divType===0&&!underFlyIsland)continue;
  const f1=getRoadFrame(m1),f2=getRoadFrame(m2);
  const lz1=f1.z-chunkCenter,lz2=f2.z-chunkCenter;
  const y1c=f1.y+getRoadSurfaceDeltaY(m1,0)+0.028,y2c=f2.y+getRoadSurfaceDeltaY(m2,0)+0.028;
  if(underFlyIsland){
   pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,f1.y+getRoadSurfaceDeltaY(m1,-1.42)+0.028,f2.y+getRoadSurfaceDeltaY(m2,-1.42)+0.028,-1.42,0.075);
   pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,f1.y+getRoadSurfaceDeltaY(m1,1.42)+0.028,f2.y+getRoadSurfaceDeltaY(m2,1.42)+0.028,1.42,0.075);
  }else if(divType===1){
   const dProf=getDividerProfile(midM);
   const yOff=dProf.halfW+0.20;
   const cyHalf=(midM<4000)?0.088:0.075;
   pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,f1.y+getRoadSurfaceDeltaY(m1,-yOff)+0.028,f2.y+getRoadSurfaceDeltaY(m2,-yOff)+0.028,-yOff,cyHalf);
   pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,f1.y+getRoadSurfaceDeltaY(m1,yOff)+0.028,f2.y+getRoadSurfaceDeltaY(m2,yOff)+0.028,yOff,cyHalf);
  }else if(divType===2){
   const areaY=getArea(midM);
   const angDiff=Math.abs(getRoadTangentAngle(f1.z-24)-f1.angle);
   const isNoPassing=isMountain||angDiff>0.032||areaY.zone==="newmarket"||areaY.zone==="tigerpass"||areaY.zone==="chunati";
   if(isNoPassing){
    pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,y1c,y2c,-0.17,0.07);
    pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,y1c,y2c,0.17,0.07);
   }else if(Math.floor(midM/8)%2===0){
    pushQuad(centerYellowPos,centerYellowIdx,f1,f2,lz1,lz2,y1c,y2c,0,0.09);
   }
   if(areaY.zone==="newmarket"&&Math.round(ym)%16===0){
    const post=new THREE.Group();
    addCylinder(post,0.07,0.68,M.orangeCone,0,0.34,0,false);
    addCylinder(post,0.075,0.16,M.white,0,0.52,0,false);
    post.position.set(f1.cx,f1.y,lz1);
    group.add(post);
   }else if(Math.round(ym)%16===0&&graphicsQuality!=="low"){
    const studC=addBox(group,0.15,0.045,0.20,M.amber,f1.cx,y1c+0.01,lz1,false);
    studC.rotation.y=f1.angle;
   }
  }
 }

 if(centerYellowPos.length>0)makeMesh(centerYellowPos,centerYellowIdx,M.yellow,null,false,false).userData.roadSurfaceRole="road_marking";
 if(laneDashPos.length>0)makeMesh(laneDashPos,laneDashIdx,M.line,null,false,false).userData.roadSurfaceRole="road_marking";
 if(isMountain){
  const vdPos=[],vdIdx=[];
  for(let vi=0;vi<=steps;vi++){
   const vm=THREE.MathUtils.lerp(startM,endM,vi/steps);
   const vf=getRoadFrame(vm);
   const vlz=vf.z-chunkCenter;
   const vrw=getZoneRoadWidth(vm);
   const vIn=vrw*0.5+1.82;
   const vMid=vIn+0.48;
   const vOut=vIn+0.96;
   const vyBase=vf.y+getRoadSurfaceDeltaY(vm,vrw*0.5);
   vdPos.push(
    vf.cx+vf.rightX*vIn,vyBase-0.01,vlz+vf.rightZ*vIn,
    vf.cx+vf.rightX*vMid,vyBase-0.30,vlz+vf.rightZ*vMid,
    vf.cx+vf.rightX*vOut,vyBase+0.04,vlz+vf.rightZ*vOut
   );
   if(vi<steps){
    const vb=vi*3;
    vdIdx.push(vb,vb+1,vb+3, vb+1,vb+4,vb+3, vb+1,vb+2,vb+4, vb+2,vb+5,vb+4);
   }
  }
  makeMesh(vdPos,vdIdx,M.flyoverConcrete,null,false,true).userData.roadSurfaceRole="road_struct";
 }
 if(startM<4000){
  const aoPos=[],aoUvs=[],aoIdx=[];
  const aoEnd=Math.min(endM,4000);
  const aoSteps=Math.max(4,Math.round((aoEnd-startM)/4));
  const addAOStrip=(innerOff,outerOff)=>{
   const base=aoPos.length/3;
   for(let ai=0;ai<=aoSteps;ai++){
    const am=THREE.MathUtils.lerp(startM,aoEnd,ai/aoSteps);
    const af=getRoadFrame(am);
    const alz=af.z-chunkCenter;
    const ay=af.y+0.016;
    aoPos.push(
     af.cx+af.rightX*innerOff,ay,alz+af.rightZ*innerOff,
     af.cx+af.rightX*outerOff,ay,alz+af.rightZ*outerOff
    );
    aoUvs.push(0,am*0.25, 1,am*0.25);
    if(ai<aoSteps){
     const b=base+ai*2;
     aoIdx.push(b,b+1,b+2, b+1,b+3,b+2);
    }
   }
  };
  addAOStrip(-0.46,-0.82);
  addAOStrip(0.46,0.82);
  addAOStrip(-12.00,-11.62);
  addAOStrip(12.00,11.62);
  makeMesh(aoPos,aoIdx,M.patengaKerbAO,aoUvs,false,false).userData.roadSurfaceRole="road_marking";
 }

 // 3. Contiguous Zone-Aware Chattogram Dividers + Under-Flyover Raised Beautification Enclosures
 const divRuns=[];
 let runStart=null;
 for(let m=startM;m<=endM;m+=2){
  const on=(m<endM)&&(hasDividerAt(m)===1);
  if(on&&runStart===null)runStart=m;
  else if(!on&&runStart!==null){
   if(m-runStart>=4)divRuns.push([runStart,m]);
   runStart=null;
  }
 }

 const underRuns=[];
 let uRunStart=null;
 for(let m=startM;m<=endM;m+=2){
  const on=(m<endM)&&(getFlyoverDeckY(m)>2.2)&&!isIntersectionAt(m)&&!isBlockedRoadFeatureAt(m)&&((m%160)>=10);
  if(on&&uRunStart===null)uRunStart=m;
  else if(!on&&uRunStart!==null){
   if(m-uRunStart>=6)underRuns.push([uRunStart,m]);
   uRunStart=null;
  }
 }

 const grillRailMatrices=[];
 const grillPicketMatrices=[];
 const grillPostMatrices=[];
 const hedgeMatrices=[];
 const flowerMagMatrices=[];
 const flowerRedMatrices=[];
 const flowerAmbMatrices=[];
 const palmTrunkMatrices=[];
 const palmCrownMatrices=[];
 const dummy=new THREE.Object3D();

 const pushOpenFenceSegment=(gm,yBase,latOff,hFence)=>{
  const gf=getRoadFrame(gm);
  const glz=gf.z-chunkCenter;
  const fx=gf.cx+gf.rightX*latOff;
  const fz=glz+gf.rightZ*latOff;
  // Top & bottom horizontal rails
  for(const ry of [yBase+0.14,yBase+hFence-0.08]){
   dummy.position.set(fx,ry,fz);
   dummy.rotation.set(0,gf.angle,0);
   dummy.scale.set(1,1,1);
   dummy.updateMatrix();
   grillRailMatrices.push(dummy.matrix.clone());
  }
  // 6 vertical picket bars per 2m span (spaced 0.333m)
  const fwdX=-Math.sin(gf.angle),fwdZ=-Math.cos(gf.angle);
  for(let pk=-0.83;pk<=0.84;pk+=0.333){
   dummy.position.set(fx+fwdX*pk,yBase+hFence*0.5,fz+fwdZ*pk);
   dummy.rotation.set(0,gf.angle,0);
   dummy.scale.set(1,hFence/0.62,1);
   dummy.updateMatrix();
   grillPicketMatrices.push(dummy.matrix.clone());
  }
  // Sturdy steel post every 2m
  dummy.position.set(fx,yBase+hFence*0.52,fz);
  dummy.rotation.set(0,gf.angle,0);
  dummy.scale.set(1,hFence/0.76,1);
  dummy.updateMatrix();
  grillPostMatrices.push(dummy.matrix.clone());
 };

 const buildDividerMesh=(rStart,rEnd,hw,topW,h,kerbMat,topMat)=>{
  const rSteps=Math.max(2,Math.round((rEnd-rStart)/4));
  const lPos=[],lUvs=[],lIdx=[];
  const rPos=[],rUvs=[],rIdx=[];
  const tPos=[],tUvs=[],tIdx=[];
  for(let i=0;i<=rSteps;i++){
   const m=THREE.MathUtils.lerp(rStart,rEnd,i/rSteps);
   const f=getRoadFrame(m);
   const lz=f.z-chunkCenter;
   const u=(m-rStart)*0.55;
   lPos.push(
    f.cx-f.rightX*hw,f.y-0.02,lz-f.rightZ*hw,
    f.cx-f.rightX*topW,f.y+h,lz-f.rightZ*topW
   );
   lUvs.push(u,1, u,0);
   rPos.push(
    f.cx+f.rightX*topW,f.y+h,lz+f.rightZ*topW,
    f.cx+f.rightX*hw,f.y-0.02,lz+f.rightZ*hw
   );
   rUvs.push(u,0, u,1);
   tPos.push(
    f.cx-f.rightX*topW,f.y+h,lz-f.rightZ*topW,
    f.cx+f.rightX*topW,f.y+h,lz+f.rightZ*topW
   );
   tUvs.push(0,u, 1,u);
   if(i<rSteps){
    const b=i*2;
    lIdx.push(b,b+1,b+2, b+1,b+3,b+2);
    rIdx.push(b,b+1,b+2, b+1,b+3,b+2);
    tIdx.push(b,b+1,b+2, b+1,b+3,b+2);
   }
  }
  makeMesh(lPos,lIdx,kerbMat,lUvs,false,true);
  makeMesh(rPos,rIdx,kerbMat,rUvs,false,true);
  makeMesh(tPos,tIdx,topMat,tUvs,false,true);
 };

 for(const [rStart,rEnd] of divRuns){
  const midRun=(rStart+rEnd)*0.5;
  const prof=getDividerProfile(midRun);
  const kerbMat=prof.style==="patenga_coastal"?(ensurePatengaAssets().dividerSideMat):prof.style==="jersey"?M.dividerKerbBW:M.dividerKerbBY;
  const topMat=prof.style==="patenga_coastal"?(ensurePatengaAssets().dividerTopMat):prof.style==="boulevard"?M.forestSoil:M.flyoverConcrete;
  const hw=prof.halfW;
  const topW=prof.style==="jersey"?hw*0.52:hw*0.92;
  const h=prof.height;

  buildDividerMesh(rStart,rEnd,hw,topW,h,kerbMat,topMat);

  for(const [capM,isStart] of [[rStart,true],[rEnd,false]]){
   if(capM<=startM+0.5||capM>=endM-0.5)continue;
   const cf=getRoadFrame(capM);
   const clz=cf.z-chunkCenter;
   const cap=new THREE.Mesh(cylGeo,M.yellow);
   cap.scale.set(hw,h+0.02,hw);
   cap.position.set(cf.cx,cf.y+(h*0.5),clz);
   group.add(cap);

   const post=new THREE.Group();
   addCylinder(post,0.06,1.15,M.black,0,0.58,0,false);
   addBox(post,0.42,0.52,0.08,M.yellow,0,1.05,0,false);
   addBox(post,0.28,0.14,0.10,M.black,0,1.14,0,false);
   addBox(post,0.28,0.14,0.10,M.black,0,0.92,0,false);
   addBox(post,0.18,0.18,0.18,M.amber,0,1.42,0,false);
   post.position.set(cf.cx,cf.y+h,clz);
   post.rotation.y=cf.angle+(isStart?0:Math.PI);
   group.add(post);
  }

  if(prof.hasGrill&&graphicsQuality!=="low"){
   for(let gm=rStart+1.5;gm<rEnd-1.5;gm+=2){
    if(prof.style==="boulevard"&&hw>=0.9){
     pushOpenFenceSegment(gm,getRoadFrame(gm).y+h,-(topW-0.08),0.66);
     pushOpenFenceSegment(gm,getRoadFrame(gm).y+h,(topW-0.08),0.66);
    }else{
     pushOpenFenceSegment(gm,getRoadFrame(gm).y+h,0,0.68);
    }
   }
  }

  // Lush Median Hedges, Bougainvillea/Ixora Flowers & Dwarf Palms in boulevard medians
  if(prof.style==="boulevard"&&hw>=0.9&&graphicsQuality!=="low"){
   for(let pm=rStart+2;pm<rEnd-2;pm+=2.4){
    const pf=getRoadFrame(pm);
    const plz=pf.z-chunkCenter;
    const jit=(seeded(pm*7)-0.5)*0.35;
    const hSc=0.75+seeded(pm*13)*0.45;
    dummy.position.set(pf.cx+pf.rightX*jit,pf.y+h+0.26*hSc,plz+pf.rightZ*jit);
    dummy.rotation.set(0,seeded(pm*3)*Math.PI*2,0);
    dummy.scale.set(hSc*1.15,hSc*0.82,hSc*1.15);
    dummy.updateMatrix();
    hedgeMatrices.push(dummy.matrix.clone());

    if(Math.floor(pm)%4===0){
     const fJit=(seeded(pm*19)-0.5)*0.55;
     dummy.position.set(pf.cx+pf.rightX*fJit,pf.y+h+0.46,plz+pf.rightZ*fJit);
     dummy.scale.set(0.9,0.75,0.9);
     dummy.updateMatrix();
     const fPick=Math.floor(seeded(pm*29)*3);
     if(fPick===0)flowerMagMatrices.push(dummy.matrix.clone());
     else if(fPick===1)flowerRedMatrices.push(dummy.matrix.clone());
     else flowerAmbMatrices.push(dummy.matrix.clone());
    }
   }
   for(let tm=Math.ceil((rStart+8)/16)*16;tm<rEnd-6;tm+=16){
    const tf=getRoadFrame(tm);
    const tlz=tf.z-chunkCenter;
    const ph=1.6+seeded(tm*11)*0.7;
    dummy.position.set(tf.cx,tf.y+h+ph*0.5,tlz);
    dummy.rotation.set(0,seeded(tm)*Math.PI*2,0);
    dummy.scale.set(1,ph,1);
    dummy.updateMatrix();
    palmTrunkMatrices.push(dummy.matrix.clone());
    dummy.position.set(tf.cx,tf.y+h+ph+0.15,tlz);
    dummy.scale.set(1.05,0.9,1.05);
    dummy.updateMatrix();
    palmCrownMatrices.push(dummy.matrix.clone());
   }
  }

  if(prof.hasMedianLamps){
   for(let lm=Math.ceil((rStart+12)/48)*48;lm<rEnd-10;lm+=48){
    const lf=getRoadFrame(lm);
    const llz=lf.z-chunkCenter;
    const pole=new THREE.Group();
    addCylinder(pole,0.12,6.4,M.steel,0,3.2,0,false);
    addBox(pole,3.8,0.12,0.12,M.steel,0,6.35,0,false);
    for(const sx of [-1.7,1.7]){
     addBox(pole,0.56,0.16,0.32,M.streetLampBulb,sx,6.24,0,false);
     const pool=new THREE.Mesh(streetPoolGeo,M.streetPool);
     pool.rotation.x=-Math.PI/2;
     pool.position.set(sx*1.9,0.035,0);
     pool.visible=streetLightFactor>0.02;
     pole.add(pool);
     streetLightPools.push(pool);
    }
    pole.position.set(lf.cx,lf.y+h,llz);
    pole.rotation.y=lf.angle;
    group.add(pole);
    streetLightAnchors.push({group:pole,x:lf.cx,y:lf.y+h+5.8,z:lf.z});
   }
  }else if(prof.style==="patenga_coastal"){
   const pAssets=ensurePatengaAssets();
   const studGeo=pAssets.dividerStudGeo;
   for(let sm=Math.ceil((rStart+4)/12)*12;sm<rEnd-2;sm+=12){
    const sf=getRoadFrame(sm);
    const slz=sf.z-chunkCenter;
    const stud=new THREE.Mesh(studGeo,pAssets.dividerStudMat);
    stud.position.set(sf.cx,sf.y+h+0.025,slz);
    group.add(stud);
   }
  }else if(prof.hasBlinkers){
   for(let bm=Math.ceil((rStart+16)/48)*48;bm<rEnd-10;bm+=48){
    const bf=getRoadFrame(bm);
    const blz=bf.z-chunkCenter;
    const bl=new THREE.Group();
    addCylinder(bl,0.06,1.2,M.steel,0,0.6,0,false);
    addBox(bl,0.22,0.22,0.22,M.amber,0,1.28,0,false);
    bl.position.set(bf.cx,bf.y+h,blz);
    group.add(bl);
   }
  }
 }

 // 4. Chattogram Under-Flyover Raised Beautification Enclosures (2.4m wide, 0.38m tall, double railings & flowers!)
 for(const [uStart,uEnd] of underRuns){
  const uHw=1.20,uTopW=1.08,uH=0.38;
  buildDividerMesh(uStart,uEnd,uHw,uTopW,uH,M.dividerKerbBY,M.grass);

  for(const [capM,isStart] of [[uStart,true],[uEnd,false]]){
   if(capM<=startM+0.5||capM>=endM-0.5)continue;
   const cf=getRoadFrame(capM);
   const clz=cf.z-chunkCenter;
   const cap=new THREE.Mesh(cylGeo,M.yellow);
   cap.scale.set(uHw,uH+0.02,uHw);
   cap.position.set(cf.cx,cf.y+(uH*0.5),clz);
   group.add(cap);

   const post=new THREE.Group();
   addCylinder(post,0.06,1.05,M.black,0,0.52,0,false);
   addBox(post,0.44,0.48,0.08,M.yellow,0,0.95,0,false);
   addBox(post,0.28,0.14,0.10,M.black,0,1.04,0,false);
   addBox(post,0.28,0.14,0.10,M.black,0,0.84,0,false);
   addBox(post,0.18,0.18,0.18,M.amber,0,1.30,0,false);
   post.position.set(cf.cx,cf.y+uH,clz);
   post.rotation.y=cf.angle+(isStart?0:Math.PI);
   group.add(post);
  }

  if(graphicsQuality!=="low"){
   // Perimeter open-rail green metal railings on BOTH sides (±1.04m)
   for(let gm=uStart+1.2;gm<uEnd-1.2;gm+=2){
    const gf=getRoadFrame(gm);
    pushOpenFenceSegment(gm,gf.y+uH,-1.04,0.78);
    pushOpenFenceSegment(gm,gf.y+uH,1.04,0.78);
   }
   // Lush trimmed hedges, Bougainvillea/Ixora flowers & dwarf palms inside the enclosure
   for(let pm=uStart+2;pm<uEnd-2;pm+=2.0){
    const pf=getRoadFrame(pm);
    const plz=pf.z-chunkCenter;
    for(const lat of [-0.55,0.55]){
     const hSc=0.72+seeded(pm*17+lat*9)*0.38;
     dummy.position.set(pf.cx+pf.rightX*lat,pf.y+uH+0.24*hSc,plz+pf.rightZ*lat);
     dummy.rotation.set(0,seeded(pm+lat)*Math.PI*2,0);
     dummy.scale.set(hSc*1.05,hSc*0.78,hSc*1.05);
     dummy.updateMatrix();
     hedgeMatrices.push(dummy.matrix.clone());
    }
    if(Math.floor(pm)%3===0){
     const fLat=(seeded(pm*23)-0.5)*1.2;
     dummy.position.set(pf.cx+pf.rightX*fLat,pf.y+uH+0.44,plz+pf.rightZ*fLat);
     dummy.scale.set(0.92,0.78,0.92);
     dummy.updateMatrix();
     const fPick=Math.floor(seeded(pm*31)*3);
     if(fPick===0)flowerMagMatrices.push(dummy.matrix.clone());
     else if(fPick===1)flowerRedMatrices.push(dummy.matrix.clone());
     else flowerAmbMatrices.push(dummy.matrix.clone());
    }
   }
   for(let tm=Math.ceil((uStart+6)/14)*14;tm<uEnd-5;tm+=14){
    // Skip right on top of flyover pillars (every ~24m)
    if((tm%24)<3||(tm%24)>21)continue;
    const tf=getRoadFrame(tm);
    const tlz=tf.z-chunkCenter;
    const ph=1.45+seeded(tm*13)*0.55;
    dummy.position.set(tf.cx,tf.y+uH+ph*0.5,tlz);
    dummy.rotation.set(0,seeded(tm)*Math.PI*2,0);
    dummy.scale.set(0.95,ph,0.95);
    dummy.updateMatrix();
    palmTrunkMatrices.push(dummy.matrix.clone());
    dummy.position.set(tf.cx,tf.y+uH+ph+0.12,tlz);
    dummy.scale.set(0.95,0.82,0.95);
    dummy.updateMatrix();
    palmCrownMatrices.push(dummy.matrix.clone());
   }
  }
 }

 const addInst=(geo,mat,mats)=>{
  if(!mats.length)return;
  const im=new THREE.InstancedMesh(geo,mat,mats.length);
  im.castShadow=false;im.receiveShadow=true;
  for(let k=0;k<mats.length;k++)im.setMatrixAt(k,mats[k]);
  im.instanceMatrix.needsUpdate=true;
  group.add(im);
 };
 addInst(instGrillRailGeo,M.dividerFenceGreen,grillRailMatrices);
 addInst(instGrillPicketGeo,M.dividerFenceGreen,grillPicketMatrices);
 addInst(instGrillPostGeo,M.steel,grillPostMatrices);
 addInst(instMedianHedgeGeo,M.tree,hedgeMatrices);
 addInst(instMedianFlowerGeo,M.flowerMagenta,flowerMagMatrices);
 addInst(instMedianFlowerGeo,M.flowerRed,flowerRedMatrices);
 addInst(instMedianFlowerGeo,M.flowerAmber,flowerAmbMatrices);
 addInst(instMedianPalmTrunkGeo,M.trunk,palmTrunkMatrices);
 addInst(instMedianPalmCrownGeo,M.palmFrondMat,palmCrownMatrices);
 return group;
}

/* =========================================================
   INSTANCED CHATTOGRAM FOREST & HILL UNDERGROWTH (HIGH FPS)
   ========================================================= */
const instCanopyGeo=(()=>{
 const g=new THREE.BufferGeometry();
 const pos=[],uv=[],idx=[];
 let b=0;
 const addCard=(rx,ry,rz,sx,sy,ox,oy,oz)=>{
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz));
  const pts=[[-sx,-sy,0],[sx,-sy,0],[sx,sy,0],[-sx,sy,0]];
  for(const p of pts){
   const v=new THREE.Vector3(p[0],p[1],p[2]).applyQuaternion(q);
   pos.push(v.x+ox,v.y+oy,v.z+oz);
  }
  uv.push(0,0, 1,0, 1,1, 0,1);
  idx.push(b,b+1,b+2, b,b+2,b+3);
  b+=4;
 };
 // Asymmetric tiered broadleaf crown (central + 3 irregular sub-lobes)
 for(let i=0;i<4;i++)addCard((i%2?0.22:-0.18),(i*Math.PI)/4,0,1.0,0.90,0,0,0);
 addCard(0.28,0.4,0.15,0.78,0.68,0.45,0.22,0.20);
 addCard(-0.24,1.9,-0.12,0.74,0.66,-0.42,0.14,-0.22);
 addCard(Math.PI*0.44,0.6,0.1,0.95,0.88,0,0.34,0);
 g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
 g.setIndex(idx);
 g.computeVertexNormals();
 return g;
})();

const VEGETATION_ASSETS = {
 ready: false,
 geos: {},
 mats: {}
};

function _mergeBufferGeos(geos) {
 const pos = [], uv = [], idx = [];
 let vOff = 0;
 for (const g of geos) {
  const p = g.getAttribute("position");
  const u = g.getAttribute("uv");
  const ix = g.getIndex();
  for (let i = 0; i < p.count; i++) {
   pos.push(p.getX(i), p.getY(i), p.getZ(i));
   if (u) uv.push(u.getX(i), u.getY(i));
   else uv.push(0, 0);
  }
  if (ix) {
   for (let i = 0; i < ix.count; i++) idx.push(ix.getX(i) + vOff);
  } else {
   for (let i = 0; i < p.count; i++) idx.push(i + vOff);
  }
  vOff += p.count;
 }
 const out = new THREE.BufferGeometry();
 out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
 out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
 out.setIndex(idx);
 out.computeVertexNormals();
 return out;
}

function _buildCardGeo(cards) {
 const pos = [], uv = [], idx = [];
 let b = 0;
 for (const c of cards) {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(c.rx || 0, c.ry || 0, c.rz || 0));
  const sx = c.sx || 1, sy = c.sy || 1;
  const pts = [[-sx, -sy, 0], [sx, -sy, 0], [sx, sy, 0], [-sx, sy, 0]];
  for (const p of pts) {
   const v = new THREE.Vector3(p[0], p[1], p[2]).applyQuaternion(q);
   pos.push(v.x + (c.ox || 0), v.y + (c.oy || 0), v.z + (c.oz || 0));
  }
  uv.push(0, 0, 1, 0, 1, 1, 0, 1);
  idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  b += 4;
 }
 const g = new THREE.BufferGeometry();
 g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
 g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
 g.setIndex(idx);
 g.computeVertexNormals();
 return g;
}

function ensureVegetationAssets() {
 if (VEGETATION_ASSETS.ready) return VEGETATION_ASSETS;
 VEGETATION_ASSETS.ready = true;
 const G = VEGETATION_ASSETS.geos;
 const MT = VEGETATION_ASSETS.mats;

 // 1. Branched Broadleaf Trunk (tapered main bole + 3 angled primary limbs, base at y=0, top at y=1)
 const mainBole = new THREE.CylinderGeometry(0.11, 0.24, 0.72, 6);
 mainBole.translate(0, 0.36, 0);
 const limb1 = new THREE.CylinderGeometry(0.05, 0.10, 0.42, 5);
 limb1.translate(0, 0.21, 0); limb1.rotateZ(0.48); limb1.translate(0.02, 0.62, 0);
 const limb2 = new THREE.CylinderGeometry(0.045, 0.09, 0.38, 5);
 limb2.translate(0, 0.19, 0); limb2.rotateZ(-0.44); limb2.rotateY(2.1); limb2.translate(-0.02, 0.60, 0.02);
 const limb3 = new THREE.CylinderGeometry(0.045, 0.085, 0.36, 5);
 limb3.translate(0, 0.18, 0); limb3.rotateX(0.42); limb3.translate(0, 0.64, 0);
 G.trunkBroadleaf = _mergeBufferGeos([mainBole, limb1, limb2, limb3]);

 // 2. Curved Ringed Coconut Palm Trunk (5 arched segments, base at y=0, top at y=1)
 const palmSegs = [];
 for (let s = 0; s < 5; s++) {
  const t0 = s / 5, t1 = (s + 1) / 5;
  const rBot = 0.21 - t0 * 0.10, rTop = 0.21 - t1 * 0.10;
  const seg = new THREE.CylinderGeometry(rTop, rBot, 0.21, 6);
  const curveX = Math.sin(t0 * Math.PI * 0.65) * 0.14;
  seg.rotateZ(-0.10 * (1 - t0));
  seg.translate(curveX, (t0 + 0.1) , 0);
  palmSegs.push(seg);
 }
 G.trunkPalmCurved = _mergeBufferGeos(palmSegs);

 // 3. Slender Tall Betel-Nut (Supari) Trunk
 const betelBole = new THREE.CylinderGeometry(0.065, 0.11, 1.0, 6);
 betelBole.translate(0, 0.5, 0);
 G.trunkBetel = betelBole;

 // 4. Multi-Stem Angled Segmented Bamboo Culm Cluster (5 culms, varying heights & leans)
 const bCulms = [];
 const bCfg = [
  { x: 0, z: 0, h: 1.0, rx: 0.05, rz: 0.06 },
  { x: 0.28, z: 0.16, h: 0.88, rx: 0.12, rz: -0.14 },
  { x: -0.26, z: 0.22, h: 0.94, rx: -0.10, rz: 0.15 },
  { x: 0.18, z: -0.28, h: 0.82, rx: -0.14, rz: -0.09 },
  { x: -0.22, z: -0.20, h: 0.76, rx: 0.11, rz: 0.12 }
 ];
 for (const bc of bCfg) {
  const c = new THREE.CylinderGeometry(0.042, 0.068, bc.h, 5);
  c.translate(0, bc.h * 0.5, 0);
  c.rotateX(bc.rx); c.rotateZ(bc.rz);
  c.translate(bc.x, 0, bc.z);
  bCulms.push(c);
 }
 G.trunkBambooCluster = _mergeBufferGeos(bCulms);

 // 5. Drooping 10-Frond Coconut Palm Crown (arched blades)
 const cCards = [];
 for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2;
  const droop = (i % 2 === 0) ? 0.52 : 0.78;
  cCards.push({ rx: droop, ry: a, rz: 0, sx: 0.44, sy: 1.15, ox: Math.sin(a) * 0.85, oy: (i % 2 === 0 ? 0.08 : -0.16), oz: Math.cos(a) * 0.85 });
 }
 G.canopyCoconut = _buildCardGeo(cCards);

 // 6. Compact Spiky Betel-Nut (Supari) Crown
 const bCrownCards = [];
 for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  bCrownCards.push({ rx: 0.36, ry: a, rz: 0, sx: 0.28, sy: 0.72, ox: Math.sin(a) * 0.38, oy: 0.12, oz: Math.cos(a) * 0.38 });
 }
 G.canopyBetel = _buildCardGeo(bCrownCards);

 // 7. Feathery Bamboo Upper Leaf Sprays
 const bamLeafCards = [];
 for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  bamLeafCards.push({ rx: 0.26, ry: a, rz: 0.14, sx: 0.82, sy: 0.95, ox: Math.sin(a) * 0.42, oy: (i % 2) * 0.28 - 0.14, oz: Math.cos(a) * 0.42 });
 }
 G.canopyBambooLeaves = _buildCardGeo(bamLeafCards);

 // 8. Volumetric 12-Card Spreading Village Shade Crown (Sirish / Mango / Banyan)
 const shadeCards = [];
 for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  shadeCards.push({ rx: 0.26, ry: a, rz: (i % 2 === 0 ? 0.12 : -0.12), sx: 1.15, sy: 0.72, ox: Math.sin(a) * 0.62, oy: -0.08 + (i % 2) * 0.16, oz: Math.cos(a) * 0.62 });
 }
 for (let i = 0; i < 4; i++) {
  const a = (i / 4) * Math.PI * 2 + 0.4;
  shadeCards.push({ rx: Math.PI * 0.42, ry: a, sx: 1.22, sy: 1.05, ox: Math.sin(a) * 0.38, oy: 0.28, oz: Math.cos(a) * 0.38 });
 }
 shadeCards.push({ rx: Math.PI * 0.48, ry: 0.2, sx: 1.35, sy: 1.25, oy: 0.42 });
 shadeCards.push({ rx: 0.08, ry: 0.78, sx: 1.10, sy: 0.85, oy: 0.12 });
 G.canopyShade = _buildCardGeo(shadeCards);

 // 9. Broadleaf Multi-Stem Banana Clump (trunk + arching broad leaves in one geometry!)
 const banCards = [];
 for (let i = 0; i < 7; i++) {
  const a = (i / 7) * Math.PI * 2;
  banCards.push({ rx: 0.62, ry: a, rz: 0.08, sx: 0.36, sy: 0.95, ox: Math.sin(a) * 0.55, oy: 1.18 + (i % 2) * 0.18, oz: Math.cos(a) * 0.55 });
 }
 G.bananaClump = _buildCardGeo(banCards);

 // 10. Distinct Non-Spherical Shrub Categories + Coastal Sagar Lata Mat
 G.bushForest = _buildCardGeo([
  { rx: 0.18, ry: 0.0, sx: 1.15, sy: 0.85, oy: 0.15 },
  { rx: -0.22, ry: 1.05, sx: 1.10, sy: 0.80, oy: 0.12 },
  { rx: 0.20, ry: 2.15, sx: 1.12, sy: 0.78, oy: 0.16 },
  { rx: Math.PI * 0.42, ry: 0.5, sx: 1.0, sy: 0.95, oy: 0.35 }
 ]);
 G.bushCoastal = _buildCardGeo([
  { rx: 0.68, ry: 0.2, sx: 1.35, sy: 0.55, oy: -0.05 },
  { rx: 0.72, ry: 1.8, sx: 1.25, sy: 0.52, oy: -0.04 },
  { rx: 0.65, ry: 3.4, sx: 1.30, sy: 0.54, oy: -0.06 }
 ]);
 G.sagarLataMat = _buildCardGeo([
  { rx: Math.PI * 0.48, ry: 0.0, sx: 1.5, sy: 1.5, oy: 0.08 },
  { rx: Math.PI * 0.46, ry: 1.1, sx: 1.2, sy: 1.2, oy: 0.11 }
 ]);

 // 11. Distant Simplified Forest Silhouette Card (LOD2)
 G.distantTreeCard = _buildCardGeo([
  { rx: 0, ry: 0, sx: 1.0, sy: 1.15, oy: 0.85 },
  { rx: 0, ry: Math.PI * 0.5, sx: 1.0, sy: 1.15, oy: 0.85 }
 ]);

 // Procedural Alpha-Cutout Textures & Shared Foliage-Shader Materials
 const makeFoliageTex = (key, drawFn) => getCachedCanvasTexture(key, 128, 128, drawFn);
 const texBambooLeaf = makeFoliageTex("p3-bamboo-leaves", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 42; i++) {
   const x = 18 + (i * 37 % 92), y = 16 + (i * 53 % 92);
   const a = ((i * 29) % 100) / 100 * Math.PI;
   ctx.save(); ctx.translate(x, y); ctx.rotate(a);
   ctx.fillStyle = i % 3 === 0 ? "#6aa842" : (i % 2 === 0 ? "#4d8a30" : "#3b6e22");
   ctx.beginPath(); ctx.ellipse(0, 0, 18, 4.2, 0, 0, Math.PI * 2); ctx.fill();
   ctx.restore();
  }
 });
 const texBananaLeaf = makeFoliageTex("p3-banana-leaf", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = "#4c8f29";
  ctx.beginPath(); ctx.ellipse(64, 64, 34, 58, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#76b842"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(64, 10); ctx.lineTo(64, 118); ctx.stroke();
  ctx.strokeStyle = "#32641a"; ctx.lineWidth = 2;
  for (let y = 26; y <= 102; y += 14) {
   ctx.beginPath(); ctx.moveTo(64, y); ctx.lineTo(34, y - 6); ctx.stroke();
   ctx.beginPath(); ctx.moveTo(64, y); ctx.lineTo(94, y - 6); ctx.stroke();
  }
 });
 const texSagarLata = makeFoliageTex("p3-sagar-lata", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 36; i++) {
   const x = 14 + (i * 43 % 100), y = 14 + (i * 61 % 100);
   ctx.fillStyle = i % 2 === 0 ? "#3c7e34" : "#519442";
   ctx.beginPath(); ctx.arc(x, y, 8 + (i % 4) * 2, 0, Math.PI * 2); ctx.fill();
   if (i % 5 === 0) {
    ctx.fillStyle = "#d96bc8"; // Beach morning glory pink-violet bloom
    ctx.beginPath(); ctx.arc(x + 3, y - 2, 4.5, 0, Math.PI * 2); ctx.fill();
   }
  }
 });
 const texDistantTree = makeFoliageTex("p3-distant-tree", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = "#294624";
  ctx.fillRect(58, 72, 12, 54);
  ctx.fillStyle = "#2f5d2b";
  ctx.beginPath(); ctx.arc(64, 52, 38, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(42, 64, 26, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(86, 62, 26, 0, Math.PI * 2); ctx.fill();
 });

 const makeFoliageMat = (map, roughness = 0.86) => {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, map, alphaTest: 0.38, side: THREE.DoubleSide, roughness, metalness: 0.0 });
  protectedMats.add(m);
  if (typeof enhanceFoliageMaterialShader === "function") enhanceFoliageMaterialShader(m);
  return m;
 };

 // Phase 02: Species-Specific 3D Trunks, Multi-Plane Alpha Canopies, Ferns & Crops
 // A. Banyan / Peepal Buttressed Trunk with Aerial Prop Roots
 const banyanBole = new THREE.CylinderGeometry(0.18, 0.36, 0.68, 7);
 banyanBole.translate(0, 0.34, 0);
 const prop1 = new THREE.CylinderGeometry(0.035, 0.055, 0.56, 5);
 prop1.translate(0.32, 0.28, 0.14);
 const prop2 = new THREE.CylinderGeometry(0.03, 0.05, 0.52, 5);
 prop2.translate(-0.28, 0.26, -0.18);
 const bLimb1 = new THREE.CylinderGeometry(0.07, 0.14, 0.46, 5);
 bLimb1.translate(0, 0.23, 0); bLimb1.rotateZ(0.62); bLimb1.translate(0.04, 0.58, 0);
 const bLimb2 = new THREE.CylinderGeometry(0.07, 0.13, 0.44, 5);
 bLimb2.translate(0, 0.22, 0); bLimb2.rotateZ(-0.58); bLimb2.rotateY(2.2); bLimb2.translate(-0.04, 0.58, 0.04);
 G.trunkBanyan = _mergeBufferGeos([banyanBole, prop1, prop2, bLimb1, bLimb2]);

 // B. Tall Straight Palmyra / Date Palm Trunk
 const palmyraBole = new THREE.CylinderGeometry(0.12, 0.22, 1.0, 6);
 palmyraBole.translate(0, 0.5, 0);
 G.trunkPalmyra = palmyraBole;

 // C. Wide Multi-Tier Banyan / Peepal Crown (7 asymmetric planes)
 G.canopyBanyan = _buildCardGeo([
  { rx: 0.18, ry: 0.0, sx: 1.55, sy: 0.72, oy: 0.02 },
  { rx: -0.20, ry: 1.05, sx: 1.50, sy: 0.70, oy: 0.08 },
  { rx: 0.24, ry: 2.15, sx: 1.48, sy: 0.68, oy: -0.04 },
  { rx: Math.PI * 0.46, ry: 0.3, sx: 1.68, sy: 1.45, oy: 0.26 },
  { rx: Math.PI * 0.48, ry: 1.7, sx: 1.35, sy: 1.25, ox: 0.62, oy: 0.14, oz: 0.38 },
  { rx: Math.PI * 0.44, ry: 2.8, sx: 1.30, sy: 1.20, ox: -0.55, oy: 0.12, oz: -0.32 },
  { rx: 0.12, ry: 0.85, sx: 1.15, sy: 0.60, ox: 0.35, oy: 0.32, oz: -0.25 }
 ]);

 // D. Flat-Topped Umbrella Krishnachura / Radhachura Crown
 G.canopyKrishnachura = _buildCardGeo([
  { rx: Math.PI * 0.45, ry: 0.15, sx: 1.55, sy: 1.35, oy: 0.22 },
  { rx: Math.PI * 0.47, ry: 1.65, sx: 1.35, sy: 1.20, ox: 0.48, oy: 0.16, oz: 0.28 },
  { rx: Math.PI * 0.44, ry: 3.10, sx: 1.30, sy: 1.18, ox: -0.45, oy: 0.18, oz: -0.26 },
  { rx: 0.24, ry: 0.5, sx: 1.40, sy: 0.56, oy: 0.05 },
  { rx: -0.22, ry: 2.0, sx: 1.38, sy: 0.56, oy: 0.06 }
 ]);

 // E. Asymmetric Rounded Broadleaf Crown (Mango, Jackfruit, Neem, Mahogany, Kadam, Gamari)
 G.canopyRounded = _buildCardGeo([
  { rx: 0.14, ry: 0.0, sx: 1.18, sy: 0.96, oy: 0.12 },
  { rx: -0.16, ry: 1.05, sx: 1.15, sy: 0.92, oy: 0.14 },
  { rx: 0.18, ry: 2.10, sx: 1.16, sy: 0.94, oy: 0.10 },
  { rx: Math.PI * 0.42, ry: 0.6, sx: 1.12, sy: 1.08, oy: 0.34 },
  { rx: Math.PI * 0.40, ry: 2.4, sx: 0.96, sy: 0.92, ox: 0.30, oy: 0.20, oz: 0.22 }
 ]);

 // F. Palmyra / Date Palm Fan Crown
 const palCards = [];
 for (let i = 0; i < 8; i++) {
  const a = (i / 8) * Math.PI * 2;
  palCards.push({ rx: 0.46, ry: a, rz: 0, sx: 0.52, sy: 0.92, ox: Math.sin(a) * 0.62, oy: (i % 2) * 0.14, oz: Math.cos(a) * 0.62 });
 }
 G.canopyPalmyra = _buildCardGeo(palCards);

 // G. Feathery Alpha-Cutout Jhau (Casuarina) Tiered Needle Spray (replaces ConeGeometry)
 const jhauCards = [];
 for (let tier = 0; tier < 3; tier++) {
  const ty = -0.35 + tier * 0.48;
  const sc = 1.05 - tier * 0.22;
  for (let k = 0; k < 3; k++) {
   const a = (k / 3) * Math.PI + tier * 0.55;
   jhauCards.push({ rx: 0.14, ry: a, rz: 0, sx: 0.95 * sc, sy: 1.15 * sc, oy: ty });
  }
 }
 G.canopyJhau = _buildCardGeo(jhauCards);

 // H. Tall Layered Garjan / Teak Rainforest Alpha-Cutout Crown (replaces DodecahedronGeometry)
 G.canopyGarjan = _buildCardGeo([
  { rx: 0.16, ry: 0.2, sx: 1.45, sy: 0.85, oy: 0.08 },
  { rx: -0.18, ry: 1.25, sx: 1.40, sy: 0.82, oy: 0.16 },
  { rx: 0.20, ry: 2.35, sx: 1.38, sy: 0.80, oy: 0.12 },
  { rx: Math.PI * 0.44, ry: 0.7, sx: 1.48, sy: 1.30, oy: 0.36 },
  { rx: Math.PI * 0.42, ry: 2.2, sx: 1.20, sy: 1.10, ox: 0.40, oy: 0.22, oz: -0.30 }
 ]);

 // I. Hill Fern Rosette (6 arching fronds)
 const fernCards = [];
 for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  fernCards.push({ rx: 0.78, ry: a, rz: 0, sx: 0.36, sy: 0.92, ox: Math.sin(a) * 0.42, oy: 0.22, oz: Math.cos(a) * 0.42 });
 }
 G.fernClump = _buildCardGeo(fernCards);

 // J. Tall Jute Stalk Cluster
 G.juteStalks = _buildCardGeo([
  { rx: 0.05, ry: 0.0, sx: 0.78, sy: 1.55, oy: 0.78 },
  { rx: -0.05, ry: Math.PI * 0.33, sx: 0.78, sy: 1.55, oy: 0.78 },
  { rx: 0.04, ry: Math.PI * 0.66, sx: 0.78, sy: 1.55, oy: 0.78 }
 ]);

 // K. Winter Vegetable Bamboo Trellis (Macha) Frame + Vine Canopy
 const tPosts = [];
 for (const [px, pz] of [[-0.9, -1.4], [0.9, -1.4], [-0.9, 1.4], [0.9, 1.4]]) {
  const post = new THREE.CylinderGeometry(0.035, 0.045, 1.35, 4);
  post.translate(px, 0.675, pz);
  tPosts.push(post);
 }
 const barL = new THREE.CylinderGeometry(0.03, 0.03, 2.9, 4);
 barL.rotateX(Math.PI * 0.5); barL.translate(-0.9, 1.32, 0);
 const barR = new THREE.CylinderGeometry(0.03, 0.03, 2.9, 4);
 barR.rotateX(Math.PI * 0.5); barR.translate(0.9, 1.32, 0);
 G.vegTrellisFrame = _mergeBufferGeos([...tPosts, barL, barR]);
 G.vegTrellisCanopy = _buildCardGeo([
  { rx: Math.PI * 0.48, ry: 0, sx: 1.95, sy: 2.95, oy: 1.38 },
  { rx: 0.12, ry: 0, sx: 1.90, sy: 0.52, ox: 0, oy: 1.15, oz: 1.42 },
  { rx: -0.12, ry: 0, sx: 1.90, sy: 0.52, ox: 0, oy: 1.15, oz: -1.42 }
 ]);

 // Phase 02 Alpha-Cutout Textures & Materials
 const texBanyan = createAlphaLeafClusterTexture("#1e4d1e", "#357229", null, 2);
 const texKrishnachura = createAlphaLeafClusterTexture("#2f6823", "#468632", "#ef3e23", 3);
 const texRadhachura = createAlphaLeafClusterTexture("#2d6622", "#488834", "#f5c418", 4);
 const texMango = createAlphaLeafClusterTexture("#215620", "#3b7b2b", null, 5);
 const texGarjan = createAlphaLeafClusterTexture("#173e1b", "#2a5d27", null, 6);
 const texJhau = makeFoliageTex("p2-jhau-needles", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 64; i++) {
   const x = 22 + (i * 31 % 84);
   const y = 16 + (i * 47 % 92);
   const a = -0.35 + ((i * 19) % 100) / 100 * 0.7;
   ctx.save(); ctx.translate(x, y); ctx.rotate(a);
   ctx.strokeStyle = i % 3 === 0 ? "#3c7036" : (i % 2 === 0 ? "#285426" : "#1e421e");
   ctx.lineWidth = 2.2;
   ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.stroke();
   ctx.restore();
  }
 });
 const texFern = makeFoliageTex("p2-hill-fern", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = "#488a2e"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(64, 120); ctx.lineTo(64, 12); ctx.stroke();
  for (let y = 20; y <= 108; y += 9) {
   const span = 12 + Math.sin((y / 120) * Math.PI) * 32;
   ctx.fillStyle = (y % 18 === 0) ? "#3b7a24" : "#569c36";
   ctx.beginPath(); ctx.ellipse(64 - span * 0.55, y, span * 0.5, 3.6, -0.25, 0, Math.PI * 2); ctx.fill();
   ctx.beginPath(); ctx.ellipse(64 + span * 0.55, y, span * 0.5, 3.6, 0.25, 0, Math.PI * 2); ctx.fill();
  }
 });
 const texJute = makeFoliageTex("p2-jute-stalks", (ctx) => {
  ctx.clearRect(0, 0, 128, 128);
  for (let s = 0; s < 5; s++) {
   const sx = 24 + s * 20;
   ctx.strokeStyle = "#5b8d32"; ctx.lineWidth = 3;
   ctx.beginPath(); ctx.moveTo(sx, 124); ctx.lineTo(sx + (s - 2) * 3, 18); ctx.stroke();
   for (let ly = 26; ly <= 96; ly += 14) {
    ctx.fillStyle = (s + ly) % 2 === 0 ? "#4c8a28" : "#6aa638";
    ctx.beginPath(); ctx.ellipse(sx - 8, ly, 9, 4, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(sx + 8, ly - 5, 9, 4, 0.4, 0, Math.PI * 2); ctx.fill();
   }
  }
 });
 const texTrellis = createAlphaLeafClusterTexture("#347a27", "#5aa13c", "#f3d849", 7);

 [texBanyan, texKrishnachura, texRadhachura, texMango, texGarjan, texJhau, texFern, texJute, texTrellis].forEach(t => sharedTextures.add(t));

 const makeAlphaCutMat = (map, alphaTest = 0.40, roughness = 0.85) => {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, map, alphaTest, side: THREE.DoubleSide, roughness, metalness: 0.0 });
  protectedMats.add(m);
  if (typeof enhanceFoliageMaterialShader === "function") enhanceFoliageMaterialShader(m);
  return m;
 };

 MT.bambooLeafMat = makeFoliageMat(texBambooLeaf, 0.84);
 MT.bananaLeafMat = makeFoliageMat(texBananaLeaf, 0.80);
 MT.sagarLataMat = makeFoliageMat(texSagarLata, 0.90);
 MT.distantTreeMat = makeFoliageMat(texDistantTree, 0.94);
 MT.banyanLeafMat = makeAlphaCutMat(texBanyan, 0.40, 0.84);
 MT.krishnachuraLeafMat = makeAlphaCutMat(texKrishnachura, 0.40, 0.82);
 MT.radhachuraLeafMat = makeAlphaCutMat(texRadhachura, 0.40, 0.82);
 MT.mangoLeafMat = makeAlphaCutMat(texMango, 0.40, 0.84);
 MT.garjanLeafMat = makeAlphaCutMat(texGarjan, 0.40, 0.86);
 MT.jhauNeedleMat = makeAlphaCutMat(texJhau, 0.34, 0.88);
 MT.fernMat = makeAlphaCutMat(texFern, 0.42, 0.86);
 MT.juteMat = makeAlphaCutMat(texJute, 0.40, 0.86);
 MT.trellisLeafMat = makeAlphaCutMat(texTrellis, 0.40, 0.84);

 Object.values(G).forEach(geo => protectedGeos.add(geo));
 return VEGETATION_ASSETS;
}
const instTrunkGeo=new THREE.CylinderGeometry(0.16,0.26,1.0,6);
const instBushGeo=(()=>{
 const g=new THREE.BufferGeometry();
 const pos=[],uv=[],idx=[];
 let b=0;
 for(let i=0;i<3;i++){
  const a=(i*Math.PI)/3;
  const c=Math.cos(a)*0.95,s=Math.sin(a)*0.95;
  pos.push(-c,-0.65,-s, c,-0.65,s, c,0.85,s, -c,0.85,-s);
  uv.push(0,0, 1,0, 1,1, 0,1);
  idx.push(b,b+1,b+2, b,b+2,b+3);
  b+=4;
 }
 g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
 g.setIndex(idx);
 g.computeVertexNormals();
 return g;
})();
const instGrassGeo=(()=>{
 const g=new THREE.BufferGeometry();
 const pos=[],uv=[],idx=[];
 for(let k=0;k<3;k++){
  const a=(k*Math.PI)/3;
  const c=Math.cos(a)*0.65,s=Math.sin(a)*0.65;
  const b=k*4;
  pos.push(-c,0,-s, c,0,s, c,0.95,s, -c,0.95,-s);
  uv.push(0,0, 1,0, 1,1, 0,1);
  idx.push(b,b+1,b+2, b,b+2,b+3);
 }
 g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
 g.setIndex(idx);
 g.computeVertexNormals();
 return g;
})();
const instRockGeo=new THREE.DodecahedronGeometry(1.0,0);
protectedGeos.add(instCanopyGeo);
protectedGeos.add(instTrunkGeo);
protectedGeos.add(instBushGeo);
protectedGeos.add(instGrassGeo);
protectedGeos.add(instRockGeo);

function createInstancedNatureChunk(parent,startM,endM,chunkCenter,isMountain,area){
 const va=ensureVegetationAssets();
 const G=va.geos;
 const MT=va.mats;
 const budgets=(typeof ENVIRONMENT_ASSET_REGISTRY!=="undefined"&&ENVIRONMENT_ASSET_REGISTRY.getMobileBudgets)?ENVIRONMENT_ASSET_REGISTRY.getMobileBudgets():null;
 const qScale=graphicsQuality==="low"?0.5:(graphicsQuality==="medium"?0.75:1.0);
 const treeCap=budgets?Math.min(62,Math.round(budgets.maxVegetationInstancesPerChunk*0.42)):Math.max(10,Math.min(62,Math.round(58*qScale)));
 const bushCap=budgets?Math.min(40,Math.round(budgets.maxUnderstoryInstancesPerChunk*0.52)):Math.max(6,Math.min(40,Math.round(38*qScale)));
 const grassCap=budgets?Math.min(44,Math.round(budgets.maxUnderstoryInstancesPerChunk*0.56)):Math.max(6,Math.min(44,Math.round(42*qScale)));
 const rockCap=Math.max(2,Math.min(18,Math.round(16*qScale)));
 const distCap=Math.max(4,Math.min(20,Math.round(18*qScale)));
 const tintMap=new WeakMap();
 const pushTint=(arr,seedVal,warmBias=0)=>{
  let tArr=tintMap.get(arr);
  if(!tArr){tArr=[];tintMap.set(arr,tArr);}
  const r=seeded(seedVal);
  const c=new THREE.Color();
  c.setHSL(0.28+(r-0.5)*0.05+warmBias, 0.14+r*0.18, 0.84+r*0.24);
  tArr.push(c);
 };

 const geoMatBuckets=new Map(); // key: geoIndex -> Map(mat -> Matrix4[])
 const pushGeoMat=(geo,mat,mtx)=>{
  let mMap=geoMatBuckets.get(geo);
  if(!mMap){mMap=new Map();geoMatBuckets.set(geo,mMap);}
  let arr=mMap.get(mat);
  if(!arr){arr=[];mMap.set(mat,arr);}
  arr.push(mtx);
 };
 const shrubBuckets=new Map();
 const groundBuckets=new Map();
 const distantMats=[];
 const rockMats=[];
 const pushShrub=(geo,mat,mtx)=>{
  let mMap=shrubBuckets.get(geo);
  if(!mMap){mMap=new Map();shrubBuckets.set(geo,mMap);}
  let arr=mMap.get(mat);
  if(!arr){arr=[];mMap.set(mat,arr);}
  arr.push(mtx);
 };

 const dummy=new THREE.Object3D();
 let tPlaced=0,bPlaced=0,gPlaced=0,rPlaced=0,dPlaced=0;

 // 1. Zone-Specific Realistic Tree Families (LOD1)
 for(let i=0;i<treeCap*2.6&&tPlaced<treeCap;i++){
  const m=startM+seeded(startM+i*13)*CONFIG.CHUNK_LENGTH;
  const side=seeded(startM+i*7)>0.5?1:-1;
  const env=resolveEnvironmentAt(m);
  const vProf=getVegetationProfileAt(m);
  const locArea=env.location||area;

  if(env.zoneId==="patenga"&&side===-1)continue;
  if(seeded(startM+i*41)>THREE.MathUtils.clamp(vProf.treeDensity+0.10,0.12,1.0))continue;
  // Marine Drive & Inani & Rangamati: preserve open sea/lake view windows on left (-1)
  if(vProf.seaViewGaps&&side===-1&&Math.sin(m*0.022)>-0.10)continue;

  const f=getRoadFrame(m);
  const fullRw=getZoneRoadWidth(m);
  const rw=fullRw*0.5;
  const minDist=Math.max(rw+5.0,vProf.clearance||16);
  const spreadSpan=env.weights.hill>0.5?125:(env.weights.rural>0.5?108:92);
  const distOut=minDist+seeded(startM+i*29)*spreadSpan;
  const wx=f.cx+f.rightX*(side*distOut);
  const lz=(f.z-chunkCenter)+f.rightZ*(side*distOut);
  if(!isClearOfRoadCorridor(wx,chunkCenter+lz,7.5))continue;

  const yOff=getContinuousTerrainOffset(wx,chunkCenter+lz,m,side,distOut,fullRw,env);
  const groundY=f.y+yOff;
  // Never spawn trees underwater in Kaptai Lake / Bay of Bengal / sunken beels
  if((env.weights.lake>0.4&&side===-1&&yOff<-5.2)||(env.weights.marine>0.4&&side===-1&&yOff<-1.6))continue;

  // Slope-aware check: skip sheer cliff faces
  const yOff2=getContinuousTerrainOffset(wx+f.rightX*(side*3.0),chunkCenter+lz+f.rightZ*(side*3.0),m,side,distOut+3.0,fullRw,env);
  if(Math.abs(yOff2-yOff)/3.0>0.72)continue;

  const species=pickWeightedSpecies(vProf.species,seeded(startM+i*67));
  const h=THREE.MathUtils.lerp(vProf.heightRange[0],vProf.heightRange[1],seeded(startM+i*19));
  const cW=THREE.MathUtils.lerp(vProf.canopyRange[0],vProf.canopyRange[1],seeded(startM+i*31));
  const rotY=seeded(i)*Math.PI*2;

  if(species==="banana"){
   dummy.position.set(wx,groundY-0.08,lz);
   dummy.rotation.set(0,rotY,0);
   const bSc=0.95+seeded(startM+i*23)*0.65;
   dummy.scale.set(bSc,bSc*1.05,bSc);
   dummy.updateMatrix();
   pushGeoMat(G.bananaClump,MT.bananaLeafMat,dummy.matrix.clone());
  }else if(species==="bamboo"){
   dummy.position.set(wx,groundY-0.10,lz);
   dummy.rotation.set(0,rotY,0);
   dummy.scale.set(1.15,h*0.95,1.15);
   dummy.updateMatrix();
   pushGeoMat(G.trunkBambooCluster,M.bambooGreen,dummy.matrix.clone());
   dummy.position.set(wx,groundY+h*0.72,lz);
   dummy.scale.set(cW*0.75,h*0.30,cW*0.75);
   dummy.updateMatrix();
   pushGeoMat(G.canopyBambooLeaves,MT.bambooLeafMat,dummy.matrix.clone());
  }else if(species==="coconut_palm"){
   dummy.position.set(wx,groundY-0.12,lz);
   dummy.rotation.set(0,rotY,0);
   dummy.scale.set(1.0,h,1.0);
   dummy.updateMatrix();
   pushGeoMat(G.trunkPalmCurved,M.trunk,dummy.matrix.clone());
   dummy.position.set(wx+Math.cos(rotY)*0.12,groundY+h+0.05,lz-Math.sin(rotY)*0.12);
   dummy.scale.set(cW*0.58,cW*0.52,cW*0.58);
   dummy.updateMatrix();
   pushGeoMat(G.canopyCoconut,M.palmFrondMat,dummy.matrix.clone());
  }else if(species==="betel_palm"){
   dummy.position.set(wx,groundY-0.10,lz);
   dummy.rotation.set(0,rotY,(seeded(i+5)-0.5)*0.06);
   dummy.scale.set(1.0,h*1.08,1.0);
   dummy.updateMatrix();
   pushGeoMat(G.trunkBetel,M.trunk,dummy.matrix.clone());
   dummy.position.set(wx,groundY+h*1.06,lz);
   dummy.scale.set(cW*0.48,cW*0.52,cW*0.48);
   dummy.updateMatrix();
   pushGeoMat(G.canopyBetel,M.palmFrondMat,dummy.matrix.clone());
  }else if(species==="jhau"){
   dummy.position.set(wx,groundY-0.10,lz);
   dummy.rotation.set(0,rotY,(seeded(i+5)-0.5)*0.07);
   dummy.scale.set(0.68,h*0.82,0.68);
   dummy.updateMatrix();
   pushGeoMat(instTrunkGeo,M.trunk,dummy.matrix.clone());
   dummy.position.set(wx,groundY+h*0.64,lz);
   dummy.scale.set(cW*0.62,h*0.42,cW*0.62);
   dummy.updateMatrix();
   pushGeoMat(G.canopyJhau,MT.jhauNeedleMat,dummy.matrix.clone());
  }else if(species==="palmyra_palm"||species==="date_palm"){
   dummy.position.set(wx,groundY-0.12,lz);
   dummy.rotation.set(0,rotY,0);
   dummy.scale.set(species==="date_palm"?0.82:1.05,h*1.05,species==="date_palm"?0.82:1.05);
   dummy.updateMatrix();
   pushGeoMat(G.trunkPalmyra,M.trunk,dummy.matrix.clone());
   dummy.position.set(wx,groundY+h*1.02,lz);
   dummy.scale.set(cW*0.54,cW*0.54,cW*0.54);
   dummy.updateMatrix();
   pushGeoMat(G.canopyPalmyra,M.palmFrondMat,dummy.matrix.clone());
  }else{
   // Broadleaf, Banyan/Peepal, Village Shade, Mountain Forest, Lakeside, Ornamental
   const spRoll=seeded(startM+i*73);
   let tGeo=G.trunkBroadleaf, tMat=M.trunk;
   let cGeo=G.canopyRounded, cMat=MT.mangoLeafMat;
   let cScaleX=cW*0.86, cScaleY=cW*0.74;
   if(species==="village_shade"||species==="lakeside"){
    if(spRoll<0.32){tGeo=G.trunkBanyan;cGeo=G.canopyBanyan;cMat=MT.banyanLeafMat;cScaleX=cW*1.05;cScaleY=cW*0.82;}
    else{cGeo=G.canopyShade;cMat=MT.mangoLeafMat;cScaleX=cW*0.95;cScaleY=cW*0.75;}
   }else if(species==="mountain_forest"){
    tGeo=instTrunkGeo;tMat=M.white;cGeo=G.canopyGarjan;cMat=MT.garjanLeafMat;cScaleX=cW*0.94;cScaleY=cW*0.88;
   }else if(species==="ornamental"){
    cGeo=G.canopyKrishnachura;
    cMat=(spRoll>0.38)?MT.krishnachuraLeafMat:MT.radhachuraLeafMat;
    cScaleX=cW*0.96;cScaleY=cW*0.72;
   }else if(spRoll>0.75){
    tGeo=G.trunkBanyan;cGeo=G.canopyBanyan;cMat=MT.banyanLeafMat;cScaleX=cW*1.02;cScaleY=cW*0.80;
   }
   dummy.position.set(wx,groundY-0.12,lz);
   dummy.rotation.set(0,rotY,0);
   dummy.scale.set(1.0,h*0.75,1.0);
   dummy.updateMatrix();
   pushGeoMat(tGeo,tMat,dummy.matrix.clone());
   dummy.position.set(wx,groundY+h*0.74,lz);
   dummy.scale.set(cScaleX,cScaleY,cScaleX);
   dummy.updateMatrix();
   pushGeoMat(cGeo,cMat,dummy.matrix.clone());
  }
  tPlaced++;
 }

 // 2. Zone-Specific Shrubs & Ground Cover (LOD0)
 for(let j=0;j<(bushCap+grassCap)*1.6&&(bPlaced<bushCap||gPlaced<grassCap);j++){
  const m=startM+seeded(startM+j*17+99)*CONFIG.CHUNK_LENGTH;
  const side=seeded(startM+j*11+3)>0.5?1:-1;
  const env=resolveEnvironmentAt(m);
  const vProf=getVegetationProfileAt(m);
  if(env.zoneId==="patenga"&&side===-1)continue;
  if(vProf.seaViewGaps&&side===-1&&seeded(startM+j*7)>0.45)continue;

  const f=getRoadFrame(m);
  const fullRw=getZoneRoadWidth(m);
  const rw=fullRw*0.5;
  const distOut=rw+3.8+seeded(startM+j*37)*(env.weights.hill>0.5?42:48);
  const wx=f.cx+f.rightX*(side*distOut);
  const lz=(f.z-chunkCenter)+f.rightZ*(side*distOut);
  if(!isClearOfRoadCorridor(wx,chunkCenter+lz,3.2))continue;

  const yOff=getContinuousTerrainOffset(wx,chunkCenter+lz,m,side,distOut,fullRw,env);
  const groundY=f.y+yOff;
  if((env.weights.lake>0.4&&side===-1&&yOff<-5.8)||(env.weights.marine>0.4&&side===-1&&yOff<-1.5))continue;

  if(j%2===0&&bPlaced<bushCap){
   if(seeded(startM+j*29)>THREE.MathUtils.clamp(vProf.bushDensity+0.15,0.12,1.0))continue;
   const bCat=vProf.bushCat||"rural_thicket";
   const isHillFern=(bCat==="forest_undergrowth"||bCat==="hill_shrub")&&seeded(startM+j*53)>0.45;
   const bGeo=isHillFern?G.fernClump:((bCat==="coastal_dune")?G.bushCoastal:G.bushForest);
   const bMat=isHillFern?MT.fernMat:((bCat==="coastal_dune")?M.coastalShrubMat:((bCat==="forest_undergrowth"||bCat==="hill_shrub")?M.bushDarkMat:((bCat==="lakeside_reed")?M.sirishTree:M.treeLight)));
   const bSz=0.72+seeded(startM+j*43)*1.05;
   dummy.position.set(wx,groundY+(isHillFern?0.02:bSz*0.26),lz);
   dummy.rotation.set(0,seeded(j)*Math.PI*2,0);
   dummy.scale.set(bSz*(isHillFern?1.15:1.2),bSz*(isHillFern?1.05:0.75),bSz*(isHillFern?1.15:1.15));
   dummy.updateMatrix();
   pushShrub(bGeo,bMat,dummy.matrix.clone());
   bPlaced++;
  }else if(gPlaced<grassCap){
   if(seeded(startM+j*31)>THREE.MathUtils.clamp(vProf.grassDensity+0.15,0.12,1.0))continue;
   const gc=vProf.groundCover||"rural_paddy";
   if(gc==="sagar_lata_sand"&&seeded(startM+j*13)>0.45){
    const sSz=0.85+seeded(startM+j*59)*1.1;
    dummy.position.set(wx,groundY+0.02,lz);
    dummy.rotation.set(0,seeded(j+7)*Math.PI*2,0);
    dummy.scale.set(sSz,1.0,sSz);
    dummy.updateMatrix();
    pushShrub(G.sagarLataMat,MT.sagarLataMat,dummy.matrix.clone());
   }else{
    const gMat=(gc==="sagar_lata_sand")?M.coastalShrubMat:((gc==="forest_floor"||gc==="lakeside_sedge")?M.bushDarkMat:M.grassBladeMat);
    const gSz=0.68+seeded(startM+j*59)*0.85;
    dummy.position.set(wx,groundY-0.04,lz);
    dummy.rotation.set(0,seeded(j+7)*Math.PI*2,0);
    dummy.scale.set(gSz,gSz*1.15,gSz);
    dummy.updateMatrix();
    let arr=groundBuckets.get(gMat);
    if(!arr){arr=[];groundBuckets.set(gMat,arr);}
    arr.push(dummy.matrix.clone());
   }
   gPlaced++;
  }
 }

 // 3. Distant Forest Silhouette Cards (LOD2 — far hills & horizons, zero shadow)
 for(let d=0;d<distCap*1.5&&dPlaced<distCap;d++){
  const m=startM+seeded(startM+d*31+5)*CONFIG.CHUNK_LENGTH;
  const vProf=getVegetationProfileAt(m);
  if(seeded(startM+d*17)>(vProf.distantDensity||0.2))continue;
  const env=resolveEnvironmentAt(m);
  const side=(env.weights.marine>0.5||env.weights.lake>0.5)?1:(d%2===0?1:-1);
  const f=getRoadFrame(m);
  const fullRw=getZoneRoadWidth(m);
  const distOut=fullRw*0.5+115+seeded(startM+d*43)*105;
  const wx=f.cx+f.rightX*(side*distOut);
  const lz=(f.z-chunkCenter)+f.rightZ*(side*distOut);
  const groundY=f.y+getContinuousTerrainOffset(wx,chunkCenter+lz,m,side,distOut,fullRw,env);
  const dSc=4.8+seeded(startM+d*53)*4.2;
  dummy.position.set(wx,groundY-0.4,lz);
  dummy.rotation.set(0,seeded(d)*Math.PI,0);
  dummy.scale.set(dSc,dSc*1.1,dSc);
  dummy.updateMatrix();
  distantMats.push(dummy.matrix.clone());
  dPlaced++;
 }

 // 4. Exposed Hillside / Coastal Coral Boulders
 for(let k=0;k<rockCap*2&&rPlaced<rockCap;k++){
  const m=startM+seeded(startM+k*23+7)*CONFIG.CHUNK_LENGTH;
  const env=resolveEnvironmentAt(m);
  const locMountain=env.weights.mountain>0.4;
  const locCoastalRock=env.weights.marine>0.4;
  if(!locMountain&&!locCoastalRock)continue;

  const side=locCoastalRock?(k%2===0?-1:1):1;
  const f=getRoadFrame(m);
  const fullRw=getZoneRoadWidth(m);
  const rw=fullRw*0.5;
  const distOut=rw+(locCoastalRock&&side===-1?18:6)+seeded(startM+k*47)*28;
  const wx=f.cx+f.rightX*(side*distOut);
  const lz=(f.z-chunkCenter)+f.rightZ*(side*distOut);
  if(!isClearOfRoadCorridor(wx,chunkCenter+lz,3.5))continue;

  const slopeY=f.y+getContinuousTerrainOffset(wx,chunkCenter+lz,m,side,distOut,fullRw,env);
  const rSz=0.9+seeded(startM+k*61)*1.8;
  dummy.position.set(wx,slopeY+rSz*0.25,lz);
  dummy.rotation.set(seeded(k)*0.4,seeded(k+3)*Math.PI*2,seeded(k+9)*0.4);
  dummy.scale.set(rSz*1.3,rSz*0.68,rSz*1.1);
  dummy.updateMatrix();
  rockMats.push(dummy.matrix.clone());
  rPlaced++;
 }

 const emitNested=(nestedMap,lodTier,recv)=>{
  const tmpCol=new THREE.Color();
  for(const [geo,matMap] of nestedMap.entries()){
   for(const [mat,mats] of matMap.entries()){
    if(!mats.length)continue;
    const im=new THREE.InstancedMesh(geo,mat,mats.length);
    im.castShadow=(graphicsQuality!=="low"&&lodTier===1);
    im.receiveShadow=recv;
    for(let idx=0;idx<mats.length;idx++){
     im.setMatrixAt(idx,mats[idx]);
     const tint=0.84+seeded(startM+idx*19+lodTier*7)*0.30;
     tmpCol.setRGB(tint,tint*(0.96+seeded(idx*11)*0.08),tint*0.92);
     im.setColorAt(idx,tmpCol);
    }
    im.instanceMatrix.needsUpdate=true;
    if(im.instanceColor)im.instanceColor.needsUpdate=true;
    im.userData.lodTier=lodTier;
    parent.add(im);
   }
  }
 };
 emitNested(geoMatBuckets,1,true);
 emitNested(shrubBuckets,0,true);
 for(const [mat,mats] of groundBuckets.entries()){
  if(!mats.length)continue;
  const im=new THREE.InstancedMesh(instGrassGeo,mat,mats.length);
  im.castShadow=false;im.receiveShadow=false;
  for(let idx=0;idx<mats.length;idx++)im.setMatrixAt(idx,mats[idx]);
  im.instanceMatrix.needsUpdate=true;
  im.userData.lodTier=0;
  parent.add(im);
 }
 if(distantMats.length){
  const im=new THREE.InstancedMesh(G.distantTreeCard,MT.distantTreeMat,distantMats.length);
  im.castShadow=false;im.receiveShadow=false;
  for(let idx=0;idx<distantMats.length;idx++)im.setMatrixAt(idx,distantMats[idx]);
  im.instanceMatrix.needsUpdate=true;
  im.userData.lodTier=2;
  parent.add(im);
 }
 if(rockMats.length){
  const rocks=new THREE.InstancedMesh(instRockGeo,M.rockFace,rockMats.length);
  rocks.castShadow=false;rocks.receiveShadow=true;
  for(let idx=0;idx<rockMats.length;idx++)rocks.setMatrixAt(idx,rockMats[idx]);
  rocks.instanceMatrix.needsUpdate=true;
  rocks.userData.lodTier=0;
  parent.add(rocks);
 }
}

/* =========================================================
   SMOOTH CURVED ROAD CHUNKS WITH CHATTOGRAM & RANGAMATI TERRAIN
   ========================================================= */

function createRoadChunk(index){
 if(chunks.has(index))return chunks.get(index);
 const group=new THREE.Group();

 const center=-index*CONFIG.CHUNK_LENGTH;
 const startM=index*CONFIG.CHUNK_LENGTH;
 const endM=(index+1)*CONFIG.CHUNK_LENGTH;
 const area=getArea(startM);
 const endArea=getArea(endM);
 const isMountainZone=(z)=>typeof isRegionMountain==="function"?isRegionMountain(z):(z==="rangamati"||z==="ghagra_sitapahar"||z==="kaptai");
 const isMountain=isMountainZone(area.zone)||isMountainZone(endArea.zone);
 const isWet=weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi";
 const roadMat=isWet?M.roadVertexWet:M.roadVertexDry;
 const flyoverMat=isWet?M.wetRoad:M.flyoverAsphalt;
 const isStreetLit=timeOfDay==="night"||timeOfDay==="evening";

 // 1. Continuous Smooth Road Ribbon (56 steps = 4m resolution, ZERO broken gaps on curves!)
 const hasDividerAt=(m)=>{
  const fz=getFlyoverZone(m);
  const nearRamp=fz&&((m>=fz.startM-16&&m<=fz.startM+16)||(m>=fz.endM-16&&m<=fz.endM+16));
  if(getFlyoverDeckY(m)>0.01||isIntersectionAt(m)||nearRamp||isSpecialZoneAt(m))return 0;
  return getArea(m).divider?1:2;
 };
 group.add(buildContinuousRoadGeometry(startM,endM,center,isMountain?112:56,roadMat,isMountain,hasDividerAt));
 if(startM<4000){
  try{buildPatengaCoastalWorld(group,startM,endM,center);}catch(e){console.warn("Patenga coastal build skipped:",e);}
 }

 // 2. Flyovers, Speed Breakers, Waterlogging & Intersections
 const sliceCount=Math.round(CONFIG.CHUNK_LENGTH/CONFIG.SLICE_LENGTH);
 let flyoverRunStart=null;
 let flyoverRunEnd=null;

 for(let s=0;s<sliceCount;s++){
  const sliceStartM=startM+s*CONFIG.SLICE_LENGTH;
  const sliceEndM=sliceStartM+CONFIG.SLICE_LENGTH;
  const sliceMidM=(sliceStartM+sliceEndM)*0.5;
  const frame=getRoadFrame(sliceMidM);
  const localZ=frame.z-center;
  const rWidth=getZoneRoadWidth(sliceMidM);

  const fy1=getFlyoverDeckY(sliceStartM);
  const fy2=getFlyoverDeckY(sliceEndM);
  const hasFlyover=fy1>0.001||fy2>0.001;

  if(hasFlyover){
   if(flyoverRunStart===null)flyoverRunStart=sliceStartM;
   flyoverRunEnd=sliceEndM;
  }else if(flyoverRunStart!==null){
   group.add(buildContinuousFlyoverStrip(flyoverRunStart,flyoverRunEnd,center,36,flyoverMat));
   flyoverRunStart=null;
   flyoverRunEnd=null;
  }

  const sliceArea=getArea(sliceMidM);
  const sliceMountain=isMountainZone(sliceArea.zone);

  // Median Palms (excluded in Patenga to match real coastal highway divider)
  if(!hasFlyover&&sliceArea.divider&&sliceArea.zone!=="patenga"&&!isIntersectionAt(sliceMidM)&&!isSpecialZoneAt(sliceMidM)&&s%6===2){
   createPalm(group,frame.cx,frame.y+0.35,localZ,index*17+s);
  }

  // Monsoon Waterlogging Patches (always built for low-lying zones, toggled live by syncActiveChunkRoadMaterials)
  if(sliceArea.lowLying&&!hasFlyover&&(s===9||s===21)&&seeded(index*11+s)>0.35){
   const sideSign=(s===9)?-1:1;
   const puddleW=rWidth*0.38;
   const puddleL=14.0;
   const puddle=new THREE.Mesh(puddleGeo,M.puddleWater);
   puddle.scale.set(puddleW,puddleL,1);
   puddle.rotation.x=-Math.PI/2;
   puddle.rotation.z=frame.angle;
   const px=frame.cx+frame.rightX*(sideSign*(rWidth*0.24));
   const pz=localZ+frame.rightZ*(sideSign*(rWidth*0.24));
   puddle.position.set(px,frame.y+0.032,pz);
   puddle.userData.isMonsoonPuddle=true;
   puddle.visible=isWet;
   group.add(puddle);
   waterlogZones.push({
    startM:sliceMidM-puddleL*0.5,
    endM:sliceMidM+puddleL*0.5,
    side:sideSign,
    chunkIndex:index
   });
  }

  // Subtle deterministic asphalt repair patches (off lane markings, low-profile, zero collision impact)
  const sliceProf=getZoneEnvironment(sliceMidM);
  if(!hasFlyover&&!isIntersectionAt(sliceMidM)&&!isSpecialZoneAt(sliceMidM)&&(s===6||s===17)&&seeded(index*23+s)<(sliceProf.potholeRisk||0.12)*2.2){
   const patchSide=(s===6?-1:1);
   const patchOff=patchSide*(3.4+seeded(index*31+s)*2.2);
   const patchMesh=addBox(group,1.6+seeded(index+s)*1.4,0.015,2.6+seeded(index*3+s)*2.2,M.asphaltPatchMat,frame.cx+frame.rightX*patchOff,frame.y+0.012,localZ+frame.rightZ*patchOff,false);
   patchMesh.rotation.y=frame.angle+(seeded(index*5+s)-0.5)*0.08;
  }

  // Realistic 3D Raised Parabolic Speed Breakers with black/yellow segments & cat-eye studs
  if(s===4&&!sliceMountain&&!hasFlyover&&!isIntersectionAt(sliceMidM)&&!isSpecialZoneAt(sliceMidM)&&(sliceArea.style==="market"||sliceArea.style==="junction")){
   const sbGrp=new THREE.Group();
   const sbSpan=rWidth*0.90;
   const segCount=9;
   const segW=sbSpan/segCount;
   if(!window._p5SpeedBumpSegGeo){
    const shape=new THREE.Shape();
    const halfD=0.72, hMax=0.22;
    shape.moveTo(-halfD,0);
    for(let k=0;k<=12;k++){
     const t=-halfD+(k/12)*(halfD*2);
     const hy=hMax*Math.cos((t/halfD)*Math.PI*0.5);
     shape.lineTo(t,Math.max(0,hy));
    }
    shape.lineTo(halfD,0);
    shape.closePath();
    const g=new THREE.ExtrudeGeometry(shape,{depth:1.0,bevelEnabled:false});
    g.rotateY(Math.PI/2);
    g.translate(-0.5,0,0);
    window._p5SpeedBumpSegGeo=g;
    if(typeof protectedGeos!=="undefined")protectedGeos.add(g);
   }
   for(let bi=0;bi<segCount;bi++){
    const bx=-sbSpan*0.5+(bi+0.5)*segW;
    const segMesh=new THREE.Mesh(window._p5SpeedBumpSegGeo,bi%2===0?M.yellow:M.black);
    segMesh.scale.set(segW*0.99,1.0,1.0);
    segMesh.position.set(bx,0,0);
    segMesh.castShadow=true;
    segMesh.receiveShadow=true;
    sbGrp.add(segMesh);
    if(bi%2===0){
     const stud=new THREE.Mesh(cylGeo,M.amber);
     stud.scale.set(0.065,0.035,0.055);
     stud.position.set(bx,0.225,0);
     sbGrp.add(stud);
    }
   }
   sbGrp.position.set(frame.cx,frame.y+0.005,localZ);
   sbGrp.rotation.y=frame.angle;
   group.add(sbGrp);
  }
  // Visible 3D Potholes matching physics pothole positions
  if(!hasFlyover&&!isIntersectionAt(sliceMidM)&&!isSpecialZoneAt(sliceMidM)&&(getPotholeAtDistance(sliceMidM)||((sliceArea.lowLying||isWet)&&Math.abs((sliceMidM%190)-95)<4.2))){
   for(const pSide of [-1,1]){
    const pOff=pSide*(4.4+seeded(index*7+s+pSide)*2.2);
    const px=frame.cx+frame.rightX*pOff;
    const pz=localZ+frame.rightZ*pOff;
    const ph=new THREE.Mesh(cylGeo,isWet?M.puddleWater:M.potholeMat);
    ph.scale.set(1.15,0.03,1.35);
    ph.position.set(px,frame.y+0.024,pz);
    group.add(ph);
   }
  }
  // Roadside Storm Drain Covers in Urban/Market Areas
  if(!sliceMountain&&!hasFlyover&&(s===8||s===20)&&(sliceArea.style==="market"||sliceArea.style==="urban"||sliceArea.style==="junction")){
   for(const dSide of [-1,1]){
    const dx=frame.cx+frame.rightX*(dSide*(rWidth/2-0.7));
    const dz=localZ+frame.rightZ*(dSide*(rWidth/2-0.7));
    const dc=addBox(group,0.75,0.03,1.25,M.drain,dx,frame.y+0.025,dz,false);
    dc.rotation.y=frame.angle;
   }
  }
  // Authentic Yellow/White Concrete KM Milestone Posts every ~500m
  if(s===14&&Math.floor(startM/500)!==Math.floor(endM/500)){
   const mx=frame.cx+frame.rightX*(rWidth/2+1.9);
   const mz=localZ+frame.rightZ*(rWidth/2+1.9);
   const mp=addBox(group,0.34,0.88,0.22,M.white,mx,frame.y+0.44,mz);
   mp.rotation.y=frame.angle;
   const mTop=addBox(group,0.36,0.24,0.24,M.yellow,mx,frame.y+0.78,mz);
   mTop.rotation.y=frame.angle;
  }

  // Mountain Guardposts (Kaptai & Rangamati) every 16m on both shoulders (skipping branch mouths)
  if(sliceMountain&&s%2===0){
   const nearBrMouth=BRANCH_ROUTES.some(br=>(sliceMidM>=br.entryM-20&&sliceMidM<=br.entryM+95)||(sliceMidM>=br.exitM-95&&sliceMidM<=br.exitM+20));
   for(const gSide of [-1,1]){
    if(nearBrMouth&&gSide<0)continue;
    const gx=frame.cx+frame.rightX*(gSide*(rWidth/2+0.55));
    const gz=localZ+frame.rightZ*(gSide*(rWidth/2+0.55));
    const archB=ensureArchitectureAssets();
    const bGrp=new THREE.Group();
    addSculptedExtrude(bGrp,archB,"mtn_bollard_body",()=>makeChamferedRectShape(0.24,0.24,0.05),0.72,M.white,0,0,0,false,true);
    addSculptedExtrude(bGrp,archB,"mtn_bollard_cap",()=>makeChamferedRectShape(0.26,0.26,0.06),0.22,M.black,0,0.72,0,false,true);
    addCylinder(bGrp,0.12,0.10,M.amber,0,0.62,0,false);
    bGrp.position.set(gx,frame.y,gz);
    bGrp.rotation.y=frame.angle;
    group.add(bGrp);
   }
  }

  // Roadside Mountain Tea Stalls & Convex Blind-Curve Mirrors
  if(sliceMountain&&s===12&&seeded(index*29+1)>.45){
   const tx=frame.cx+frame.rightX*(rWidth/2+4.2);
   const tz=localZ+frame.rightZ*(rWidth/2+4.2);
   createTongTeaStall(group,tx,frame.y+0.1,tz,frame.angle-Math.PI/2,index*29+s);
  }
  if(sliceMountain&&s===18&&seeded(index*31+3)>.40){
   const mx=frame.cx+frame.rightX*(rWidth/2+1.25);
   const mz=localZ+frame.rightZ*(rWidth/2+1.25);
   createConvexRoadMirror(group,mx,frame.y,mz,frame.angle-0.45);
  }

 }

 for(const jm of JUNCTION_METERS){
  if(jm>=startM&&jm<endM&&!isSpecialZoneAt(jm)){
   if(typeof createHighwayDirectionalGantry==="function"){
    createHighwayDirectionalGantry(group,jm,center);
   }
  }
 }

 if(flyoverRunStart!==null&&flyoverRunEnd!==null){
  group.add(buildContinuousFlyoverStrip(flyoverRunStart,flyoverRunEnd,center,36,flyoverMat));
 }
 // Road-First Guarantee: attach road & flyover to scene + chunks immediately so car never floats
 group.position.z=center;
 scene.add(group);
 chunks.set(index,group);
 if(typeof CHUNK_OWNERSHIP_REGISTRY!=="undefined"&&typeof CHUNK_OWNERSHIP_REGISTRY.registerChunk==="function"){
  CHUNK_OWNERSHIP_REGISTRY.registerChunk(group,index,startM,endM);
 }

 // 3. Normal-Vector Aligned Roadside Buildings, Trees, Hills & Landmarks (isolated so road never disappears!)
 try{
 for(const side of [-1,1]){
  for(let i=0;i<6;i++){
   const localZ=-18-i*35;
   const worldZ=center+localZ;
   const worldM=Math.max(0,-worldZ);
   if(isIntersectionAt(worldM)||isSpecialZoneAt(worldM))continue;

   const localArea=getArea(worldM);
   const localMountain=isMountainZone(localArea.zone);
   const localMarine=(localArea.zone==="marinedrive"||localArea.zone==="inani");
   const localChunati=(localArea.zone==="chunati");

   const f=getRoadFrame(worldM);
   const fLocalZ=f.z-center;
   const rWidth=getZoneRoadWidth(worldM);

   const placeAt=(offset,dy=0)=>({
    x:f.cx+f.rightX*(side*offset),
    y:f.y+dy,
    z:fLocalZ+f.rightZ*(side*offset)
   });

   if(localMarine){
    // Bay of Bengal Ocean Surf on Left (-1), Continuous APRON_BANDS Himchari Hills on Right (+1)
    if(side===-1&&i%3===0&&seeded(index*37+i)>0.45){
     // Sparse beach-edge palms so Bay of Bengal ocean horizon stays wide open
     const pPos=placeAt(rWidth/2+7.5,-0.32);
     if(isClearOfRoadCorridor(pPos.x,center+pPos.z,3)){
      createPalm(group,pPos.x,pPos.y,pPos.z,index*37+i);
     }
    }
   }else if(localChunati){
    const vegPos=placeAt(rWidth/2+4.2,0);
    if(isClearOfRoadCorridor(vegPos.x,center+vegPos.z,3.2)){
     if(seeded(index*19+i)>0.45)createBambooClump(group,vegPos.x,vegPos.y,vegPos.z,index*19+i);
     else createSirishCanopyTree(group,vegPos.x,vegPos.y,vegPos.z,side,index*19+i);
    }
   }else if(localMountain){
    // Continuous APRON_BANDS terrain + 3-tier BIOME_HORIZON replaces pop-up cartoon domes; place terrain-grounded roadside flora only
    const vegPos=placeAt(rWidth/2+3.6,0);
    if(isClearOfRoadCorridor(vegPos.x,center+vegPos.z,3)){
     const vRoll=seeded(index*29+i+side);
     if(vRoll>0.58){
      createBambooClump(group,vegPos.x,vegPos.y,vegPos.z,index*23+i);
     }else if(vRoll>0.26){
      createTree(group,vegPos.x,vegPos.y,vegPos.z,index*47+i);
     }else{
      createPalm(group,vegPos.x,vegPos.y,vegPos.z,index*29+i);
     }
    }
    if(i===2&&side===-1){
     const signPos=placeAt(rWidth/2+2.6,0);
     createRangamatiSign(group,signPos.x,signPos.y,signPos.z,f.angle,index*17+i);
    }
   }else if(localArea.style==="hill_urban"){
    // Tigerpass: buildings sit cleanly in front (rWidth/2 + 11m), hills sit safely behind (rWidth/2 + 44m+)
    const bOff=rWidth/2+11.5+seeded(index*5+i)*3.0;
    const bPos=placeAt(bOff,0);
    if(i%2===0){
     const tPos=placeAt(rWidth/2+3.6,0);
     if(isClearOfRoadCorridor(tPos.x,center+tPos.z,4)){
      createSirishCanopyTree(group,tPos.x,tPos.y,tPos.z,side,index*41+i);
     }
    }else{
     const tPos=placeAt(rWidth/2+4.0,0);
     if(isClearOfRoadCorridor(tPos.x,center+tPos.z,3.5)){
      createTree(group,tPos.x,tPos.y,tPos.z,index*40+i);
     }
     if(seeded(index*17+i)>.48&&isClearOfRoadCorridor(bPos.x,center+bPos.z,6)){
      createBuilding(group,bPos.x,bPos.y,bPos.z,index*40+i,localArea,f.angle,side);
     }
    }
    // Tigerpass hills handled seamlessly by continuous APRON_BANDS terrain (no pop-up domes)
   }else if(localArea.zone==="patenga"){
    // Patenga is 100% handled by dedicated buildPatengaCoastalWorld (zero buildings, zero trees in sea!)
   }else{
    const slotRoll=seeded(index*19+i*7+side);
    let pedRoleHint=null;
    const isRuralOpen=(localArea.zone==="raozan"||localArea.zone==="patiya"||localArea.zone==="dohazari"||localArea.zone==="chakaria");
    if(i%3===0&&(!isRuralOpen||seeded(index*29+i+side)>0.62)){
     const tPos=placeAt(isRuralOpen?(rWidth/2+34+seeded(index*7+i)*28):(rWidth/2+3.6),isRuralOpen?-1.55:0);
     if(isClearOfRoadCorridor(tPos.x,center+tPos.z,3.5)){
      if((localArea.zone==="chawkbazar"||localArea.zone==="wasa"||localArea.zone==="cu_gate"||localArea.zone==="lalkhan")&&seeded(index*23+i)>.45){
       createKrishnachuraTree(group,tPos.x,tPos.y,tPos.z,index*40+i);
      }else if((localArea.zone==="hathazari"||localArea.zone==="raozan")&&seeded(index*31+i)>.72){
       createBanyanTree(group,tPos.x,tPos.y,tPos.z,index*40+i);
      }else{
       createTree(group,tPos.x,tPos.y,tPos.z,index*40+i);
      }
     }
     if(i===0&&side===-1&&localArea.density>=0.8&&slotRoll>0.48){
      const shedPos=placeAt(rWidth/2+4.4,0);
      if(isClearOfRoadCorridor(shedPos.x,center+shedPos.z,3.8)){
       createBusWaitingShed(group,shedPos.x,shedPos.y,shedPos.z,f.angle+Math.PI/2,index*11+i);
       registerChunkOccupancy(group,shedPos.x,center+shedPos.z,4.8);
       pedRoleHint="wait_bus";
      }
     }else if(i===3&&localArea.density>=0.75&&slotRoll>0.55){
      const furnPos=placeAt(rWidth/2+2.3,0);
      if(isClearOfRoadCorridor(furnPos.x,center+furnPos.z,2.0)){
       createStreetFurniture(group,furnPos.x,furnPos.y,furnPos.z,f.angle+(side===1?-Math.PI/2:Math.PI/2),index*31+i);
      }
     }
    }else if(i===4&&slotRoll>.42){
     const stPos=placeAt(rWidth/2+4.2,0);
     if(isClearOfRoadCorridor(stPos.x,center+stPos.z,3.5)){
      if(slotRoll>0.70){
       createFruitGroceryStall(group,stPos.x,stPos.y,stPos.z,f.angle+(side===1?-Math.PI/2:Math.PI/2),index*23+i);
      }else{
       createTongTeaStall(group,stPos.x,stPos.y,stPos.z,f.angle+(side===1?-Math.PI/2:Math.PI/2),index*19+i);
      }
      pedRoleHint="shop";
     }
    }else if(i===2&&side===1&&(localArea.zone==="newmarket"||localArea.zone==="gec"||localArea.zone==="wasa"||localArea.zone==="kotwali"||localArea.zone==="muradpur")&&slotRoll>.45){
     const fcPos=placeAt(rWidth/2+2.9,0.1);
     if(isClearOfRoadCorridor(fcPos.x,center+fcPos.z,2.5)){
      createStreetFoodCart(group,fcPos.x,fcPos.y,fcPos.z,f.angle-Math.PI/2);
      pedRoleHint="shop";
     }
    }else if(i===1&&side===1&&localArea.density>=0.8&&slotRoll>0.62){
     const standPos=placeAt(rWidth/2+2.6,0);
     if(isClearOfRoadCorridor(standPos.x,center+standPos.z,5.0)){
      createLocalVehicleStand(group,standPos.x,standPos.y,standPos.z,f.angle,index*29+i);
     }
    }else{
     const bEnv=resolveEnvironmentAt(worldM);
     const aProf=getArchitectureProfileAt(worldM);
     const isRuralZone=(bEnv.weights.rural>0.5);
     const isCoastalZone=(bEnv.weights.marine>0.5);
     const bRoll=seeded(index*47+i*13+side);
     const isOpenUrbanSlot1=((typeof isUrbanOpenLandmarkAt==="function")&&isUrbanOpenLandmarkAt(worldM,side))||((typeof isRuralOpenLandmarkAt==="function")&&isRuralOpenLandmarkAt(worldM,side));
     // Marine Drive & Inani: keep left (-1) sea side clear of buildings!
     if(!(isCoastalZone&&side===-1)&&!isOpenUrbanSlot1&&bRoll>(1.0-(aProf.density||0.5))){
      const sb=aProf.setback||[11.5,16.0];
      const bOff=rWidth*0.5+THREE.MathUtils.lerp(sb[0],sb[1],seeded(index*11+i));
      const bPos=placeAt(bOff,0);
      if(isClearOfRoadCorridor(bPos.x,center+bPos.z,8.5)){
       const terrY=f.y+getContinuousTerrainOffset(bPos.x,center+bPos.z,worldM,side,bOff,rWidth,bEnv);
       const placeY=isRuralZone?(terrY+0.25):Math.max(f.y-0.15,terrY);
       createBuilding(group,bPos.x,placeY,bPos.z,index*40+i,localArea,f.angle,side);
      }
     }
    }
    // Step 2: Dense Chattogram Urban Infill + 2nd-Row Skyline (ONLY in URBAN_METRO_CORE, skip open fields/parks/stadium)
    const isOpenUrbanSlot=(typeof isUrbanOpenLandmarkAt==="function")&&isUrbanOpenLandmarkAt(worldM,side);
    if(isUrbanMetroZoneAt(worldM)&&localArea.style!=="hill_urban"&&!isOpenUrbanSlot){
     const uEnv=resolveEnvironmentAt(worldM);
     const uProf=getArchitectureProfileAt(worldM);
     const sb=uProf.setback||[10.8,14.5];
     if(i%3===0||i===4||i===1||(i===2&&side===1)){
      const fillRoll=seeded(index*53+i*17+side);
      if(fillRoll>(1.0-Math.min(0.96,(uProf.density||0.85)+0.06))){
       const bOff=rWidth*0.5+THREE.MathUtils.lerp(sb[0],sb[1],seeded(index*13+i));
       const bPos=placeAt(bOff,0);
       if(isClearOfRoadCorridor(bPos.x,center+bPos.z,8.5)){
        const terrY=f.y+getContinuousTerrainOffset(bPos.x,center+bPos.z,worldM,side,bOff,rWidth,uEnv);
        createBuilding(group,bPos.x,Math.max(f.y-0.12,terrY),bPos.z,index*40+i+3,localArea,f.angle,side);
        registerChunkOccupancy(group,bPos.x,center+bPos.z,7.8);
       }
      }
     }
     const midLocalZ=localZ-17.5;
     const midWorldM=Math.max(0,-(center+midLocalZ));
     if(isUrbanMetroZoneAt(midWorldM)&&!isIntersectionAt(midWorldM)&&!isSpecialZoneAt(midWorldM)&&seeded(index*71+i*19+side)>0.22){
      const mf=getRoadFrame(midWorldM);
      const mrw=getZoneRoadWidth(midWorldM);
      const mbOff=mrw*0.5+THREE.MathUtils.lerp(sb[0],sb[1],seeded(index*29+i));
      const mx=mf.cx+mf.rightX*(side*mbOff);
      const mz=(mf.z-center)+mf.rightZ*(side*mbOff);
      if(isClearOfRoadCorridor(mx,center+mz,8.5)){
       const mTerrY=mf.y+getContinuousTerrainOffset(mx,center+mz,midWorldM,side,mbOff,mrw,uEnv);
       createBuilding(group,mx,Math.max(mf.y-0.12,mTerrY),mz,index*60+i*7+side,localArea,mf.angle,side);
       registerChunkOccupancy(group,mx,center+mz,7.8);
      }
     }
     if(localArea.zone!=="oxygen"&&i%2===0&&seeded(index*89+i*23+side)>0.28){
      const bOff2=rWidth*0.5+29.0+seeded(index*37+i+side)*9.0;
      const bPos2=placeAt(bOff2,0);
      if(isClearOfRoadCorridor(bPos2.x,center+bPos2.z,10.0)){
       const terrY2=f.y+getContinuousTerrainOffset(bPos2.x,center+bPos2.z,worldM,side,bOff2,rWidth,uEnv);
       const bgArea=Object.assign({},localArea,{_isBgRow:true});
       createBuilding(group,bPos2.x,Math.max(f.y-0.15,terrY2),bPos2.z,index*97+i*11+side,bgArea,f.angle,side);
      }
     }
    }

    const pedEnv=resolveEnvironmentAt(worldM);
    const pedThresh=(pedEnv.weights.urban>0.5)?0.32:((pedEnv.weights.coastal>0.5&&side===1)?0.46:((pedEnv.weights.mountain>0.5)?0.78:0.55));
    const maxPeds=graphicsQuality==="low"?0:graphicsQuality==="medium"?10:22;
    const pedDistToPlayer=Math.abs(worldZ-player.position.z);
    if(animatedPedestrians.length<maxPeds&&pedDistToPlayer>12&&(i%2===0||pedRoleHint!==null)&&seeded(index*13+i+side)>pedThresh){
     const pPos=placeAt(rWidth/2+1.7,0.12);
     let nearCrossSig=0;
     for(const jm of JUNCTION_METERS){
      if(Math.abs(worldM-jm)<38){nearCrossSig=jm;break;}
     }
     if(!nearCrossSig){
      const modM=Math.round(worldM/1100)*1100+5;
      if(modM>350&&Math.abs(worldM-modM)<38)nearCrossSig=modM;
     }
     const dupPed=animatedPedestrians.some(ep=>ep.group.parent===group&&Math.hypot(ep.baseX-pPos.x,ep.baseZ-pPos.z)<2.2);
     if(!dupPed){
      createPedestrian(group,pPos.x,pPos.y,pPos.z,f.angle,index*19+i,{
       side,
       worldM,
       roadW:rWidth,
       role:pedRoleHint||undefined,
       canCross:nearCrossSig>0&&seeded(index*29+i+side)>0.45,
       crossSigM:nearCrossSig
      });
     }
    }
   }
  }

  if(seeded(index*7+side)>.38){
   const baseBbM=Math.max(0,-(center-112-side*45));
   let placedBb=false;
   for(const dm of [0,20,-20]){
    if(placedBb)break;
    const bbWorldM=Math.max(0,baseBbM+dm);
    const bbArea=getArea(bbWorldM);
    if(bbArea.zone==="patenga"||isMountainZone(bbArea.zone)||isIntersectionAt(bbWorldM)||isSpecialZoneAt(bbWorldM))continue;
    const bf=getRoadFrame(bbWorldM);
    const bbRWidth=getZoneRoadWidth(bbWorldM);
    const bbAngle=bf.angle-side*0.32;
    for(const latExtra of [9.2,11.8]){
     const bbx=bf.cx+bf.rightX*(side*(bbRWidth*0.5+latExtra));
     const bbz=(bf.z-center)+bf.rightZ*(side*(bbRWidth*0.5+latExtra));
     if(isBillboardPlacementSafe(bbx,bf.y,center+bbz,6.75,bf.y+14.8,bbAngle,group,false)){
      createGiantBillboard(group,bbx,bf.y,bbz,bbAngle,index*43+side,false);
      registerChunkOccupancy(group,bbx,center+bbz,7.5);
      placedBb=true;
      break;
     }
    }
   }
  }
 }

 // 4. Streetlights
 for(let i=0;i<4;i++){
  const localZ=-26-i*52;
  const worldZ=center+localZ;
  const worldM=Math.max(0,-worldZ);
  const nearBranchMouth=BRANCH_ROUTES.some(br=>(worldM>=br.entryM-12&&worldM<=br.entryM+70)||(worldM>=br.exitM-70&&worldM<=br.exitM+12));
  if(getArea(worldM).zone==="patenga"||isIntersectionAt(worldM)||isSpecialZoneAt(worldM)||nearBranchMouth)continue;

  const f=getRoadFrame(worldM);
  const rWidth=getZoneRoadWidth(worldM);
  const lampGroup=new THREE.Group();
  lampGroup.position.set(f.cx,f.y,f.z-center);
  lampGroup.rotation.y=f.angle;

  for(const side of [-1,1]){
   const lx=side*(rWidth/2+1.2);
   addBox(lampGroup,.18,5.6,.18,M.black,lx,2.8,0,false);
   addBox(lampGroup,2.1,.12,.12,M.black,lx-side*.9,5.6,0,false);
   addBox(lampGroup,.58,.18,.34,M.streetLampBulb,lx-side*1.55,5.5,0,false);

   const pool=new THREE.Mesh(streetPoolGeo,M.streetPool);
   pool.rotation.x=-Math.PI/2;
   pool.position.set(lx-side*4.2,0.035,0);
   pool.visible=streetLightFactor>0.02;
   lampGroup.add(pool);
   streetLightPools.push(pool);
  }
  const cosA=Math.cos(f.angle),sinA=Math.sin(f.angle);
  const sideAnchor=(i%2===0?-1:1)*(rWidth/2-2.2);
  streetLightAnchors.push({
   group:lampGroup,
   x:f.cx+cosA*sideAnchor,
   y:f.y+4.9,
   z:worldZ-sinA*sideAnchor
  });
  group.add(lampGroup);
 }

 // Overhead Tangled Electric & Cable Wires along city utility poles (hidden on low quality)
 if(!isMountain&&area.zone!=="patenga"&&graphicsQuality!=="low"){
  const wireMat=M.wire;
  for(const side of [-1,1]){
   for(let wIdx=0;wIdx<3;wIdx++){
    const mA=startM+26+wIdx*52;
    const mB=mA+52;
    const mMidW=(mA+mB)*0.5;
    const nearBrWire=BRANCH_ROUTES.some(br=>(mMidW>=br.entryM-15&&mMidW<=br.entryM+75)||(mMidW>=br.exitM-75&&mMidW<=br.exitM+15));
    if(isIntersectionAt(mMidW)||isSpecialZoneAt(mMidW)||nearBrWire)continue;
    const fA=getRoadFrame(mA),fB=getRoadFrame(mB);
    const rwA=getZoneRoadWidth(mA),rwB=getZoneRoadWidth(mB);
    const xA=fA.cx+fA.rightX*(side*(rwA/2+1.2)),zA=(fA.z-center)+fA.rightZ*(side*(rwA/2+1.2));
    const xB=fB.cx+fB.rightX*(side*(rwB/2+1.2)),zB=(fB.z-center)+fB.rightZ*(side*(rwB/2+1.2));
    for(const sagOffset of [0.55,1.05]){
     const pts=[];
     for(let t=0;t<=4;t++){
      const u=t/4;
      const sag=Math.sin(u*Math.PI)*sagOffset;
      pts.push(new THREE.Vector3(
       THREE.MathUtils.lerp(xA,xB,u),
       THREE.MathUtils.lerp(fA.y+5.1,fB.y+5.1,u)-sag,
       THREE.MathUtils.lerp(zA,zB,u)
      ));
     }
     const wGeo=new THREE.BufferGeometry().setFromPoints(pts);
     group.add(new THREE.Line(wGeo,wireMat));
    }
   }
  }
 }

 for(const loc of locations){
  const meters=loc.km*1000;
  if(loc.km>0&&meters>=startM&&meters<endM){
   createSign(loc,group,meters,center);
  }
 }

 for(const f of flyovers){
  if(f.startM>=startM&&f.startM<endM){
   createFlyoverPortalSign(f,group,center);
  }
 }

 for(const cp of policeCheckpoints){
  if(cp.meters>=startM&&cp.meters<endM){
   createPoliceCheckpoint3D(cp,group,center);
  }
 }

 for(const tp of tollPlazas){
  if(tp.meters>=startM&&tp.meters<endM){
   createTollPlaza3D(tp,group,center);
  }
 }

 for(const st of speedTraps){
  if(st.meters>=startM&&st.meters<endM){
   createSpeedTrap3D(st,group,center);
  }
 }

 for(const cz of constructionZones){
  const mid=(cz.startM+cz.endM)*0.5;
  if(mid>=startM&&mid<endM){
   createConstructionZone3D(cz,group,center);
  }
 }

 for(const ls of landslideZones){
  if(ls.meters>=startM&&ls.meters<endM){
   const lf=getRoadFrame(ls.meters);
   const rGroup=new THREE.Group();
   if(!window._angularBoulderGeo){
    const bg=new THREE.DodecahedronGeometry(1,1);
    const bp=bg.attributes.position;
    for(let vi=0;vi<bp.count;vi++){
     const vx=bp.getX(vi),vy=bp.getY(vi),vz=bp.getZ(vi);
     const jag=0.78+0.34*Math.abs(Math.sin(vx*3.1+vz*2.7)*Math.cos(vy*2.9));
     bp.setXYZ(vi,vx*jag,vy*(0.72+0.28*jag),vz*jag);
    }
    bg.computeVertexNormals();
    window._angularBoulderGeo=bg;
    protectedGeos.add(bg);
   }
   const hpbrLs=ensureUltraHillPBRTextures();
   for(let r=0;r<5;r++){
    const rock=new THREE.Mesh(window._angularBoulderGeo,hpbrLs.lateriteRockMat||M.hillRockCut);
    const sz=0.75+seeded(ls.meters+r)*0.95;
    rock.scale.set(sz*1.35,sz*0.82,sz*1.15);
    rock.rotation.set(seeded(ls.meters+r*3)*0.6,seeded(ls.meters+r*7)*Math.PI,seeded(ls.meters+r*11)*0.5);
    rock.position.set(ls.side*(5.2+r*0.75),sz*0.38,(r-2)*2.1);
    rock.castShadow=true;rock.receiveShadow=true;
    rGroup.add(rock);
   }
   rGroup.position.set(lf.cx,lf.y,lf.z-center);
   rGroup.rotation.y=lf.angle;
   group.add(rGroup);
   createRangamatiSign(group,lf.cx+lf.rightX*(ls.side*9.5),lf.y,(lf.z-center)+lf.rightZ*(ls.side*9.5),lf.angle,ls.meters);
  }
 }

 // Render Branching Side Roads (Patenga, CRB, Foy's Lake, Kaptai Dam) with realistic flared slip-road junctions
 }catch(e){console.warn("Roadside props skipped:",index,e);}
 try{
 for(const br of BRANCH_ROUTES){
  if(endM>=br.entryM-40&&startM<=br.exitM+40){
   const bStart=Math.max(startM,br.entryM),bEnd=Math.min(endM,br.exitM);
   if(bEnd>bStart+4){
    const steps=Math.max(16,Math.round((bEnd-bStart)/5));
    const bPos=[],bIdx=[],bUvs=[],apPos=[],apIdx=[],linePos=[],lineIdx=[],brCenterPos=[],brCenterIdx=[],kerbPos=[],kerbIdx=[];
    const baseHw=5.6;
    const apHw=13.5;
    const outerHw=22.5;
    const isMtnOrCoastBr=(br.theme==="kaptai_dam"||br.theme==="sitakunda"||br.theme==="beach");
    for(let i=0;i<=steps;i++){
     const m=THREE.MathUtils.lerp(bStart,bEnd,i/steps);
     const f=getRoadFrame(m);
     const effLat=getBranchLateralOffset(br,m);
     const tEntry=THREE.MathUtils.clamp((m-br.entryM)/75,0,1);
     const tExit=THREE.MathUtils.clamp((br.exitM-m)/75,0,1);
     const mouthBlend=Math.min(tEntry,tExit);
     const smoothMouth=THREE.MathUtils.smoothstep(mouthBlend,0,1);
     const hw=baseHw+2.4*(1-mouthBlend);
     const brY=f.y+(typeof getBranchElevationOffset==="function"?getBranchElevationOffset(br,m):0);
     const roadY=brY+(0.012+0.022*mouthBlend);
     const bx=f.cx+f.rightX*effLat;
     const bz=(f.z-center)+f.rightZ*effLat;
     bPos.push(bx-f.rightX*hw,roadY,bz-f.rightZ*hw, bx+f.rightX*hw,roadY,bz+f.rightZ*hw);
     bUvs.push(0,m*0.25, 1,m*0.25);
     // Smooth continuous apron + outer sloped terrain skirt (prevents floating slabs & abrupt steps)
     const apY=brY+THREE.MathUtils.lerp(-0.26,-0.06,smoothMouth);
     const skirtY=apY-1.85*smoothMouth-0.35;
     apPos.push(
      bx-f.rightX*outerHw,skirtY,bz-f.rightZ*outerHw,
      bx-f.rightX*apHw,apY,bz-f.rightZ*apHw,
      bx+f.rightX*apHw,apY,bz+f.rightZ*apHw,
      bx+f.rightX*outerHw,skirtY,bz+f.rightZ*outerHw
     );
     // Branch roadside kerb / guardrail ribbon along outer edge (clear of junction mouth)
     const kH=mouthBlend>0.32?(isMtnOrCoastBr?0.58:0.22):0.0;
     const kOff=hw+0.42;
     kerbPos.push(
      bx-f.rightX*kOff,roadY,bz-f.rightZ*kOff,
      bx-f.rightX*kOff,roadY+kH,bz-f.rightZ*kOff,
      bx+f.rightX*kOff,roadY,bz+f.rightZ*kOff,
      bx+f.rightX*kOff,roadY+kH,bz+f.rightZ*kOff
     );
     linePos.push(
      bx-f.rightX*(hw-0.25),roadY+0.02,bz-f.rightZ*(hw-0.25),
      bx-f.rightX*(hw-0.42),roadY+0.02,bz-f.rightZ*(hw-0.42),
      bx+f.rightX*(hw-0.42),roadY+0.02,bz+f.rightZ*(hw-0.42),
      bx+f.rightX*(hw-0.25),roadY+0.02,bz+f.rightZ*(hw-0.25)
     );
     if(i<steps){
      const b=i*2;
      bIdx.push(b,b+1,b+2, b+1,b+3,b+2);
      const b4=i*4;
      apIdx.push(b4,b4+1,b4+4, b4+1,b4+5,b4+4, b4+1,b4+2,b4+5, b4+2,b4+6,b4+5, b4+2,b4+3,b4+6, b4+3,b4+7,b4+6);
      kerbIdx.push(b4,b4+1,b4+4, b4+1,b4+5,b4+4, b4+2,b4+6,b4+3, b4+3,b4+6,b4+7);
      lineIdx.push(b4,b4+1,b4+4, b4+1,b4+5,b4+4, b4+2,b4+3,b4+6, b4+3,b4+7,b4+6);
     }
    }
    const apg=new THREE.BufferGeometry();
    apg.setAttribute("position",new THREE.Float32BufferAttribute(apPos,3));
    apg.setIndex(apIdx);apg.computeVertexNormals();
    const brEnv=getBranchEnvironment(br);
    const brApronMat=br.theme==="beach"?M.coastalSandGrass:(br.theme==="sitakunda"||br.theme==="kaptai_dam"?M.hillGrass:(br.theme==="crb"||br.theme==="foys"?M.forestSoil:((br.theme==="agrabad"||br.theme==="bayezid")?M.urbanPavedApron:M.grass)));
    const apm=new THREE.Mesh(apg,brApronMat);apm.receiveShadow=true;group.add(apm);

    const bg=new THREE.BufferGeometry();
    bg.setAttribute("position",new THREE.Float32BufferAttribute(bPos,3));
    bg.setAttribute("uv",new THREE.Float32BufferAttribute(bUvs,2));
    bg.setIndex(bIdx);bg.computeVertexNormals();
    const bm=new THREE.Mesh(bg,isWet?M.wetRoad:M.road);bm.userData.roadSurfaceRole="branch";bm.receiveShadow=true;group.add(bm);

    const lg=new THREE.BufferGeometry();
    lg.setAttribute("position",new THREE.Float32BufferAttribute(linePos,3));
    lg.setIndex(lineIdx);lg.computeVertexNormals();
    group.add(new THREE.Mesh(lg,M.line));
    if(kerbPos.length>0){
     const kg=new THREE.BufferGeometry();
     kg.setAttribute("position",new THREE.Float32BufferAttribute(kerbPos,3));
     kg.setIndex(kerbIdx);kg.computeVertexNormals();
     group.add(new THREE.Mesh(kg,isMtnOrCoastBr?M.steel:M.sidewalk));
    }
    for(let bm=bStart+4;bm<bEnd-4;bm+=8){
     const m1=bm,m2=Math.min(bEnd-2,bm+3.8);
     const f1=getRoadFrame(m1),f2=getRoadFrame(m2);
     const lat1=getBranchLateralOffset(br,m1),lat2=getBranchLateralOffset(br,m2);
     const tE1=THREE.MathUtils.clamp((m1-br.entryM)/75,0,1),tX1=THREE.MathUtils.clamp((br.exitM-m1)/75,0,1);
     const tE2=THREE.MathUtils.clamp((m2-br.entryM)/75,0,1),tX2=THREE.MathUtils.clamp((br.exitM-m2)/75,0,1);
     const e1=(typeof getBranchElevationOffset==="function"?getBranchElevationOffset(br,m1):0),e2=(typeof getBranchElevationOffset==="function"?getBranchElevationOffset(br,m2):0);
     const y1=f1.y+e1+(0.036+0.022*Math.min(tE1,tX1)),y2=f2.y+e2+(0.036+0.022*Math.min(tE2,tX2));
     const bx1=f1.cx+f1.rightX*lat1,bz1=(f1.z-center)+f1.rightZ*lat1;
     const bx2=f2.cx+f2.rightX*lat2,bz2=(f2.z-center)+f2.rightZ*lat2;
     const idxB=brCenterPos.length/3;
     brCenterPos.push(
      bx1-f1.rightX*0.09,y1,bz1-f1.rightZ*0.09,
      bx1+f1.rightX*0.09,y1,bz1+f1.rightZ*0.09,
      bx2-f2.rightX*0.09,y2,bz2-f2.rightZ*0.09,
      bx2+f2.rightX*0.09,y2,bz2+f2.rightZ*0.09
     );
     brCenterIdx.push(idxB,idxB+1,idxB+2, idxB+1,idxB+3,idxB+2);
    }
    if(brCenterPos.length>0){
     const cyg=new THREE.BufferGeometry();
     cyg.setAttribute("position",new THREE.Float32BufferAttribute(brCenterPos,3));
     cyg.setIndex(brCenterIdx);cyg.computeVertexNormals();
     group.add(new THREE.Mesh(cyg,M.yellow));
    }
    if(br.theme==="kaptai_dam"){
     const skPos=[],skIdx=[];
     for(let i=0;i<=steps;i++){
      const m=THREE.MathUtils.lerp(bStart,bEnd,i/steps);
      const f=getRoadFrame(m);
      const effLat=getBranchLateralOffset(br,m);
      const bx=f.cx+f.rightX*effLat,bz=(f.z-center)+f.rightZ*effLat;
      const botY=f.y-16.0;
      skPos.push(bx-f.rightX*6.2,botY,bz-f.rightZ*6.2, bx-f.rightX*6.2,f.y,bz-f.rightZ*6.2, bx+f.rightX*6.2,f.y,bz+f.rightZ*6.2, bx+f.rightX*6.2,botY,bz+f.rightZ*6.2);
      if(i<steps){const b4=i*4;skIdx.push(b4,b4+4,b4+1,b4+1,b4+4,b4+5, b4+2,b4+6,b4+3,b4+3,b4+6,b4+7);}
     }
     const skg=new THREE.BufferGeometry();
     skg.setAttribute("position",new THREE.Float32BufferAttribute(skPos,3));
     skg.setIndex(skIdx);skg.computeVertexNormals();
     group.add(new THREE.Mesh(skg,M.flyoverConcrete));
    }
    // Branch profile-driven biome vegetation & scenery (Phase 03-H)
    const midBr=(bStart+bEnd)*0.5;
    const mf=getRoadFrame(midBr);
    const mLat=getBranchLateralOffset(br,midBr);
    const bProf=getVegetationProfileAt(midBr,br);
    const brSteps=Math.max(3,Math.round((bEnd-bStart)/28));
    for(let bs=0;bs<brSteps;bs++){
     const bm=THREE.MathUtils.lerp(bStart+14,bEnd-14,(bs+0.5)/brSteps);
     const bf=getRoadFrame(bm);
     const bLat=getBranchLateralOffset(br,bm);
     const sideSign=(bs%2===0?-1:1);
     if(bProf.seaViewGaps&&sideSign===-1&&bs%3===1)continue;
     const distLat=10.5+seeded(Math.floor(bm)+bs*11)*14.0;
     const sx=bf.cx+bf.rightX*(bLat+sideSign*distLat);
     const sz=(bf.z-center)+bf.rightZ*(bLat+sideSign*distLat);
     if(!isClearOfRoadCorridor(sx,center+sz,4.2))continue;
     const bElev=(typeof getBranchElevationOffset==="function"?getBranchElevationOffset(br,bm):0);
     const sp=pickWeightedSpecies(bProf.species,seeded(Math.floor(bm)*17+bs));
     if(br.theme==="agrabad"&&bs%2===0){
      const bOff=17.5+seeded(Math.floor(bm)+bs*7)*4.5;
      const bWx=bf.cx+bf.rightX*(bLat+sideSign*bOff);
      const bWz=(bf.z-center)+bf.rightZ*(bLat+sideSign*bOff);
      if(isClearOfRoadCorridor(bWx,center+bWz,7.5)){
       createBuilding(group,bWx,bf.y+bElev,bWz,Math.floor(bm)+bs,{zone:"gec",style:"cbd"},bf.angle,sideSign);
      }
     }else if(sp==="coconut_palm"){
      createPalm(group,sx,bf.y+bElev,sz,Math.floor(bm)+bs);
     }else if(sp==="village_shade"||sp==="lakeside"){
      createSirishCanopyTree(group,sx,bf.y+bElev,sz,sideSign,Math.floor(bm)+bs);
     }else if(sp==="bamboo"){
      createBambooClump(group,sx,bf.y+bElev,sz,Math.floor(bm)+bs);
      if(bs===0&&(br.theme==="sitakunda"||br.theme==="kaptai_dam")){
       const hWx=bf.cx+bf.rightX*(bLat-34),hWz=(bf.z-center)+bf.rightZ*(bLat-34);
       if(isClearOfRoadCorridor(hWx,center+hWz,14)){
        createMountainHill(group,hWx,bf.y+bElev,hWz,Math.floor(bm)+17,{radX:18,radY:brEnv?.hillProfile?.height||32,chunkCenter:center});
       }
      }
     }else if(sp==="ornamental"){
      createKrishnachuraTree(group,sx,bf.y+bElev,sz,Math.floor(bm)+bs);
     }else{
      createTree(group,sx,bf.y+bElev,sz,Math.floor(bm)+bs);
     }
    }
    const mElev=(typeof getBranchElevationOffset==="function"?getBranchElevationOffset(br,midBr):0);
    if(br.theme==="foys"){
     const fw=new THREE.Mesh(new THREE.PlaneGeometry(42,64),M.lake);
     fw.rotation.x=-Math.PI/2;fw.position.set(mf.cx+mf.rightX*(mLat-34),mf.y+mElev-0.8,(mf.z-center)+mf.rightZ*(mLat-34));
     group.add(fw);
    }
    if(br.theme==="kaptai_dam"){
     const dam=new THREE.Group();
     const archD=ensureArchitectureAssets();
     if(!window._damButtressGeo){
      const dShape=new THREE.Shape();
      dShape.moveTo(-3.4,0);dShape.lineTo(3.4,0);dShape.lineTo(1.6,11.5);dShape.lineTo(-1.8,11.5);dShape.closePath();
      window._damButtressGeo=new THREE.ExtrudeGeometry(dShape,{depth:18,bevelEnabled:true,bevelThickness:0.15,bevelSize:0.12,bevelSegments:2});
      window._damButtressGeo.rotateY(Math.PI*0.5);
      window._damButtressGeo.translate(-9,0,0);
      protectedGeos.add(window._damButtressGeo);
     }
     const damBody=new THREE.Mesh(window._damButtressGeo,M.flyoverConcrete);
     damBody.castShadow=true;damBody.receiveShadow=true;dam.add(damBody);
     for(const px of [-6.5,0,6.5]){
      addSculptedExtrude(dam,archD,"dam_pier",()=>makeChamferedRectShape(1.1,4.8,0.18),12.6,M.sidewalk,px,0,1.2,true,true);
     }
     addSculptedExtrude(dam,archD,"dam_bridge",()=>makeChamferedRectShape(19.2,2.4,0.12),0.55,M.steel,0,11.6,0.4,true,true);
     {const spW=new THREE.Mesh(new THREE.PlaneGeometry(11,11.5),ensureUltraHillPBRTextures().waterfallSheetMat||M.lake);spW.position.set(0,5.6,2.8);spW.rotation.x=-0.16;dam.add(spW);}
     dam.position.set(mf.cx+mf.rightX*(mLat-26),mf.y+mElev-4,(mf.z-center)+mf.rightZ*(mLat-26));
     dam.rotation.y=mf.angle;group.add(dam);
    }
    if(!window._branchLampArmGeo){
     const armCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,4.8,0),new THREE.Vector3(0.45,5.35,0),new THREE.Vector3(1.45,5.25,0)]);
     window._branchLampArmGeo=new THREE.TubeGeometry(armCurve,8,0.045,6,false);
     protectedGeos.add(window._branchLampArmGeo);
    }
    for(let bmM=bStart+35;bmM<bEnd-25;bmM+=55){
     const bf=getRoadFrame(bmM);
     const bLat=getBranchLateralOffset(br,bmM);
     const lx=bf.cx+bf.rightX*(bLat-6.2);
     const lz=(bf.z-center)+bf.rightZ*(bLat-6.2);
     const lp=new THREE.Group();
     addCylinder(lp,0.08,5.0,M.steel,0,2.5,0);
     lp.add(new THREE.Mesh(window._branchLampArmGeo,M.steel));
     const head=new THREE.Mesh(cylGeo,isStreetLit?M.lamp:M.lampOff);
     head.scale.set(0.26,0.10,0.16);head.position.set(1.48,5.20,0);lp.add(head);
     const lpElev=(typeof getBranchElevationOffset==="function"?getBranchElevationOffset(br,bmM):0);
     lp.position.set(lx,bf.y+lpElev,lz);
     lp.rotation.y=bf.angle;
     group.add(lp);
    }
   }
   if(br.entryM-110>=startM&&br.entryM-110<endM){
    createBranchDirectionalBillboard(group,br,br.entryM-110,center);
   }
   if(br.entryM-15>=startM&&br.entryM-15<endM){
    createBengaliRoadsideBoard(group,br.entryM-15,center,`↰ ${br.bn} | ↑ মূল সড়ক`,br.side);
   }
  }
 }

 }catch(e){console.warn("Branch chunk skipped:",index,e);}
 try{createInstancedNatureChunk(group,startM,endM,center,isMountain,area);}catch(e){console.warn("Nature chunk skipped:",e);}
 try{createChattogramLandmarks(group,startM,endM,center);}catch(e){console.warn("Landmarks chunk skipped:",e);}
 return group;
}

const CHUNK_PERF_OPTIMIZER={
 lastLodDist:-99999,
 frameTick:0,
 lastTier0:true,
 lastTier1:true,
 tmpBox:new THREE.Box3(),
 tmpPos:new THREE.Vector3(),
 tmpQuat:new THREE.Quaternion(),
 tmpScale:new THREE.Vector3(),
 chunkInv:new THREE.Matrix4(),
 localMat:new THREE.Matrix4()
};

function buildChunkProtectedSet(group){
 const pSet=new Set();
 const markTree=(obj)=>{
  if(!obj)return;
  let cur=obj;
  while(cur&&cur!==group){
   pSet.add(cur);
   cur=cur.parent;
  }
  obj.traverse(c=>pSet.add(c));
 };
 if(typeof windSwayObjects!=="undefined"){
  for(let i=0;i<windSwayObjects.length;i++){
   const w=windSwayObjects[i];
   if(w&&w.obj&&isDescendantOf(w.obj,group))markTree(w.obj);
  }
 }
 if(typeof dynamicTollBars!=="undefined"){
  for(let i=0;i<dynamicTollBars.length;i++){
   const b=dynamicTollBars[i];
   if(b&&b.pivot&&isDescendantOf(b.pivot,group))markTree(b.pivot);
  }
 }
 if(typeof policeCarLights!=="undefined"){
  for(let i=0;i<policeCarLights.length;i++){
   const p=policeCarLights[i];
   if(p&&p.blue&&isDescendantOf(p.blue,group))markTree(p.blue.parent||p.blue);
  }
 }
 if(typeof streetLightPools!=="undefined"){
  for(let i=0;i<streetLightPools.length;i++){
   if(streetLightPools[i]&&isDescendantOf(streetLightPools[i],group))markTree(streetLightPools[i]);
  }
 }
 if(typeof streetLightAnchors!=="undefined"){
  for(let i=0;i<streetLightAnchors.length;i++){
   const a=streetLightAnchors[i];
   if(a&&a.group&&isDescendantOf(a.group,group))markTree(a.group);
  }
 }
 if(typeof animatedPedestrians!=="undefined"){
  for(let i=0;i<animatedPedestrians.length;i++){
   const ped=animatedPedestrians[i];
   if(ped&&ped.group&&isDescendantOf(ped.group,group))markTree(ped.group);
  }
 }
 if(typeof animatedTrafficPolice!=="undefined"){
  for(let i=0;i<animatedTrafficPolice.length;i++){
   const tp=animatedTrafficPolice[i];
   if(tp&&tp.group&&isDescendantOf(tp.group,group))markTree(tp.group);
  }
 }
 if(typeof trafficSignals!=="undefined"){
  for(let i=0;i<trafficSignals.length;i++){
   const sig=trafficSignals[i];
   if(sig&&sig.group&&isDescendantOf(sig.group,group))markTree(sig.group);
  }
 }
 group.traverse(o=>{
  if(o.userData&&(o.userData.isKaptaiBoat||o.userData.isMonsoonPuddle||o.userData.noBatch||o.userData.roadSurfaceRole)){
   markTree(o);
  }
  if(o.isLight||o.name){
   pSet.add(o);
  }
 });
 return pSet;
}

function finalizeChunkOptimization(group,chunkIndex){
 if(!group||group.userData.perfOptimized)return;
 group.userData.perfOptimized=true;
 const pSet=buildChunkProtectedSet(group);
 group.updateMatrixWorld(true);
 CHUNK_PERF_OPTIMIZER.chunkInv.copy(group.matrixWorld).invert();

 const buckets=new Map();
 const candidates=[];
 group.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isLine||o.isSprite||o.isPoints)return;
  if(pSet.has(o)||o.onBeforeRender)return;
  const g=o.geometry,m=o.material;
  if(!g||!m||Array.isArray(m)||!protectedGeos.has(g))return;
  if((m.transparent&&!(m.alphaTest>0))||(m.emissiveIntensity||0)>0.45)return;
  if(!g.boundingBox)g.computeBoundingBox();
  const bb=g.boundingBox;
  const gx=bb.max.x-bb.min.x,gy=bb.max.y-bb.min.y,gz=bb.max.z-bb.min.z;
  const gMax=Math.max(gx,gy,gz);
  o.matrixWorld.decompose(CHUNK_PERF_OPTIMIZER.tmpPos,CHUNK_PERF_OPTIMIZER.tmpQuat,CHUNK_PERF_OPTIMIZER.tmpScale);
  const wMax=Math.max(Math.abs(CHUNK_PERF_OPTIMIZER.tmpScale.x),Math.abs(CHUNK_PERF_OPTIMIZER.tmpScale.y),Math.abs(CHUNK_PERF_OPTIMIZER.tmpScale.z));
  const estSize=gMax*wMax;
  const sizeClass=estSize<1.6?0:(estSize<3.6?1:2);
  const key=`${g.uuid}|${m.uuid}|${o.castShadow?1:0}|${o.receiveShadow?1:0}|${sizeClass}`;
  let list=buckets.get(key);
  if(!list){list=[];buckets.set(key,list);}
  list.push({mesh:o,sizeClass});
  candidates.push({mesh:o,sizeClass});
 });

 for(const list of buckets.values()){
  if(list.length<4)continue;
  const first=list[0].mesh;
  const im=new THREE.InstancedMesh(first.geometry,first.material,list.length);
  im.castShadow=first.castShadow;
  im.receiveShadow=first.receiveShadow;
  im.userData.lodTier=list[0].sizeClass;
  im.userData.isBatchedProp=true;
  for(let k=0;k<list.length;k++){
   const item=list[k].mesh;
   CHUNK_PERF_OPTIMIZER.localMat.multiplyMatrices(CHUNK_PERF_OPTIMIZER.chunkInv,item.matrixWorld);
   im.setMatrixAt(k,CHUNK_PERF_OPTIMIZER.localMat);
   if(item.parent)item.parent.remove(item);
  }
  im.instanceMatrix.needsUpdate=true;
  im.computeBoundingSphere();
  group.add(im);
 }

 const lod0Nodes=[];
 const lod1Nodes=[];
 const lod2Nodes=[];
 group.traverse(o=>{
  if(o===group)return;
  if(o.userData&&o.userData.lodTier===0){lod0Nodes.push(o);return;}
  if(o.userData&&o.userData.lodTier===1){lod1Nodes.push(o);return;}
  if(o.userData&&o.userData.lodTier===2){lod2Nodes.push(o);return;}
  if(o.isMesh&&!o.isInstancedMesh&&!pSet.has(o)&&o.geometry&&!o.userData?.roadSurfaceRole){
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
   const bb=o.geometry.boundingBox;
   if(bb){
    const sz=Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z);
    if(sz>0&&sz<2.0)lod0Nodes.push(o);
    else if(sz>=3.6&&sz<48)lod2Nodes.push(o);
   }
  }
 });
 group.userData.lod0Nodes=lod0Nodes;
 group.userData.lod1Nodes=lod1Nodes;
 group.userData.lod2Nodes=lod2Nodes;
 group.userData.lod0Visible=true;
 group.userData.lod1Visible=true;
 group.userData.lod2Visible=true;
}

function updateChunkLodTiers(force){
 CHUNK_PERF_OPTIMIZER.frameTick++;
 if(!force&&Math.abs(distance-CHUNK_PERF_OPTIMIZER.lastLodDist)<14&&(CHUNK_PERF_OPTIMIZER.frameTick%6)!==0)return;
 CHUNK_PERF_OPTIMIZER.lastLodDist=distance;
 const budgets=(typeof ENVIRONMENT_ASSET_REGISTRY!=="undefined"&&ENVIRONMENT_ASSET_REGISTRY.getMobileBudgets)?ENVIRONMENT_ASSET_REGISTRY.getMobileBudgets():null;
 const isLow=(graphicsQuality==="low"||perfState.tier>=2);
 const isMed=(graphicsQuality==="medium"||perfState.tier===1);
 const tier0Max=budgets?budgets.lod0MaxDistM:(isLow?220:(isMed?280:340));
 const tier1Max=budgets?budgets.lod1MaxDistM:(isLow?560:(isMed?720:900));
 const tier2Max=isLow?860:(isMed?1120:1450);
 const hyst=28; // Hysteresis band (m) to prevent LOD popping near thresholds
 for(const [idx,grp] of chunks){
  if(!grp||!grp.userData.perfOptimized)continue;
  const midM=(idx+0.5)*CONFIG.CHUNK_LENGTH;
  const dz=Math.abs(midM-distance);
  const was0=grp.userData.lod0Visible!==false;
  const was1=grp.userData.lod1Visible!==false;
  const was2=grp.userData.lod2Visible!==false;
  const show0=was0?(dz<=tier0Max+hyst):(dz<=tier0Max);
  const show1=was1?(dz<=tier1Max+hyst):(dz<=tier1Max);
  const show2=was2?(dz<=tier2Max+hyst):(dz<=tier2Max);
  if(grp.userData.lod0Visible!==show0){
   grp.userData.lod0Visible=show0;
   const nodes=grp.userData.lod0Nodes;
   if(nodes){for(let i=0;i<nodes.length;i++)nodes[i].visible=show0;}
  }
  if(grp.userData.lod1Visible!==show1){
   grp.userData.lod1Visible=show1;
   const nodes=grp.userData.lod1Nodes;
   if(nodes){for(let i=0;i<nodes.length;i++)nodes[i].visible=show1;}
  }
  if(grp.userData.lod2Visible!==show2){
   grp.userData.lod2Visible=show2;
   const nodes=grp.userData.lod2Nodes;
   if(nodes){for(let i=0;i<nodes.length;i++)nodes[i].visible=show2;}
  }
  if(typeof CHUNK_OWNERSHIP_REGISTRY!=="undefined"&&typeof CHUNK_OWNERSHIP_REGISTRY.onChunkLodChange==="function"){
   CHUNK_OWNERSHIP_REGISTRY.onChunkLodChange(idx,grp,show0,show1);
  }
 }
}

function updateWorld(){
 const current=Math.floor(distance/CONFIG.CHUNK_LENGTH);
 const min=Math.max(0,current-CONFIG.CHUNKS_BEHIND);
 const budgets=(typeof ENVIRONMENT_ASSET_REGISTRY!=="undefined"&&ENVIRONMENT_ASSET_REGISTRY.getMobileBudgets)?ENVIRONMENT_ASSET_REGISTRY.getMobileBudgets():null;
 const baseAhead=budgets?budgets.chunksAhead:((graphicsQuality==="low"||perfState.tier>=2)?4:CONFIG.CHUNKS_AHEAD);
 // Predictive lookahead: extend 1 chunk further when moving fast, trim when low-tier/stationary
 const speedBoost=(typeof speed==="number"&&speed>22&&graphicsQuality!=="low"&&perfState.tier<2)?1:0;
 const dynAhead=Math.min(CONFIG.CHUNKS_AHEAD+1,baseAhead+speedBoost);
 const max=current+dynAhead;

 // Unload distant chunks first to free memory before allocating new chunks
 for(const [index,group] of chunks){
  if(index<min||index>max){
   disposeGroup(group);
   chunks.delete(index);
  }
 }

 // Immediate chunks around player (current-1 .. current+2) are always synchronous for zero road gaps;
 // far-ahead chunks stream progressively (max 2 per frame) unless bootstrapping an empty world.
 const isBootstrap=chunks.size<3;
 const farPreloadCap=(graphicsQuality==="low"||perfState.tier>=2)?1:2;
 let farBuilt=0;
 for(let i=min;i<=max;i++){
  if(!chunks.has(i)){
   const isImmediate=(i<=current+2);
   if(isBootstrap||isImmediate||farBuilt<farPreloadCap){
    try{createRoadChunk(i);}catch(e){console.warn("createRoadChunk recovered:",i,e);}
    if(!isImmediate)farBuilt++;
   }
  }
 }

 // Time-slice heavy landmark + InstancedMesh optimization (max 1 chunk per frame after bootstrap)
 const populateCap=isBootstrap?4:1;
 let populatedNow=0;
 const order=[];
 for(let i=min;i<=max;i++)order.push(i);
 order.sort((a,b)=>Math.abs(a-current)-Math.abs(b-current));
 for(let oi=0;oi<order.length;oi++){
  const i=order[oi];
  const grp=chunks.get(i);
  if(grp&&!grp.userData.landmarksAdded){
   if(populatedNow>=populateCap)break;
   populatedNow++;
   grp.userData.landmarksAdded=true;
   const startM=i*CONFIG.CHUNK_LENGTH;
   const endM=(i+1)*CONFIG.CHUNK_LENGTH;
   const chunkCenter=-i*CONFIG.CHUNK_LENGTH;
   try{
    for(let m=startM;m<endM;m+=CONFIG.SLICE_LENGTH){
     createKarnaphuliTunnelSegment(grp,m,m+CONFIG.SLICE_LENGTH,chunkCenter);
    }
    createKaptaiLandmark(grp,startM,endM,chunkCenter);
    for(const ps of petrolStations){
     if(ps.meters>=startM&&ps.meters<endM)createPetrolStation3D(ps,grp,chunkCenter);
    }
   }catch(e){console.warn("Landmark populate recovered:",i,e);}
   if(!grp.userData._ultraPending)finalizeChunkOptimization(grp,i);
   if(typeof CHUNK_OWNERSHIP_REGISTRY!=="undefined"&&typeof CHUNK_OWNERSHIP_REGISTRY.markPopulated==="function"){
    CHUNK_OWNERSHIP_REGISTRY.markPopulated(i,grp);
   }
  }
 }
 updateChunkLodTiers(false);
}

function lerpPedAngle(cur,target,alpha){
 const diff=Math.atan2(Math.sin(target-cur),Math.cos(target-cur));
 return cur+diff*alpha;
}

function isCrossingClearForPed(pedWorldM,pedWorldZ){
 if(!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&!activeBranch){
  const pDz=Math.abs(pedWorldZ-player.position.z);
  if(pDz<28&&Math.abs(speed)>4.5)return false;
  if(pDz<14&&Math.abs(speed)>1.5)return false;
 }
 const bucket=Math.floor(pedWorldZ/50);
 for(let bk=bucket-1;bk<=bucket+1;bk++){
  const list=trafficBuckets.get(bk);
  if(!list)continue;
  for(const car of list){
   if(!car.group.visible||car.onFlyover)continue;
   const dz=(car.worldZPos??car.z)-pedWorldZ;
   if(Math.abs(dz)<25&&car.speed>2.8)return false;
   if(dz*(-car.direction)<0&&Math.abs(dz)<36&&car.speed>5.0)return false;
  }
 }
 return true;
}

function updatePedestrians(dt){
 const yawAlpha=Math.min(1,dt*8.5);
 for(let i=0;i<animatedPedestrians.length;i++){
  const ped=animatedPedestrians[i];
  const parentZ=ped.group.parent?ped.group.parent.position.z:0;
  const pz=parentZ+ped.group.position.z;
  const px=ped.group.position.x;
  const distToPlayerZ=Math.abs(pz-worldZ);
  if(distToPlayerZ>135){
   ped.group.visible=false;
   continue;
  }
  ped.group.visible=true;

  const dxP=px-player.position.x,dzP=pz-player.position.z;
  const playerThreat=(dxP*dxP+dzP*dzP)<196&&Math.abs(speed)>10&&!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp);

  if(ped.canCross&&ped.crossSigM>0){
   const sigPhase=getTrafficSignalPhase(ped.crossSigM);
   const crossSpan=ped.roadW+3.4;
   const pedWorldZ=-ped.crossSigM;
   if(ped.crossState==="sidewalk"){
    if(sigPhase==="red"&&isCrossingClearForPed(ped.crossSigM,pedWorldZ)){
     ped.crossState="crossing";
     ped.crossOffset=0;
    }
   }else if(ped.crossState==="crossing"){
    const clearNow=isCrossingClearForPed(ped.crossSigM,pedWorldZ);
    const speedMult=clearNow?1.45:(ped.crossOffset>crossSpan*0.35&&ped.crossOffset<crossSpan*0.85?2.1:0);
    if(speedMult>0){
     ped.crossOffset+=ped.walkSpeed*speedMult*dt;
     ped.phase+=dt*7.5;
     const swing=Math.sin(ped.phase)*0.42;
     ped.legL.rotation.x=swing;
     ped.legR.rotation.x=-swing;
     if(ped.armL)ped.armL.rotation.x=-swing*0.72;
     if(ped.armR)ped.armR.rotation.x=swing*0.72;
     const dirToOther=-ped.side;
     const rx=Math.cos(ped.roadAngle||0),rz=-Math.sin(ped.roadAngle||0);
     ped.group.position.x=ped.baseX+rx*dirToOther*ped.crossOffset;
     ped.group.position.z=ped.baseZ+rz*dirToOther*ped.crossOffset;
     const onAsphalt=(ped.crossOffset>1.0&&ped.crossOffset<crossSpan-1.0);
     ped.group.position.y=ped.baseY-(onAsphalt?0.12:0);
     const targetYaw=(ped.roadAngle||0)+(dirToOther>0?Math.PI/2:-Math.PI/2);
     ped.group.rotation.y=lerpPedAngle(ped.group.rotation.y,targetYaw,yawAlpha);
     if(ped.crossOffset>=crossSpan){
      ped.crossState="done";
      ped.baseX=ped.group.position.x;
      ped.baseZ=ped.group.position.z;
      ped.group.position.y=ped.baseY;
      ped.side=-ped.side;
      ped.legL.rotation.x=0;
      ped.legR.rotation.x=0;
     }
     continue;
    }else{
     ped.legL.rotation.x=0;
     ped.legR.rotation.x=0;
     continue;
    }
   }
  }

  if(ped.walkSpeed<=0||playerThreat){
   const damp=Math.min(1,dt*10);
   ped.legL.rotation.x=THREE.MathUtils.lerp(ped.legL.rotation.x,0,damp);
   ped.legR.rotation.x=THREE.MathUtils.lerp(ped.legR.rotation.x,0,damp);
   if(ped.armL)ped.armL.rotation.x=THREE.MathUtils.lerp(ped.armL.rotation.x,0,damp);
   if(ped.armR)ped.armR.rotation.x=THREE.MathUtils.lerp(ped.armR.rotation.x,0,damp);
   if(playerThreat){
    const awayAngle=Math.atan2(px-player.position.x,pz-player.position.z);
    ped.group.rotation.y=lerpPedAngle(ped.group.rotation.y,awayAngle,Math.min(1,dt*12));
    const rx=Math.cos(ped.roadAngle||0),rz=-Math.sin(ped.roadAngle||0);
    ped.group.position.x=THREE.MathUtils.lerp(ped.group.position.x,ped.baseX+rx*(ped.side*0.75),Math.min(1,dt*6));
    ped.group.position.z=THREE.MathUtils.lerp(ped.group.position.z,ped.baseZ+rz*(ped.side*0.75),Math.min(1,dt*6));
   }else if(ped.role==="wait_bus"||ped.role==="shop"){
    ped.phase+=dt*1.4;
    const idleYaw=(ped.roadAngle||0)+(ped.side>0?-Math.PI/2:Math.PI/2)+Math.sin(ped.phase)*0.22;
    ped.group.rotation.y=lerpPedAngle(ped.group.rotation.y,idleYaw,yawAlpha);
   }
   continue;
  }

  ped.phase+=dt*5.8*ped.walkSpeed;
  const swing=Math.sin(ped.phase)*0.36;
  ped.legL.rotation.x=swing;
  ped.legR.rotation.x=-swing;
  if(ped.armL)ped.armL.rotation.x=-swing*0.72;
  if(ped.armR)ped.armR.rotation.x=swing*0.72;
  const walkOff=Math.sin(ped.phase*0.16)*(ped.walkSpan||4.8);
  ped.group.position.x=ped.baseX-Math.sin(ped.roadAngle||0)*walkOff;
  ped.group.position.z=ped.baseZ-Math.cos(ped.roadAngle||0)*walkOff;
  ped.group.position.y=ped.baseY;
  const dirSign=Math.cos(ped.phase*0.16)>=0?1:-1;
  const walkYaw=(ped.roadAngle||0)+(dirSign>0?0:Math.PI);
  ped.group.rotation.y=lerpPedAngle(ped.group.rotation.y,walkYaw,yawAlpha);
 }
}

/* =========================================================
   ADVANCED BANGLADESH TRAFFIC AI (INCLUDING LEGUNA & AMBULANCE)
   ========================================================= */

const SCULPTED_TRAFFIC_CACHE = {
 ready: false,
 geos: {},
 mats: {}
};

// True 3D Lofted Cross-Section Geometry Builder (smooth curves, tumblehome, rounded shoulders)
function createLoftedBodyGeo(stations) {
 const ringCount = 16;
 const positions = [];
 const indices = [];

 function buildRing(st) {
  const { z, yBot, yTop, halfWBot, halfWTop, rTop = 0.25, rBot = 0.14 } = st;
  const h = Math.max(0.01, yTop - yBot);
  const wB = halfWBot;
  const wT = halfWTop;
  const wM = (wB + wT) * 0.5;
  const yM = yBot + h * 0.48;
  const pts = [
   [0, yBot],
   [wB * (1 - rBot * 0.55), yBot + h * 0.02],
   [wB * (1 - rBot * 0.12), yBot + h * rBot * 0.45],
   [wB, yBot + h * Math.max(0.18, rBot)],
   [wM * 1.01, yM],
   [wT, yTop - h * Math.max(0.18, rTop)],
   [wT * (1 - rTop * 0.18), yTop - h * rTop * 0.35],
   [wT * (1 - rTop * 0.60), yTop - h * 0.015],
   [0, yTop],
   [-wT * (1 - rTop * 0.60), yTop - h * 0.015],
   [-wT * (1 - rTop * 0.18), yTop - h * rTop * 0.35],
   [-wT, yTop - h * Math.max(0.18, rTop)],
   [-wM * 1.01, yM],
   [-wB, yBot + h * Math.max(0.18, rBot)],
   [-wB * (1 - rBot * 0.12), yBot + h * rBot * 0.45],
   [-wB * (1 - rBot * 0.55), yBot + h * 0.02]
  ];
  for (let k = 0; k < ringCount; k++) {
   positions.push(pts[k][0], pts[k][1], z);
  }
 }

 for (let i = 0; i < stations.length; i++) buildRing(stations[i]);

 for (let i = 0; i < stations.length - 1; i++) {
  const rowA = i * ringCount;
  const rowB = (i + 1) * ringCount;
  for (let k = 0; k < ringCount; k++) {
   const kNext = (k + 1) % ringCount;
   const a = rowA + k, b = rowA + kNext, c = rowB + kNext, d = rowB + k;
   indices.push(a, b, c, a, c, d);
  }
 }

 const fSt = stations[0];
 const frontCenterIdx = positions.length / 3;
 positions.push(0, (fSt.yBot + fSt.yTop) * 0.5, fSt.z - 0.015);
 for (let k = 0; k < ringCount; k++) {
  indices.push(frontCenterIdx, (k + 1) % ringCount, k);
 }

 const rSt = stations[stations.length - 1];
 const rearStart = (stations.length - 1) * ringCount;
 const rearCenterIdx = positions.length / 3;
 positions.push(0, (rSt.yBot + rSt.yTop) * 0.5, rSt.z + 0.015);
 for (let k = 0; k < ringCount; k++) {
  indices.push(rearCenterIdx, rearStart + k, rearStart + ((k + 1) % ringCount));
 }

 const geo = new THREE.BufferGeometry();
 geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
 geo.setIndex(indices);
 geo.computeVertexNormals();
 protectedGeos.add(geo);
 return geo;
}

function ensureSculptedTrafficAssets() {
 if (SCULPTED_TRAFFIC_CACHE.ready) return;
 SCULPTED_TRAFFIC_CACHE.ready = true;
 const G = SCULPTED_TRAFFIC_CACHE.geos;
 const T = SCULPTED_TRAFFIC_CACHE.mats;

 // 1. Sedan / Car Lower Body
 G.carBody = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.22, yTop: 0.52, halfWBot: 0.36, halfWTop: 0.34, rTop: 0.38, rBot: 0.35 },
  { z: -0.45, yBot: 0.10, yTop: 0.66, halfWBot: 0.46, halfWTop: 0.44, rTop: 0.32, rBot: 0.22 },
  { z: -0.32, yBot: 0.16, yTop: 0.80, halfWBot: 0.51, halfWTop: 0.48, rTop: 0.26, rBot: 0.18 },
  { z: -0.18, yBot: 0.08, yTop: 0.90, halfWBot: 0.49, halfWTop: 0.48, rTop: 0.20, rBot: 0.14 },
  { z:  0.04, yBot: 0.08, yTop: 0.92, halfWBot: 0.49, halfWTop: 0.48, rTop: 0.20, rBot: 0.14 },
  { z:  0.30, yBot: 0.16, yTop: 0.95, halfWBot: 0.51, halfWTop: 0.48, rTop: 0.24, rBot: 0.18 },
  { z:  0.44, yBot: 0.12, yTop: 0.90, halfWBot: 0.47, halfWTop: 0.44, rTop: 0.28, rBot: 0.22 },
  { z:  0.50, yBot: 0.20, yTop: 0.78, halfWBot: 0.40, halfWTop: 0.37, rTop: 0.34, rBot: 0.32 }
 ]);

 // 2. Sedan Glasshouse Cabin (tumblehome + sloped A/C pillars)
 G.carCabin = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.00, yTop: 0.10, halfWBot: 0.48, halfWTop: 0.44, rTop: 0.30, rBot: 0.10 },
  { z: -0.22, yBot: 0.00, yTop: 0.92, halfWBot: 0.47, halfWTop: 0.38, rTop: 0.32, rBot: 0.10 },
  { z:  0.10, yBot: 0.00, yTop: 0.98, halfWBot: 0.47, halfWTop: 0.38, rTop: 0.32, rBot: 0.10 },
  { z:  0.34, yBot: 0.00, yTop: 0.72, halfWBot: 0.47, halfWTop: 0.39, rTop: 0.30, rBot: 0.10 },
  { z:  0.50, yBot: 0.00, yTop: 0.16, halfWBot: 0.46, halfWTop: 0.42, rTop: 0.26, rBot: 0.10 }
 ]);

 // 3. Sedan Curved Roof Cap
 G.carRoof = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.0, yTop: 0.6, halfWBot: 0.46, halfWTop: 0.42, rTop: 0.45, rBot: 0.15 },
  { z:  0.00, yBot: 0.0, yTop: 1.0, halfWBot: 0.49, halfWTop: 0.45, rTop: 0.45, rBot: 0.15 },
  { z:  0.50, yBot: 0.0, yTop: 0.6, halfWBot: 0.46, halfWTop: 0.42, rTop: 0.45, rBot: 0.15 }
 ]);

 // 4. Microbus / HiAce Curved Semi-Bonnet Body
 G.microbusBody = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.16, yTop: 0.46, halfWBot: 0.42, halfWTop: 0.40, rTop: 0.35, rBot: 0.28 },
  { z: -0.42, yBot: 0.08, yTop: 0.62, halfWBot: 0.49, halfWTop: 0.47, rTop: 0.28, rBot: 0.18 },
  { z: -0.28, yBot: 0.06, yTop: 0.94, halfWBot: 0.50, halfWTop: 0.44, rTop: 0.26, rBot: 0.14 },
  { z:  0.15, yBot: 0.06, yTop: 0.99, halfWBot: 0.50, halfWTop: 0.44, rTop: 0.26, rBot: 0.14 },
  { z:  0.44, yBot: 0.08, yTop: 0.96, halfWBot: 0.49, halfWTop: 0.43, rTop: 0.28, rBot: 0.18 },
  { z:  0.50, yBot: 0.14, yTop: 0.86, halfWBot: 0.45, halfWTop: 0.40, rTop: 0.32, rBot: 0.24 }
 ]);

 // 5. Aerodynamic Highway Coach / CityBus Body
 G.busBody = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.14, yTop: 0.84, halfWBot: 0.42, halfWTop: 0.39, rTop: 0.34, rBot: 0.26 },
  { z: -0.45, yBot: 0.06, yTop: 0.96, halfWBot: 0.49, halfWTop: 0.46, rTop: 0.26, rBot: 0.16 },
  { z:  0.00, yBot: 0.05, yTop: 1.00, halfWBot: 0.50, halfWTop: 0.47, rTop: 0.24, rBot: 0.12 },
  { z:  0.45, yBot: 0.06, yTop: 0.98, halfWBot: 0.49, halfWTop: 0.46, rTop: 0.26, rBot: 0.16 },
  { z:  0.50, yBot: 0.12, yTop: 0.92, halfWBot: 0.45, halfWTop: 0.42, rTop: 0.30, rBot: 0.22 }
 ]);

 // 6. CNG Curved Teardrop Front Nose Cowl
 G.cngNose = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.26, yTop: 0.62, halfWBot: 0.22, halfWTop: 0.20, rTop: 0.48, rBot: 0.45 },
  { z: -0.30, yBot: 0.12, yTop: 0.82, halfWBot: 0.40, halfWTop: 0.36, rTop: 0.42, rBot: 0.32 },
  { z:  0.15, yBot: 0.08, yTop: 0.94, halfWBot: 0.48, halfWTop: 0.44, rTop: 0.36, rBot: 0.22 },
  { z:  0.50, yBot: 0.08, yTop: 0.92, halfWBot: 0.49, halfWTop: 0.46, rTop: 0.32, rBot: 0.20 }
 ]);

 // 7. Curved Rear Passenger Tub (for CNG, TomTom, Leguna, Pickup bed, Rickshaw carriage)
 G.curvedTub = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.08, yTop: 0.94, halfWBot: 0.46, halfWTop: 0.48, rTop: 0.26, rBot: 0.22 },
  { z:  0.00, yBot: 0.06, yTop: 0.98, halfWBot: 0.48, halfWTop: 0.50, rTop: 0.24, rBot: 0.20 },
  { z:  0.40, yBot: 0.08, yTop: 0.96, halfWBot: 0.47, halfWTop: 0.49, rTop: 0.26, rBot: 0.22 },
  { z:  0.50, yBot: 0.14, yTop: 0.90, halfWBot: 0.42, halfWTop: 0.44, rTop: 0.32, rBot: 0.28 }
 ]);

 // 8. Arched Canopy Hood (CNG, Rickshaw, Leguna, TomTom)
 G.curvedCanopy = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.05, yTop: 0.72, halfWBot: 0.46, halfWTop: 0.38, rTop: 0.45, rBot: 0.15 },
  { z: -0.10, yBot: 0.04, yTop: 0.98, halfWBot: 0.49, halfWTop: 0.40, rTop: 0.46, rBot: 0.15 },
  { z:  0.34, yBot: 0.04, yTop: 0.96, halfWBot: 0.49, halfWTop: 0.40, rTop: 0.46, rBot: 0.15 },
  { z:  0.50, yBot: 0.06, yTop: 0.68, halfWBot: 0.46, halfWTop: 0.36, rTop: 0.44, rBot: 0.18 }
 ]);

 // 9. Truck / Container Curved Forward-Control Cab
 G.truckCab = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.14, yTop: 0.56, halfWBot: 0.42, halfWTop: 0.39, rTop: 0.32, rBot: 0.24 },
  { z: -0.40, yBot: 0.06, yTop: 0.94, halfWBot: 0.49, halfWTop: 0.45, rTop: 0.26, rBot: 0.16 },
  { z:  0.25, yBot: 0.05, yTop: 0.98, halfWBot: 0.50, halfWTop: 0.46, rTop: 0.24, rBot: 0.14 },
  { z:  0.50, yBot: 0.06, yTop: 0.96, halfWBot: 0.49, halfWTop: 0.45, rTop: 0.24, rBot: 0.14 }
 ]);

 // 10. Truck Arched Tarp Cargo Body & Chamfered Container Body
 G.truckCargo = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.04, yTop: 0.88, halfWBot: 0.48, halfWTop: 0.44, rTop: 0.34, rBot: 0.12 },
  { z:  0.00, yBot: 0.04, yTop: 0.99, halfWBot: 0.49, halfWTop: 0.45, rTop: 0.36, rBot: 0.12 },
  { z:  0.50, yBot: 0.04, yTop: 0.88, halfWBot: 0.48, halfWTop: 0.44, rTop: 0.34, rBot: 0.12 }
 ]);
 G.containerBody = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.02, yTop: 0.96, halfWBot: 0.48, halfWTop: 0.48, rTop: 0.14, rBot: 0.12 },
  { z:  0.00, yBot: 0.02, yTop: 0.98, halfWBot: 0.49, halfWTop: 0.49, rTop: 0.14, rBot: 0.12 },
  { z:  0.50, yBot: 0.02, yTop: 0.96, halfWBot: 0.48, halfWTop: 0.48, rTop: 0.14, rBot: 0.12 }
 ]);

 // 11. Bike Sculpted Fuel Tank & Seat
 G.bikeTank = createLoftedBodyGeo([
  { z: -0.50, yBot: 0.22, yTop: 0.72, halfWBot: 0.32, halfWTop: 0.28, rTop: 0.45, rBot: 0.40 },
  { z: -0.10, yBot: 0.10, yTop: 0.98, halfWBot: 0.48, halfWTop: 0.42, rTop: 0.46, rBot: 0.35 },
  { z:  0.50, yBot: 0.16, yTop: 0.68, halfWBot: 0.36, halfWTop: 0.30, rTop: 0.42, rBot: 0.35 }
 ]);

 // 12. Bus Roof AC Pod
 const acPodShape = new THREE.Shape();
 acPodShape.moveTo(-0.75, 0.0);
 acPodShape.lineTo(0.75, 0.0);
 acPodShape.lineTo(0.62, 0.28);
 acPodShape.lineTo(-0.62, 0.28);
 acPodShape.closePath();
 G.busAcPod = new THREE.ExtrudeGeometry(acPodShape, {
  depth: 2.8, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2
 });
 G.busAcPod.center();
 protectedGeos.add(G.busAcPod);

 // 13. Shared Wheel & Trim Geometries (Lathe contoured tire profile)
 G.tireUnit = _makeContouredTireGeo(1.0, 1.0);
 G.sidewallUnit = new THREE.CylinderGeometry(0.74, 0.74, 1.02, 18);
 G.sidewallUnit.rotateZ(Math.PI / 2);
 G.rimFaceUnit = new THREE.CylinderGeometry(0.58, 0.58, 1.05, 16);
 G.rimFaceUnit.rotateZ(Math.PI / 2);
 G.thinTireUnit = new THREE.TorusGeometry(0.86, 0.13, 8, 20);
 G.thinTireUnit.rotateY(Math.PI / 2);
 G.spokeBar = new THREE.CylinderGeometry(0.018, 0.018, 1.62, 8);
 G.mirror = new RoundedBoxGeometry(0.14, 0.16, 0.10, 2, 0.035);
 G.exhaust = new THREE.CylinderGeometry(0.048, 0.055, 0.28, 10);
 G.exhaust.rotateX(Math.PI / 2);
 G.platePlane = new THREE.PlaneGeometry(0.52, 0.14);
 G.sidePanelPlane = new THREE.PlaneGeometry(1, 1);
 protectedGeos.add(
  G.tireUnit, G.sidewallUnit, G.rimFaceUnit, G.thinTireUnit,
  G.spokeBar, G.mirror, G.exhaust, G.platePlane, G.sidePanelPlane
 );

 // --- Shared PBR Materials (Real Translucent Glass + Interior + Chrome + Trim) ---
 T.realGlass = new THREE.MeshPhysicalMaterial({
  color: 0x102230,
  roughness: 0.04,
  metalness: 0.14,
  transparent: true,
  opacity: 0.56,
  clearcoat: 1.0,
  clearcoatRoughness: 0.04,
  reflectivity: 0.95,
  envMapIntensity: 1.90,
  depthWrite: false
 });
 T.interiorMat = new THREE.MeshStandardMaterial({ color: 0x111419, roughness: 0.90, metalness: 0.05 });
 T.darkTrim = new THREE.MeshStandardMaterial({ color: 0x16181d, roughness: 0.58, metalness: 0.25 });
 T.bumperMat = new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.50, metalness: 0.22 });
 T.chrome = new THREE.MeshPhysicalMaterial({ color: 0xeaf0f7, roughness: 0.10, metalness: 0.94, clearcoat: 0.7, envMapIntensity: 1.65 });
 T.roofAcMat = new THREE.MeshStandardMaterial({ color: 0xe8edf2, roughness: 0.32, metalness: 0.24 });
 T.grilleDark = new THREE.MeshStandardMaterial({ color: 0x0d0f13, roughness: 0.72, metalness: 0.35 });
 T.cngCanopyMat = new THREE.MeshStandardMaterial({ color: 0x1a1e23, roughness: 0.78, metalness: 0.06 });
 T.tarpCanvas = new THREE.MeshStandardMaterial({ color: 0x1b4d3e, roughness: 0.88, metalness: 0.02 });
 protectedMats.add(
  T.realGlass, T.interiorMat, T.darkTrim, T.bumperMat, T.chrome,
  T.roofAcMat, T.grilleDark, T.cngCanopyMat, T.tarpCanvas
 );

 // --- Procedural Alloy & Steel Rim Textures ---
 const alloyTex = getCachedCanvasTexture("traffic-alloy-rim-v2", 128, 128, (ctx) => {
  ctx.fillStyle = "#181c22"; ctx.fillRect(0, 0, 128, 128);
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, "#e2e8f0"); g.addColorStop(0.75, "#94a3b8"); g.addColorStop(1, "#334155");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(64, 64, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 6;
  for (let i = 0; i < 5; i++) {
   const a = (i / 5) * Math.PI * 2;
   ctx.beginPath();
   ctx.moveTo(64 + Math.cos(a) * 16, 64 + Math.sin(a) * 16);
   ctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
   ctx.stroke();
  }
  ctx.fillStyle = "#1e293b";
  ctx.beginPath(); ctx.arc(64, 64, 12, 0, Math.PI * 2); ctx.fill();
 });
 sharedTextures.add(alloyTex);
 T.alloyRim = new THREE.MeshStandardMaterial({ map: alloyTex, roughness: 0.22, metalness: 0.88, envMapIntensity: 1.45 });
 protectedMats.add(T.alloyRim);

 const steelRimTex = getCachedCanvasTexture("traffic-steel-rim-v2", 128, 128, (ctx) => {
  ctx.fillStyle = "#475569"; ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(64, 64, 48, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#0f172a";
  for (let i = 0; i < 6; i++) {
   const a = (i / 6) * Math.PI * 2;
   ctx.beginPath(); ctx.arc(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath(); ctx.arc(64, 64, 14, 0, Math.PI * 2); ctx.fill();
 });
 sharedTextures.add(steelRimTex);
 T.steelRim = new THREE.MeshStandardMaterial({ map: steelRimTex, roughness: 0.40, metalness: 0.68 });
 protectedMats.add(T.steelRim);

 // --- Authentic Bangladeshi Truck Art Texture ---
 const truckArtTex = getCachedCanvasTexture("ctg-truck-art-v2", 512, 256, (ctx) => {
  ctx.fillStyle = "#0b5d3b"; ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = "#b91c1c"; ctx.fillRect(10, 10, 492, 236);
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 8; ctx.strokeRect(14, 14, 484, 228);
  ctx.fillStyle = "#facc15";
  for (let x = 22; x < 480; x += 28) {
   ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x + 14, 42); ctx.lineTo(x + 28, 22); ctx.fill();
   ctx.beginPath(); ctx.moveTo(x, 234); ctx.lineTo(x + 14, 214); ctx.lineTo(x + 28, 234); ctx.fill();
  }
  for (const cx of [86, 426]) {
   ctx.fillStyle = "#ec4899";
   for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 24, 128 + Math.sin(a) * 24, 12, 0, Math.PI * 2); ctx.fill();
   }
   ctx.fillStyle = "#fde047";
   ctx.beginPath(); ctx.arc(cx, 128, 16, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#064e3b"; ctx.fillRect(136, 66, 240, 124);
  ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4; ctx.strokeRect(138, 68, 236, 120);
  ctx.fillStyle = "#fef08a";
  ctx.font = "bold 32px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("মায়ের দোয়া পরিবহন", 256, 108);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px 'Noto Sans Bengali',sans-serif";
  ctx.fillText("আল্লাহ সর্বশক্তিমান • চট্টগ্রাম", 256, 152);
 });
 sharedTextures.add(truckArtTex);
 T.truckArt = new THREE.MeshStandardMaterial({ map: truckArtTex, roughness: 0.40, metalness: 0.14 });
 protectedMats.add(T.truckArt);

 // --- Chattogram Rickshaw Hood Art Texture ---
 const rickArtTex = getCachedCanvasTexture("ctg-rickshaw-hood-v2", 256, 256, (ctx) => {
  ctx.fillStyle = "#dc2626"; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#1d4ed8"; ctx.fillRect(14, 14, 228, 228);
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 6; ctx.strokeRect(18, 18, 220, 220);
  ctx.fillStyle = "#16a34a";
  ctx.beginPath(); ctx.arc(128, 130, 62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f43f5e";
  for (let k = 0; k < 10; k++) {
   const a = (k / 10) * Math.PI * 2;
   ctx.beginPath(); ctx.arc(128 + Math.cos(a) * 44, 130 + Math.sin(a) * 44, 14, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#fde047";
  ctx.beginPath(); ctx.arc(128, 130, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("চট্টগ্রাম", 128, 226);
 });
 sharedTextures.add(rickArtTex);
 T.rickshawArt = new THREE.MeshStandardMaterial({ map: rickArtTex, roughness: 0.52, metalness: 0.08 });
 protectedMats.add(T.rickshawArt);

 // --- Corrugated Chattogram Port Container Texture ---
 const contTex = getCachedCanvasTexture("ctg-container-corrugated-v2", 512, 256, (ctx) => {
  ctx.fillStyle = "#8f2424"; ctx.fillRect(0, 0, 512, 256);
  for (let x = 0; x < 512; x += 16) {
   ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.fillRect(x, 0, 6, 256);
   ctx.fillStyle = "rgba(255,255,255,0.10)"; ctx.fillRect(x + 6, 0, 3, 256);
  }
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "bold 28px sans-serif";
  ctx.fillText("CHITTAGONG PORT • 40FT", 34, 92);
  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#fde047";
  ctx.fillText("BANGLADESH CONTAINER LOGISTICS", 34, 128);
 });
 sharedTextures.add(contTex);
 T.containerSide = new THREE.MeshStandardMaterial({ map: contTex, roughness: 0.54, metalness: 0.44 });
 protectedMats.add(T.containerSide);

 // --- Authentic Chattogram Bus & Coach Liveries ---
 function makeBusSideLivery(key, topCol, botCol, stripeCol, accentCol, brandBn, subBn) {
  const tex = getCachedCanvasTexture(key, 512, 256, (ctx) => {
   ctx.clearRect(0, 0, 512, 256);
   ctx.fillStyle = topCol; ctx.fillRect(0, 0, 512, 34);
   ctx.fillStyle = botCol; ctx.fillRect(0, 126, 512, 130);
   ctx.fillStyle = topCol; ctx.fillRect(0, 34, 24, 92); ctx.fillRect(488, 34, 24, 92);
   ctx.fillStyle = "#0f172a";
   for (let x = 24; x < 488; x += 64) {
    ctx.fillRect(x, 34, 7, 92);
   }
   ctx.fillStyle = "rgba(12, 28, 44, 0.72)";
   ctx.fillRect(24, 36, 464, 88);
   ctx.fillStyle = stripeCol; ctx.fillRect(0, 138, 512, 24);
   ctx.fillStyle = accentCol; ctx.fillRect(0, 164, 512, 7);
   ctx.strokeStyle = "rgba(15,23,42,0.45)"; ctx.lineWidth = 2;
   for (let x = 90; x < 430; x += 78) ctx.strokeRect(x, 184, 72, 56);
   ctx.fillStyle = "#ffffff";
   ctx.font = "bold 26px 'Noto Sans Bengali',sans-serif";
   ctx.textAlign = "center";
   ctx.fillText(brandBn, 256, 206);
   ctx.fillStyle = accentCol;
   ctx.font = "bold 15px 'Noto Sans Bengali',sans-serif";
   ctx.fillText(subBn, 256, 232);
  });
  sharedTextures.add(tex);
  const mat = new THREE.MeshPhysicalMaterial({
   map: tex, transparent: true, alphaTest: 0.05,
   roughness: 0.24, metalness: 0.28, clearcoat: 0.78, clearcoatRoughness: 0.10
  });
  protectedMats.add(mat);
  return mat;
 }

 T.cityBusLiveries = [
  makeBusSideLivery("ctg-citybus-green-v2", "#0f5e34", "#14532d", "#dc2626", "#facc15", "চট্টগ্রাম মেট্রো সার্ভিস", "৮ নং • নিউ মার্কেট - জিইসি - অক্সিজেন"),
  makeBusSideLivery("ctg-citybus-red-v2", "#991b1b", "#b91c1c", "#fef3c7", "#facc15", "চট্টগ্রাম সিটি স্পেশাল", "১০ নং • পতেঙ্গা - টাইগারপাস - বহদ্দারহাট")
 ];
 T.coachLiveries = [
  makeBusSideLivery("ctg-coach-hanif-v2", "#f8fafc", "#e2e8f0", "#b91c1c", "#d4af37", "হানিফ এন্টারপ্রাইজ", "এসি কোচ • ঢাকা - চট্টগ্রাম - কক্সবাজার"),
  makeBusSideLivery("ctg-coach-salam-v2", "#1e3a8a", "#172554", "#e2e8f0", "#facc15", "এস. আলম সার্ভিস", "সুপার ডিলাক্স • চট্টগ্রাম - কক্সবাজার"),
  makeBusSideLivery("ctg-coach-saudia-v2", "#78350f", "#fef3c7", "#7f1d1d", "#d4af37", "সৌদিয়া পরিবহন", "এসি বিজনেস ক্লাস • চট্টগ্রাম")
 ];

 // --- Leguna Side Route Banner ---
 const legunaTex = getCachedCanvasTexture("ctg-leguna-side-v2", 256, 64, (ctx) => {
  ctx.fillStyle = "#0f766e"; ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = "#facc15"; ctx.fillRect(0, 0, 256, 12); ctx.fillRect(0, 52, 256, 12);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("জিইসি - চকবাজার - বহদ্দারহাট", 128, 33);
 });
 sharedTextures.add(legunaTex);
 T.legunaSide = new THREE.MeshStandardMaterial({ map: legunaTex, roughness: 0.40, metalness: 0.15 });
 protectedMats.add(T.legunaSide);

 // --- CNG Front Brand Sticker ---
 const cngBannerTex = getCachedCanvasTexture("ctg-cng-banner-v2", 256, 64, (ctx) => {
  ctx.fillStyle = "#0f7a3e"; ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4; ctx.strokeRect(3, 3, 250, 58);
  ctx.fillStyle = "#fef08a";
  ctx.font = "bold 24px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("চট্টগ্রাম সিএনজি", 128, 33);
 });
 sharedTextures.add(cngBannerTex);
 T.cngBanner = new THREE.MeshStandardMaterial({ map: cngBannerTex, roughness: 0.42 });
 protectedMats.add(T.cngBanner);

 // --- Ambulance Side Texture ---
 const ambSideTex = getCachedCanvasTexture("ctg-ambulance-side-v2", 512, 256, (ctx) => {
  ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = "#dc2626"; ctx.fillRect(0, 134, 512, 34);
  ctx.fillStyle = "#1d4ed8"; ctx.fillRect(0, 170, 512, 10);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(236, 40, 40, 74);
  ctx.fillRect(219, 57, 74, 40);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("EMERGENCY AMBULANCE", 132, 158);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 20px 'Noto Sans Bengali',sans-serif";
  ctx.fillText("চট্টগ্রাম মেডিকেল জরুরী সেবা", 142, 214);
 });
 sharedTextures.add(ambSideTex);
 T.ambSide = new THREE.MeshPhysicalMaterial({ map: ambSideTex, roughness: 0.20, metalness: 0.25, clearcoat: 0.88 });
 protectedMats.add(T.ambSide);
}

function createTrafficWheel(radius, width, style = "alloy") {
 ensureSculptedTrafficAssets();
 const G = SCULPTED_TRAFFIC_CACHE.geos;
 const T = SCULPTED_TRAFFIC_CACHE.mats;
 const wg = new THREE.Group();
 if (style === "spoked") {
  const tire = new THREE.Mesh(G.thinTireUnit, rubber);
  tire.scale.set(1, radius, radius);
  wg.add(tire);
  for (let k = 0; k < 3; k++) {
   const sp = new THREE.Mesh(G.spokeBar, T.chrome);
   sp.rotation.x = (k / 3) * Math.PI;
   sp.scale.set(1, radius, 1);
   wg.add(sp);
  }
  const hub = new THREE.Mesh(G.rimFaceUnit, T.chrome);
  hub.scale.set(width * 1.4, radius * 0.22, radius * 0.22);
  wg.add(hub);
  return wg;
 }
 const tire = new THREE.Mesh(G.tireUnit, rubber);
 tire.scale.set(width, radius, radius);
 tire.castShadow = true;
 wg.add(tire);
 const sidewall = new THREE.Mesh(G.sidewallUnit, T.darkTrim);
 sidewall.scale.set(width, radius, radius);
 wg.add(sidewall);
 const rimMat = (style === "steel") ? T.steelRim : T.alloyRim;
 const rim = new THREE.Mesh(G.rimFaceUnit, rimMat);
 rim.scale.set(width, radius, radius);
 wg.add(rim);
 return wg;
}

const CTG_PLATE_SUFFIXES = ["১১-৪৭২৯", "১৩-৮৫১২", "১৫-২৩৯৪", "১৭-৬১০৮", "১৯-৩৪৭৬", "১২-৯৮৪১"];
function attachTrafficBDPlate(parent, vType, w, l, yFront = 0.34, yRear = 0.46, zFrontOff = 0.095, zRearOff = 0.095) {
 ensureSculptedTrafficAssets();
 const isComm = ["CNG", "BUS", "CITYBUS", "LEGUNA", "TRUCK", "CONTAINER", "PICKUP", "TOMTOM", "CHANDER_GARI"].includes(vType);
 const isGov = (vType === "AMBULANCE");
 const bg = isGov ? "#0f2957" : (isComm ? "#14532d" : "#f8fafc");
 const fg = (isGov || isComm) ? "#ffffff" : "#111827";
 const prefix = vType === "CNG" ? "চট্ট মেট্রো-থ" : (isComm ? "চট্ট মেট্রো-ব" : (vType === "BIKE" ? "চট্ট মেট্রো-ল" : "চট্ট মেট্রো-গ"));
 const suf = CTG_PLATE_SUFFIXES[Math.floor(Math.random() * CTG_PLATE_SUFFIXES.length)];
 const plateNum = `${prefix} ${suf}`;
 const tex = getCachedCanvasTexture("bd-traf-plate2:" + plateNum + bg, 256, 64, (ctx) => {
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = fg; ctx.lineWidth = 4; ctx.strokeRect(3, 3, 250, 58);
  ctx.fillStyle = fg; ctx.font = "bold 23px 'Noto Sans Bengali',sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(plateNum, 128, 33);
 });
 sharedTextures.add(tex);
 const mat = getCachedCanvasMaterial("bd-traf-plate2:" + plateNum + bg, tex);
 protectedMats.add(mat);
 const pGeo = SCULPTED_TRAFFIC_CACHE.geos.platePlane;
 if (vType !== "BIKE") {
  const frontP = new THREE.Mesh(pGeo, mat);
  frontP.rotation.y = Math.PI;
  frontP.position.set(0, yFront, -l * 0.5 - zFrontOff);
  parent.add(frontP);
 }
 const rearP = new THREE.Mesh(pGeo, mat);
 rearP.position.set(0, yRear, l * 0.5 + zRearOff);
 parent.add(rearP);
}

function createTrafficVehicle(type,laneOffset,z,direction=1,useFlyover=false){
 ensureSculptedTrafficAssets();
 const G=SCULPTED_TRAFFIC_CACHE.geos;
 const T=SCULPTED_TRAFFIC_CACHE.mats;
 const group=new THREE.Group();
 group.userData.ultraSculpted=true;

 const detailGroup=new THREE.Group();
 group.add(detailGroup);

 // True-to-life proportions matching the 4.75m player sedan
 let w=1.96,h=1.44,l=4.55;
 let color=trafficColors[Math.floor(Math.random()*trafficColors.length)];
 let finish="gloss";

 if(type==="CNG"){
  w=1.44;h=1.66;l=2.65;color=0x0f7a3e;finish="commercial";
 }else if(type==="CITYBUS"){
  w=2.48;h=3.05;l=8.40;color=0x14532d;finish="commercial";
 }else if(type==="BUS"){
  w=2.52;h=3.35;l=9.60;color=0xf1f5f9;finish="gloss";
 }else if(type==="LEGUNA"){
  w=1.76;h=1.88;l=4.30;color=0x0f766e;finish="commercial";
 }else if(type==="TOMTOM"){
  w=1.36;h=1.70;l=2.70;
  const tomColors=[0xb91c1c,0x1d4ed8,0x0f7a3e];
  color=tomColors[Math.floor(Math.random()*tomColors.length)];
  finish="commercial";
 }else if(type==="CONTAINER"){
  w=2.54;h=3.25;l=11.80;color=0x1e3a8a;finish="commercial";
 }else if(type==="BIKE"){
  w=0.78;h=1.12;l=2.08;
  const bikeCols=[0x18181b,0xb91c1c,0x1d4ed8];
  color=bikeCols[Math.floor(Math.random()*bikeCols.length)];
  finish="gloss";
 }else if(type==="RICKSHAW"){
  w=1.18;h=1.62;l=2.35;color=0xb91c1c;finish="commercial";
 }else if(type==="TRUCK"){
  w=2.46;h=2.95;l=7.40;
  const truckCols=[0x1d4ed8,0x15803d,0xb91c1c];
  color=truckCols[Math.floor(Math.random()*truckCols.length)];
  finish="commercial";
 }else if(type==="PICKUP"){
  w=1.98;h=1.68;l=4.85;color=0xf1f5f9;finish="gloss";
 }else if(type==="CHANDER_GARI"){
  w=1.98;h=1.90;l=4.55;color=0x1e4d2b;finish="commercial";
 }else if(type==="MICROBUS"||type==="AMBULANCE"){
  w=1.98;h=1.92;l=4.78;
  const microCols=[0xf1f5f9,0xcbd5e1,0x1e293b];
  color=type==="AMBULANCE"?0xf8fafc:microCols[Math.floor(Math.random()*microCols.length)];
  finish="gloss";
 }

 const paint=getTrafficPaintMat(color,finish);
 const radius=(type==="BUS"||type==="CITYBUS"||type==="TRUCK"||type==="CONTAINER")?0.52:(type==="RICKSHAW"||type==="BIKE"?0.33:0.35);

 if(type==="CAR"){
  const body=new THREE.Mesh(G.carBody,paint);
  body.scale.set(w,0.72,l);
  body.position.set(0,0.22,0);
  body.castShadow=true;body.receiveShadow=true;
  group.add(body);

  addBox(group,w*0.66,0.38,l*0.36,T.interiorMat,0,1.02,0.08,false);
  const cabin=new THREE.Mesh(G.carCabin,T.realGlass);
  cabin.scale.set(w*0.86,0.60,l*0.54);
  cabin.position.set(0,0.84,0.10);
  group.add(cabin);

  const roof=new THREE.Mesh(G.carRoof,paint);
  roof.scale.set(w*0.72,0.07,l*0.30);
  roof.position.set(0,1.40,0.12);
  group.add(roof);

  for(const s of[-1,1]){
   addBox(group,0.04,0.48,0.08,T.darkTrim,s*w*0.37,1.14,0.08,false);
   const aPil=addBox(group,0.04,0.56,0.05,paint,s*w*0.36,1.12,-0.44,false);
   aPil.rotation.x=-0.52;
   const cPil=addBox(group,0.04,0.54,0.07,paint,s*w*0.36,1.12,0.68,false);
   cPil.rotation.x=0.55;
   const mir=new THREE.Mesh(G.mirror,paint);
   mir.position.set(s*w*0.49,0.94,-l*0.14);
   detailGroup.add(mir);
   const ex=new THREE.Mesh(G.exhaust,T.chrome);
   ex.position.set(s*w*0.28,0.24,l*0.49);
   detailGroup.add(ex);
   addBox(detailGroup,0.03,0.05,l*0.56,T.darkTrim,s*w*0.495,0.60,0,false);
  }
  addBox(detailGroup,w*0.86,0.16,0.14,T.bumperMat,0,0.32,-l*0.47,false);
  addBox(detailGroup,w*0.86,0.16,0.14,T.bumperMat,0,0.32,l*0.47,false);
  addBox(detailGroup,w*0.44,0.15,0.05,T.grilleDark,0,0.48,-l*0.495,false);
  addBox(detailGroup,w*0.46,0.03,0.06,T.chrome,0,0.53,-l*0.50,false);
  attachTrafficBDPlate(detailGroup,type,w,l,0.30,0.46,0.07,0.07);

 }else if(type==="MICROBUS"||type==="AMBULANCE"){
  const body=new THREE.Mesh(G.microbusBody,paint);
  body.scale.set(w,h*0.88,l);
  body.position.set(0,0.24,0);
  body.castShadow=true;body.receiveShadow=true;
  group.add(body);

  addBox(group,w*0.76,0.50,l*0.64,T.interiorMat,0,1.30,0.14,false);
  addBox(group,w*0.84,0.54,0.06,T.realGlass,0,1.40,-l*0.445,false);
  for(const s of[-1,1]){
   for(let wi=0;wi<3;wi++){
    addBox(group,0.04,0.48,l*0.18,T.realGlass,s*w*0.485,1.38,-0.55+wi*1.05,false);
   }
   addBox(group,0.045,0.52,0.09,T.darkTrim,s*w*0.488,1.38,-0.02,false);
   addBox(group,0.045,0.52,0.09,T.darkTrim,s*w*0.488,1.38,1.02,false);
   const mir=new THREE.Mesh(G.mirror,T.darkTrim);
   mir.position.set(s*w*0.52,1.24,-l*0.34);
   detailGroup.add(mir);
  }
  addBox(detailGroup,w*0.90,0.18,0.14,T.bumperMat,0,0.32,-l*0.48,false);
  addBox(detailGroup,w*0.90,0.18,0.14,T.bumperMat,0,0.32,l*0.48,false);
  addBox(detailGroup,w*0.48,0.16,0.05,T.chrome,0,0.68,-l*0.495,false);
  if(type==="AMBULANCE"){
   for(const s of[-1,1]){
    const p=new THREE.Mesh(G.sidePanelPlane,T.ambSide);
    p.scale.set(l*0.68,0.88,1);
    p.rotation.y=s>0?Math.PI/2:-Math.PI/2;
    p.position.set(s*(w*0.502),0.88,0.22);
    group.add(p);
   }
   const b1=addBox(group,0.38,0.16,0.24,M.policeBeaconRed,-0.36,h+0.12,-0.95,false);
   const b2=addBox(group,0.38,0.16,0.24,M.policeBeaconBlue,0.36,h+0.12,-0.95,false);
   policeCarLights.push({blue:b2,red:b1});
  }
  attachTrafficBDPlate(detailGroup,type,w,l,0.32,0.48,0.075,0.075);

 }else if(type==="CNG"){
  const nose=new THREE.Mesh(G.cngNose,paint);
  nose.scale.set(w*0.80,0.94,l*0.38);
  nose.position.set(0,0.20,-l*0.31);
  nose.castShadow=true;
  group.add(nose);

  const tub=new THREE.Mesh(G.curvedTub,paint);
  tub.scale.set(w*0.96,0.68,l*0.62);
  tub.position.set(0,0.22,l*0.18);
  tub.castShadow=true;
  group.add(tub);

  const canopy=new THREE.Mesh(G.curvedCanopy,T.cngCanopyMat);
  canopy.scale.set(w*0.94,0.88,l*0.72);
  canopy.position.set(0,0.88,l*0.12);
  canopy.castShadow=true;
  group.add(canopy);
  addBox(group,w*0.92,0.07,l*0.62,M.yellow,0,0.92,l*0.14,false);

  addBox(group,w*0.74,0.44,0.05,T.realGlass,0,1.08,-l*0.35,false);
  const cngBan=new THREE.Mesh(G.sidePanelPlane,T.cngBanner);
  cngBan.scale.set(0.68,0.16,1);
  cngBan.rotation.y=Math.PI;
  cngBan.position.set(0,1.34,-l*0.355);
  group.add(cngBan);
  addBox(detailGroup,0.32,0.14,0.48,paint,0,0.52,-l*0.38,false);
  addBox(detailGroup,0.22,0.22,0.08,T.chrome,0,0.72,-l*0.49,false);
  for(const s of[-1,1]){
   for(let b=-1;b<=1;b++){
    addBox(detailGroup,0.03,0.60,0.03,T.darkTrim,s*(w*0.45),1.18,0.14+b*0.34,false);
   }
   addBox(detailGroup,0.03,0.03,l*0.54,T.darkTrim,s*(w*0.45),1.18,0.14,false);
   const mir=new THREE.Mesh(G.mirror,T.darkTrim);
   mir.position.set(s*w*0.47,1.22,-l*0.34);
   detailGroup.add(mir);
  }
  addBox(detailGroup,w*0.86,0.10,0.09,T.chrome,0,0.34,l*0.49,false);
  attachTrafficBDPlate(detailGroup,type,w,l,0.36,0.44,0.06,0.06);

 }else if(type==="BUS"||type==="CITYBUS"){
  const body=new THREE.Mesh(G.busBody,paint);
  body.scale.set(w,h*0.92,l);
  body.position.set(0,0.34,0);
  body.castShadow=true;body.receiveShadow=true;
  group.add(body);

  addBox(group,w*0.82,1.10,l*0.84,T.interiorMat,0,2.16,0,false);
  addBox(group,w*0.88,1.06,0.07,T.realGlass,0,2.24,-l*0.485,false);

  const liveryPool=(type==="CITYBUS")?T.cityBusLiveries:T.coachLiveries;
  const sideMat=liveryPool[Math.floor(Math.random()*liveryPool.length)];
  for(const s of[-1,1]){
   const sp=new THREE.Mesh(G.sidePanelPlane,sideMat);
   sp.scale.set(l*0.90,h*0.74,1);
   sp.rotation.y=s>0?Math.PI/2:-Math.PI/2;
   sp.position.set(s*(w*0.502),1.82,0.02);
   group.add(sp);
  }

  addBox(detailGroup,w*0.94,0.26,0.14,T.bumperMat,0,0.42,-l*0.49,false);
  addBox(detailGroup,w*0.94,0.26,0.14,T.bumperMat,0,0.42,l*0.49,false);
  addBox(detailGroup,w*0.70,0.40,0.05,T.grilleDark,0,0.92,l*0.495,false);

  if(type==="BUS"){
   const ac=new THREE.Mesh(G.busAcPod,T.roofAcMat);
   ac.position.set(0,h+0.12,-0.35);
   ac.castShadow=true;
   group.add(ac);
  }
  for(const s of[-1,1]){
   addBox(detailGroup,0.26,0.05,0.05,T.chrome,s*w*0.53,2.35,-l*0.48,false);
   const mir=new THREE.Mesh(G.mirror,T.darkTrim);
   mir.scale.set(1.2,1.8,1.1);
   mir.position.set(s*w*0.58,2.22,-l*0.48);
   detailGroup.add(mir);
   addBox(detailGroup,0.42,0.34,0.06,M.black,s*w*0.36,0.26,l*0.49,false);
  }

  const ctgRoutes=[
   "৮ নং বাস • নিউ মার্কেট - জিইসি - অক্সিজেন",
   "১০ নং বাস • পতেঙ্গা - টাইগারপাস - কালুরঘাট",
   "হানিফ এসি কোচ • চট্টগ্রাম - ঢাকা",
   "এস. আলম • চট্টগ্রাম - কক্সবাজার"
  ];
  const chosenRoute=ctgRoutes[Math.floor(Math.random()*ctgRoutes.length)];
  const routeTex=getCachedCanvasTexture("ctg-bus-route:"+chosenRoute,768,128,(ctx)=>{
   ctx.fillStyle=type==="BUS"?"#382108":"#0b4b2b";ctx.fillRect(0,0,768,128);
   ctx.strokeStyle="#d4af37";ctx.lineWidth=8;ctx.strokeRect(5,5,758,118);
   ctx.fillStyle="#fff4d0";ctx.font="bold 38px 'Noto Sans Bengali',sans-serif";
   ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.fillText(chosenRoute,384,66);
  });
  sharedTextures.add(routeTex);
  const routeMat=getCachedCanvasMaterial("ctg-bus-route:"+chosenRoute,routeTex);
  protectedMats.add(routeMat);
  const frontBoard=new THREE.Mesh(cityBusBoardGeo,routeMat);
  frontBoard.rotation.y=Math.PI;
  frontBoard.position.set(0,h-0.25,-l*0.5-0.03);
  group.add(frontBoard);
  const rearBoard=new THREE.Mesh(cityBusBoardGeo,routeMat);
  rearBoard.position.set(0,h-0.25,l*0.5+0.03);
  group.add(rearBoard);
  attachTrafficBDPlate(detailGroup,type,w,l,0.44,0.52,0.075,0.075);

 }else if(type==="LEGUNA"){
  const cab=new THREE.Mesh(G.truckCab,paint);
  cab.scale.set(w*0.92,1.25,1.45);
  cab.position.set(0,0.32,-l*0.32);
  cab.castShadow=true;
  group.add(cab);
  addBox(group,w*0.80,0.50,0.06,T.realGlass,0,1.26,-l*0.47,false);
  const rearTub=new THREE.Mesh(G.curvedTub,paint);
  rearTub.scale.set(w*0.94,0.72,l*0.64);
  rearTub.position.set(0,0.30,l*0.16);
  rearTub.castShadow=true;
  group.add(rearTub);
  const canopy=new THREE.Mesh(G.curvedCanopy,M.tarpBlue);
  canopy.scale.set(w*0.92,0.76,l*0.62);
  canopy.position.set(0,0.98,l*0.16);
  canopy.castShadow=true;
  group.add(canopy);
  for(const s of[-1,1]){
   const lb=new THREE.Mesh(G.sidePanelPlane,T.legunaSide);
   lb.scale.set(l*0.58,0.28,1);
   lb.rotation.y=s>0?Math.PI/2:-Math.PI/2;
   lb.position.set(s*(w*0.476),0.82,l*0.16);
   group.add(lb);
  }
  addBox(detailGroup,w*0.80,0.07,l*0.52,T.chrome,0,1.76,l*0.16,false);
  addBox(detailGroup,w*0.86,0.08,0.30,T.chrome,0,0.34,l*0.54,false);
  addBox(detailGroup,0.34,0.58,0.20,pedOutfitMats[2],w*0.32,1.10,l*0.50,false);
  addSphere(detailGroup,0.13,0.15,0.13,pedSkinMats[1],w*0.32,1.52,l*0.50);
  attachTrafficBDPlate(detailGroup,type,w,l,0.36,0.46,0.07,0.07);

 }else if(type==="RICKSHAW"){
  const canopyPalette=[0xb91c1c,0x1d4ed8,0xd97706,0x15803d,0x7e22ce];
  const canopyMat=getTrafficPaintMat(canopyPalette[Math.floor(Math.random()*canopyPalette.length)],"commercial");
  const carriage=new THREE.Mesh(G.curvedTub,paint);
  carriage.scale.set(w*0.82,0.40,l*0.46);
  carriage.position.set(0,0.38,0.22);
  carriage.castShadow=true;
  group.add(carriage);
  const hood=new THREE.Mesh(G.curvedCanopy,canopyMat);
  hood.scale.set(w*0.88,0.92,l*0.58);
  hood.position.set(0,0.70,0.18);
  hood.castShadow=true;
  group.add(hood);
  const artP=new THREE.Mesh(G.sidePanelPlane,T.rickshawArt);
  artP.scale.set(w*0.74,0.54,1);
  artP.position.set(0,0.82,l*0.475);
  detailGroup.add(artP);
  addBox(detailGroup,0.06,0.78,0.06,T.chrome,0,0.76,-l*0.32,false);
  addBox(detailGroup,0.56,0.04,0.04,T.chrome,0,1.12,-l*0.32,false);
  addBox(detailGroup,0.06,0.16,0.52,T.darkTrim,0.14,0.34,-0.02,false);
  addBox(detailGroup,w*0.76,0.05,0.22,T.darkTrim,0,0.26,-0.02,false);

 }else if(type==="TOMTOM"){
  const nose=new THREE.Mesh(G.cngNose,paint);
  nose.scale.set(w*0.84,0.86,l*0.34);
  nose.position.set(0,0.24,-l*0.33);
  group.add(nose);
  const rearTub=new THREE.Mesh(G.curvedTub,paint);
  rearTub.scale.set(w*0.92,0.64,l*0.64);
  rearTub.position.set(0,0.26,l*0.16);
  group.add(rearTub);
  addBox(group,w*0.80,0.44,0.06,T.realGlass,0,1.02,-l*0.38,false);
  const roof=new THREE.Mesh(G.curvedCanopy,T.cngCanopyMat);
  roof.scale.set(w*0.88,0.18,l*0.72);
  roof.position.set(0,1.64,0.06);
  group.add(roof);
  for(const s of[-1,1]){
   addBox(detailGroup,0.05,0.82,0.05,T.chrome,s*w*0.42,1.28,-l*0.26,false);
   addBox(detailGroup,0.05,0.82,0.05,T.chrome,s*w*0.42,1.28,l*0.38,false);
   const mir=new THREE.Mesh(G.mirror,T.darkTrim);
   mir.position.set(s*w*0.46,1.16,-l*0.34);
   detailGroup.add(mir);
  }
  addBox(detailGroup,w*0.84,0.09,0.08,T.chrome,0,0.34,l*0.49,false);
  attachTrafficBDPlate(detailGroup,type,w,l,0.36,0.44,0.06,0.06);

 }else if(type==="TRUCK"||type==="CONTAINER"||type==="PICKUP"||type==="CHANDER_GARI"){
  if(type==="CONTAINER"){
   const cab=new THREE.Mesh(G.truckCab,paint);
   cab.scale.set(w*0.90,2.20,2.60);
   cab.position.set(0,0.42,-l*0.37);
   cab.castShadow=true;
   group.add(cab);
   addBox(group,w*0.80,0.72,0.06,T.realGlass,0,2.04,-l*0.48,false);
   const cont=new THREE.Mesh(G.containerBody,T.containerSide);
   cont.scale.set(w*0.96,2.50,l*0.74);
   cont.position.set(0,0.62,0.90);
   cont.castShadow=true;
   group.add(cont);
   addBox(detailGroup,w*0.90,0.24,0.16,T.bumperMat,0,0.44,-l*0.49,false);
   addBox(detailGroup,w*0.88,0.16,0.14,T.bumperMat,0,0.38,l*0.49,false);
   for(const s of[-1,1]){
    addBox(detailGroup,0.22,0.05,0.05,T.chrome,s*w*0.51,2.08,-l*0.44,false);
    const mir=new THREE.Mesh(G.mirror,T.darkTrim);
    mir.scale.set(1.15,1.7,1.1);
    mir.position.set(s*w*0.56,1.98,-l*0.44);
    detailGroup.add(mir);
   }
  }else if(type==="TRUCK"){
   const cab=new THREE.Mesh(G.truckCab,paint);
   cab.scale.set(w*0.92,2.05,2.20);
   cab.position.set(0,0.40,-l*0.34);
   cab.castShadow=true;
   group.add(cab);
   addBox(group,w*0.82,0.70,0.06,T.realGlass,0,1.88,-l*0.485,false);
   addBox(detailGroup,w*0.56,0.28,0.07,T.chrome,0,0.96,-l*0.495,false);
   addBox(detailGroup,w*0.90,0.22,0.14,T.bumperMat,0,0.42,-l*0.49,false);
   addBox(detailGroup,w*0.88,0.16,0.14,T.bumperMat,0,0.36,l*0.49,false);
   const cargo=new THREE.Mesh(G.truckCargo,T.tarpCanvas);
   cargo.scale.set(w*0.94,1.68,l*0.62);
   cargo.position.set(0,0.68,l*0.18);
   cargo.castShadow=true;
   group.add(cargo);
   for(const s of[-1,1]){
    const artSide=new THREE.Mesh(G.sidePanelPlane,T.truckArt);
    artSide.scale.set(l*0.60,1.06,1);
    artSide.rotation.y=s>0?Math.PI/2:-Math.PI/2;
    artSide.position.set(s*(w*0.478),1.26,l*0.18);
    group.add(artSide);
    addBox(detailGroup,0.08,0.20,l*0.56,T.chrome,s*w*0.48,0.52,0.4,false);
    const mir=new THREE.Mesh(G.mirror,T.darkTrim);
    mir.scale.set(1.1,1.6,1.0);
    mir.position.set(s*w*0.55,1.86,-l*0.44);
    detailGroup.add(mir);
   }
   const artRear=new THREE.Mesh(G.sidePanelPlane,T.truckArt);
   artRear.scale.set(w*0.88,1.06,1);
   artRear.position.set(0,1.26,l*0.498);
   group.add(artRear);
  }else if(type==="PICKUP"){
   const cab=new THREE.Mesh(G.carBody,paint);
   cab.scale.set(w*0.96,0.82,l*0.54);
   cab.position.set(0,0.28,-l*0.23);
   cab.castShadow=true;
   group.add(cab);
   const cabin=new THREE.Mesh(G.carCabin,T.realGlass);
   cabin.scale.set(w*0.86,0.64,l*0.34);
   cabin.position.set(0,1.02,-l*0.14);
   group.add(cabin);
   const bed=new THREE.Mesh(G.curvedTub,paint);
   bed.scale.set(w*0.94,0.72,l*0.48);
   bed.position.set(0,0.34,l*0.25);
   bed.castShadow=true;
   group.add(bed);
   addBox(detailGroup,w*0.50,0.22,0.06,T.grilleDark,0,0.58,-l*0.495,false);
   addBox(detailGroup,w*0.88,0.16,0.14,T.bumperMat,0,0.34,-l*0.48,false);
   addBox(detailGroup,w*0.88,0.16,0.14,T.bumperMat,0,0.34,l*0.49,false);
   addBox(detailGroup,w*0.82,0.06,0.06,T.chrome,0,1.44,0.04,false);
   for(const s of[-1,1]){
    const mir=new THREE.Mesh(G.mirror,T.darkTrim);
    mir.position.set(s*w*0.51,1.04,-l*0.24);
    detailGroup.add(mir);
    addBox(detailGroup,0.05,0.44,0.05,T.chrome,s*w*0.40,1.22,0.04,false);
   }
   const pEx=new THREE.Mesh(G.exhaust,T.chrome);
   pEx.position.set(w*0.30,0.26,l*0.49);
   detailGroup.add(pEx);
  }else{
   const body=new THREE.Mesh(G.microbusBody,paint);
   body.scale.set(w*0.94,0.92,l*0.96);
   body.position.set(0,0.32,0);
   body.castShadow=true;
   group.add(body);
   const tarp=new THREE.Mesh(G.curvedCanopy,M.tarpGreen);
   tarp.scale.set(w*0.86,0.24,l*0.62);
   tarp.position.set(0,1.72,0.46);
   group.add(tarp);
   addBox(group,w*0.84,0.48,0.06,T.realGlass,0,1.42,-l*0.28,false);
   addBox(detailGroup,w*0.64,0.34,0.09,T.chrome,0,0.64,-l*0.50,false);
   addBox(detailGroup,w*0.92,0.20,0.16,T.bumperMat,0,0.38,-l*0.49,false);
   addBox(detailGroup,w*0.88,0.16,0.14,T.bumperMat,0,0.38,l*0.49,false);
   addBox(detailGroup,w*0.76,0.06,l*0.46,T.chrome,0,1.88,0.42,false);
   for(const s of[-1,1]){
    const mir=new THREE.Mesh(G.mirror,T.darkTrim);
    mir.position.set(s*w*0.51,1.32,-l*0.32);
    detailGroup.add(mir);
   }
   // Rear-mounted spare wheel for hill Chander Gari jeep
   const spare=createTrafficWheel(0.33,0.18,"steel");
   spare.rotation.y=Math.PI/2;
   spare.rotation.z=Math.PI/2;
   spare.position.set(0,0.92,l*0.51);
   detailGroup.add(spare);
  }
  attachTrafficBDPlate(detailGroup,type,w,l,0.40,0.46,0.08,0.08);

 }else if(type==="BIKE"){
  const tank=new THREE.Mesh(G.bikeTank,paint);
  tank.scale.set(0.36,0.42,1.05);
  tank.position.set(0,0.56,-0.08);
  group.add(tank);
  const seat=new THREE.Mesh(G.bikeTank,T.darkTrim);
  seat.scale.set(0.28,0.22,0.75);
  seat.position.set(0,0.68,0.32);
  group.add(seat);
  addBox(group,0.22,0.20,0.05,T.realGlass,0,0.98,-0.44,false);
  const ex=new THREE.Mesh(G.exhaust,T.chrome);
  ex.scale.set(0.8,0.8,2.2);
  ex.position.set(0.18,0.38,0.42);
  detailGroup.add(ex);
  addBox(group,0.38,0.48,0.22,pedOutfitMats[1],0,1.06,0.04);
  addSphere(group,0.16,0.18,0.17,paint,0,1.44,-0.02);
  attachTrafficBDPlate(detailGroup,type,w,l,0.36,0.46,0.04,0.05);
 }

 // --- Multi-part Realistic Wheels ---
 const isThreeWheeler=(type==="CNG"||type==="RICKSHAW"||type==="TOMTOM");
 const isTwoWheeler=(type==="BIKE");
 const wheelCount=(type==="BUS"||type==="CITYBUS"||type==="TRUCK"||type==="CONTAINER")?6:(isThreeWheeler?3:(isTwoWheeler?2:4));
 const trafWheels=[];
 const wheelStyle=(type==="RICKSHAW")?"spoked":((type==="CAR"||type==="MICROBUS"||type==="AMBULANCE"||type==="BIKE")?"alloy":"steel");

 for(let i=0;i<wheelCount;i++){
  const wheel=createTrafficWheel(radius,(type==="BIKE"||type==="RICKSHAW")?0.10:0.22,wheelStyle);
  let wx=(i%2===0?-1:1)*w*0.48;
  let wz=(i<2?-1:1)*l*0.31;
  if(wheelCount===6){
   wz=-l*0.34+Math.floor(i/2)*l*0.34;
  }else if(isThreeWheeler){
   wx=(i===0)?0:((i===1?-1:1)*w*0.45);
   wz=(i===0)?-l*0.36:l*0.33;
  }else if(isTwoWheeler){
   wx=0;
   wz=(i===0)?-l*0.35:l*0.35;
  }
  wheel.position.set(wx,radius,wz);
  group.add(wheel);
  trafWheels.push(wheel);
 }

 if(type==="RICKSHAW"||type==="CNG"||type==="TOMTOM"){
  addSphere(group,0.16,0.19,0.16,pedSkinMats[0],0,h*0.92,-l*0.18);
  addBox(group,0.36,0.42,0.20,pedOutfitMats[0],0,h*0.64,-l*0.18);
 }

 // --- Front Headlights, Rear Taillights, Indicators & Night Beams ---
 const lightSides=type==="BIKE"?[0]:[-1,1];
 const trafBrakeLamps=[];
 const trafHeadCones=[];
 const lightY=(type==="BUS"||type==="CITYBUS"||type==="TRUCK"||type==="CONTAINER")?0.86:(type==="CAR"?0.54:0.74);

 for(const side of lightSides){
  const tLamp=addBox(group,type==="BIKE"?0.18:0.32,0.18,0.08,M.darkRed,side*w*0.34,lightY,l/2+0.03,false);
  trafBrakeLamps.push(tLamp);
  addBox(group,type==="BIKE"?0.18:0.32,0.18,0.08,M.trafficHead,side*w*0.34,lightY,-l/2-0.03,false);
  if(type!=="RICKSHAW"){
   if(!window._sharedTrafficConeGeo){
    window._sharedTrafficConeGeo=new THREE.PlaneGeometry(2.6,12.5);
    protectedGeos.add(window._sharedTrafficConeGeo);
    window._sharedTrafficConeMat=new THREE.MeshBasicMaterial({
     map:beamTexture,color:0xfff4cc,transparent:true,opacity:0.20,
     blending:THREE.AdditiveBlending,depthWrite:false,
     polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3
    });
    protectedMats.add(window._sharedTrafficConeMat);
   }
   const cMesh=new THREE.Mesh(window._sharedTrafficConeGeo,window._sharedTrafficConeMat);
   cMesh.rotation.x=-Math.PI/2;
   cMesh.position.set(side*w*0.30,0.055,-l/2-6.4);
   cMesh.visible=(timeOfDay==="night"||timeOfDay==="evening");
   group.add(cMesh);
   trafHeadCones.push(cMesh);
  }
 }

 const underGlow=new THREE.Mesh(trafficGlowGeo,M.trafficGlow);
 underGlow.scale.set(w*1.18,l*1.18,1);
 underGlow.rotation.x=-Math.PI/2;
 underGlow.position.set(0,0.03,0);
 group.add(underGlow);

 const indicatorLeft=addBox(group,0.15,0.12,0.08,M.amber,-w*0.41,lightY,l/2+0.04,false);
 const indicatorRight=addBox(group,0.15,0.12,0.08,M.amber,w*0.41,lightY,l/2+0.04,false);
 indicatorLeft.visible=false;
 indicatorRight.visible=false;

 const roadX=getRoadCenterX(z);
 const ang=getRoadTangentAngle(z);
 const worldX=roadX+laneOffset*Math.cos(ang);
 const worldZPos=z-laneOffset*Math.sin(ang);
 const m=Math.max(0,-z);
 const onDeck=useFlyover&&getFlyoverDeckY(m)>0.1;
 const surfY=(!onDeck&&typeof getRoadSurfaceDeltaY==="function")?getRoadSurfaceDeltaY(m,laneOffset):0;
 const y=getBaseRoadY(m)+(onDeck?getFlyoverDeckY(m):0)+surfY;

 group.rotation.y=(direction===-1?0:Math.PI)+ang;
 group.position.set(worldX,y,worldZPos);
 scene.add(group);

 const beh=TRAFFIC_BEHAVIORS[type]||TRAFFIC_BEHAVIORS.CAR;
 const baseSpeed=beh.minSpd+Math.random()*(beh.maxSpd-beh.minSpd);

 return{
  group,detailGroup,type,
  laneOffset,
  targetLaneOffset:laneOffset,
  homeLaneOffset:laneOffset,
  x:worldX,y,z,worldZPos,
  direction,
  useFlyover,
  onFlyover:onDeck,
  wrongWayMarket:false,
  suddenStopTimer:0,
  suddenStopCooldown:10+Math.random()*14,
  speed:baseSpeed,
  baseSpeed,width:w,length:l,
  overtakeTimer:0,
  overtakeCooldown:2+Math.random()*5,
  isOvertaking:false,
  passedByPlayer:false,
  indicatorLeft,
  indicatorRight,
  wheels:trafWheels,
  brakeLamps:trafBrakeLamps,
  headCones:trafHeadCones
 };
}

const TRAFFIC_BEHAVIORS={
 CNG:      {minSpd:8.2, maxSpd:13.8, accelRate:3.2, brakeRate:5.4, laneRate:2.6, minGap:4.5, headway:1.15, canOvertake:true,  prefLane:"any",   curvePenalty:0.45},
 RICKSHAW: {minSpd:4.2, maxSpd:6.6,  accelRate:1.4, brakeRate:4.6, laneRate:1.3, minGap:4.0, headway:1.10, canOvertake:false, prefLane:"outer", curvePenalty:0.25},
 TOMTOM:   {minSpd:4.8, maxSpd:7.4,  accelRate:1.6, brakeRate:4.6, laneRate:1.4, minGap:4.2, headway:1.10, canOvertake:false, prefLane:"outer", curvePenalty:0.30},
 BUS:      {minSpd:7.2, maxSpd:12.2, accelRate:1.35,brakeRate:3.1, laneRate:1.15,minGap:7.5, headway:1.55, canOvertake:false, prefLane:"outer", curvePenalty:0.65},
 CITYBUS:  {minSpd:6.8, maxSpd:11.4, accelRate:1.30,brakeRate:3.1, laneRate:1.15,minGap:7.5, headway:1.55, canOvertake:false, prefLane:"outer", curvePenalty:0.65},
 LEGUNA:   {minSpd:9.2, maxSpd:14.2, accelRate:2.3, brakeRate:4.5, laneRate:1.95,minGap:5.2, headway:1.25, canOvertake:true,  prefLane:"any",   curvePenalty:0.50},
 TRUCK:    {minSpd:6.2, maxSpd:10.6, accelRate:1.05,brakeRate:2.6, laneRate:1.05,minGap:8.0, headway:1.65, canOvertake:false, prefLane:"outer", curvePenalty:0.70},
 CONTAINER:{minSpd:5.8, maxSpd:9.6,  accelRate:0.95,brakeRate:2.4, laneRate:0.95,minGap:9.0, headway:1.75, canOvertake:false, prefLane:"outer", curvePenalty:0.75},
 PICKUP:   {minSpd:9.5, maxSpd:15.2, accelRate:2.4, brakeRate:4.8, laneRate:2.0, minGap:5.5, headway:1.25, canOvertake:true,  prefLane:"any",   curvePenalty:0.45},
 CAR:      {minSpd:11.0,maxSpd:19.5, accelRate:3.0, brakeRate:5.6, laneRate:2.2, minGap:5.5, headway:1.25, canOvertake:true,  prefLane:"inner", curvePenalty:0.40},
 MICROBUS: {minSpd:10.5,maxSpd:17.5, accelRate:2.6, brakeRate:5.0, laneRate:2.0, minGap:5.8, headway:1.30, canOvertake:true,  prefLane:"inner", curvePenalty:0.45},
 BIKE:     {minSpd:13.0,maxSpd:21.5, accelRate:4.2, brakeRate:6.2, laneRate:3.1, minGap:4.0, headway:1.00, canOvertake:true,  prefLane:"any",   curvePenalty:0.35},
 AMBULANCE:{minSpd:16.5,maxSpd:22.5, accelRate:3.5, brakeRate:5.8, laneRate:2.5, minGap:6.0, headway:1.15, canOvertake:true,  prefLane:"inner", curvePenalty:0.40},
 CHANDER_GARI:{minSpd:9.0,maxSpd:14.5, accelRate:2.4, brakeRate:4.6, laneRate:1.8, minGap:5.5, headway:1.30, canOvertake:true,  prefLane:"any",   curvePenalty:0.45}
};

const LANES_FLY_OUT=Object.freeze([-1.65,-4.45]);
const LANES_FLY_IN=Object.freeze([1.65,4.45]);
const LANES_NARROW_OUT=Object.freeze([-4.2,-7.4]);
const LANES_NARROW_IN=Object.freeze([4.2,7.4]);
const LANES_4_OUT=Object.freeze([-3.9,-8.8]);
const LANES_4_IN=Object.freeze([3.9,8.8]);
const LANES_WIDE_OUT=Object.freeze([-3.3,-7.4,-11.5]);
const LANES_WIDE_IN=Object.freeze([3.3,7.4,11.5]);

function getTrafficLanes(direction,useFlyover=false,meters=0){
 if(useFlyover&&getFlyoverDeckY(meters)>0.1){
  return direction===-1?LANES_FLY_OUT:LANES_FLY_IN;
 }
 const rw=getZoneRoadWidth(meters);
 if(rw<=22){
  return direction===-1?LANES_NARROW_OUT:LANES_NARROW_IN;
 }
 if(rw<27){
  return direction===-1?LANES_4_OUT:LANES_4_IN;
 }
 return direction===-1?LANES_WIDE_OUT:LANES_WIDE_IN;
}

function pickPreferredLane(type,direction,useFlyover,meters){
 const lanes=getTrafficLanes(direction,useFlyover,meters);
 if(lanes.length===1)return lanes[0];
 const beh=TRAFFIC_BEHAVIORS[type]||TRAFFIC_BEHAVIORS.CAR;
 if(beh.prefLane==="outer")return lanes[lanes.length-1];
 if(beh.prefLane==="inner")return Math.random()<0.78?lanes[0]:lanes[lanes.length-1];
 return lanes[Math.floor(Math.random()*lanes.length)];
}

function isSpawnClear(laneOffset,z,minDist=24){
 const m=Math.max(0,-z);
 if(isIntersectionAt(m)||isSpecialZoneAt(m))return false;
 const ang=getRoadTangentAngle(z);
 const wx=getRoadCenterX(z)+laneOffset*Math.cos(ang);
 const wz=z-laneOffset*Math.sin(ang);
 if(Math.hypot(player.position.x-wx,player.position.z-wz)<minDist+16)return false;
 for(let i=0;i<traffic.length;i++){
  const other=traffic[i];
  const ox=other.x??getRoadCenterX(other.z);
  const oz=other.worldZPos??other.z;
  if(Math.hypot(ox-wx,oz-wz)<minDist&&Math.abs(other.laneOffset-laneOffset)<2.8)return false;
 }
 return true;
}

function getPlayerTravelDir(){
 const roadAng=getRoadTangentAngle(worldZ);
 return Math.cos(carHeading-roadAng)<0?1:-1;
}

function createTraffic(){
 clearTraffic();
 const travelDir=getPlayerTravelDir();
 let cursorOffset=65;

 for(let i=0;i<CONFIG.TRAFFIC_COUNT;i++){
  let direction=Math.random()>.42?-1:1;
  // Natural Bangladesh traffic clustering: platoons + open highway gaps
  const clusterStep=(i%4===0)?(65+Math.random()*75):(26+Math.random()*32);
  cursorOffset+=clusterStep;
  let z=player.position.z+travelDir*cursorOffset;
  if(travelDir===1&&z>-25){
   z=-35-(i*34+Math.random()*25);
  }
  if(z>-25)continue;
  const m=Math.max(0,-z);
  const type=typeof pickZoneTrafficType==="function"?pickZoneTrafficType(m):trafficTypes[Math.floor(Math.random()*trafficTypes.length)];
  const useFlyover=(i%4===0)&&type!=="RICKSHAW"&&type!=="BUS"&&type!=="CITYBUS"&&type!=="LEGUNA"&&type!=="TRUCK"&&type!=="CONTAINER";
  const wrongWayMarket=false;
  const lane=wrongWayMarket?-10.6:pickPreferredLane(type,direction,useFlyover,m);

  if(isSpawnClear(lane,z,20)){
   const v=createTrafficVehicle(type,lane,z,direction,useFlyover);
   v.wrongWayMarket=wrongWayMarket;
   traffic.push(v);
  }
 }
}

function clearTraffic(){
 for(const c of traffic)if(c&&c.group)disposeGroup(c.group);
 traffic=[];
 if(typeof clearUltraTrafficPools==="function")clearUltraTrafficPools();
 if(typeof pursuitUnits!=="undefined"){
  for(const pu of pursuitUnits){if(pu&&pu.group&&pu.group.parent)disposeGroup(pu.group);}
  pursuitUnits.length=0;
 }
 if(typeof crossTrafficPool!=="undefined"){
  for(const ct of crossTrafficPool){if(ct.group&&ct.group.parent)disposeGroup(ct.group);}
  crossTrafficPool.length=0;
 }
}

const BUS_STOP_METERS=[5500,9500,12800,14500,18500,20800,25000];

function getTrafficSignalPhase(worldMeters){
 // 14s cycle per intersection (staggered slightly by meters): 0-7s GREEN, 7-9s AMBER, 9-14s RED
 const t=((performance.now()*0.001)+(worldMeters*0.013))%14;
 if(t<7)return "green";
 if(t<9)return "amber";
 return "red";
}

function updateTrafficSignals(){
 for(const sig of trafficSignals){
  const phase=getTrafficSignalPhase(sig.worldMeters);
  for(const l of sig.redLights)l.visible=(phase==="red");
  for(const l of sig.amberLights)l.visible=(phase==="amber");
  for(const l of sig.greenLights)l.visible=(phase==="green");
 }
}

function computeSpatialPanAndAtten(wx,wz,maxDist=65){
 const dx=wx-player.position.x;
 const dz=wz-player.position.z;
 const dist=Math.hypot(dx,dz);
 if(dist>=maxDist)return{dist,atten:0,pan:0};
 const ang=player.rotation.y||0;
 const rightX=Math.cos(ang);
 const rightZ=-Math.sin(ang);
 const sideProj=(dx*rightX+dz*rightZ)/Math.max(4,dist);
 const pan=THREE.MathUtils.clamp(sideProj,-0.88,0.88);
 const norm=dist/maxDist;
 const atten=Math.pow(1-norm,1.7);
 return{dist,atten,pan};
}

function connectSpatialOrBus(node,bus,pan=0){
 const dest=bus||audioContext.destination;
 if(typeof audioContext.createStereoPanner==="function"&&Math.abs(pan)>0.02){
  const p=audioContext.createStereoPanner();
  p.pan.setValueAtTime(THREE.MathUtils.clamp(pan,-0.9,0.9),audioContext.currentTime);
  node.connect(p);
  p.connect(dest);
  return p;
 }
 node.connect(dest);
 return null;
}

function playRickshawBell(wx,wz){
 if(!audioContext||paused||!running)return;
 try{
  const now=audioContext.currentTime;
  let atten=1.0,pan=0;
  if(Number.isFinite(wx)&&Number.isFinite(wz)){
   const sp=computeSpatialPanAndAtten(wx,wz,24);
   atten=sp.atten;pan=sp.pan;
   if(atten<=0.03)return;
  }
  const bus=audioBuses.traffic||audioContext.destination;
  for(let k=0;k<2;k++){
   const osc=audioContext.createOscillator();
   const gain=audioContext.createGain();
   osc.type="sine";
   osc.frequency.setValueAtTime(2480+k*120,now+k*0.11);
   gain.gain.setValueAtTime(Math.max(0.001,0.032*sfxVolume*atten),now+k*0.11);
   gain.gain.exponentialRampToValueAtTime(0.0001,now+k*0.11+0.09);
   osc.connect(gain);
   connectSpatialOrBus(gain,bus,pan);
   osc.start(now+k*0.11);
   osc.stop(now+k*0.11+0.1);
  }
 }catch(_){}
}

const trafficBuckets=new Map();
function isLaneSafeForChange(car,targetLane,carOnFlyover,carMeters){
 if(carOnFlyover)return false;
 const rw=getZoneRoadWidth(carMeters);
 if(rw<23&&!car.isPolice)return false;
 // Never cross center divider
 if(!car.wrongWayMarket&&Math.sign(targetLane)!==Math.sign(car.direction))return false;
 // No lane changes / overtaking near railway crossings, checkpoints, toll plazas, or signals
 if(!car.isPolice){
  if(typeof railwayCrossings!=="undefined"){
   for(let ri=0;ri<railwayCrossings.length;ri++){
    if(Math.abs(carMeters-railwayCrossings[ri].meters)<80)return false;
   }
  }
  for(let ci=0;ci<policeCheckpoints.length;ci++){
   if(Math.abs(carMeters-policeCheckpoints[ci].meters)<55)return false;
  }
  for(let ti=0;ti<tollPlazas.length;ti++){
   if(Math.abs(carMeters-tollPlazas[ti].meters)<55)return false;
  }
  for(let si=0;si<trafficSignals.length;si++){
   if(Math.abs(carMeters-trafficSignals[si].worldMeters)<45)return false;
  }
 }
 // Avoid construction blocked lanes
 for(let ci=0;ci<constructionZones.length;ci++){
  const cz=constructionZones[ci];
  if(carMeters>=cz.startM-50&&carMeters<=cz.endM+25){
   if((cz.blockedSide===1&&targetLane>4.5)||(cz.blockedSide===-1&&targetLane<-4.5))return false;
  }
 }
 // Avoid player vehicle
 if(carOnFlyover===onFlyover&&Math.abs(roadOffset-targetLane)<(car.width*0.5+playerVehicleDims.halfW+1.2)){
  if(Math.abs(car.z-player.position.z)<24)return false;
 }
 // Check nearby traffic in target lane (both directions for safety)
 const carBucket=Math.floor(car.z/50);
 for(let bk=carBucket-1;bk<=carBucket+1;bk++){
  const bucketList=trafficBuckets.get(bk);
  if(!bucketList)continue;
  for(let j=0;j<bucketList.length;j++){
   const other=bucketList[j];
   if(other===car||!other.group.visible)continue;
   const otherOnFlyover=Boolean(other.onFlyover&&getFlyoverDeckY(Math.max(0,-other.z))>0.05);
   if(otherOnFlyover!==carOnFlyover)continue;
   if(Math.abs(other.laneOffset-targetLane)<(car.width+other.width)*0.5+0.9){
    const dz=(car.z-other.z)*(-car.direction);
    if(dz>-18&&dz<34)return false;
   }
  }
 }
 return true;
}

function updateTraffic(dt){
 updateTrafficSignals();
 const travelDir=getPlayerTravelDir();
 const envNow=resolveEnvironmentAt(distance);
 const area=envNow.location||getArea(distance);
 const curDens=area.density||0.85;
 const nextDens=envNow.nextLocation?(envNow.nextLocation.density||curDens):curDens;
 const blendedDens=envNow.inTransition?THREE.MathUtils.lerp(curDens,nextDens,envNow.transitionProgress):curDens;
 const isRushZone=(area.zone==="newmarket"||area.zone==="gec"||area.zone==="bahaddarhat"||area.zone==="chawkbazar");
 const rushBoost=(isRushZone&&(timeOfDay==="evening"||timeOfDay==="day"))?1.18:1.0;
 const densityMult=(trafficDensity==="low"?0.55:trafficDensity==="high"?1.15:0.85)*rushBoost;
 const isHeavyWx=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"||weather==="fog");
 const isLightRain=(weather==="rain");
 const wxSpeedScale=isHeavyWx?0.78:(isLightRain?0.88:1.0);
 const wxGapMult=isHeavyWx?1.28:(isLightRain?1.14:1.0);
 const perfCap=perfState.tier>=2?14:perfState.tier===1?20:CONFIG.TRAFFIC_COUNT;
 const qualityCap=Math.min(perfCap,graphicsQuality==="low"?16:graphicsQuality==="medium"?24:CONFIG.TRAFFIC_COUNT);
 const activeLimit=Math.min(qualityCap,Math.max(6,Math.round(CONFIG.TRAFFIC_COUNT*blendedDens*densityMult)));

 trafficBuckets.clear();
 for(let i=0;i<traffic.length;i++){
  const c=traffic[i];
  if(i>=activeLimit&&!c.isPolice)continue;
  const b=Math.floor(c.z/50);
  let arr=trafficBuckets.get(b);
  if(!arr){arr=[];trafficBuckets.set(b,arr);}
  arr.push(c);
 }
 const playerHalfW=playerVehicleDims.halfW;
 const playerHalfL=playerVehicleDims.halfL;
 const nowMs=performance.now();
 const blinkPhase250=Math.floor(nowMs/250)%2===0;
 const blinkPhase220=Math.floor(nowMs/220)%2===0;
 const playerSpdMs=Math.abs(speed)/3.6;
 updateTraffic._aiTick=((updateTraffic._aiTick||0)+1)%3;

 for(let idx=0;idx<traffic.length;idx++){
  const car=traffic[idx];
  const distToPlayerZ=Math.abs(car.z-player.position.z);
  if(idx>=activeLimit&&!car.isPolice&&distToPlayerZ>160){
   car.group.visible=false;
   continue;
  }
  car.group.visible=true;

  const beh=TRAFFIC_BEHAVIORS[car.type]||TRAFFIC_BEHAVIORS.CAR;
  const runFullAi=(distToPlayerZ<=260)||((idx+updateTraffic._aiTick)%3===0)||car.isPolice;
  let target=car.baseSpeed;
  const carMeters=Math.max(0,-car.z);
  const fZoneCar=getFlyoverZone(carMeters);
  const deckYCar=getFlyoverDeckY(carMeters);

  // Flyover entry/exit discipline (look ahead 55m in travel direction so merge actually triggers!)
  const fZoneAhead=car.useFlyover?getFlyoverZone(carMeters+(car.direction===-1?55:-55)):null;
  const mergingFlyover=Boolean(car.useFlyover&&!car.onFlyover&&fZoneAhead&&!fZoneCar);
  if(car.useFlyover){
   if(mergingFlyover){
    car.targetLaneOffset=car.direction===-1?-1.65:1.65;
   }
   const atStartEntry=(car.direction===-1&&carMeters>=fZoneCar?.startM&&carMeters<=fZoneCar?.startM+45);
   const atEndEntry=(car.direction===1&&carMeters<=fZoneCar?.endM&&carMeters>=fZoneCar?.endM-45);
   if(!car.onFlyover&&fZoneCar&&(atStartEntry||atEndEntry)&&Math.abs(car.laneOffset)<7.2){
    car.onFlyover=true;
    car.isOvertaking=false;
    car.targetLaneOffset=pickPreferredLane(car.type,car.direction,true,carMeters);
    car.homeLaneOffset=car.targetLaneOffset;
   }else if(car.onFlyover&&deckYCar<=0.05){
    car.onFlyover=false;
    car.targetLaneOffset=pickPreferredLane(car.type,car.direction,false,carMeters);
    car.homeLaneOffset=car.targetLaneOffset;
   }
  }
  const carOnFlyover=Boolean(car.onFlyover&&deckYCar>0.05);
  if(carOnFlyover&&(Math.abs(car.targetLaneOffset)>5.1||Math.abs(car.targetLaneOffset)<1.1)){
   car.targetLaneOffset=pickPreferredLane(car.type,car.direction,true,carMeters);
  }else if(!carOnFlyover&&!mergingFlyover&&!car.wrongWayMarket&&Math.abs(car.targetLaneOffset)<2.15&&car.overtakeCooldown<=0){
   car.targetLaneOffset=pickPreferredLane(car.type,car.direction,false,carMeters);
   car.homeLaneOffset=car.targetLaneOffset;
  }

  // Zone-aware & weather-aware speed + road curvature adaptation (Phase 06-A/C/I)
  const envCar=resolveEnvironmentAt(carMeters);
  const isMtnCar=envCar.weights.mountain>0.45;
  target*=wxSpeedScale;
  if(isMtnCar){
   const isHeavy=(car.type==="BUS"||car.type==="CITYBUS"||car.type==="TRUCK"||car.type==="CONTAINER");
   target*=isHeavy?0.80:0.90;
  }
  const curCarAngle=getRoadTangentAngle(car.z);
  const aheadAngle=getRoadTangentAngle(car.z+car.direction*24);
  let angleDiff=Math.abs(aheadAngle-curCarAngle);
  if(angleDiff>Math.PI)angleDiff=Math.PI*2-angleDiff;
  if(angleDiff>0.04){
   const curveSlow=THREE.MathUtils.clamp(1-angleDiff*beh.curvePenalty*2.2,0.52,1.0);
   target*=curveSlow;
  }

  // Checkpoints & Toll Plazas
  for(let ci=0;ci<policeCheckpoints.length;ci++){
   if(Math.abs(carMeters-policeCheckpoints[ci].meters)<45)target=Math.min(target,9.0);
  }
  for(let ti=0;ti<tollPlazas.length;ti++){
   if(Math.abs(carMeters-tollPlazas[ti].meters)<42)target=Math.min(target,5.8);
  }

  // Construction zone lane avoidance
  if(!carOnFlyover&&!car.isPolice&&!car.wrongWayMarket){
   for(let czIdx=0;czIdx<constructionZones.length;czIdx++){
    const cz=constructionZones[czIdx];
    if(carMeters>=cz.startM-55&&carMeters<=cz.endM+10){
     const blocked=(cz.blockedSide===1&&car.targetLaneOffset>4.5)||(cz.blockedSide===-1&&car.targetLaneOffset<-4.5);
     if(blocked){
      const lanes=getTrafficLanes(car.direction,false,carMeters);
      const openLane=lanes.find(l=>(cz.blockedSide===1?l<4.5:l>-4.5))||lanes[0];
      car.targetLaneOffset=openLane;
      target=Math.min(target,8.5);
     }
    }
   }
  }

  // Railway crossing & Traffic signal intelligence
  let nearSignalZone=false;
  if(!carOnFlyover&&!car.isPolice){
   if(railwayActive&&railwayActive.state!=="idle"&&railwayActive.state!=="clearing"){
    const rcM=railwayActive.crossing.meters;
    const rcGap=(car.direction===-1)?(rcM-11-carMeters):(carMeters-(rcM+11));
    if(rcGap>0&&rcGap<52){
     nearSignalZone=true;
     if(rcGap<9.5){
      target=0;
     }else{
      const stopRatio=THREE.MathUtils.clamp((rcGap-9.5)/42.5,0,1);
      target=Math.min(target,car.baseSpeed*stopRatio);
     }
    }
   }
   for(let si=0;si<trafficSignals.length;si++){
    const sig=trafficSignals[si];
    const stopDist=(car.direction===-1)?(sig.worldMeters-17-carMeters):(carMeters-(sig.worldMeters+17));
    if(stopDist>-6&&stopDist<52)nearSignalZone=true;
    const phase=getTrafficSignalPhase(sig.worldMeters);
    if((phase==="red"||phase==="amber")&&stopDist>0&&stopDist<46){
     const safeStopNeeded=(car.speed*car.speed)/Math.max(6,beh.brakeRate*2.4);
     const shouldStopOnAmber=(phase==="red")||(stopDist>7.5&&safeStopNeeded<stopDist*1.15);
     if(shouldStopOnAmber){
      if(stopDist<4.0){
       target=0;
      }else{
       const stopRatio=THREE.MathUtils.clamp((stopDist-4.0)/40.0,0,1);
       target=Math.min(target,Math.max(0,car.baseSpeed*stopRatio));
      }
      if(phase==="red"&&stopDist<12&&Math.abs(car.z-player.position.z)<42&&Math.random()<0.005){
       playVehicleTypeHorn(car.type,car.x,car.worldZPos??car.z);
      }
     }
    }
   }
  }

  // Realistic CNG & TomTom sudden stops near markets/bus stops with hazard flash
  let hazardFlash=false;
  if((car.type==="CNG"||car.type==="TOMTOM"||car.type==="BUS"||car.type==="CITYBUS")&&!carOnFlyover&&(area.style==="market"||area.style==="junction")){
   car.suddenStopCooldown-=dt;
   if(car.suddenStopTimer>0){
    car.suddenStopTimer-=dt;
    car.targetLaneOffset=car.direction===-1?-Math.max(4.5,getZoneRoadWidth(carMeters)*0.5-1.6):Math.max(4.5,getZoneRoadWidth(carMeters)*0.5-1.6);
    target=0;
    hazardFlash=true;
   }else if(car.suddenStopCooldown<=0){
    car.suddenStopTimer=2.0+Math.random()*2.0;
    car.suddenStopCooldown=14+Math.random()*14;
   }
  }

  if((car.type==="BUS"||car.type==="CITYBUS"||car.type==="LEGUNA")&&!carOnFlyover){
   const rwHalfBus=getZoneRoadWidth(carMeters)*0.5;
   for(let bi=0;bi<BUS_STOP_METERS.length;bi++){
    const bsm=BUS_STOP_METERS[bi];
    const distBus=Math.abs(carMeters-bsm);
    if(distBus<38){
     const bState=busStopTimers.get(car)||{wait:0,doneAt:-1};
     if(bState.doneAt!==bsm){
      // Smoothly pull into outer bus-bay lane before stopping (Phase 06-G)
      const bayLane=car.direction*(rwHalfBus-car.width*0.5-1.15);
      car.targetLaneOffset=bayLane;
      car.indicatorRight.visible=blinkPhase250;
      if(distBus<12){
       bState.wait+=dt;
       if(bState.wait<3.5){
        target=0;
        if(!car.isPolice&&Math.abs(car.z-player.position.z)<32&&nowMs-lastHelperCallTime>9500){
         lastHelperCallTime=nowMs;
         playBusAirHorn(car.x,car.worldZPos??car.z);
         const helperLines=[
          '🚌 হেল্পার: "ও ভাই, জিইসি! ২ নং গেট! বহদ্দারহাট! ডাইনে চাপেন!"',
          '🚌 হেল্পার: "আস্তে চালান ভাই, সামনে জ্যাম আছে!"',
          '🚌 হেল্পার: "নিউ মার্কেট! টাইগারপাস! উঠেন উঠেন, গাড়ি ছাড়ের!"'
         ];
         showToast(helperLines[Math.floor(Math.random()*helperLines.length)]);
        }
       }else{
        bState.doneAt=bsm;bState.wait=0;
        car.targetLaneOffset=car.homeLaneOffset;
       }
       busStopTimers.set(car,bState);
      }
     }else if(car.targetLaneOffset!==car.homeLaneOffset&&!car.isOvertaking){
      car.targetLaneOffset=car.homeLaneOffset;
     }
    }
   }
  }

  // Lightweight IDM-style Car Following & Queue Stability
  let leadVehicle=null;
  let leadAheadDist=Infinity;
  const carBucket=Math.floor(car.z/50);
  for(let bk=carBucket-1;bk<=carBucket+1;bk++){
   const bucketList=trafficBuckets.get(bk);
   if(!bucketList)continue;
   for(let j=0;j<bucketList.length;j++){
    const other=bucketList[j];
    if(other===car||!other.group.visible)continue;
    const otherOnFlyover=Boolean(other.onFlyover&&getFlyoverDeckY(Math.max(0,-other.z))>0.05);
    if(otherOnFlyover!==carOnFlyover)continue;

    const latSep=Math.abs(other.laneOffset-car.laneOffset);
    const combHalfW=(car.width+other.width)*0.5+0.45;
    if(other.direction===car.direction&&latSep<combHalfW){
     const bumperGap=(car.z-other.z)*(-car.direction)-(car.length+other.length)*0.5;
     if(bumperGap>0&&bumperGap<leadAheadDist){
      leadAheadDist=bumperGap;
      leadVehicle=other;
     }
    }else if(other.direction!==car.direction&&latSep<combHalfW&&car.wrongWayMarket){
     // Wrong-way rickshaw/bike cautiously yields/slows for oncoming lane traffic
     const headGap=(car.z-other.z)*(-car.direction)-(car.length+other.length)*0.5;
     if(headGap>0&&headGap<16){
      target=Math.min(target,1.5);
     }
    }
   }
  }

  if(leadVehicle){
   // Realistic Dhaka/Chattogram Lane-Filtering for CNG & Bikes behind slow buses/trucks
   if((car.type==="BIKE"||car.type==="CNG")&&!carOnFlyover&&leadAheadDist<11&&leadVehicle.speed<4.5&&!nearSignalZone){
    const filterShift=(car.laneOffset<0?1:-1)*1.35;
    const rawCand=car.homeLaneOffset+filterShift;
    const minInner=2.35;
    const candidateLane=car.homeLaneOffset<0?THREE.MathUtils.clamp(rawCand,-11.5,-minInner):THREE.MathUtils.clamp(rawCand,minInner,11.5);
    if(Math.sign(candidateLane)===Math.sign(car.homeLaneOffset)&&isLaneSafeForChange(car,candidateLane,false,carMeters)){
     car.targetLaneOffset=candidateLane;
    }
   }
   const desiredGap=(beh.minGap+car.speed*beh.headway)*wxGapMult;
   if(leadAheadDist<desiredGap*1.75){
    if(leadAheadDist<=1.8){
     target=0;
    }else{
     const followRatio=THREE.MathUtils.clamp((leadAheadDist-1.8)/Math.max(1.2,desiredGap-1.8),0,1);
     const matchSpeed=leadVehicle.speed*followRatio+Math.max(0,followRatio-0.65)*(car.baseSpeed-leadVehicle.speed)*0.6;
     target=Math.min(target,Math.max(0,matchSpeed));
    }
    if(leadAheadDist<0.9){
     car.speed=0;
     car.z=leadVehicle.z+car.direction*((car.length+leadVehicle.length)*0.5+0.95);
    }
   }
  }

  // Yield / slow down if VIP convoy is ahead in same lane
  if(typeof activeVipConvoy!=="undefined"&&activeVipConvoy&&!carOnFlyover&&car.direction===-1){
   const vipLeadM=activeVipConvoy.meters;
   const vipRearM=activeVipConvoy.meters-9.5;
   if(Math.abs(car.laneOffset-activeVipConvoy.lat)<(car.width*0.5+1.4)){
    const vGap=(carMeters<vipRearM)?(vipRearM-carMeters):(vipLeadM-carMeters);
    if(vGap>0&&vGap<28){
     target=Math.min(target,Math.max(0,activeVipConvoy.speedMs*(vGap/28)));
    }
   }
  }

  // Player-Aware Traffic Reactions (braking, queue matching, no rear-ending)
  const pDz=player.position.z-(car.worldZPos??car.z);
  const pDx=player.position.x-car.x;
  const longGap=(pDx*Math.sin(curCarAngle)+pDz*Math.cos(curCarAngle))*car.direction-(car.length*0.5+playerHalfL);
  const activeLoopAI=(typeof ULTRA_ENGINE!=="undefined")?ULTRA_ENGINE.activeLoopRamp:null;
  const playerDescendingLoop=Boolean(activeLoopAI&&ULTRA_ENGINE.loopDeckY<2.4);
  const playerOnExpOrLoop=onExpresswayViaduct||(Boolean(activeLoopAI)&&!playerDescendingLoop);
  if(!playerOnExpOrLoop&&(carOnFlyover===onFlyover||(playerDescendingLoop&&!carOnFlyover))&&!activeBranch&&longGap>0&&longGap<32&&Math.abs(roadOffset-car.laneOffset)<(car.width*0.5+playerHalfW+0.65)){
   const pDesired=beh.minGap+car.speed*beh.headway;
   if(longGap<pDesired*1.5){
    if(longGap<=2.2){
     target=0;
    }else{
     const pRatio=THREE.MathUtils.clamp((longGap-2.2)/Math.max(1.2,pDesired-2.2),0,1);
     const pTravelSame=(car.direction===travelDir);
     const pEffectiveSpd=pTravelSame?playerSpdMs:0;
     target=Math.min(target,pEffectiveSpd*pRatio);
     if(longGap<10.5&&car.speed>6.5&&(!car._lastWarnHorn||nowMs-car._lastWarnHorn>5500)){
      car._lastWarnHorn=nowMs;
      if(Math.abs(car.z-player.position.z)<48)playVehicleTypeHorn(car.type,car.x,car.worldZPos??car.z);
     }
    }
   }
  }

  // Bangladeshi Bike & Rickshaw Lane-Splitting in Traffic Jams
  if((car.type==="BIKE"||car.type==="RICKSHAW")&&!carOnFlyover&&!nearSignalZone&&leadVehicle&&leadAheadDist<11.5&&leadVehicle.speed<5.5&&car.overtakeCooldown<=0){
   const splitDir=(leadVehicle.laneOffset>=car.laneOffset)?-1:1;
   const rwLim=getZoneRoadWidth(carMeters)*0.44;
   const rawSplit=car.laneOffset+splitDir*1.15;
   const splitOffset=car.direction===-1?THREE.MathUtils.clamp(rawSplit,-rwLim,-2.35):THREE.MathUtils.clamp(rawSplit,2.35,rwLim);
   car.targetLaneOffset=splitOffset;
   car.overtakeCooldown=3.2+Math.random()*2.0;
   target=Math.max(target,Math.min(car.baseSpeed,9.5));
  }

  // Controlled Overtaking & Smooth Return-to-Lane AI
  if(car.overtakeCooldown>0)car.overtakeCooldown-=dt;
  if(car.isOvertaking){
   car.overtakeTimer-=dt;
   // Abort unsafe overtaking if target lane became occupied mid-change
   if(Math.abs(car.laneOffset-car.targetLaneOffset)>0.6&&!isLaneSafeForChange(car,car.targetLaneOffset,carOnFlyover,carMeters)){
    car.targetLaneOffset=car.homeLaneOffset;
    car.isOvertaking=false;
    car.overtakeCooldown=8+Math.random()*5;
   }else if(car.overtakeTimer<=0){
    if(isLaneSafeForChange(car,car.homeLaneOffset,carOnFlyover,carMeters)){
     car.targetLaneOffset=car.homeLaneOffset;
     car.isOvertaking=false;
     car.overtakeCooldown=10+Math.random()*6;
    }else{
     car.overtakeTimer=2.5;
    }
   }
  }else if(
   beh.canOvertake&&
   !isMtnCar&&
   !carOnFlyover&&
   !car.wrongWayMarket&&
   !nearSignalZone&&
   car.suddenStopTimer<=0&&
   car.overtakeCooldown<=0&&
   angleDiff<0.075&&
   !isIntersectionAt(carMeters)&&
   leadVehicle&&
   leadVehicle.speed<car.baseSpeed*0.84&&
   leadAheadDist<28
  ){
   const lanes=getTrafficLanes(car.direction,false,carMeters);
   const altLane=lanes.find(l=>Math.abs(l-car.laneOffset)>1.5);
   if(altLane!==undefined&&isLaneSafeForChange(car,altLane,carOnFlyover,carMeters)){
    car.homeLaneOffset=car.laneOffset;
    car.targetLaneOffset=altLane;
    car.isOvertaking=true;
    car.overtakeTimer=6.5+Math.random()*3.0;
   }else{
    car.overtakeCooldown=3.5+Math.random()*2.5;
   }
  }

  const isSwitching=Math.abs(car.laneOffset-car.targetLaneOffset)>0.15;
  if(hazardFlash){
   car.indicatorLeft.visible=blinkPhase220;
   car.indicatorRight.visible=blinkPhase220;
  }else if(isSwitching){
   if(car.targetLaneOffset>car.laneOffset){
    car.indicatorRight.visible=blinkPhase250;
    car.indicatorLeft.visible=false;
   }else{
    car.indicatorLeft.visible=blinkPhase250;
    car.indicatorRight.visible=false;
   }
  }else{
   car.indicatorLeft.visible=false;
   car.indicatorRight.visible=false;
  }

  // Stuck-vehicle recovery when blocked outside red signals/railways/checkpoints
  const blockedByRedOrRail=nearSignalZone&&trafficSignals.some(s=>Math.abs(s.worldMeters-carMeters)<55&&getTrafficSignalPhase(s.worldMeters)!=="green");
  if(runFullAi&&!blockedByRedOrRail&&!car.isPolice&&!carOnFlyover&&car.suddenStopTimer<=0){
   if(car.speed<1.2&&leadVehicle&&leadVehicle.speed<1.2&&leadAheadDist<10){
    car.stuckTimer=(car.stuckTimer||0)+dt;
    if(car.stuckTimer>4.5){
     const lanes=getTrafficLanes(car.direction,false,carMeters);
     const altLane=lanes.find(l=>Math.abs(l-car.laneOffset)>1.5&&isLaneSafeForChange(car,l,false,carMeters));
     if(altLane!==undefined){
      car.targetLaneOffset=altLane;
      car.isOvertaking=true;
      car.overtakeTimer=4.5;
     }
     car.stuckTimer=0;
    }
   }else{
    car.stuckTimer=0;
   }
  }
  car._cachedTarget=target;

  const rate=(target<car.speed)?beh.brakeRate:beh.accelRate;
  car.speed=THREE.MathUtils.lerp(car.speed,target,Math.min(1,dt*rate));
  if(car.speed<0.05&&target===0)car.speed=0;

  car.z+=car.speed*dt*car.direction*Math.cos(curCarAngle);
  const prevLane=car.laneOffset;
  car.laneOffset=THREE.MathUtils.lerp(car.laneOffset,car.targetLaneOffset,Math.min(1,dt*beh.laneRate));
  const rwHalf=getZoneRoadWidth(Math.max(0,-car.z))*0.5;
  const outerBound=rwHalf-car.width*0.5-0.45;
  if(carOnFlyover){
   const fSign=car.direction===-1?-1:1;
   car.laneOffset=fSign>0?THREE.MathUtils.clamp(car.laneOffset,1.3,4.1):THREE.MathUtils.clamp(car.laneOffset,-4.1,-1.3);
  }else if(!car.wrongWayMarket){
   const dSign=car.direction===-1?-1:1;
   const innerBound=1.45+car.width*0.5;
   car.laneOffset=dSign>0?THREE.MathUtils.clamp(car.laneOffset,innerBound,outerBound):THREE.MathUtils.clamp(car.laneOffset,-outerBound,-innerBound);
  }else{
   car.laneOffset=THREE.MathUtils.clamp(car.laneOffset,-outerBound,-1.5);
  }
  const rawLaneVel=(car.laneOffset-prevLane)/Math.max(0.016,dt);
  car.laneVel=THREE.MathUtils.lerp(car.laneVel||0,THREE.MathUtils.clamp(rawLaneVel,-4.5,4.5),Math.min(1,dt*7.5));

  const carZWorld=car.worldZPos??car.z;
  const passedDelta=(player.position.z-carZWorld)*travelDir;
  if(!car.passedByPlayer&&!playerOnExpOrLoop&&carOnFlyover===onFlyover&&passedDelta>3&&passedDelta<25){
   car.passedByPlayer=true;
   const lateralGap=Math.abs(roadOffset-car.laneOffset);
   if(speed>75&&lateralGap<6.5){
    playPassingWhoosh(Math.abs(speed)+(car.direction===1?car.speed*3.6:0));
   }
   if(speed>90&&lateralGap>1.2&&lateralGap<5.5&&nowMs-lastOvertakeRewardTime>1800){
    lastOvertakeRewardTime=nowMs;
    const bonus=driveMode==="drift"?85:50;
    coins+=bonus;
    updateStats();
    showToast(`CLEAN OVERTAKE +${bonus} BDT`);
   }
  }

  const aheadZ=(car.z-player.position.z)*travelDir;
  const forceStuckRelocate=(car.stuckTimer>12.0&&Math.abs(car.z-player.position.z)>65);
  if(!car.isPolice&&(aheadZ<-110||aheadZ>1650||forceStuckRelocate)){
   let newZ=player.position.z+travelDir*(580+Math.random()*980);
   if(travelDir===1&&newZ>-25){
    const backSpan=Math.abs(player.position.z)-25;
    newZ=backSpan>80?(player.position.z+Math.min(backSpan,90+Math.random()*Math.max(40,backSpan-90))):(-28-Math.random()*280);
   }
   if(newZ<=-25){
    const newM=Math.max(0,-newZ);
    const spawnOnFly=Boolean(car.useFlyover&&getFlyoverDeckY(newM)>0.5);
    // Re-pick vehicle type if crossing into incompatible highway/mountain zones (Phase 06-B/C)
    const _newZoneEnv=(typeof getZoneEnvironment==="function")?getZoneEnvironment(newM):null;
    const _newWeights=_newZoneEnv&&_newZoneEnv.trafficWeights;
    const needsZoneSwap=(_newWeights?!(_newWeights[car.type]>0):(newM>54000&&(car.type==="RICKSHAW"||car.type==="TOMTOM")));
    if(needsZoneSwap&&typeof pickZoneTrafficType==="function"){
     const nextType=pickZoneTrafficType(newM);
     const nextLane=pickPreferredLane(nextType,car.direction,spawnOnFly,newM);
     if(isSpawnClear(nextLane,newZ,26)){
      if(car.group)disposeGroup(car.group);
      const replacement=createTrafficVehicle(nextType,nextLane,newZ,car.direction,car.useFlyover);
      traffic[idx]=replacement;
      continue;
     }
    }else{
     const newLane=car.wrongWayMarket?-10.6:pickPreferredLane(car.type,car.direction,spawnOnFly,newM);
     if(isSpawnClear(newLane,newZ,26)){
      car.z=newZ;
      car.onFlyover=spawnOnFly;
      car.isOvertaking=false;
      car.overtakeCooldown=3+Math.random()*5;
      car.laneOffset=newLane;
      car.targetLaneOffset=newLane;
      car.homeLaneOffset=newLane;
      car.speed=car.baseSpeed;
      car.suddenStopTimer=0;
      car.stuckTimer=0;
      car.passedByPlayer=false;
     }
    }
   }
  }

  const carRoadX=getRoadCenterX(car.z);
  const carRoadAngle=getRoadTangentAngle(car.z);
  const newCarMeters=Math.max(0,-car.z);
  const newOnFlyover=Boolean(car.onFlyover&&getFlyoverDeckY(newCarMeters)>0.05);
  const baseRoadY=getBaseRoadY(newCarMeters);
  car.x=carRoadX+car.laneOffset*Math.cos(carRoadAngle);
  car.worldZPos=car.z-car.laneOffset*Math.sin(carRoadAngle);
  const carSurfY=(!newOnFlyover&&typeof getRoadSurfaceDeltaY==="function")?getRoadSurfaceDeltaY(newCarMeters,car.laneOffset):0;
  car.y=baseRoadY+(newOnFlyover?getFlyoverDeckY(newCarMeters):0)+carSurfY;

  if(!car.isPolice&&!car.wrongWayMarket&&Math.sign(car.laneOffset)!==Math.sign(car.direction)){
   const fixedLane=pickPreferredLane(car.type,car.direction,newOnFlyover,newCarMeters);
   car.laneOffset=fixedLane;
   car.targetLaneOffset=fixedLane;
   car.homeLaneOffset=fixedLane;
   car.x=carRoadX+car.laneOffset*Math.cos(carRoadAngle);
   car.worldZPos=car.z-car.laneOffset*Math.sin(carRoadAngle);
  }
  if(car.detailGroup){
   car.detailGroup.visible=(distToPlayerZ<115);
  }
  car.group.position.set(car.x,car.y,car.worldZPos);
  car.group.rotation.order="YXZ";
  const laneYaw=(Math.abs(car.laneVel||0)<0.08)?0:THREE.MathUtils.clamp(Math.atan2(-(car.laneVel||0),Math.max(6,car.speed))*car.direction,-0.16,0.16);
  car.group.rotation.y=(car.direction===-1?0:Math.PI)+carRoadAngle+laneYaw;
  const pitch=newOnFlyover?getFlyoverSlope(newCarMeters):getBaseRoadSlope(newCarMeters);
  const dynDive=THREE.MathUtils.clamp((target-car.speed)*0.0045,-0.032,0.020);
  car.group.rotation.x=pitch*(car.direction===-1?1:-1)+dynDive;
  car.group.rotation.z=THREE.MathUtils.clamp((car.laneVel||0)*0.014*car.direction,-0.045,0.045);

  if(car.wheels){
   for(const tw of car.wheels)tw.rotation.x-=car.speed*dt*1.6;
  }
  if(car.brakeLamps){
   const isBrakingTraf=(car.speed<car.baseSpeed*0.65||car.suddenStopTimer>0||target<2.5);
   for(const bl of car.brakeLamps)bl.material=isBrakingTraf?M.red:M.darkRed;
  }
  if(car.headCones){
   const showBeam=(timeOfDay==="night"||timeOfDay==="evening"||weather==="fog"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"||isInKarnaphuliTunnel(newCarMeters));
   for(const hc of car.headCones)hc.visible=showBeam;
  }

  if(car.type==="RICKSHAW"&&!onFlyover&&!playerOnExpOrLoop&&Math.hypot(player.position.x-car.x,player.position.z-(car.worldZPos??car.z))<14&&performance.now()-lastRickshawBellTime>6500){
   lastRickshawBellTime=performance.now();
   playRickshawBell(car.x,car.worldZPos??car.z);
  }

  const sameLevel=!activeBranch&&((newOnFlyover===onFlyover)||Math.abs(playerY-car.y)<1.4);
  if(sameLevel&&Math.abs(playerY-car.y)<1.45){
   const dx=player.position.x-car.x;
   const dz=player.position.z-(car.worldZPos??car.z);
   const cosA=Math.cos(carRoadAngle);
   const sinA=Math.sin(carRoadAngle);
   const localX=dx*cosA-dz*sinA;
   const localZ=dx*sinA+dz*cosA;
   // Visual/mirror clearance margin so slight-gap overtaking never triggers phantom collisions
   const minX=Math.max(0.55,car.width/2+playerHalfW-0.22);
   const minZ=Math.max(0.90,car.length/2+playerHalfL-0.28);

   if(Math.abs(localX)<minX&&Math.abs(localZ)<minZ){
    const overlapX=minX-Math.abs(localX);
    const overlapZ=minZ-Math.abs(localZ);
    const isLightSideBrush=(overlapX<overlapZ&&overlapX<0.14);
    if(overlapX<overlapZ){
     const pushSign=localX>=0?1:-1;
     const pushLat=Math.min(overlapX+(isLightSideBrush?0.02:0.08),2.2);
     worldX+=cosA*pushSign*pushLat;
     worldZ-=sinA*pushSign*pushLat;
     roadOffset+=pushSign*pushLat;
     lateralVel=THREE.MathUtils.clamp(lateralVel+pushSign*(isLightSideBrush?1.2:3.2),-6.0,6.0);
     velocityX=lateralVel;
     player.position.x=worldX;
     player.position.z=worldZ;
    }else{
     const pushSign=localZ>=0?1:-1;
     const pushLong=Math.min(overlapZ+0.10,2.5);
     worldX+=sinA*pushSign*pushLong;
     worldZ+=cosA*pushSign*pushLong;
     if(!activeBranch&&typeof projectToHighway==="function"){
      const proj=projectToHighway(worldX,worldZ,distance);
      distance=Math.max(0,proj.m);
      roadOffset=proj.roadOffset;
     }else{
      if(worldZ>12)worldZ=12;
      distance=Math.max(0,-worldZ);
     }
     player.position.x=worldX;
     player.position.z=worldZ;
    }

    const relSpeed=Math.abs(speed-car.speed*3.6*(-car.direction));
    if(!isLightSideBrush&&relSpeed>15&&performance.now()-lastCollision>750){
     handleCollision(relSpeed,car.x,car.z);
    }
   }
  }

  // Ambulance Doppler Siren & Yield Bonus
  if(car.type==="AMBULANCE"&&!playerOnExpOrLoop&&carOnFlyover===onFlyover){
   const distToAmb=Math.hypot(player.position.x-car.x,player.position.z-(car.worldZPos??car.z));
   if(distToAmb<55){
    updateAmbulanceDoppler(distToAmb,car.z<player.position.z?-1:1,car.speed);
    if(!car.yieldAwarded&&Math.abs(roadOffset-car.laneOffset)>3.2&&distToAmb<18){
     car.yieldAwarded=true;
     coins+=100;
     updateStats();
     showToast("🚑 AMBULANCE YIELD BONUS +100 BDT");
    }
   }
  }
 }
 updateCrossTraffic(dt);
}

/* =========================================================
   TRAFFIC POLICE CHECKPOINTS, TOLL PLAZAS & RADAR LOGIC
   ========================================================= */

function updateHighwayEvents(dt){
 const banner=$("eventBanner");
 let activeBanner=null;

 
 for(const cp of policeCheckpoints){
  if(triggeredCheckpoints.has(cp.id)&&Math.abs(distance-cp.meters)>500)triggeredCheckpoints.delete(cp.id);
 }
 for(const tp of tollPlazas){
  if(triggeredTolls.has(tp.id)&&Math.abs(distance-tp.meters)>500)triggeredTolls.delete(tp.id);
 }
 for(const st of speedTraps){
  if(triggeredSpeedTraps.has(st.id)&&Math.abs(distance-st.meters)>500)triggeredSpeedTraps.delete(st.id);
 }
 for(const sigM of triggeredRedLights){
  if(Math.abs(distance-sigM)>500)triggeredRedLights.delete(sigM);
 }

 const onExpOrLoopEvt=onExpresswayViaduct||(typeof ULTRA_ENGINE!=="undefined"&&Boolean(ULTRA_ENGINE.activeLoopRamp));
 const headingBack=Math.cos(carHeading-getRoadTangentAngle(worldZ))<-0.2;
 for(const cp of policeCheckpoints){
  const distToCp=headingBack?(distance-cp.meters):(cp.meters-distance);
  if(distToCp>0&&distToCp<190&&!onFlyover&&!onExpOrLoopEvt){
   activeBanner={
    text:`🚓 সামনে পুলিশ তল্লাশি (${Math.round(distToCp)}M) • গতি ${cp.limitKmh} KM/H রাখুন`,
    cls:""
   };
  }
  if(Math.abs(distance-cp.meters)<14&&!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&!activeBranch&&!triggeredCheckpoints.has(cp.id)){
   triggeredCheckpoints.add(cp.id);
   const spd=Math.abs(speed);
   if(spd>cp.limitKmh+8){
    const fine=350;
    coins=Math.max(0,coins-fine);
    totalFines++;
    policeHeat=Math.min(100,policeHeat+30);
    missionState.fines++;
    playPoliceChirp();
    flashPoliceOverlay();
    showToast(`🚓 চেকপোস্ট অমান্য (${Math.round(spd)} KM/H)! জরিমানা -${fine} BDT`);
   }else{
    coins+=120;
    showToast(`🚓 পুলিশ চেকপোস্ট সফলভাবে অতিক্রম +120 BDT`);
   }
   updateStats();
  }
 }

 for(const tp of tollPlazas){
  const distToTp=headingBack?(distance-tp.meters):(tp.meters-distance);
  if(distToTp>0&&distToTp<210&&!onFlyover&&!onExpOrLoopEvt){
   activeBanner={
    text:`🚧 সামনে টোল বুথ (${Math.round(distToTp)}M) • টোল ফি: ${tp.fee} BDT`,
    cls:"toll"
   };
  }
  if(Math.abs(distance-tp.meters)<12&&!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&!activeBranch&&!triggeredTolls.has(tp.id)){
   triggeredTolls.add(tp.id);
   const spd=Math.abs(speed);
   if(spd>65){
    const penalty=tp.fee+300;
    coins=Math.max(0,coins-penalty);
    totalFines++;
    policeHeat=Math.min(100,policeHeat+35);
    missionState.fines++;
    playPoliceChirp();
    flashPoliceOverlay();
    showToast(`🚧 টোল গেট ব্যারিয়ার ভেঙেছেন! জরিমানা -${penalty} BDT`);
   }else{
    const tierToll=typeof getCurrentCareerTier==="function"?getCurrentCareerTier():{tollDiscount:0};
    const effTollFee=Math.max(10,Math.round(tp.fee*(1-(tierToll.tollDiscount||0))));
    coins=Math.max(0,coins-effTollFee);
    totalTollsPaid+=effTollFee;
    playTickSound(true);
    showToast(`🚧 টোল পরিশোধিত (-${effTollFee} BDT) • ধন্যবাদ, আবার আসবেন`);
   }
   updateStats();
  }
 }

 for(const bar of dynamicTollBars){
  const d=Math.abs(distance-bar.meters);
  let npcNear=false;
  for(let ti=0;ti<traffic.length;ti++){
   const tc=traffic[ti];
   if(!tc||!tc.group||!tc.group.visible||tc.onFlyover)continue;
   if(Math.abs(Math.max(0,-tc.z)-bar.meters)<16){npcNear=true;break;}
  }
  const keepOpen=(d<14&&!onFlyover&&!onExpOrLoopEvt)||(d<36&&Math.abs(speed)<75&&!onFlyover&&!onExpOrLoopEvt)||npcNear;
  const targetRot=keepOpen?Math.PI*0.44:0;
  bar.pivot.rotation.z=THREE.MathUtils.lerp(bar.pivot.rotation.z,targetRot,Math.min(1,dt*6));
 }

 for(const st of speedTraps){
  const distToSt=st.meters-distance;
  if(distToSt>0&&distToSt<160&&!activeBanner){
   activeBanner={
    text:`📷 রাডার জোন (${Math.round(distToSt)}M) • গতি সীমা ${st.limitKmh} KM/H`,
    cls:""
   };
  }
  const onLoopTrap=(typeof ULTRA_ENGINE!=="undefined"&&Boolean(ULTRA_ENGINE.activeLoopRamp));
  if(Math.abs(distance-st.meters)<10&&!onFlyover&&!onExpresswayViaduct&&!onLoopTrap&&!activeBranch&&!triggeredSpeedTraps.has(st.id)){
   triggeredSpeedTraps.add(st.id);
   const spd=Math.abs(speed);
   if(spd>st.limitKmh+5){
    coins=Math.max(0,coins-st.fine);
    totalFines++;
    policeHeat=Math.min(100,policeHeat+25);
    missionState.fines++;
    playPoliceChirp();
    flashSpeedCameraOverlay();
    showToast(`📷 ওভারস্পিড রাডার ফ্ল্যাশ! ${Math.round(spd)} KM/H (-${st.fine} BDT)`);
    updateStats();
   }
  }
 }

 for(const cz of constructionZones){
  if(distance>=cz.startM-90&&distance<=cz.endM&&!onFlyover&&!onExpOrLoopEvt&&!activeBranch){
   if(!activeBanner){
    activeBanner={
     text:`⚠️ ${cz.name} • ${cz.blockedSide===1?"বাম":"ডান"} লেন ব্যবহার করুন`,
     cls:"toll"
    };
   }
   if(distance>=cz.startM&&distance<=cz.endM){
    const inBlockedLane=(cz.blockedSide===1&&roadOffset>5.4)||(cz.blockedSide===-1&&roadOffset<-5.4);
    if(inBlockedLane&&Math.abs(speed)>18&&performance.now()-lastCollision>900){
     roadOffset-=cz.blockedSide*2.2;
     handleCollision(32,player.position.x,player.position.z);
     showToast("⚠️ সংস্কার কাজের ব্যারিয়ারে ধাক্কা লেগেছে!");
    }
   }
  }
 }

 if(!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&!activeBranch){
  for(const sig of trafficSignals){
   const phase=getTrafficSignalPhase(sig.worldMeters);
   if(phase==="red"&&Math.abs(distance-sig.worldMeters)<6&&Math.abs(speed)>28&&!triggeredRedLights.has(sig.worldMeters)){
    triggeredRedLights.add(sig.worldMeters);
    const fine=250;
    coins=Math.max(0,coins-fine);
    totalFines++;
    policeHeat=Math.min(100,policeHeat+20);
    missionState.fines++;
    playPoliceChirp();
    flashPoliceOverlay();
    showToast(`🚦 লাল সিগন্যাল অমান্য! জরিমানা -${fine} BDT`);
    updateStats();
   }
  }
 }

 for(const ls of landslideZones){
  const dLs=ls.meters-distance;
  if(dLs>0&&dLs<180&&!activeBanner){
   activeBanner={text:`⚠️ ${ls.name} (${Math.round(dLs)}M)`,cls:"toll"};
  }
  if(Math.abs(distance-ls.meters)<6&&!activeBranch&&!onFlyover&&!onExpOrLoopEvt){
   if(Math.sign(roadOffset)===ls.side&&Math.abs(roadOffset)>4.4&&Math.abs(speed)>12&&performance.now()-lastCollision>850){
    handleCollision(Math.abs(speed)*0.6+18,player.position.x,player.position.z);
    showToast("🪨 পাহাড়ি পাথরে ধাক্কা লেগেছে!");
   }
  }
 }



 if(!activeBanner&&!onFlyover&&!onExpOrLoopEvt&&!activeBranch){
  for(let pi=0;pi<petrolStations.length;pi++){
   const ps=petrolStations[pi];
   const dPs=ps.meters-distance;
   if(Math.abs(dPs)<28&&fuel<98){
    activeBanner={text:`⛽ ${ps.name} • থেমে [FUEL] বাটনে ট্যাপ করুন`,cls:"toll"};
    break;
   }else if(dPs>0&&dPs<160&&fuel<75){
    activeBanner={text:`⛽ সামনে ${ps.name} (${Math.round(dPs)}M)`,cls:""};
    break;
   }
  }
 }
 if(!activeBanner&&!onFlyover&&!onExpOrLoopEvt&&!activeBranch&&typeof highwayRestAreas!=="undefined"){
  for(let ri=0;ri<highwayRestAreas.length;ri++){
   const ra=highwayRestAreas[ri];
   const dRa=ra.meters-distance;
   if(Math.abs(dRa)<22){
    activeBanner={text:`🍽️ ${ra.name} • থেমে বিশ্রাম ও কুলিং নিন`,cls:"toll"};
    break;
   }else if(dRa>0&&dRa<140){
    activeBanner={text:`🍽️ সামনে বিশ্রামাগার: ${ra.name} (${Math.round(dRa)}M)`,cls:""};
    break;
   }
  }
 }

 if(!(railwayActive&&railwayActive.state!=="idle"&&railwayActive.state!=="clearing")){
  const nextBannerKey=activeBanner?`${activeBanner.text}|${activeBanner.cls}`:"";
  if(updateHighwayEvents._lastBannerKey!==nextBannerKey){
   updateHighwayEvents._lastBannerKey=nextBannerKey;
   if(activeBanner){
    banner.style.display="block";
    banner.textContent=activeBanner.text;
    banner.className=activeBanner.cls;
   }else{
    banner.style.display="none";
   }
  }
 }

 updatePassengerSystem();
 if(typeof checkZoneDiscoveryAndRest==="function")checkZoneDiscoveryAndRest(dt);
 updateBusBayBoarding();
 updateAutoWeatherCycle(dt);
 updateAutoEnvironment(dt);
}

function flashPoliceOverlay(){
 const el=$("policeFlash");
 el.style.opacity="0.9";
 setTimeout(()=>{el.style.opacity="0";},180);
}
function flashSpeedCameraOverlay(){
 const el=$("impactFlash");
 const prevBg=el.style.background;
 el.style.background="rgba(255,255,255,0.88)";
 el.style.opacity="1";
 setTimeout(()=>{
  el.style.opacity="0";
  setTimeout(()=>{el.style.background=prevBg;},150);
 },110);
}

/* =========================================================
   HORN REACTION
   ========================================================= */

function triggerHornReaction(){
 startHorn();
 $("hornBtn").classList.add("active");
 setTimeout(()=>{
  $("hornBtn").classList.remove("active");
  stopHorn();
 },500);

 showToast("HORN ACTIVATED • TRAFFIC CLEARING");
 const travelDir=getPlayerTravelDir();

 for(let i=0;i<traffic.length;i++){
  const car=traffic[i];
  if(!car.group.visible)continue;
  const distZ=(car.z-player.position.z)*travelDir;
  const carM=Math.max(0,-car.z);
  const carOnFlyover=Boolean(car.onFlyover&&getFlyoverDeckY(carM)>0.05);
  if(carOnFlyover===onFlyover&&distZ>0&&distZ<42&&Math.abs(car.laneOffset-roadOffset)<3.5){
   const beh=TRAFFIC_BEHAVIORS[car.type]||TRAFFIC_BEHAVIORS.CAR;
   if(car.direction===travelDir){
    car.speed=Math.min(beh.maxSpd,Math.max(car.speed,car.baseSpeed*1.12));
   }
   if(!carOnFlyover&&!car.wrongWayMarket){
    const lanes=getTrafficLanes(car.direction,false,carM);
    const freeLane=lanes.find(l=>Math.abs(l-car.targetLaneOffset)>1.5);
    if(freeLane!==undefined&&isLaneSafeForChange(car,freeLane,carOnFlyover,carM)){
     car.targetLaneOffset=freeLane;
     car.overtakeCooldown=6;
    }else if(car.type==="RICKSHAW"||car.type==="CNG"||car.type==="LEGUNA"||car.type==="CYCLE"||car.type==="BUS"||car.type==="CITYBUS"||car.type==="TOMTOM"){
     const shoulderPush=car.direction===-1?-0.85:0.85;
     car.targetLaneOffset=THREE.MathUtils.clamp(car.homeLaneOffset+shoulderPush,-11.5,11.5);
     car.overtakeCooldown=4;
    }
   }
  }
 }
}

/* =========================================================
   PARTICLES & IMPACTS
   ========================================================= */

const particlePool=[];
const smokeSpritePool=[];
const MAX_POOLED_PARTICLES=120;
let _softSmokeTex=null;

function getSoftSmokeTexture(){
 if(_softSmokeTex)return _softSmokeTex;
 const c=document.createElement("canvas");
 c.width=64;c.height=64;
 const ctx=c.getContext("2d");
 const g=ctx.createRadialGradient(32,32,2,32,32,30);
 g.addColorStop(0,"rgba(255,255,255,0.95)");
 g.addColorStop(0.38,"rgba(245,248,252,0.62)");
 g.addColorStop(0.72,"rgba(220,228,238,0.22)");
 g.addColorStop(1,"rgba(200,210,220,0)");
 ctx.fillStyle=g;
 ctx.fillRect(0,0,64,64);
 _softSmokeTex=new THREE.CanvasTexture(c);
 return _softSmokeTex;
}

function acquireSmokeSprite(colorHex=0xeef2f6,opacity=0.55){
 let sp=smokeSpritePool.pop();
 if(!sp){
  const mat=new THREE.SpriteMaterial({
   map:getSoftSmokeTexture(),
   color:colorHex,
   transparent:true,
   opacity:opacity,
   depthWrite:false
  });
  sp=new THREE.Sprite(mat);
 }else{
  sp.material.color.setHex(colorHex);
  sp.material.opacity=opacity;
 }
 sp.visible=true;
 if(!sp.parent)scene.add(sp);
 return sp;
}

const particleChunkGeo=new THREE.DodecahedronGeometry(0.45,0);
protectedGeos.add(particleChunkGeo);
function acquireParticleMesh(mat){
 let mesh=particlePool.pop();
 if(!mesh){
  mesh=new THREE.Mesh(particleChunkGeo,mat);
  mesh.castShadow=false;
  mesh.receiveShadow=false;
 }else{
  mesh.material=mat;
 }
 mesh.visible=true;
 if(!mesh.parent)scene.add(mesh);
 return mesh;
}

function releaseParticleMesh(mesh){
 if(!mesh)return;
 mesh.visible=false;
 if(mesh.isSprite){
  if(smokeSpritePool.length<MAX_POOLED_PARTICLES){
   smokeSpritePool.push(mesh);
  }else if(mesh.parent){
   scene.remove(mesh);
  }
  return;
 }
 mesh.rotation.set(0,0,0);
 if(particlePool.length<MAX_POOLED_PARTICLES){
  particlePool.push(mesh);
 }else if(mesh.parent){
  scene.remove(mesh);
 }
}

function spawnImpactParticles(x,z,count=18,isSpark=true){
 for(let i=0;i<count;i++){
  if(particles.length>=MAX_POOLED_PARTICLES)break;
  if(isSpark){
   const sp=acquireSmokeSprite(Math.random()>0.35?0xffb703:0xfb5607,0.92);
   const sc=0.22+Math.random()*0.18;
   sp.scale.set(sc,sc,1);
   sp.position.set(x+(Math.random()-.5)*1.2,playerY+0.75+Math.random()*0.6,z+(Math.random()-.5)*1.2);
   particles.push({
    mesh:sp,isSprite:true,
    vx:(Math.random()-.5)*13,
    vy:2.8+Math.random()*6.5,
    vz:(Math.random()-.5)*13,
    gravity:16,growRate:-0.4,
    startOpacity:0.92,life:0.32+Math.random()*0.22,maxLife:0.54
   });
  }else{
   const dust=acquireSmokeSprite(0xb5a68e,0.48);
   const sc=0.55+Math.random()*0.4;
   dust.scale.set(sc,sc,1);
   dust.position.set(x+(Math.random()-.5)*1.4,playerY+0.45+Math.random()*0.5,z+(Math.random()-.5)*1.4);
   particles.push({
    mesh:dust,isSprite:true,
    vx:(Math.random()-.5)*5,
    vy:1.4+Math.random()*2.2,
    vz:(Math.random()-.5)*5,
    gravity:-1.2,growRate:1.6,
    startOpacity:0.48,life:0.55+Math.random()*0.25,maxLife:0.80
   });
  }
 }
}

function spawnWaterSplash(x,z,count=6){
 if(particles.length>95)return;
 for(let i=0;i<count;i++){
  const isMud=(i%2===1);
  const sp=acquireSmokeSprite(isMud?0x7c6850:0xdbeafe,isMud?0.52:0.45);
  const sc=0.45+Math.random()*0.35;
  sp.scale.set(sc,sc*1.15,1);
  sp.position.set(x+(Math.random()-.5)*1.7,playerY+0.25,z+(Math.random()-.5)*1.7);
  const l=0.32+Math.random()*0.18;
  particles.push({
   mesh:sp,isSprite:true,
   vx:(Math.random()-.5)*5.2,
   vy:2.4+Math.random()*3.4,
   vz:(Math.random()-.5)*2.6+Math.abs(speed)*0.06,
   gravity:9.5,growRate:1.3,
   startOpacity:isMud?0.52:0.45,life:l,maxLife:l
  });
 }
}

function updateParticles(dt){
 if(nitroActive&&Math.abs(speed)>15&&particles.length<90){
  const ang=player.rotation.y;
  const rx=Math.cos(ang),rz=-Math.sin(ang);
  const bx=Math.sin(ang)*2.35,bz=Math.cos(ang)*2.35;
  for(const side of [-0.55,0.55]){
   const fl=acquireSmokeSprite(Math.random()>0.4?0x38bdf8:0x93c5fd,0.75);
   fl.scale.set(0.38,0.38,1);
   fl.position.set(player.position.x+bx+rx*side,playerY+0.42,player.position.z+bz+rz*side);
   particles.push({
    mesh:fl,isSprite:true,
    vx:(Math.random()-.5)*0.9,vy:0.3+Math.random()*0.5,vz:4.5+Math.random()*3,
    gravity:-0.5,growRate:0.8,startOpacity:0.75,life:0.16,maxLife:0.16
   });
  }
 }

 const isWetNow=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const absSpdP=Math.abs(speed);
 const rwHalfP=getZoneRoadWidth(distance)*0.5;
 const onShoulderP=(!onFlyover&&!onExpresswayViaduct&&Math.abs(roadOffset)>rwHalfP-0.25);

 // Realistic Volumetric Water Mist Spray in Rain & Dry-Shoulder Dust
 if(isWetNow&&absSpdP>24&&particles.length<100&&Math.random()<0.65){
  const ang=player.rotation.y;
  const rx=Math.cos(ang),rz=-Math.sin(ang);
  const rearZ=Math.cos(ang)*1.55,rearX=Math.sin(ang)*1.55;
  for(const side of [-0.90,0.90]){
   const spray=acquireSmokeSprite(0xdbeafe,0.34);
   const sc=0.55+Math.min(0.45,absSpdP/260);
   spray.scale.set(sc,sc,1);
   spray.position.set(player.position.x+rearX+rx*side,playerY+0.22,player.position.z+rearZ+rz*side);
   const lifeS=0.30+Math.random()*0.15;
   particles.push({
    mesh:spray,isSprite:true,
    vx:rx*side*0.6+(Math.random()-.5)*1.4,vy:1.1+Math.random()*1.1,vz:Math.cos(ang)*2.6,
    gravity:1.8,growRate:2.2,startOpacity:0.34,life:lifeS,maxLife:lifeS
   });
  }
 }else if(onShoulderP&&!isWetNow&&absSpdP>18&&particles.length<100&&Math.random()<0.55){
  const ang=player.rotation.y;
  const rx=Math.cos(ang),rz=-Math.sin(ang);
  const rearZ=Math.cos(ang)*1.5,rearX=Math.sin(ang)*1.5;
  const dust=acquireSmokeSprite(0xc4b092,0.42);
  dust.scale.set(0.65,0.65,1);
  dust.position.set(player.position.x+rearX+rx*(roadOffset>0?0.9:-0.9),playerY+0.26,player.position.z+rearZ+rz*(roadOffset>0?0.9:-0.9));
  particles.push({
   mesh:dust,isSprite:true,
   vx:(Math.random()-.5)*1.8,vy:0.9+Math.random()*0.9,vz:2.2,
   gravity:-0.8,growRate:2.1,startOpacity:0.42,life:0.48,maxLife:0.48
  });
 }

 // 3D Volumetric Realistic Brake & Drift Tire Smoke (no BoxGeometry!)
 const isSkidding=(driveMode==="drift"&&Math.abs(smoothSteer)>0.42&&absSpdP>36)||(braking&&absSpdP>42)||(handbrake&&absSpdP>24);
 if(isSkidding&&particles.length<105){
  const ang=player.rotation.y;
  const rx=Math.cos(ang),rz=-Math.sin(ang);
  const rearX=Math.sin(ang)*1.55,rearZ=Math.cos(ang)*1.55;
  for(const side of [-0.92,0.92]){
   if(!isWetNow){
    const smokeCol=(driveMode==="drift")?0xf1f5f9:0xe2e8f0;
    const smoke=acquireSmokeSprite(smokeCol,0.48);
    const baseSc=0.58+Math.random()*0.25;
    smoke.scale.set(baseSc,baseSc,1);
    smoke.position.set(player.position.x+rearX+rx*side+(Math.random()-.5)*0.18,playerY+0.26,player.position.z+rearZ+rz*side+(Math.random()-.5)*0.18);
    const lSmoke=0.55+Math.random()*0.28;
    particles.push({
     mesh:smoke,isSprite:true,
     vx:(Math.random()-.5)*1.4+rx*side*0.4,
     vy:0.85+Math.random()*0.75,
     vz:Math.cos(ang)*1.8+(Math.random()-.5)*1.2,
     gravity:-1.1,growRate:2.6,
     startOpacity:0.48,life:lSmoke,maxLife:lSmoke
    });
   }
   // Persistent dark tire skidmark decal on road
   const skid=acquireParticleMesh(M.black);
   skid.scale.set(0.24,0.02,1.05);
   skid.rotation.y=ang;
   skid.position.set(player.position.x+rearX+rx*side,playerY+0.035,player.position.z+rearZ+rz*side);
   particles.push({
    mesh:skid,vx:0,vy:0,vz:0,life:1.7,isDecal:true
   });
  }
 }

 // Realistic Engine Hood Damage Smoke, Steam & Critical Sparks (no BoxGeometry!)
 if((damage>55||engineTemp>=112)&&particles.length<108&&Math.random()<(damage>80?0.65:0.42)){
  const ang=player.rotation.y;
  const hoodX=player.position.x-Math.sin(ang)*1.65+(Math.random()-.5)*0.42;
  const hoodZ=player.position.z-Math.cos(ang)*1.65+(Math.random()-.5)*0.42;
  const smokeHex=damage>84?0x26292e:(damage>70?0x575d66:0xd1d5db);
  const smokeOp=damage>84?0.66:(damage>70?0.52:0.40);
  const smoke=acquireSmokeSprite(smokeHex,smokeOp);
  const sc=0.62+Math.random()*0.32;
  smoke.scale.set(sc,sc,1);
  smoke.position.set(hoodX,playerY+1.22,hoodZ);
  const lDmg=0.75+Math.random()*0.40;
  particles.push({
   mesh:smoke,isSprite:true,
   vx:(Math.random()-.5)*1.1+Math.sin(ang)*(absSpdP*0.04),
   vy:1.6+Math.random()*1.2,
   vz:(Math.random()-.5)*1.1+Math.cos(ang)*(absSpdP*0.04),
   gravity:-1.6,growRate:2.2,
   startOpacity:smokeOp,life:lDmg,maxLife:lDmg
  });
  // Orange-yellow ember sparks when damage > 78%
  if(damage>78&&Math.random()<(damage>88?0.45:0.20)){
   const ember=acquireSmokeSprite(Math.random()>0.4?0xff9e00:0xff4800,0.92);
   ember.scale.set(0.20,0.20,1);
   ember.position.set(hoodX,playerY+1.18,hoodZ);
   particles.push({
    mesh:ember,isSprite:true,
    vx:(Math.random()-.5)*3.2,
    vy:2.2+Math.random()*2.4,
    vz:(Math.random()-.5)*3.2,
    gravity:11.0,growRate:-0.5,
    startOpacity:0.92,life:0.28+Math.random()*0.16,maxLife:0.44
   });
  }
 }

 for(let i=particles.length-1;i>=0;i--){
  const p=particles[i];
  p.life-=dt;
  if(p.life<=0){
   releaseParticleMesh(p.mesh);
   particles.splice(i,1);
   continue;
  }
  if(p.isDecal){
   p.mesh.scale.z*=0.985;
  }else if(p.isSprite){
   p.vy-=(p.gravity??0)*dt;
   p.mesh.position.x+=p.vx*dt;
   p.mesh.position.y=Math.max(playerY+0.06,p.mesh.position.y+p.vy*dt);
   p.mesh.position.z+=p.vz*dt;
   const grow=1+(p.growRate??1.6)*dt;
   p.mesh.scale.x=Math.max(0.05,p.mesh.scale.x*grow);
   p.mesh.scale.y=Math.max(0.05,p.mesh.scale.y*grow);
   const ratio=THREE.MathUtils.clamp(p.life/(p.maxLife||0.5),0,1);
   p.mesh.material.opacity=(p.startOpacity??0.5)*ratio;
  }else{
   p.vy-=22*dt;
   p.mesh.position.x+=p.vx*dt;
   p.mesh.position.y=Math.max(playerY+0.05,p.mesh.position.y+p.vy*dt);
   p.mesh.position.z+=p.vz*dt;
   p.mesh.scale.multiplyScalar(0.95);
  }
 }
}

function handleCollision(impactSpeed,hitX,hitZ){
 lastCollision=performance.now();
 totalCollisions++;
 const isMajor=impactSpeed>65;
 if(isMajor||impactSpeed>28){
  missionState.crashes++;
 }
 if(missions[activeMissionIndex]?.type==="cargo_delivery"){
  cargoStability=Math.max(0,cargoStability-(isMajor?18:7));
 }

 const v=vehicles[selectedVehicle];
 const dmgGain=(isMajor?12:4.5)/(v.mass||1);
 const latDiff=Math.abs(player.position.x-hitX);
 const longDiff=Math.abs(player.position.z-hitZ);
 if(longDiff>=latDiff){
  if(hitZ<=player.position.z){
   componentHealth.engine=Math.max(20,componentHealth.engine-dmgGain*0.9);
  }else{
   componentHealth.brakes=Math.max(25,componentHealth.brakes-dmgGain*0.7);
  }
 }else{
  componentHealth.suspension=Math.max(25,componentHealth.suspension-dmgGain*0.8);
  componentHealth.tires=Math.max(25,componentHealth.tires-dmgGain*0.6);
 }
 damage=Math.min(100,damage+dmgGain);
 const massFactor=THREE.MathUtils.clamp(1.25/(v.mass||1.0),0.45,1.65);
 const sideSign=(player.position.x>=hitX)?1:-1;
 speed*=isMajor?THREE.MathUtils.clamp(0.45-0.08*massFactor,0.22,0.58):THREE.MathUtils.clamp(0.75-0.06*massFactor,0.55,0.82);
 lateralVel=THREE.MathUtils.clamp(lateralVel*0.35+sideSign*(isMajor?4.2:1.6)*massFactor,-9.0,9.0);
 carHeading+=sideSign*(isMajor?0.18:0.06)*massFactor;
 carYawOffset=THREE.MathUtils.clamp(carYawOffset+sideSign*(isMajor?0.26:0.11)*massFactor,-0.45,0.45);
 suspVelocity=Math.max(suspVelocity,(isMajor?1.05:0.48)*Math.min(1.25,massFactor));
 cameraShake=isMajor?0.58:0.25;

 spawnImpactParticles((player.position.x+hitX)/2,(player.position.z+hitZ)/2,isMajor?24:12,true);
 playCrashSound(isMajor);

 const flash=$("impactFlash");
 flash.style.opacity=isMajor?"0.9":"0.45";
 setTimeout(()=>{flash.style.opacity="0";},140);
 if(navigator.vibrate)navigator.vibrate(isMajor?[90,40,120]:45);

 showToast(isMajor?"MAJOR CRASH! VEHICLE DAMAGED":"MINOR COLLISION! WATCH TRAFFIC");
 updateStats();

 if(damage>=100){
  triggerGameOver("VEHICLE TOTALED","Your vehicle sustained 100% structural damage.");
 }
}

/* =========================================================
   ENVIRONMENT AND WEATHER SYSTEM
   ========================================================= */

let _lastStreetLightF=-1;
let _lastStreetLightW="";
function updateStreetAndBuildingLights(factor){
 streetLightFactor=THREE.MathUtils.clamp(factor,0,1);
 const rainBoost=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm")?0.12:0;
 const f=THREE.MathUtils.clamp(streetLightFactor+rainBoost*streetLightFactor,0,1);
 if(Math.abs(f-_lastStreetLightF)<0.004&&_lastStreetLightW===weather)return;
 _lastStreetLightF=f;
 _lastStreetLightW=weather;

 M.streetLampBulb.emissiveIntensity=f*3.2;
 if(typeof _ultraCoastalPBRCache!=="undefined"&&_ultraCoastalPBRCache){
  if(_ultraCoastalPBRCache.solarLampMat)_ultraCoastalPBRCache.solarLampMat.emissiveIntensity=f*4.4;
  if(_ultraCoastalPBRCache.catEyeMat)_ultraCoastalPBRCache.catEyeMat.emissiveIntensity=0.25+f*2.8;
  if(_ultraCoastalPBRCache.bonfireMat)_ultraCoastalPBRCache.bonfireMat.emissiveIntensity=0.8+f*3.6;
  if(typeof _ultraHillPBRCache!=="undefined"&&_ultraHillPBRCache&&_ultraHillPBRCache.kaptaiLakeMat){
   _ultraHillPBRCache.kaptaiLakeMat.color.setHex(timeOfDay==="night"?0x0d2438:(timeOfDay==="evening"?0x6b889e:0xffffff));
  }
  if(_ultraCoastalPBRCache.bayOceanMat){
   _ultraCoastalPBRCache.bayOceanMat.color.setHex(timeOfDay==="night"?0x0f2238:(timeOfDay==="evening"?0x6b84a6:0xffffff));
  }
 }
 if(typeof _patengaAssets!=="undefined"&&_patengaAssets){
  _patengaAssets.lampTopMat.emissiveIntensity=f*4.2;
  _patengaAssets.lampArmMat.emissiveIntensity=f*3.8;
  _patengaAssets.shipLightMat.emissiveIntensity=f*3.4;
  _patengaAssets.poolMat.opacity=f*0.62;
  if(_patengaAssets.bldgWindowMat)_patengaAssets.bldgWindowMat.emissiveIntensity=f*2.4;
  if(timeOfDay==="night"){
   _patengaAssets.seaMat.color.setHex(0x05101d);
   _patengaAssets.seaMat.roughness=0.13;
  }else if(timeOfDay==="evening"){
   _patengaAssets.seaMat.color.setHex(0x3b678a);
   _patengaAssets.seaMat.roughness=0.16;
  }else if(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"){
   _patengaAssets.seaMat.color.setHex(0x467fa6);
   _patengaAssets.seaMat.roughness=0.22;
  }else{
   _patengaAssets.seaMat.color.setHex(0x5ca4d4);
   _patengaAssets.seaMat.roughness=0.16;
  }
  if(typeof BIOME_HORIZON!=="undefined"&&BIOME_HORIZON.seaMatFar&&distance<4100){
   BIOME_HORIZON.seaMatFar.color.copy(_patengaAssets.seaMat.color);
  }
 }
 M.lamp.emissiveIntensity=0.55+f*2.4;
 M.streetPool.opacity=f*0.86;
 M.shopSignGlow.emissiveIntensity=f*1.75;

 const winGlow=f*1.45;
 M.building1.emissiveIntensity=winGlow;
 M.building2.emissiveIntensity=winGlow;
 M.building3.emissiveIntensity=winGlow;
 M.buildingTerra.emissiveIntensity=winGlow;
 M.buildingRural.emissiveIntensity=winGlow*0.75;
 M.buildingResort.emissiveIntensity=Math.max(0.05,winGlow*1.10);
 M.buildingHillWood.emissiveIntensity=winGlow*0.85;
 M.buildingIndustrial.emissiveIntensity=winGlow*0.70;
 M.buildingComm.emissiveIntensity=Math.max(0.10,winGlow*1.20);

 const showPools=f>0.02;
 for(const pool of streetLightPools){
  pool.visible=showPools;
 }
}

function getWeatherLightingProfile(){
 if(weather==="kalboishakhi")return{sunMult:0.26,hemiMult:0.80,fogDensity:0.0038,wetEnv:0.72,isStorm:true,cloudHex:0x313847};
 if(weather==="thunderstorm")return{sunMult:0.32,hemiMult:0.86,fogDensity:0.0034,wetEnv:0.78,isStorm:true,cloudHex:0x4b5563};
 if(weather==="heavy_rain")return{sunMult:0.42,hemiMult:0.92,fogDensity:0.0030,wetEnv:0.86,isStorm:true,cloudHex:0x64748b};
 if(weather==="overcast")return{sunMult:0.48,hemiMult:0.96,fogDensity:0.0014,wetEnv:0.95,isStorm:true,cloudHex:0x94a3b8};
 if(weather==="rain")return{sunMult:0.65,hemiMult:0.94,fogDensity:0.0018,wetEnv:0.98,isStorm:false,cloudHex:0x94a3b8};
 if(weather==="cloudy")return{sunMult:0.74,hemiMult:0.98,fogDensity:0.00085,wetEnv:1.05,isStorm:false,cloudHex:0xdbe4ee};
 if(weather==="fog")return{sunMult:0.58,hemiMult:1.02,fogDensity:0.0105,wetEnv:0.88,isStorm:false,cloudHex:0xe2e8f0};
 return{sunMult:1.0,hemiMult:1.0,fogDensity:0.00088,wetEnv:1.18,isStorm:false,cloudHex:0xf8fafc};
}

function applyEnvironment(autoLights=false){
 const weatherLabelMap={
  clear:"☀ CLEAR",
  cloudy:"⛅ CLOUDY",
  overcast:"☁ OVERCAST",
  rain:"🌧 RAIN",
  heavy_rain:"⛈ HEAVY RAIN",
  thunderstorm:"⚡ THUNDERSTORM",
  kalboishakhi:"🌪 KALBOISHAKHI",
  fog:"🌫 MORNING FOG"
 };
 $("weatherBadge").textContent=`${weatherLabelMap[weather]||"☀ CLEAR"} • ${timeOfDay.toUpperCase()}`;

 const wp=getWeatherLightingProfile();
 const isStorm=wp.isStorm;
 let sunElev=42;
 let sunAzim=205;
 let targetStreetFactor=0;

 if(timeOfDay==="day"){
  const inPatenga=(typeof distance!=="undefined"&&distance<4200);
  sunElev=isStorm?20:(inPatenga?38:44);
  sunAzim=inPatenga?118:205;
  if(weather==="overcast"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"){
   scene.background.set((weather==="thunderstorm"||weather==="kalboishakhi")?0x262f3b:0x4e5c68);
   hemi.color.setHex(0xa8b8c8);
   hemi.groundColor.setHex(0x3a3e42);
   hemi.intensity=((weather==="thunderstorm"||weather==="kalboishakhi")?0.68:0.84)*wp.hemiMult;
   sun.color.setHex(0xd6e0eb);
   sun.intensity=2.15*wp.sunMult;
  }else if(weather==="cloudy"||weather==="rain"){
   scene.background.set(0x6e8599);
   hemi.color.setHex(0xc8daea);
   hemi.groundColor.setHex(0x4c4840);
   hemi.intensity=0.82*wp.hemiMult;
   sun.color.setHex(0xfff1dc);
   sun.intensity=2.15*wp.sunMult;
  }else if(weather==="fog"){
   scene.background.set(0xb5c5d1);
   hemi.color.setHex(0xdbe6ef);
   hemi.groundColor.setHex(0x635d54);
   hemi.intensity=0.86;
   sun.color.setHex(0xffeacc);
   sun.intensity=1.45;
  }else{
   const zAtm=(typeof getZoneAtDistance==="function")?getZoneAtDistance(distance)?.atmosphere:null;
   scene.background.set(zAtm?.daySky??0x3b8eea);
   if(scene.background.getHSL(_zoneColorTmp).l>0.58)scene.background.lerp(_cSkyNoon??scene.background,0.55);
   hemi.color.setHex(0xbfe2ff);
   hemi.groundColor.setHex(zAtm?.hemiGround??0x6b5c48);
   hemi.intensity=0.62;
   sun.color.setHex(zAtm?.sunTint??0xfff6e5);
   sun.intensity=4.05;
  }
  fillLight.color.setHex(0xcbe2f8);
  fillLight.intensity=0.24*wp.hemiMult;
  bounceLight.color.setHex(0xffe0b5);
  bounceLight.intensity=0.24*wp.sunMult;
  if(typeof sun!=="undefined")sun.castShadow=(graphicsQuality!=="low");
  const zExp=(weather==="clear"&&typeof getZoneAtDistance==="function")?(getZoneAtDistance(distance)?.atmosphere?.exposure):null;
  renderer.toneMappingExposure=(weather==="clear")?Math.max(1.08,Math.min(1.18,(zExp??1.02)*1.12)):0.98;
  targetStreetFactor=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi")?0.35:0.0;
  if(autoLights)headlights=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"||weather==="fog");
 }else if(timeOfDay==="evening"){
  sunElev=5.0;
  sunAzim=238;
  scene.background.set(isStorm||weather==="rain"?0x56433e:0xd48a5c);
  hemi.color.setHex(0xf2a57c);
  hemi.groundColor.setHex(0x3d2e28);
  hemi.intensity=0.56*wp.hemiMult;
  sun.color.setHex(0xff9c52);
  sun.intensity=1.75*wp.sunMult;
  fillLight.color.setHex(0x9888b0);
  fillLight.intensity=0.19;
  bounceLight.color.setHex(0xffa666);
  bounceLight.intensity=0.13*wp.sunMult;
  if(typeof sun!=="undefined")sun.castShadow=(graphicsQuality!=="low");
  renderer.toneMappingExposure=0.98;
  targetStreetFactor=0.58;
  if(autoLights)headlights=true;
 }else{
  sunElev=-14;
  sunAzim=260;
  if(typeof sun!=="undefined")sun.castShadow=false;
  scene.background.set(0x040812);
  hemi.color.setHex(0x284066);
  hemi.groundColor.setHex(0x161b24);
  hemi.intensity=0.44;
  sun.color.setHex(0x7fa2d8);
  sun.intensity=0.22*(isStorm?0.55:1.0);
  fillLight.color.setHex(0x2d486e);
  fillLight.intensity=0.18;
  bounceLight.color.setHex(0x3b2f24);
  bounceLight.intensity=0.14;
  renderer.toneMappingExposure=1.14;
  targetStreetFactor=1.0;
  if(autoLights)headlights=true;
 }

 if(M&&M.lake){
  const lakeWet=(isStorm||weather==="rain");
  if(timeOfDay==="night")M.lake.color.setHex(0x0d2b3e);
  else if(timeOfDay==="evening")M.lake.color.setHex(0x28566e);
  else if(lakeWet)M.lake.color.setHex(0x114942);
  else M.lake.color.setHex(0x165e54);
  M.lake.roughness=lakeWet?0.24:(timeOfDay==="night"?0.16:0.12);
  if(M.lake.normalScale)M.lake.normalScale.set(lakeWet?0.58:0.35,lakeWet?0.58:0.35);
 }

 if(typeof realSky!=="undefined"){
  realSky.visible=false;
  skyDome.visible=true;
  const phi=THREE.MathUtils.degToRad(90-sunElev);
  const theta=THREE.MathUtils.degToRad(sunAzim);
  skySunVec.setFromSphericalCoords(1,phi,theta);
  if(skyMat&&skyMat.uniforms){
   const su=skyMat.uniforms;
   su.uSunDir.value.copy(skySunVec).normalize();
   if(timeOfDay==="night"){
    su.uZenith.value.setHex(0x020612);
    su.uMidSky.value.setHex(0x081428);
    su.uHorizon.value.setHex(0x11223d);
    su.uSunGlow.value=0.0;
   }else if(isStorm){
    su.uZenith.value.setHex(0x222c36);
    su.uMidSky.value.setHex(0x3c4a57);
    su.uHorizon.value.setHex(0x5b6a78);
    su.uSunGlow.value=0.15;
   }else if(weather==="fog"){
    su.uZenith.value.setHex(0x7f9ab3);
    su.uMidSky.value.setHex(0x9fb6c9);
    su.uHorizon.value.setHex(0xc2d1de);
    su.uSunGlow.value=0.35;
   }else if(timeOfDay==="evening"){
    su.uZenith.value.setHex(0x1b2654);
    su.uMidSky.value.setHex(0x8c4a62);
    su.uHorizon.value.setHex(0xf29954);
    su.uSunColor.value.setHex(0xffab5e);
    su.uSunGlow.value=1.25;
   }else{
    su.uZenith.value.setHex(weather==="cloudy"?0x2f609e:0x0a4ab5);
    su.uMidSky.value.setHex(weather==="cloudy"?0x5688c2:0x1f76e6);
    su.uHorizon.value.setHex(weather==="cloudy"?0x8fb5db:0x78beff);
    su.uSunColor.value.setHex(0xfff1cc);
    su.uSunGlow.value=weather==="cloudy"?0.45:1.0;
   }
  }
 }

 updateStreetAndBuildingLights(targetStreetFactor);
 M.wetRoad.envMapIntensity=wp.wetEnv*(timeOfDay==="night"?0.72:1.0);
 if(typeof syncActiveChunkRoadMaterials==="function")syncActiveChunkRoadMaterials();

 window._baseHemiIntensity=hemi.intensity;
 let fogDensity=wp.fogDensity;
 if(timeOfDay==="evening"&&weather==="clear")fogDensity=0.00068;
 else if(timeOfDay==="night"&&weather==="clear")fogDensity=0.00078;
 const envProfNow=activeBranch?getBranchEnvironment(activeBranch):getZoneEnvironment(distance);
 const zoneFogMult=envProfNow?(0.65+0.35*(envProfNow.fogMult||1.0)):1.0;
 if(scene.fog instanceof THREE.FogExp2){
  const valleyFogMult=(weather==="fog")?THREE.MathUtils.clamp(1.35-(playerY/75),0.48,1.35):1.0;
  scene.fog.density=fogDensity*zoneFogMult*valleyFogMult;
 }
 scene.fog.color.copy(scene.background);
 if(timeOfDay==="day"&&distance>=52000&&distance<=121000){
  scene.fog.color.lerp(_zoneColorTmp.setHex(0xc4d0c7),0.55);
 }

 if(typeof bloomPass!=="undefined"){
  const allowBloom=(graphicsQuality!=="low");
  const maxBloom=graphicsQuality==="ultra"?0.28:(graphicsQuality==="high"?0.20:0.12);
  const baseDayBloom=graphicsQuality==="ultra"?0.14:(graphicsQuality==="high"?0.10:0.0);
  bloomPass.strength=!allowBloom?0.0:Math.max(baseDayBloom,targetStreetFactor*maxBloom);
 }

 const iblKey=`${timeOfDay}_${weather}`;
 if(typeof updateSceneEnvironmentIBL==="function"&&iblKey!==lastIBLKey){
  lastIBLKey=iblKey;
  if(timeOfDay==="night"){
   updateSceneEnvironmentIBL("#081224","#162844","#1e293b",0.72);
  }else if(timeOfDay==="evening"){
   updateSceneEnvironmentIBL("#2c2548","#a6534b","#d98f55",0.88);
  }else if(isStorm){
   updateSceneEnvironmentIBL("#2e3740","#4e5b66","#3a4248",0.64);
  }else{
   updateSceneEnvironmentIBL("#1d64b8","#78b5e8","#55644e",0.58);
  }
 }

 if(typeof skyMat!=="undefined"){
  const nextSkyTex=timeOfDay==="night"?skyTexNight:(isStorm?skyTexStorm:(timeOfDay==="evening"?skyTexEve:skyTexDay));
  if(skyMat.map!==nextSkyTex){
   skyMat.map=nextSkyTex;
   skyMat.needsUpdate=true;
  }
  sunDisc.visible=(timeOfDay!=="night"&&!isStorm);
  sunDisc.material.color.setHex(timeOfDay==="evening"?0xff9955:0xfff3c4);
  moonDisc.visible=(timeOfDay==="night"&&!isStorm);
  starPoints.visible=(timeOfDay==="night"&&weather==="clear");
  starPoints.material.opacity=0.85;
  cloudGroup.visible=(timeOfDay!=="night");
  cloudMat.color.setHex(wp.cloudHex);
  if(typeof cloudShaderMat!=="undefined"){
   cloudShaderMat.uniforms.uSunDir.value.copy(skySunVec).normalize();
   cloudShaderMat.uniforms.uCoverage.value=isStorm?0.78:(weather==="cloudy"?0.62:(weather==="fog"?0.55:0.50));
   cloudShaderMat.uniforms.uDensity.value=isStorm?0.94:(timeOfDay==="evening"?0.86:0.92);
   cloudShaderMat.uniforms.uShadowColor.value.setHex(isStorm?0x2b333d:(timeOfDay==="evening"?0x6e4e5c:0xaac4de));
  }
  if(typeof cloudPuffMat!=="undefined"&&cloudPuffMat.uniforms){
   const cu=cloudPuffMat.uniforms;
   cu.uSunDir.value.copy(skySunVec).normalize();
   cu.uTopColor.value.setHex(isStorm?0x667380:(timeOfDay==="evening"?0xffe0c4:0xffffff));
   cu.uBottomColor.value.setHex(isStorm?0x333c47:(timeOfDay==="evening"?0x8a5b68:0x9dc0e6));
   cu.uRimColor.value.setHex(isStorm?0x808e9c:(timeOfDay==="evening"?0xffb37a:0xffffff));
   cu.uOpacity.value=isStorm?0.90:0.93;
  }
 }
 if(window.colorGradePass){
  const u=window.colorGradePass.uniforms;
  u.uContrast.value=timeOfDay==="night"?1.04:(timeOfDay==="evening"?1.08:1.06);
  u.uSaturation.value=isStorm?0.92:(timeOfDay==="evening"?1.08:(timeOfDay==="night"?0.98:1.05));
  if(timeOfDay==="evening")u.uTint.value.set(1.04,0.99,0.93);
  else if(timeOfDay==="night"||isStorm)u.uTint.value.set(0.93,0.97,1.04);
  else u.uTint.value.set(1.0,1.0,1.0);
 }

 if(timeMode==="auto"){
  if(timeOfDay==="night")autoCycleClock=0.75;
  else if(timeOfDay==="evening")autoCycleClock=0.51;
  else autoCycleClock=0.25;
 }
 syncHeadlightVisuals();
}

/* =========================================================
   RAIN SYSTEM
   ========================================================= */

function createRain(){
 if(rainPoints){
  scene.remove(rainPoints);
  rainPoints.geometry.dispose();
  rainPoints.material.dispose();
  rainPoints=null;
 }

 const rainCanvas=$("rainOverlay");
 const isRainingW=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 if(!isRainingW){
  rainCanvas.style.display="none";
  return;
 }
 rainCanvas.style.display="block";

 const baseCount=
  graphicsQuality==="low"?280:
  graphicsQuality==="medium"?540:
  graphicsQuality==="high"?900:1300;

 const isStormW=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const count=isStormW?Math.round(baseCount*1.45):baseCount;
 const positions=new Float32Array(count*6);
 const streakLen=isStormW?2.1:1.35;
 const windSkew=(weather==="kalboishakhi")?1.35:(isStormW?0.65:0.18);

 for(let i=0;i<count;i++){
  const rx=(Math.random()-.5)*84;
  const ry=Math.random()*42;
  const rz=-Math.random()*110;
  positions[i*6]=rx;
  positions[i*6+1]=ry;
  positions[i*6+2]=rz;
  positions[i*6+3]=rx-windSkew;
  positions[i*6+4]=ry-streakLen;
  positions[i*6+5]=rz+0.45;
 }

 const geo=new THREE.BufferGeometry();
 geo.setAttribute("position",new THREE.BufferAttribute(positions,3));

 rainPoints=new THREE.LineSegments(
  geo,
  new THREE.LineBasicMaterial({
   color:weather==="kalboishakhi"?0xcbd5e1:0xc4dff7,
   transparent:true,
   opacity:isStormW?0.62:0.46
  })
 );

 scene.add(rainPoints);

 rainSplashDrops=[];
 for(let i=0;i<35;i++){
  rainSplashDrops.push({
   x:Math.random()*innerWidth,
   y:Math.random()*innerHeight,
   r:2+Math.random()*6,
   alpha:Math.random()*0.6,
   speed:120+Math.random()*250
  });
 }
}

function playThunderSound(){
 if(!audioContext||!running||paused)return;
 try{
  const now=audioContext.currentTime;
  const bus=audioBuses.weather||audioContext.destination;
  const osc=audioContext.createOscillator();
  const gain=audioContext.createGain();
  osc.type="sawtooth";
  osc.frequency.setValueAtTime(68,now);
  osc.frequency.exponentialRampToValueAtTime(24,now+1.8);
  gain.gain.setValueAtTime(Math.max(0.005,0.15*sfxVolume),now);
  gain.gain.exponentialRampToValueAtTime(0.0004,now+1.9);
  osc.connect(gain);
  gain.connect(bus);
  osc.start(now);
  osc.stop(now+1.95);

  if(sharedNoiseBuffer){
   const nSrc=audioContext.createBufferSource();
   nSrc.buffer=sharedNoiseBuffer;
   const nFlt=audioContext.createBiquadFilter();
   nFlt.type="lowpass";
   nFlt.frequency.setValueAtTime(420,now);
   nFlt.frequency.exponentialRampToValueAtTime(95,now+2.1);
   const nGain=audioContext.createGain();
   nGain.gain.setValueAtTime(Math.max(0.004,0.18*sfxVolume),now);
   nGain.gain.exponentialRampToValueAtTime(0.0004,now+2.15);
   nSrc.connect(nFlt);nFlt.connect(nGain);nGain.connect(bus);
   nSrc.start(now);
   nSrc.stop(now+2.2);
  }
 }catch(_){}
}

function updateRain(dt){
 if(weather==="thunderstorm"||weather==="kalboishakhi"){
  nextLightningTime-=dt;
  if(nextLightningTime<=0){
   lightningAlpha=1.0;
   nextLightningTime=(weather==="kalboishakhi"?5:7)+Math.random()*11;
   playThunderSound();
  }
  if(lightningAlpha>0){
   lightningAlpha=Math.max(0,lightningAlpha-dt*3.4);
   const baseH=Number.isFinite(window._baseHemiIntensity)?window._baseHemiIntensity:0.65;
   hemi.intensity=baseH+lightningAlpha*2.6;
   if(typeof sun!=="undefined")sun.intensity=Math.max(sun.intensity,lightningAlpha*2.1);
  }
 }
 if(!rainPoints)return;

 const attr=rainPoints.geometry.attributes.position;
 const isStormW=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const fallSpeed=isStormW?46:32;
 const windVx=(weather==="kalboishakhi")?16.5:(isStormW?6.5:1.5);
 const streakLen=isStormW?2.1:1.35;
 const windSkew=(weather==="kalboishakhi")?1.35:(isStormW?0.65:0.18);
 const forwardStreak=0.45+Math.min(1.6,Math.abs(speed)*0.012);
 const dropCount=Math.floor(attr.count/2);

 for(let i=0;i<dropCount;i++){
  const idx=i*6;
  let x=attr.array[idx]+windVx*dt;
  let y=attr.array[idx+1]-fallSpeed*dt;
  let z=attr.array[idx+2]+(10+Math.abs(speed)*0.12)*dt;

  if(y<0||z>14||Math.abs(x)>46){
   x=(Math.random()-.5)*84;
   y=36+Math.random()*8;
   z=-Math.random()*110;
  }
  attr.array[idx]=x;
  attr.array[idx+1]=y;
  attr.array[idx+2]=z;
  attr.array[idx+3]=x-windSkew;
  attr.array[idx+4]=y-streakLen;
  attr.array[idx+5]=z+forwardStreak;
 }

 attr.needsUpdate=true;
 rainPoints.position.set(player.position.x,playerY,player.position.z);

 const rainCanvas=$("rainOverlay");
 if(cameraMode!==0&&!photoMode&&!isStormW){
  rainCanvas.style.display="none";
  return;
 }
 rainCanvas.style.display="block";
 if(rainCanvas.width!==innerWidth||rainCanvas.height!==innerHeight){
  rainCanvas.width=innerWidth;
  rainCanvas.height=innerHeight;
 }
 if(!updateRain._ctx)updateRain._ctx=rainCanvas.getContext("2d");
 const ctx=updateRain._ctx;
 ctx.clearRect(0,0,innerWidth,innerHeight);

 const speedRatio=Math.min(Math.abs(speed)/180,1);
 ctx.strokeStyle="rgba(200,230,255,0.35)";
 ctx.lineWidth=1.5;

 for(const drop of rainSplashDrops){
  drop.y+=(drop.speed+speedRatio*180)*dt;
  if(drop.y>innerHeight){
   drop.y=-20;
   drop.x=Math.random()*innerWidth;
  }

  ctx.beginPath();
  ctx.arc(drop.x,drop.y,drop.r,0,Math.PI*2);
  ctx.fillStyle=`rgba(210,235,255,${drop.alpha})`;
  ctx.fill();

  if(speed>30){
   ctx.beginPath();
   ctx.moveTo(drop.x,drop.y);
   ctx.lineTo(drop.x-speedRatio*6,drop.y-drop.r*4);
   ctx.stroke();
  }
 }
}

/* =========================================================
   CAMERA SYSTEM (INCLUDING PHOTO MODE FREE ORBIT)
   ========================================================= */

const cameraTarget=new THREE.Vector3();
const cameraPosition=new THREE.Vector3();
const camRaycaster=new THREE.Raycaster();
const camRayOrigin=new THREE.Vector3();
const camRayDir=new THREE.Vector3();
const FOOTBRIDGE_METERS=[4280,6450,7580,10850,13280,13820,17600,21850,24150];
let activeCamPullBack=14.8;

function getOverheadCeilingY(meters,baseY){
 let ceilingY=Infinity;
 if(!onFlyover&&getFlyoverDeckY(meters)>1.2){
  ceilingY=Math.min(ceilingY,baseY+getFlyoverDeckY(meters)-1.65);
 }
 if(!onExpresswayViaduct&&getExpresswayDeckY(meters)>1.2&&Math.abs(roadOffset+getZoneRoadWidth(meters)*0.5+11.5)<6.5){
  ceilingY=Math.min(ceilingY,baseY+getExpresswayDeckY(meters)-1.75);
 }
 if(!onFlyover&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
  for(const lp of DRIVABLE_FLYOVER_LOOPS){
   if(meters>=lp.mStart&&meters<=lp.mEnd){
    const lt=THREE.MathUtils.clamp((meters-lp.mStart)/Math.max(1,lp.mEnd-lp.mStart),0,1);
    const ly=lp.yFn(lt);
    if(ly>1.8&&Math.abs(roadOffset-lp.latFn(lt))<lp.width*0.65){
     ceilingY=Math.min(ceilingY,baseY+ly-1.45);
    }
   }
  }
 }
 if(isInKarnaphuliTunnel(meters)){
  ceilingY=Math.min(ceilingY,baseY+4.8);
 }
 for(const tp of tollPlazas){
  if(Math.abs(meters-tp.meters)<9)ceilingY=Math.min(ceilingY,baseY+4.8);
 }
 for(const cp of policeCheckpoints){
  if(Math.abs(meters-cp.meters)<6)ceilingY=Math.min(ceilingY,baseY+5.1);
 }
 for(const fm of FOOTBRIDGE_METERS){
  if(Math.abs(meters-fm)<6)ceilingY=Math.min(ceilingY,baseY+6.5);
 }
 return ceilingY;
}

const smoothedCamPos=new THREE.Vector3();
const smoothedCamTarget=new THREE.Vector3();
let smoothedCeilingY=9999;
let smoothedCamRoll=0;
let smoothedCockpitLookX=0;
let smoothedCockpitLookY=0;
let camStateInitialized=false;
let lastCamModeSeen=-1;

function resetCameraSmoothing(){
 camStateInitialized=false;
 smoothedCeilingY=9999;
 smoothedCamRoll=0;
 smoothedCockpitLookX=0;
 smoothedCockpitLookY=0;
}

function updateCamera(dt){
 if(lastCamModeSeen!==cameraMode){
  lastCamModeSeen=cameraMode;
  if(cameraMode===0||cameraMode===3)camStateInitialized=false;
 }
 if(photoMode){
  const ang=getRoadTangentAngle(worldZ)+photoAngleOffset;
  cameraPosition.set(
   player.position.x+Math.sin(ang)*photoZoomDist,
   playerY+2.6,
   player.position.z+Math.cos(ang)*photoZoomDist
  );
  cameraTarget.set(player.position.x,playerY+1.1,player.position.z);
  camera.position.lerp(cameraPosition,1-Math.exp(-8*dt));
  camera.lookAt(cameraTarget);
  return;
 }

 const speedRatio=Math.min(Math.abs(speed)/180,1);
 const nitroFovBoost=nitroActive?(cameraMode===0?5:11):0;
 const gForceFov=cameraMode===0?((throttleInput*1.0)-(brakeInput*1.2)):((throttleInput*2.0)-(brakeInput*2.4));
 const baseFov=cameraMode===0?76:70;
 const targetFov=baseFov+(cameraMode===0?speedRatio*5:speedRatio*11)+nitroFovBoost+gForceFov;
 if(Math.abs(camera.fov-targetFov)>0.05){
  camera.fov=THREE.MathUtils.lerp(camera.fov,targetFov,1-Math.exp(-5.5*dt));
  camera.updateProjectionMatrix();
 }

 const roadAngle=carHeading;
 const sinA=Math.sin(roadAngle);
 const cosA=Math.cos(roadAngle);

 // Location-aware road curvature & hill slope anticipation
 const curveAhead=Math.atan2(
  Math.sin(getRoadTangentAngle(worldZ-18)-getRoadTangentAngle(worldZ)),
  Math.cos(getRoadTangentAngle(worldZ-18)-getRoadTangentAngle(worldZ))
 );
 const hillSlope=(getBaseRoadY(distance+14)-getBaseRoadY(distance))*0.06;

 if(cameraMode===0){
  const vTypeCam=vehicles[selectedVehicle]?.type||"car";
  const cfgCam=typeof getDriverSeatConfig==="function"?getDriverSeatConfig(vTypeCam):{seatX:0.35,seatY:1.14,seatZ:0.06};
  vehicleBody.updateMatrixWorld(true);
  const targetLookX=((smoothSteer||0)*1.4+curveAhead*1.8)*speedRatio;
  const targetLookY=hillSlope*0.45;
  smoothedCockpitLookX=THREE.MathUtils.lerp(smoothedCockpitLookX,targetLookX,1-Math.exp(-8*dt));
  smoothedCockpitLookY=THREE.MathUtils.lerp(smoothedCockpitLookY,targetLookY,1-Math.exp(-8*dt));
  const gBobZ=THREE.MathUtils.clamp(-(smoothLongG||0)*0.018,-0.04,0.05);
  const gBobY=(suspCompression||0)*0.16;
  const spdVib=(Math.abs(speed)>110?Math.sin(performance.now()*0.055)*0.004*speedRatio:0);
  const shkX=(cameraShake>0.01?(Math.random()-0.5)*cameraShake*0.18:0);
  const shkY=(cameraShake>0.01?(Math.random()-0.5)*cameraShake*0.14:0);
  if(cameraShake>0)cameraShake=Math.max(0,cameraShake-dt*2.4);
  const localEye=(updateCamera._eyeTmp||(updateCamera._eyeTmp=new THREE.Vector3())).set(cfgCam.seatX+shkX,cfgCam.seatY+0.36+gBobY+spdVib+shkY,cfgCam.seatZ+0.14+gBobZ);
  const localTgt=(updateCamera._tgtTmp||(updateCamera._tgtTmp=new THREE.Vector3())).set(
   cfgCam.seatX+smoothedCockpitLookX+shkX*0.5,
   cfgCam.seatY+0.36-2.4+smoothedCockpitLookY+gBobY*0.5+shkY*0.5,
   cfgCam.seatZ+0.14-26
  );
  vehicleBody.localToWorld(localEye);
  vehicleBody.localToWorld(localTgt);
  smoothedCamPos.copy(localEye);
  smoothedCamTarget.copy(localTgt);
  camStateInitialized=true;
  camera.position.copy(localEye);
  camera.lookAt(localTgt);
  return;
 }else if(cameraMode===3){
  cameraPosition.set(
   player.position.x-sinA*1.65,
   playerY+1.26+(suspCompression*0.25),
   player.position.z-cosA*1.65
  );
  cameraTarget.set(
   player.position.x-sinA*28+cosA*curveAhead*3.0,
   playerY+0.95+hillSlope*0.6,
   player.position.z-cosA*28-sinA*curveAhead*3.0
  );
 }else{
  const distMult=cameraDistanceSetting||1.0;
  const speedSquat=speedRatio*0.28;
  const speedPull=speedRatio*0.95;
  const curveLift=Math.min(0.65,Math.abs(curveAhead)*1.4);
  const defaultPull=((cameraMode===1?9.5:14.8)+speedPull)*distMult;
  const tightPull=cameraMode===1?6.0:7.4;
  const defaultH=((cameraMode===1?3.75:6.75)-speedSquat+curveLift)*(0.85+0.15*distMult)+(suspCompression*0.22);
  const steerLag=(smoothSteer||0)*1.35*speedRatio+curveAhead*2.2*speedRatio;

  const probeX=player.position.x+sinA*defaultPull;
  const probeZ=player.position.z+cosA*defaultPull;
  const camMeters=Math.max(0,-probeZ);
  const camBaseY=getBaseRoadY(camMeters);
  const rawCeilingY=Math.min(
   getOverheadCeilingY(camMeters,camBaseY),
   getOverheadCeilingY(distance,getBaseRoadY(distance)),
   getOverheadCeilingY(distance+8,getBaseRoadY(distance+8))
  );
  const ceilTarget=Number.isFinite(rawCeilingY)?rawCeilingY:(playerY+defaultH+18);
  smoothedCeilingY=THREE.MathUtils.lerp(smoothedCeilingY,ceilTarget,1-Math.exp(-7.5*dt));

  const needsTightPull=(smoothedCeilingY<playerY+defaultH);
  const targetPull=needsTightPull?tightPull:defaultPull;
  activeCamPullBack=THREE.MathUtils.lerp(activeCamPullBack,targetPull,1-Math.exp(-7.5*dt));

  const clampedCamY=Math.min(playerY+defaultH,Math.max(playerY+1.65,smoothedCeilingY));
  cameraPosition.set(
   player.position.x+sinA*activeCamPullBack-cosA*steerLag*0.35,
   clampedCamY,
   player.position.z+cosA*activeCamPullBack+sinA*steerLag*0.35
  );

  const lookDist=cameraMode===1?14:12;
  const targetH=(cameraMode===1?1.12:1.02)+hillSlope*0.65;
  cameraTarget.set(
   player.position.x-sinA*lookDist+cosA*steerLag*0.65,
   playerY+targetH,
   player.position.z-cosA*lookDist-sinA*steerLag*0.65
  );
 }

 if(nitroActive){
  cameraPosition.x+=(Math.random()-.5)*0.16;
  cameraPosition.y+=(Math.random()-.5)*0.14;
 }
 if(Math.abs(speed)>145&&!photoMode){
  const hiSpdShake=((Math.abs(speed)-145)/60)*0.025;
  cameraPosition.x+=(Math.random()-.5)*hiSpdShake;
  cameraPosition.y+=(Math.random()-.5)*hiSpdShake*0.7;
 }
 if(cameraShake>0.005){
  cameraPosition.x+=(Math.random()-.5)*cameraShake;
  cameraPosition.y+=(Math.random()-.5)*cameraShake*0.7;
  cameraShake=Math.max(0,cameraShake-dt*2.4);
 }

 const sens=cameraSensitivitySetting||1.0;
 if(!camStateInitialized){
  smoothedCamPos.copy(cameraPosition);
  smoothedCamTarget.copy(cameraTarget);
  camStateInitialized=true;
 }else if(cameraMode===0){
  // Cockpit: crisp position lock with gentle vertical/target damping
  smoothedCamPos.x=THREE.MathUtils.lerp(smoothedCamPos.x,cameraPosition.x,1-Math.exp(-32*dt));
  smoothedCamPos.z=THREE.MathUtils.lerp(smoothedCamPos.z,cameraPosition.z,1-Math.exp(-32*dt));
  smoothedCamPos.y=THREE.MathUtils.lerp(smoothedCamPos.y,cameraPosition.y,1-Math.exp(-18*dt));
  smoothedCamTarget.lerp(cameraTarget,1-Math.exp(-16*dt));
 }else{
  const posRate=(cameraMode===3?22:9.5)*sens;
  const tgtRate=(cameraMode===3?24:12.0)*sens;
  smoothedCamPos.lerp(cameraPosition,1-Math.exp(-posRate*dt));
  smoothedCamTarget.lerp(cameraTarget,1-Math.exp(-tgtRate*dt));
 }

 camera.position.copy(smoothedCamPos);
 camera.lookAt(smoothedCamTarget);

 const targetRoll=(cameraMode!==2)?THREE.MathUtils.clamp(-bodyRoll*0.38,-0.028,0.028):0;
 smoothedCamRoll=THREE.MathUtils.lerp(smoothedCamRoll,targetRoll,1-Math.exp(-7.5*dt));
 if(Math.abs(smoothedCamRoll)>0.0005){
  camera.rotateZ(smoothedCamRoll);
 }
}

/* =========================================================
   PHASE 09 COMPLETE AUDIO ENGINE, MIXER & IMMERSION SYSTEM
   ========================================================= */

let audioContext=null;
let masterCompressor=null;
let masterGain=null;
let audioBuses={
 engine:null,
 vehicle:null,
 environment:null,
 traffic:null,
 weather:null,
 radio:null,
 ui:null
};
let sharedNoiseBuffer=null;

let engineOsc1=null;
let engineOsc2=null;
let engineOsc3=null;
let engineOscSub=null;
let engineFilter=null;
let engineGain=null;
let lastThrottleState=false;
let lastWhooshTime=0;
let brakeGain=null;
let rainAudioGain=null;
let rainAudioFilter=null;
let stormWindGain=null;
let tireRollGain=null;
let tireRollFilter=null;
let gravelGain=null;
let gravelFilter=null;
let wetSprayGain=null;
let wetSprayFilter=null;
let windGain=null;
let windFilter=null;
let turboOsc=null;
let turboGain=null;
let ambienceGain=null;
let urbanAmbGain=null;
let urbanAmbFilter=null;
let forestWindGain=null;
let forestWindFilter=null;
let waterAmbGain=null;
let waterAmbFilter=null;
let trafficHumGain=null;
let trafficHumFilter=null;
let trafficHumPanner=null;
let policeSirenOsc=null;
let policeSirenGain=null;
let policeSirenPanner=null;
let synthBgmGain=null;
let synthBgmOscs=[];
let synthBgmInterval=null;
let activeHornNodes=null;
let lastEnvBirdTime=0;
let lastEnvDistantHornTime=0;
let currentSurfaceRoadState={onDirt:false,inPuddle:false,onFlyover:false};

const bgmAudio=new Audio();
bgmAudio.loop=true;
bgmAudio.volume=bgmVolume;
let bgmUnavailable=false;
if(CONFIG.BGM_URL){
 bgmAudio.src=CONFIG.BGM_URL;
 bgmAudio.addEventListener("error",()=>{bgmUnavailable=true;bgmAudio.pause();updateBGM();},{once:true});
}else{
 bgmUnavailable=true;
}

function applyAudioMixer(){
 const muteMult=AUDIO_MIXER.muted?0:1;
 const masterVal=THREE.MathUtils.clamp(AUDIO_MIXER.master,0,1)*muteMult;
 if(audioContext&&masterGain){
  const now=audioContext.currentTime;
  masterGain.gain.setTargetAtTime(masterVal,now,0.04);
  if(audioBuses.engine)audioBuses.engine.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.engine,0,1),now,0.05);
  if(audioBuses.vehicle)audioBuses.vehicle.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.vehicle,0,1),now,0.05);
  if(audioBuses.environment)audioBuses.environment.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.environment,0,1),now,0.08);
  if(audioBuses.traffic)audioBuses.traffic.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.traffic,0,1),now,0.05);
  if(audioBuses.weather)audioBuses.weather.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.weather,0,1),now,0.08);
  if(audioBuses.radio)audioBuses.radio.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.radio,0,1),now,0.05);
  if(audioBuses.ui)audioBuses.ui.gain.setTargetAtTime(THREE.MathUtils.clamp(AUDIO_MIXER.ui,0,1),now,0.04);
 }
 const bgmV=THREE.MathUtils.clamp(bgmVolume*masterVal,0,1);
 const radV=THREE.MathUtils.clamp(AUDIO_MIXER.radio*masterVal,0,1);
 bgmAudio.volume=bgmV;
 bgmAudio.muted=(AUDIO_MIXER.muted||bgmV<=0.001);
 radioAudio.volume=radV;
 radioAudio.muted=(AUDIO_MIXER.muted||radV<=0.001);
}

function updateBGM(){
 const muteMult=AUDIO_MIXER.muted?0:1;
 const bgmV=THREE.MathUtils.clamp(bgmVolume*AUDIO_MIXER.master*muteMult,0,1);
 bgmAudio.volume=bgmV;
 bgmAudio.muted=(AUDIO_MIXER.muted||bgmV<=0.001);
 const shouldPlay=running&&!paused&&musicEnabled&&!radioPlaying&&!document.hidden&&!AUDIO_MIXER.muted;
 if(bgmUnavailable||!bgmAudio.src){
  bgmAudio.pause();
  if(synthBgmGain&&audioContext){
   const target=shouldPlay?Math.max(0.002,bgmVolume*0.035):0;
   synthBgmGain.gain.setTargetAtTime(target,audioContext.currentTime,0.35);
  }
  return;
 }
 if(shouldPlay){
  bgmAudio.play().catch(()=>{
   bgmUnavailable=true;
   if(synthBgmGain&&audioContext){
    synthBgmGain.gain.setTargetAtTime(Math.max(0.002,bgmVolume*0.035),audioContext.currentTime,0.35);
   }
  });
 }else{
  bgmAudio.pause();
  if(synthBgmGain&&audioContext){
   synthBgmGain.gain.setTargetAtTime(0,audioContext.currentTime,0.25);
  }
 }
}

function initAudio(){
 if(audioContext)return;

 try{
  audioContext=new(window.AudioContext||window.webkitAudioContext)();

  masterCompressor=audioContext.createDynamicsCompressor();
  masterCompressor.threshold.value=-14;
  masterCompressor.knee.value=18;
  masterCompressor.ratio.value=4;
  masterCompressor.attack.value=0.004;
  masterCompressor.release.value=0.18;

  masterGain=audioContext.createGain();
  masterGain.gain.value=AUDIO_MIXER.muted?0:AUDIO_MIXER.master;
  masterCompressor.connect(masterGain);
  masterGain.connect(audioContext.destination);

  window._cabinMuffleFilter=audioContext.createBiquadFilter();
  window._cabinMuffleFilter.type="lowpass";
  window._cabinMuffleFilter.frequency.value=20000;
  window._cabinMuffleFilter.Q.value=0.7;
  window._cabinMuffleFilter.connect(masterCompressor);
  for(const key of ["engine","vehicle","environment","traffic","weather","radio","ui"]){
   const b=audioContext.createGain();
   b.gain.value=AUDIO_MIXER[key]??1.0;
   if(key==="environment"||key==="traffic"||key==="weather"){
    b.connect(window._cabinMuffleFilter);
   }else{
    b.connect(masterCompressor);
   }
   audioBuses[key]=b;
  }

  // Player Multi-Harmonic Engine Synthesizer
  engineOsc1=audioContext.createOscillator();
  engineOsc2=audioContext.createOscillator();
  engineOsc3=audioContext.createOscillator();
  engineOscSub=audioContext.createOscillator();
  engineFilter=audioContext.createBiquadFilter();
  engineGain=audioContext.createGain();

  engineOsc1.type="sawtooth";
  engineOsc2.type="triangle";
  engineOsc3.type="sawtooth";
  engineOscSub.type="sine";
  engineOsc1.frequency.value=42;
  engineOsc2.frequency.value=84;
  engineOsc3.frequency.value=126;
  engineOscSub.frequency.value=21;

  const g3=audioContext.createGain();g3.gain.value=0.35;
  const gSub=audioContext.createGain();gSub.gain.value=0.55;

  engineFilter.type="lowpass";
  engineFilter.frequency.value=180;
  engineFilter.Q.value=2.6;
  engineGain.gain.value=0;

  // [Step 4 Audio] Warm harmonic saturation + tunnel acoustic echo
  const engineShaper=audioContext.createWaveShaper();
  const curve=new Float32Array(256);
  for(let i=0;i<256;i++){
   const x=(i*2)/256-1;
   curve[i]=((3+2.2)*x*20*(Math.PI/180))/(Math.PI+2.2*Math.abs(x));
  }
  engineShaper.curve=curve;
  engineShaper.oversample="2x";

  window._tunnelEchoWet=audioContext.createGain();
  window._tunnelEchoWet.gain.value=0;
  const tunnelDelay=audioContext.createDelay(0.5);
  tunnelDelay.delayTime.value=0.14;
  const tunnelFeedback=audioContext.createGain();
  tunnelFeedback.gain.value=0.38;
  const tunnelLowpass=audioContext.createBiquadFilter();
  tunnelLowpass.type="lowpass";
  tunnelLowpass.frequency.value=1200;

  engineOsc1.connect(engineFilter);
  engineOsc2.connect(engineFilter);
  engineOsc3.connect(g3);g3.connect(engineFilter);
  engineOscSub.connect(gSub);gSub.connect(engineFilter);
  engineFilter.connect(engineShaper);
  engineShaper.connect(engineGain);
  engineGain.connect(audioBuses.engine);
  engineGain.connect(tunnelDelay);
  tunnelDelay.connect(tunnelLowpass);
  tunnelLowpass.connect(tunnelFeedback);
  tunnelFeedback.connect(tunnelDelay);
  tunnelLowpass.connect(window._tunnelEchoWet);
  window._tunnelEchoWet.connect(audioBuses.engine);

  engineOsc1.start();
  engineOsc2.start();
  engineOsc3.start();
  engineOscSub.start();

  // Procedural WebAudio Ambient Synth Pad Fallback when bgm.mp3 is unavailable
  synthBgmGain=audioContext.createGain();
  synthBgmGain.gain.value=0;
  const synthFilter=audioContext.createBiquadFilter();
  synthFilter.type="lowpass";
  synthFilter.frequency.value=420;
  synthFilter.connect(synthBgmGain);
  synthBgmGain.connect(masterCompressor);

  const chordChords=[
   [130.81,164.81,196.00,246.94],
   [110.00,130.81,164.81,196.00],
   [146.83,174.61,220.00,261.63],
   [123.47,146.83,196.00,246.94]
  ];
  for(const freq of chordChords[0]){
   const osc=audioContext.createOscillator();
   osc.type="triangle";
   osc.frequency.value=freq;
   osc.connect(synthFilter);
   osc.start();
   synthBgmOscs.push(osc);
  }
  let chordStep=0;
  if(synthBgmInterval)clearInterval(synthBgmInterval);
  synthBgmInterval=setInterval(()=>{
   if(!audioContext||!running||paused||!musicEnabled||radioPlaying||!bgmUnavailable)return;
   chordStep=(chordStep+1)%chordChords.length;
   const ch=chordChords[chordStep];
   synthBgmOscs.forEach((o,i)=>o.frequency.setTargetAtTime(ch[i],audioContext.currentTime,0.6));
  },3600);

  // Shared 2-second white noise buffer reused across all road, weather, and ambience loops
  const bufferSize=audioContext.sampleRate*2;
  sharedNoiseBuffer=audioContext.createBuffer(1,bufferSize,audioContext.sampleRate);
  const output=sharedNoiseBuffer.getChannelData(0);
  for(let i=0;i<bufferSize;i++){
   output[i]=Math.random()*2-1;
  }

  // Brake / Skid Screech Loop
  const brakeNoise=audioContext.createBufferSource();
  brakeNoise.buffer=sharedNoiseBuffer;
  brakeNoise.loop=true;
  const brakeFilter=audioContext.createBiquadFilter();
  brakeFilter.type="bandpass";
  brakeFilter.frequency.value=1120;
  brakeFilter.Q.value=4.2;
  brakeGain=audioContext.createGain();
  brakeGain.gain.value=0;
  brakeNoise.connect(brakeFilter);
  brakeFilter.connect(brakeGain);
  brakeGain.connect(audioBuses.vehicle);
  brakeNoise.start();

  // Tire Rolling & Asphalt Road Friction Loop
  const tireSrc=audioContext.createBufferSource();
  tireSrc.buffer=sharedNoiseBuffer;
  tireSrc.loop=true;
  tireRollFilter=audioContext.createBiquadFilter();
  tireRollFilter.type="bandpass";
  tireRollFilter.frequency.value=220;
  tireRollFilter.Q.value=0.8;
  tireRollGain=audioContext.createGain();
  tireRollGain.gain.value=0;
  tireSrc.connect(tireRollFilter);
  tireRollFilter.connect(tireRollGain);
  tireRollGain.connect(audioBuses.vehicle);
  tireSrc.start();

  // Gravel / Rough Shoulder Loop
  const gravSrc=audioContext.createBufferSource();
  gravSrc.buffer=sharedNoiseBuffer;
  gravSrc.loop=true;
  gravelFilter=audioContext.createBiquadFilter();
  gravelFilter.type="bandpass";
  gravelFilter.frequency.value=640;
  gravelFilter.Q.value=1.5;
  gravelGain=audioContext.createGain();
  gravelGain.gain.value=0;
  gravSrc.connect(gravelFilter);
  gravelFilter.connect(gravelGain);
  gravelGain.connect(audioBuses.vehicle);
  gravSrc.start();

  // Wet-Road Tire Spray Loop
  const wetSrc=audioContext.createBufferSource();
  wetSrc.buffer=sharedNoiseBuffer;
  wetSrc.loop=true;
  wetSprayFilter=audioContext.createBiquadFilter();
  wetSprayFilter.type="highpass";
  wetSprayFilter.frequency.value=1500;
  wetSprayGain=audioContext.createGain();
  wetSprayGain.gain.value=0;
  wetSrc.connect(wetSprayFilter);
  wetSprayFilter.connect(wetSprayGain);
  wetSprayGain.connect(audioBuses.vehicle);
  wetSrc.start();

  // Rain & Storm Wind Loops
  const rainNoise=audioContext.createBufferSource();
  rainNoise.buffer=sharedNoiseBuffer;
  rainNoise.loop=true;
  rainAudioFilter=audioContext.createBiquadFilter();
  rainAudioFilter.type="lowpass";
  rainAudioFilter.frequency.value=720;
  rainAudioGain=audioContext.createGain();
  rainAudioGain.gain.value=0;
  rainNoise.connect(rainAudioFilter);
  rainAudioFilter.connect(rainAudioGain);
  rainAudioGain.connect(audioBuses.weather);
  rainNoise.start();

  const stormSrc=audioContext.createBufferSource();
  stormSrc.buffer=sharedNoiseBuffer;
  stormSrc.loop=true;
  const stormFlt=audioContext.createBiquadFilter();
  stormFlt.type="bandpass";
  stormFlt.frequency.value=320;
  stormFlt.Q.value=1.4;
  stormWindGain=audioContext.createGain();
  stormWindGain.gain.value=0;
  stormSrc.connect(stormFlt);
  stormFlt.connect(stormWindGain);
  stormWindGain.connect(audioBuses.weather);
  stormSrc.start();

  // Turbocharger Whistle Oscillator
  turboOsc=audioContext.createOscillator();
  turboGain=audioContext.createGain();
  turboOsc.type="sine";
  turboOsc.frequency.value=1800;
  turboGain.gain.value=0;
  turboOsc.connect(turboGain);
  turboGain.connect(audioBuses.engine);
  turboOsc.start();

  // Environmental Ambience Beds (Urban City Murmur, Forest Breeze, Kaptai Lakeside Water)
  const ambSrc=audioContext.createBufferSource();
  ambSrc.buffer=sharedNoiseBuffer;
  ambSrc.loop=true;
  urbanAmbFilter=audioContext.createBiquadFilter();
  urbanAmbFilter.type="lowpass";
  urbanAmbFilter.frequency.value=310;
  urbanAmbGain=audioContext.createGain();
  urbanAmbGain.gain.value=0;
  ambienceGain=urbanAmbGain;
  ambSrc.connect(urbanAmbFilter);
  urbanAmbFilter.connect(urbanAmbGain);
  urbanAmbGain.connect(audioBuses.environment);
  ambSrc.start();

  const forSrc=audioContext.createBufferSource();
  forSrc.buffer=sharedNoiseBuffer;
  forSrc.loop=true;
  forestWindFilter=audioContext.createBiquadFilter();
  forestWindFilter.type="bandpass";
  forestWindFilter.frequency.value=480;
  forestWindFilter.Q.value=1.2;
  forestWindGain=audioContext.createGain();
  forestWindGain.gain.value=0;
  forSrc.connect(forestWindFilter);
  forestWindFilter.connect(forestWindGain);
  forestWindGain.connect(audioBuses.environment);
  forSrc.start();

  const watSrc=audioContext.createBufferSource();
  watSrc.buffer=sharedNoiseBuffer;
  watSrc.loop=true;
  waterAmbFilter=audioContext.createBiquadFilter();
  waterAmbFilter.type="lowpass";
  waterAmbFilter.frequency.value=560;
  waterAmbGain=audioContext.createGain();
  waterAmbGain.gain.value=0;
  watSrc.connect(waterAmbFilter);
  waterAmbFilter.connect(waterAmbGain);
  waterAmbGain.connect(audioBuses.environment);
  watSrc.start();

  // High-Speed Wind Rush Loop
  const wSrc=audioContext.createBufferSource();
  wSrc.buffer=sharedNoiseBuffer;wSrc.loop=true;
  windFilter=audioContext.createBiquadFilter();
  windFilter.type="bandpass";windFilter.frequency.value=520;windFilter.Q.value=0.9;
  windGain=audioContext.createGain();
  windGain.gain.value=0;
  wSrc.connect(windFilter);windFilter.connect(windGain);windGain.connect(audioBuses.vehicle);
  wSrc.start();

  // Pooled Spatialized Nearest-Traffic Rumble Node
  const thSrc=audioContext.createBufferSource();
  thSrc.buffer=sharedNoiseBuffer;thSrc.loop=true;
  trafficHumFilter=audioContext.createBiquadFilter();
  trafficHumFilter.type="lowpass";trafficHumFilter.frequency.value=220;
  trafficHumGain=audioContext.createGain();
  trafficHumGain.gain.value=0;
  thSrc.connect(trafficHumFilter);
  trafficHumFilter.connect(trafficHumGain);
  if(typeof audioContext.createStereoPanner==="function"){
   trafficHumPanner=audioContext.createStereoPanner();
   trafficHumGain.connect(trafficHumPanner);
   trafficHumPanner.connect(audioBuses.traffic);
  }else{
   trafficHumGain.connect(audioBuses.traffic);
  }
  thSrc.start();

  // Pooled Spatialized Police Pursuit Siren Node
  policeSirenOsc=audioContext.createOscillator();
  policeSirenOsc.type="triangle";
  policeSirenOsc.frequency.value=720;
  policeSirenGain=audioContext.createGain();
  policeSirenGain.gain.value=0;
  policeSirenOsc.connect(policeSirenGain);
  if(typeof audioContext.createStereoPanner==="function"){
   policeSirenPanner=audioContext.createStereoPanner();
   policeSirenGain.connect(policeSirenPanner);
   policeSirenPanner.connect(audioBuses.traffic);
  }else{
   policeSirenGain.connect(audioBuses.traffic);
  }
  policeSirenOsc.start();

  applyAudioMixer();
 }catch(e){
  console.warn("Audio unavailable",e);
 }
}

function engineOn(){
 initAudio();
 if(audioContext?.state==="suspended"){
  audioContext.resume().catch(()=>{});
 }
 updateBGM();
}

function silenceContinuousAudio(){
 if(!audioContext)return;
 const now=audioContext.currentTime;
 if(engineGain)engineGain.gain.setTargetAtTime(0,now,0.06);
 if(brakeGain)brakeGain.gain.setTargetAtTime(0,now,0.06);
 if(tireRollGain)tireRollGain.gain.setTargetAtTime(0,now,0.06);
 if(gravelGain)gravelGain.gain.setTargetAtTime(0,now,0.06);
 if(wetSprayGain)wetSprayGain.gain.setTargetAtTime(0,now,0.06);
 if(rainAudioGain)rainAudioGain.gain.setTargetAtTime(0,now,0.08);
 if(stormWindGain)stormWindGain.gain.setTargetAtTime(0,now,0.08);
 if(turboGain)turboGain.gain.setTargetAtTime(0,now,0.06);
 if(urbanAmbGain)urbanAmbGain.gain.setTargetAtTime(0,now,0.08);
 if(forestWindGain)forestWindGain.gain.setTargetAtTime(0,now,0.08);
 if(waterAmbGain)waterAmbGain.gain.setTargetAtTime(0,now,0.08);
 if(windGain)windGain.gain.setTargetAtTime(0,now,0.06);
 if(trafficHumGain)trafficHumGain.gain.setTargetAtTime(0,now,0.06);
 if(policeSirenGain)policeSirenGain.gain.setTargetAtTime(0,now,0.06);
 if(typeof coastalSurfGain!=="undefined"&&coastalSurfGain)coastalSurfGain.gain.setTargetAtTime(0,now,0.08);
 if(typeof waterfallAudioGain!=="undefined"&&waterfallAudioGain)waterfallAudioGain.gain.setTargetAtTime(0,now,0.08);
 if(typeof forestCicadaGain!=="undefined"&&forestCicadaGain)forestCicadaGain.gain.setTargetAtTime(0,now,0.08);
}

function playEngineStartSound(){
 if(!audioContext||paused||!running)return;
 try{
  const now=audioContext.currentTime;
  const vType=vehicles[selectedVehicle]?.type||"car";
  if(vType==="ebike_rick"){
   const osc=audioContext.createOscillator();
   const g=audioContext.createGain();
   osc.type="sine";
   osc.frequency.setValueAtTime(340,now);
   osc.frequency.exponentialRampToValueAtTime(680,now+0.25);
   g.gain.setValueAtTime(Math.max(0.002,0.03*sfxVolume),now);
   g.gain.exponentialRampToValueAtTime(0.0002,now+0.28);
   osc.connect(g);g.connect(audioBuses.engine||audioContext.destination);
   osc.start(now);osc.stop(now+0.3);
   return;
  }
  const osc=audioContext.createOscillator();
  const flt=audioContext.createBiquadFilter();
  const g=audioContext.createGain();
  osc.type="sawtooth";
  const base=vType==="bike"?75:(vType==="coach"||vType==="covered_van"?32:46);
  osc.frequency.setValueAtTime(base*0.7,now);
  osc.frequency.linearRampToValueAtTime(base*1.65,now+0.36);
  osc.frequency.exponentialRampToValueAtTime(base,now+0.68);
  flt.type="lowpass";flt.frequency.value=320;
  g.gain.setValueAtTime(Math.max(0.003,0.045*sfxVolume),now);
  g.gain.exponentialRampToValueAtTime(0.0005,now+0.72);
  osc.connect(flt);flt.connect(g);g.connect(audioBuses.engine||audioContext.destination);
  osc.start(now);osc.stop(now+0.74);
 }catch(_){}
}

function playGearShiftSound(isUp=true,isSelector=false){
 if(!audioContext||!running||paused)return;
 try{
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator();
  const g=audioContext.createGain();
  osc.type="triangle";
  osc.frequency.setValueAtTime(isSelector?190:(isUp?260:175),now);
  osc.frequency.exponentialRampToValueAtTime(75,now+0.075);
  g.gain.setValueAtTime(Math.max(0.002,0.038*sfxVolume),now);
  g.gain.exponentialRampToValueAtTime(0.0002,now+0.085);
  osc.connect(g);g.connect(audioBuses.vehicle||audioContext.destination);
  osc.start(now);osc.stop(now+0.09);
 }catch(_){}
}

function playHandbrakeSound(engaged=true){
 if(!audioContext||!running||paused)return;
 try{
  const now=audioContext.currentTime;
  const steps=engaged?3:1;
  for(let k=0;k<steps;k++){
   const osc=audioContext.createOscillator();
   const g=audioContext.createGain();
   osc.type="square";
   osc.frequency.setValueAtTime(engaged?(480+k*95):320,now+k*0.032);
   g.gain.setValueAtTime(Math.max(0.002,0.022*sfxVolume),now+k*0.032);
   g.gain.exponentialRampToValueAtTime(0.0002,now+k*0.032+0.028);
   osc.connect(g);g.connect(audioBuses.vehicle||audioContext.destination);
   osc.start(now+k*0.032);osc.stop(now+k*0.032+0.03);
  }
 }catch(_){}
}

function playBirdChirp(){
 if(!audioContext||!running||paused)return;
 try{
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator();
  const g=audioContext.createGain();
  const f0=2100+Math.random()*900;
  osc.type="sine";
  osc.frequency.setValueAtTime(f0,now);
  osc.frequency.exponentialRampToValueAtTime(f0*1.32,now+0.06);
  osc.frequency.exponentialRampToValueAtTime(f0*0.92,now+0.13);
  g.gain.setValueAtTime(0.0005,now);
  g.gain.linearRampToValueAtTime(Math.max(0.002,0.014*sfxVolume),now+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,now+0.15);
  osc.connect(g);
  connectSpatialOrBus(g,audioBuses.environment||audioContext.destination,(Math.random()-0.5)*1.4);
  osc.start(now);osc.stop(now+0.16);
 }catch(_){}
}

function updateEngine(){
 if(!audioContext||!engineOsc1)return;

 const now=audioContext.currentTime;
 const active=running&&!paused&&!photoMode;
 const tune=vehicleTunes[selectedVehicle]||{turbo:0};
 const vTypeAudio=vehicles[selectedVehicle]?.type||"car";
 const absSpeed=Math.abs(speed);
 const engineAlive=active&&fuel>0&&damage<100&&engineStallTimer<=0;

 // 1. Realistic Player Engine Sound driven by actual engineRPM, gear, throttleInput, and vehicle type
 const rpmNorm=THREE.MathUtils.clamp((engineRPM-700)/7100,0,1);
 const isElectric=(vTypeAudio==="ebike_rick");
 const typePitch=vTypeAudio==="bike"?1.48:(vTypeAudio==="cng"?1.28:(vTypeAudio==="leguna"?1.12:(vTypeAudio==="coach"||vTypeAudio==="covered_van"||vTypeAudio==="minibus"||vTypeAudio==="truck"?0.66:1.0)));
 const loadBoost=throttleInput*7.5+(nitroActive?18:0)+(tune.turbo*2.2);
 const baseFreq=isElectric
  ?(110+absSpeed*7.5)
  :((34+rpmNorm*74+loadBoost)*typePitch);

 if(isElectric){
  engineOsc1.type="sine";
  engineOsc2.type="sine";
 }else{
  engineOsc1.type="sawtooth";
  engineOsc2.type="triangle";
 }

 engineOsc1.frequency.setTargetAtTime(baseFreq,now,0.055);
 engineOsc2.frequency.setTargetAtTime(baseFreq*(isElectric?2.0:2.01),now,0.055);
 if(engineOsc3)engineOsc3.frequency.setTargetAtTime(baseFreq*(isElectric?3.0:3.02),now,0.055);
 if(engineOscSub)engineOscSub.frequency.setTargetAtTime(baseFreq*0.5,now,0.055);

 // Exhaust crackle/pop on off-throttle decel in Sport+/Drift
 if(engineAlive&&gear==="D"&&lastThrottleState&&!accelerator&&absSpeed>65&&(driveMode==="sport"||driveMode==="drift")){
  playExhaustPop();
 }
 lastThrottleState=accelerator;

 const inTunnelAudio=isInKarnaphuliTunnel(distance);
 const inCabinAudio=(typeof cameraMode!=="undefined"&&cameraMode===0&&!photoMode);
 const cabinExtDamp=inCabinAudio?0.60:1.0;
 const filterCutoff=(isElectric
  ?(280+absSpeed*9)
  :(115+rpmNorm*340+throttleInput*145+(nitroActive?85:0)+(tune.turbo*28)))*(inTunnelAudio?1.42:(inCabinAudio?0.74:1.0));
 engineFilter.frequency.setTargetAtTime(filterCutoff,now,0.08);
 engineFilter.Q.setTargetAtTime(inTunnelAudio?6.2:(vTypeAudio==="cng"?4.2:2.5),now,0.1);

 const idleLevel=isElectric?0.004:0.019;
 const loadLevel=throttleInput*(isElectric?0.016:0.022)+(rpmNorm*0.020);
 const targetVol=engineAlive?(idleLevel+loadLevel)*sfxVolume:0;
 engineGain.gain.setTargetAtTime(targetVol,now,0.09);
 if(window._tunnelEchoWet){
  window._tunnelEchoWet.gain.setTargetAtTime(inTunnelAudio&&engineAlive?0.42:0.0,now,0.18);
 }

 // 2. Vehicle Movement, Tire Rolling, Gravel, Wet Spray, Brake/Skid & Wind Audio
 const areaNow=getArea(distance);
 const speedNorm=Math.min(1,absSpeed/170);
 const isWetWeather=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const isStormWeather=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const onBridgeAudio=!inTunnelAudio&&(areaNow.zone==="dohazari"||Math.abs(distance-17900)<350||Math.abs(distance-34200)<180||currentSurfaceRoadState.onFlyover);
 const tunnelDamp=inTunnelAudio?0.25:1.0;
 if(window._cabinMuffleFilter&&audioContext){
  window._cabinMuffleFilter.frequency.setTargetAtTime(inCabinAudio?1380:20000,now,0.12);
 }

 if(tireRollGain&&tireRollFilter){
  const rollOn=active&&absSpeed>2.5&&!currentSurfaceRoadState.onDirt;
  const wearNoise=1+(tireWear/100)*0.35;
  const surfacePitch=onBridgeAudio?1.18:((areaNow.zone==="hathazari"||areaNow.zone==="raozan"||areaNow.zone==="dohazari")?0.88:1.0);
  tireRollFilter.frequency.setTargetAtTime((160+absSpeed*3.4)*surfacePitch,now,0.12);
  tireRollGain.gain.setTargetAtTime(rollOn?(0.004+speedNorm*0.022)*wearNoise*(onBridgeAudio?1.15:1.0)*(inCabinAudio?0.68:1.0)*sfxVolume:0,now,0.10);
 }
 if(gravelGain&&gravelFilter){
  const gravOn=active&&absSpeed>2.5&&currentSurfaceRoadState.onDirt;
  gravelFilter.frequency.setTargetAtTime(480+absSpeed*4.2,now,0.10);
  gravelGain.gain.setTargetAtTime(gravOn?(0.010+speedNorm*0.028)*sfxVolume:0,now,0.08);
 }
 if(wetSprayGain&&wetSprayFilter){
  const wetOn=active&&absSpeed>8&&!inTunnelAudio&&(currentSurfaceRoadState.inPuddle||(isWetWeather&&!currentSurfaceRoadState.onFlyover));
  const puddleMult=currentSurfaceRoadState.inPuddle?1.65:(isStormWeather?1.25:0.85);
  wetSprayFilter.frequency.setTargetAtTime(1250+absSpeed*6.5,now,0.12);
  wetSprayGain.gain.setTargetAtTime(wetOn?Math.min(0.042,(0.005+speedNorm*0.024)*puddleMult)*sfxVolume:0,now,0.10);
 }

 const isDrifting=driveMode==="drift"&&Math.abs(smoothSteer)>0.45&&absSpeed>38;
 const isScreeching=active&&((braking||handbrake)&&absSpeed>22||isDrifting);
 if(brakeGain)brakeGain.gain.setTargetAtTime(isScreeching?0.022*sfxVolume:0,now,0.07);

 if(turboOsc&&turboGain){
  const hasTurbo=(tune.turbo>0)||nitroActive;
  const spool=(engineAlive&&hasTurbo&&accelerator&&absSpeed>32)?Math.min(1,(absSpeed-30)/130):0;
  turboOsc.frequency.setTargetAtTime(1600+spool*2600+(nitroActive?700:0),now,0.08);
  turboGain.gain.setTargetAtTime(spool*0.009*sfxVolume,now,0.1);
 }

 if(windGain&&windFilter){
  const elevWind=inTunnelAudio?0.35:(playerY>20?1.25:1.0);
  const windRatio=(active&&absSpeed>55)?Math.pow(Math.min(1,(absSpeed-55)/135),1.4):0;
  windFilter.frequency.setTargetAtTime(360+absSpeed*3.6,now,0.15);
  windGain.gain.setTargetAtTime(windRatio*0.026*elevWind*(inCabinAudio?0.55:1.0)*sfxVolume,now,0.16);
 }

 // 3. Weather Audio (Light Rain, Heavy Rain, Thunderstorm, Kalboishakhi)
 if(rainAudioGain&&rainAudioFilter){
  let rainTarget=0;
  let rainCutoff=700;
  if(running&&!paused){
   if(weather==="rain"){rainTarget=0.016;rainCutoff=820;}
   else if(weather==="heavy_rain"){rainTarget=0.030;rainCutoff=1050;}
   else if(weather==="thunderstorm"){rainTarget=0.036;rainCutoff=1200;}
   else if(weather==="kalboishakhi"){rainTarget=0.038;rainCutoff=1250;}
  }
  rainAudioFilter.frequency.setTargetAtTime(rainCutoff,now,0.25);
  rainAudioGain.gain.setTargetAtTime(rainTarget*tunnelDamp*(inCabinAudio?0.62:1.0)*sfxVolume,now,0.25);
 }
 if(stormWindGain){
  let stormTarget=0;
  if(running&&!paused){
   if(weather==="kalboishakhi")stormTarget=0.026;
   else if(weather==="thunderstorm")stormTarget=0.022;
   else if(weather==="heavy_rain")stormTarget=0.014;
   else if(weather==="overcast"||weather==="cloudy"||weather==="fog")stormTarget=0.004;
  }
  stormWindGain.gain.setTargetAtTime(stormTarget*tunnelDamp*(inCabinAudio?0.56:1.0)*sfxVolume,now,0.35);
 }

 // 4. Context-Aware Bangladesh Environmental Audio (City vs Suburban vs Rural vs Hill/Forest vs Lake/Coastal)
 const brTheme=activeBranch?.theme||"";
 const isMountainOrForest=(areaNow.style==="mountain"||areaNow.style==="foothills"||areaNow.style==="hill_urban"||areaNow.zone==="chunati"||brTheme==="crb"||brTheme==="foys"||brTheme==="kaptai_dam"||brTheme==="sitakunda"||brTheme==="bandarban");
 const isWaterZone=(areaNow.zone==="kaptai"||areaNow.zone==="rangamati"||areaNow.zone==="dohazari"||areaNow.zone==="coxsbazar"||areaNow.zone==="marinedrive"||areaNow.zone==="inani"||brTheme==="foys"||brTheme==="kaptai_dam"||brTheme==="beach");
 const isRuralZone=(areaNow.zone==="hathazari"||areaNow.zone==="raozan"||areaNow.zone==="patiya"||areaNow.zone==="dohazari"||areaNow.zone==="chakaria");
 const isSuburban=(areaNow.zone==="oxygen"||areaNow.zone==="cu_gate");
 const urbanWeight=isMountainOrForest?0.05:(isRuralZone?0.20:(isSuburban?0.48:1.0));
 const forestWeight=isMountainOrForest?1.0:(isRuralZone?0.68:(isSuburban?0.36:0.08));
 const waterWeight=isWaterZone?1.0:0.0;

 if(urbanAmbGain){
  const uTarget=active?(0.011*urbanWeight*(areaNow.density||0.8)*tunnelDamp*cabinExtDamp*sfxVolume):0;
  urbanAmbGain.gain.setTargetAtTime(uTarget,now,0.55);
 }
 if(forestWindGain){
  const fTarget=active?(0.012*forestWeight*tunnelDamp*cabinExtDamp*sfxVolume):0;
  forestWindGain.gain.setTargetAtTime(fTarget,now,0.55);
 }
 if(waterAmbGain){
  const wTarget=active?(0.010*waterWeight*tunnelDamp*cabinExtDamp*sfxVolume):0;
  waterAmbGain.gain.setTargetAtTime(wTarget,now,0.55);
 }

 // Occasional subtle birds in Hill/Forest/Rural zones & distant horns in Chattogram City
 const nowMs=performance.now();
 if(active&&(isMountainOrForest||isRuralZone)&&!isStormWeather&&timeOfDay!=="night"&&nowMs-lastEnvBirdTime>5200){
  lastEnvBirdTime=nowMs+Math.random()*3500;
  if(Math.random()<0.65)playBirdChirp();
 }
 if(active&&urbanWeight>0.6&&nowMs-lastEnvDistantHornTime>6800){
  lastEnvDistantHornTime=nowMs+Math.random()*4200;
  if(Math.random()<0.45)playDistantCityHorn();
 }

 // 5. Pooled Spatialized Traffic Rumble & Police Pursuit Siren
 if(trafficHumGain){
  let nearestD2=Infinity,nearestCar=null;
  for(let i=0;i<traffic.length;i++){
   const c=traffic[i];
   if(!c||!c.group.visible)continue;
   const dx=c.x-player.position.x;
   const dz=(c.worldZPos??c.z)-player.position.z;
   const d2=dx*dx+dz*dz;
   if(d2<nearestD2){nearestD2=d2;nearestCar=c;}
  }
  if(active&&nearestCar&&nearestD2<3025){
   const sp=computeSpatialPanAndAtten(nearestCar.x,nearestCar.worldZPos??nearestCar.z,55);
   const heavyBoost=(nearestCar.type==="BUS"||nearestCar.type==="CITYBUS"||nearestCar.type==="TRUCK"||nearestCar.type==="CONTAINER")?1.45:1.0;
   trafficHumGain.gain.setTargetAtTime(sp.atten*0.018*heavyBoost*sfxVolume,now,0.1);
   if(trafficHumPanner)trafficHumPanner.pan.setTargetAtTime(sp.pan,now,0.08);
  }else{
   trafficHumGain.gain.setTargetAtTime(0,now,0.12);
  }
 }

 if(policeSirenGain&&policeSirenOsc){
  let nearestPolice=null,nearestPD2=Infinity;
  for(let i=0;i<pursuitUnits.length;i++){
   const pu=pursuitUnits[i];
   if(!pu||!pu.group.visible)continue;
   const dx=pu.x-player.position.x;
   const dz=(pu.worldZPos??pu.z)-player.position.z;
   const d2=dx*dx+dz*dz;
   if(d2<nearestPD2){nearestPD2=d2;nearestPolice=pu;}
  }
  if(active&&nearestPolice&&nearestPD2<19600){
   const sp=computeSpatialPanAndAtten(nearestPolice.x,nearestPolice.worldZPos??nearestPolice.z,140);
   const wail=860+Math.sin(nowMs*0.0075)*210;
   policeSirenOsc.frequency.setTargetAtTime(wail,now,0.04);
   policeSirenGain.gain.setTargetAtTime(sp.atten*0.032*sfxVolume,now,0.08);
   if(policeSirenPanner)policeSirenPanner.pan.setTargetAtTime(sp.pan,now,0.08);
  }else{
   policeSirenGain.gain.setTargetAtTime(0,now,0.1);
  }
 }

 // 6. Reverse Gear Warning Beep
 if(active&&gear==="R"&&!parked&&speed<-1.5&&nowMs-lastReverseBeepTime>750){
  lastReverseBeepTime=nowMs;
  try{
   const osc=audioContext.createOscillator();
   const g=audioContext.createGain();
   osc.type="sine";osc.frequency.setValueAtTime(1180,now);
   g.gain.setValueAtTime(Math.max(0.001,0.022*sfxVolume),now);
   g.gain.exponentialRampToValueAtTime(0.0002,now+0.16);
   osc.connect(g);g.connect(audioBuses.vehicle||audioContext.destination);
   osc.start(now);osc.stop(now+0.17);
  }catch(_){}
 }
}

function startHorn(){
 initAudio();
 if(!audioContext||activeHornNodes)return;
 if(audioContext.state==="suspended")audioContext.resume().catch(()=>{});

 const now=audioContext.currentTime;
 const vType=vehicles[selectedVehicle]?.type||"car";
 const osc1=audioContext.createOscillator();
 const osc2=audioContext.createOscillator();
 const filter=audioContext.createBiquadFilter();
 const gain=audioContext.createGain();

 osc1.type="sawtooth";
 osc2.type="sawtooth";
 if(vType==="coach"||vType==="covered_van"||vType==="minibus"||vType==="truck"){
  osc1.frequency.setValueAtTime(195,now);
  osc2.frequency.setValueAtTime(246,now);
 }else if(vType==="bike"){
  osc1.type="square";osc2.type="triangle";
  osc1.frequency.setValueAtTime(620,now);
  osc2.frequency.setValueAtTime(624,now);
 }else if(vType==="cng"||vType==="ebike_rick"){
  osc1.frequency.setValueAtTime(510,now);
  osc2.frequency.setValueAtTime(640,now);
 }else{
  osc1.frequency.setValueAtTime(410,now);
  osc2.frequency.setValueAtTime(515,now);
 }

 filter.type="lowpass";
 filter.frequency.setValueAtTime(1400,now);

 gain.gain.setValueAtTime(0.001,now);
 gain.gain.exponentialRampToValueAtTime(Math.max(0.002,0.065*sfxVolume),now+0.03);

 osc1.connect(filter);
 osc2.connect(filter);
 filter.connect(gain);
 gain.connect(audioBuses.vehicle||audioContext.destination);

 osc1.start(now);
 osc2.start(now);

 activeHornNodes={osc1,osc2,gain};
}

function stopHorn(){
 if(!audioContext||!activeHornNodes)return;
 const now=audioContext.currentTime;
 const {osc1,osc2,gain}=activeHornNodes;
 activeHornNodes=null;

 gain.gain.cancelScheduledValues(now);
 gain.gain.setValueAtTime(Math.max(gain.gain.value,0.001),now);
 gain.gain.exponentialRampToValueAtTime(0.0001,now+0.05);

 setTimeout(()=>{
  try{osc1.stop();osc2.stop();osc1.disconnect();osc2.disconnect();}catch(e){}
 },65);
}

let lastTrafficHonkTime=0;
function playBusAirHorn(wx,wz){
 if(!audioContext||paused||!running)return;
 if(performance.now()-lastTrafficHonkTime<1800)return;
 lastTrafficHonkTime=performance.now();
 try{
  const now=audioContext.currentTime;
  let atten=1.0,pan=0;
  if(Number.isFinite(wx)&&Number.isFinite(wz)){
   const sp=computeSpatialPanAndAtten(wx,wz,65);
   atten=sp.atten;pan=sp.pan;
   if(atten<=0.03)return;
  }
  const gain=audioContext.createGain();
  gain.gain.setValueAtTime(Math.max(0.003,0.075*sfxVolume*atten),now);
  gain.gain.exponentialRampToValueAtTime(0.0005,now+0.55);
  connectSpatialOrBus(gain,audioBuses.traffic||audioContext.destination,pan);
  const dopplerShift=(Number.isFinite(wz)&&Math.abs(wz-player.position.z)>1)?THREE.MathUtils.clamp(1.0+((wz<player.position.z?1:-1)*(speed/3.6)*0.0028),0.86,1.14):1.0;
  for(const freq of [185,233,277]){
   const osc=audioContext.createOscillator();
   osc.type="sawtooth";
   osc.frequency.setValueAtTime(freq*dopplerShift,now);
   osc.connect(gain);
   osc.start(now);
   osc.stop(now+0.56);
  }
 }catch(_){}
}

function playTrafficHonk(wx,wz,f1=440){
 if(!audioContext||paused||!running)return;
 if(performance.now()-lastTrafficHonkTime<1350)return;
 lastTrafficHonkTime=performance.now();
 try{
  const now=audioContext.currentTime;
  let atten=1.0,pan=0;
  if(Number.isFinite(wx)&&Number.isFinite(wz)){
   const sp=computeSpatialPanAndAtten(wx,wz,55);
   atten=sp.atten;pan=sp.pan;
   if(atten<=0.03)return;
  }
  const osc=audioContext.createOscillator();
  const gain=audioContext.createGain();
  const dopplerShift=(Number.isFinite(wz)&&Math.abs(wz-player.position.z)>1)?THREE.MathUtils.clamp(1.0+((wz<player.position.z?1:-1)*(speed/3.6)*0.0028),0.86,1.14):1.0;
  osc.type="triangle";
  osc.frequency.setValueAtTime(f1*dopplerShift,now);
  gain.gain.setValueAtTime(Math.max(0.002,0.045*sfxVolume*atten),now);
  gain.gain.exponentialRampToValueAtTime(0.0005,now+0.22);
  osc.connect(gain);
  connectSpatialOrBus(gain,audioBuses.traffic||audioContext.destination,pan);
  osc.start(now);
  osc.stop(now+0.24);
 }catch(_){}
}

let _lastBumpThumpTime=0;
function playBumpThumpSound(intensity=0.7){
 if(!audioContext||paused||!running)return;
 const nowMs=performance.now();
 if(nowMs-_lastBumpThumpTime<140)return;
 _lastBumpThumpTime=nowMs;
 try{
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator();
  const gain=audioContext.createGain();
  osc.type="sine";
  osc.frequency.setValueAtTime(72+intensity*24,now);
  osc.frequency.exponentialRampToValueAtTime(28,now+0.13);
  gain.gain.setValueAtTime(Math.max(0.004,0.085*Math.min(1.4,intensity)*sfxVolume),now);
  gain.gain.exponentialRampToValueAtTime(0.0002,now+0.14);
  osc.connect(gain);
  gain.connect(audioBuses.vehicle||audioContext.destination);
  osc.start(now);
  osc.stop(now+0.15);
 }catch(_){}
}

function playVehicleTypeHorn(vType,wx,wz){
 if(vType==="BUS"||vType==="CITYBUS"||vType==="TRUCK"||vType==="CONTAINER"){
  playBusAirHorn(wx,wz);
 }else if(vType==="RICKSHAW"){
  playRickshawBell(wx,wz);
 }else if(vType==="CNG"||vType==="TOMTOM"||vType==="LEGUNA"){
  playTrafficHonk(wx,wz,540);
 }else if(vType==="BIKE"){
  playTrafficHonk(wx,wz,660);
 }else{
  playTrafficHonk(wx,wz,440);
 }
}

function playDistantCityHorn(){
 if(!audioContext||paused||!running)return;
 try{
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator();
  const flt=audioContext.createBiquadFilter();
  const gain=audioContext.createGain();
  osc.type="triangle";
  osc.frequency.setValueAtTime(Math.random()>0.5?520:390,now);
  flt.type="lowpass";flt.frequency.value=850;
  gain.gain.setValueAtTime(Math.max(0.001,0.012*sfxVolume),now);
  gain.gain.exponentialRampToValueAtTime(0.0001,now+0.18);
  osc.connect(flt);flt.connect(gain);
  connectSpatialOrBus(gain,audioBuses.environment||audioContext.destination,(Math.random()-0.5)*1.5);
  osc.start(now);osc.stop(now+0.19);
 }catch(_){}
}

function playPoliceChirp(){
 initAudio();
 if(!audioContext)return;
 const now=audioContext.currentTime;
 const osc=audioContext.createOscillator();
 const gain=audioContext.createGain();
 osc.type="square";
 osc.frequency.setValueAtTime(680,now);
 osc.frequency.linearRampToValueAtTime(1180,now+0.14);
 osc.frequency.linearRampToValueAtTime(680,now+0.28);
 gain.gain.setValueAtTime(Math.max(0.005,0.06*sfxVolume),now);
 gain.gain.exponentialRampToValueAtTime(0.0001,now+0.32);
 osc.connect(gain);
 gain.connect(audioBuses.traffic||audioContext.destination);
 osc.start(now);
 osc.stop(now+0.34);
}

function playSplashSound(){
 initAudio();
 if(!audioContext||paused||!running)return;
 if(performance.now()-lastSplashSfxTime<420)return;
 lastSplashSfxTime=performance.now();
 try{
  const now=audioContext.currentTime;
  const bufSize=Math.floor(audioContext.sampleRate*0.18);
  const buf=audioContext.createBuffer(1,bufSize,audioContext.sampleRate);
  const data=buf.getChannelData(0);
  for(let i=0;i<bufSize;i++)data[i]=(Math.random()*2-1)*(1-i/bufSize);
  const src=audioContext.createBufferSource();
  src.buffer=buf;
  const flt=audioContext.createBiquadFilter();
  flt.type="bandpass";flt.frequency.value=950;
  const g=audioContext.createGain();
  g.gain.setValueAtTime(Math.max(0.004,0.09*sfxVolume),now);
  g.gain.exponentialRampToValueAtTime(0.0005,now+0.18);
  src.connect(flt);flt.connect(g);g.connect(audioBuses.vehicle||audioContext.destination);
  src.start(now);
 }catch(_){}
}

function playBumpThump(){
 initAudio();
 if(!audioContext||paused||!running)return;
 try{
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator();
  const gain=audioContext.createGain();
  osc.type="sine";
  osc.frequency.setValueAtTime(92,now);
  osc.frequency.exponentialRampToValueAtTime(36,now+0.14);
  gain.gain.setValueAtTime(Math.max(0.005,0.12*sfxVolume),now);
  gain.gain.exponentialRampToValueAtTime(0.0005,now+0.15);
  osc.connect(gain);
  gain.connect(audioBuses.vehicle||audioContext.destination);
  osc.start(now);
  osc.stop(now+0.16);
 }catch(_){}
}

function playExhaustPop(){
 if(!audioContext||paused||!running)return;
 try{
  const now=audioContext.currentTime;
  for(let k=0;k<2;k++){
   const osc=audioContext.createOscillator();
   const gain=audioContext.createGain();
   osc.type="square";
   osc.frequency.setValueAtTime(110-k*22,now+k*0.09);
   osc.frequency.exponentialRampToValueAtTime(34,now+k*0.09+0.07);
   gain.gain.setValueAtTime(Math.max(0.002,0.04*sfxVolume),now+k*0.09);
   gain.gain.exponentialRampToValueAtTime(0.0001,now+k*0.09+0.08);
   osc.connect(gain);gain.connect(audioBuses.engine||audioContext.destination);
   osc.start(now+k*0.09);osc.stop(now+k*0.09+0.085);
  }
 }catch(_){}
}

function playPassingWhoosh(relSpeed){
 if(!audioContext||paused||!running)return;
 if(performance.now()-lastWhooshTime<900)return;
 lastWhooshTime=performance.now();
 try{
  const now=audioContext.currentTime;
  const dur=0.35;
  const bufSize=Math.floor(audioContext.sampleRate*dur);
  const buf=audioContext.createBuffer(1,bufSize,audioContext.sampleRate);
  const data=buf.getChannelData(0);
  for(let i=0;i<bufSize;i++){
   const env=Math.sin((i/bufSize)*Math.PI);
   data[i]=(Math.random()*2-1)*env;
  }
  const src=audioContext.createBufferSource();
  src.buffer=buf;
  const flt=audioContext.createBiquadFilter();
  flt.type="bandpass";
  flt.frequency.setValueAtTime(650,now);
  flt.frequency.exponentialRampToValueAtTime(180,now+dur);
  const g=audioContext.createGain();
  g.gain.setValueAtTime(Math.min(0.11,0.0009*relSpeed)*sfxVolume,now);
  src.connect(flt);flt.connect(g);g.connect(audioBuses.traffic||audioContext.destination);
  src.start(now);
 }catch(_){}
}

function playCrashSound(isMajor=false){
 initAudio();
 if(!audioContext)return;
 const now=audioContext.currentTime;

 const osc=audioContext.createOscillator();
 const gain=audioContext.createGain();

 osc.type="triangle";
 osc.frequency.setValueAtTime(isMajor?115:145,now);
 osc.frequency.exponentialRampToValueAtTime(24,now+(isMajor?0.38:0.25));

 gain.gain.setValueAtTime(Math.max(0.01,(isMajor?0.24:0.15)*sfxVolume),now);
 gain.gain.exponentialRampToValueAtTime(0.001,now+(isMajor?0.4:0.28));

 osc.connect(gain);
 gain.connect(audioBuses.vehicle||audioContext.destination);
 osc.start(now);
 osc.stop(now+0.42);
}

function playTickSound(high=true){
 if(!audioContext||paused||!running)return;
 const now=audioContext.currentTime;
 const osc=audioContext.createOscillator();
 const gain=audioContext.createGain();

 osc.type="sine";
 osc.frequency.setValueAtTime(high?950:720,now);
 gain.gain.setValueAtTime(Math.max(0.001,0.015*sfxVolume),now);
 gain.gain.exponentialRampToValueAtTime(0.0001,now+0.025);

 osc.connect(gain);
 gain.connect(audioBuses.ui||audioContext.destination);
 osc.start(now);
 osc.stop(now+0.03);
}

/* =========================================================
   PLAYER VEHICLE PHYSICS (COLLISIONS, WATERLOGGING, FUEL RECOVERY)
   ========================================================= */

const GEAR_RATIOS=[0,3.35,2.08,1.44,1.08,0.86,0.70];
const UPSHIFT_KMH=[0,28,56,88,122,158,999];
const DOWNSHIFT_KMH=[0,0,18,42,70,102,138];

function sanitizePhysicsState(){
 if(!Number.isFinite(speed))speed=0;
 if(!Number.isFinite(lateralVel))lateralVel=0;
 if(!Number.isFinite(carYawOffset))carYawOffset=0;
 if(!Number.isFinite(smoothSteer))smoothSteer=0;
 if(!Number.isFinite(bodyRoll))bodyRoll=0;
 if(!Number.isFinite(suspCompression))suspCompression=0;
 if(!Number.isFinite(suspVelocity))suspVelocity=0;
 if(!Number.isFinite(smoothSurfaceGrip)||smoothSurfaceGrip<=0)smoothSurfaceGrip=1.0;
 if(!Number.isFinite(handbrakeSlip))handbrakeSlip=0;
 if(!Number.isFinite(smoothLongG))smoothLongG=0;
 if(!Number.isFinite(roadOffset))roadOffset=-6.8;
 if(!Number.isFinite(velocityX))velocityX=0;
 if(!Number.isFinite(brakePressure))brakePressure=0;
 if(!Number.isFinite(throttleInput))throttleInput=0;
 if(!Number.isFinite(brakeInput))brakeInput=0;
 if(!Number.isFinite(steering))steering=0;
 if(!["P","R","N","D"].includes(gear))gear="D";
 if(!Number.isFinite(distance)||distance<0)distance=0;
 if(!Number.isFinite(worldX)||!Number.isFinite(worldZ)||!Number.isFinite(carHeading)||!Number.isFinite(playerY)){
  const safeM=Number.isFinite(distance)&&distance>=0?distance:0;
  const f=getRoadFrame(safeM);
  roadOffset=THREE.MathUtils.clamp(Number.isFinite(roadOffset)?roadOffset:-6.8,-10,10);
  worldX=f.cx+roadOffset*f.rightX;
  worldZ=f.z+roadOffset*f.rightZ;
  playerY=f.y;
  carHeading=f.angle;
  speed=0;
  lateralVel=0;
 }
}

// [Step 3 Physics] Pacejka-inspired lateral tire curve & 4-wheel spring-damper state
const _wheelSusp = {
 fl: { comp: 0, vel: 0 },
 fr: { comp: 0, vel: 0 },
 rl: { comp: 0, vel: 0 },
 rr: { comp: 0, vel: 0 }
};
function computePacejkaSlipFactor(slipAngleRad, peakGrip, isRear, isDriftMode) {
 const B = isDriftMode ? 6.2 : (isRear ? 8.8 : 10.2);
 const C = 1.42;
 const E = isDriftMode ? 0.65 : 0.45;
 const x = B * slipAngleRad;
 const curve = Math.sin(C * Math.atan(x - E * (x - Math.atan(x))));
 return peakGrip * curve;
}

function updatePlayer(frameDt){
 if(!Number.isFinite(frameDt)||frameDt<=0)return;
 const clampedFrameDt=Math.min(frameDt,0.05);
 const subSteps=Math.min(4,Math.max(1,Math.ceil(clampedFrameDt/0.012)));
 const dt=clampedFrameDt/subSteps;
 for(let step=0;step<subSteps;step++){
  updatePlayerStep(dt,step===subSteps-1);
 }
}

function updatePlayerStep(dt,isFinalStep){
 sanitizePhysicsState();
 const vehicle=getTunedVehicleStats();
 const area=getArea(distance);
 const isWet=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const isHeavyRain=(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
 const isMountain=(area.zone==="kaptai"||area.zone==="ghagra_sitapahar"||area.zone==="rangamati");
 const prevSpeed=speed;

 // Surface & Tire Grip Evaluation (smooth transitions across dry, wet, dirt/shoulder, puddle)
 const onLoopRamp=Boolean(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp);
 const onElevatedSurface=onFlyover||onExpresswayViaduct||onLoopRamp;
 const activeWEst=activeBranch?11.2:getZoneRoadWidth(distance);
 const onDirtShoulder=!onElevatedSurface&&Math.abs(roadOffset)>(activeWEst*0.5-0.6);
 let inPuddle=false;
 if(isWet&&!onElevatedSurface&&Math.abs(speed)>12){
  for(let wi=0;wi<waterlogZones.length;wi++){
   const wz=waterlogZones[wi];
   if(distance>=wz.startM&&distance<=wz.endM&&Math.sign(roadOffset)===wz.side&&Math.abs(roadOffset)>2.0){
    inPuddle=true;
    break;
   }
  }
 }
 currentSurfaceRoadState.onDirt=onDirtShoulder;
 currentSurfaceRoadState.inPuddle=inPuddle;
 currentSurfaceRoadState.onFlyover=onElevatedSurface;
 const isRural=(area.zone==="hathazari"||area.zone==="raozan"||area.zone==="dohazari");
 const isCoastal=(area.zone==="coxsbazar"||area.zone==="marinedrive"||area.zone==="inani"||(activeBranch&&activeBranch.theme==="beach"));
 const onBridge=!onElevatedSurface&&(area.zone==="dohazari"||Math.abs(distance-17900)<350||Math.abs(distance-34200)<180);
 let targetSurfaceGrip=1.0;
 if(inPuddle)targetSurfaceGrip=0.48;
 else if(onDirtShoulder)targetSurfaceGrip=(driveMode==="offroad")?0.78:0.62;
 else if(isHeavyRain)targetSurfaceGrip=0.68;
 else if(isWet)targetSurfaceGrip=0.78;
 else if(isRural)targetSurfaceGrip=0.95;
 else if(isCoastal)targetSurfaceGrip=0.93;
 if(onBridge)targetSurfaceGrip*=isWet?0.92:0.97;
 if(isMountain&&!onDirtShoulder&&driveMode!=="offroad")targetSurfaceGrip*=0.94;
 smoothSurfaceGrip=THREE.MathUtils.lerp(smoothSurfaceGrip,targetSurfaceGrip,Math.min(1,dt*7.5));
 let absActiveNow=false,tcsActiveNow=false,escActiveNow=false;

 const overheatPenalty=engineTemp>=114?0.74:1.0;
 const enginePenalty=(1-((100-componentHealth.engine)/100)*0.32)*overheatPenalty;
 const damagePenalty=(1-(damage/100)*0.35)*enginePenalty;
 const tireGripPenalty=1-(tireWear/100)*0.26-((100-componentHealth.tires)/100)*0.18;
 const hydroplaneRisk=(isHeavyRain&&Math.abs(speed)>84&&tireWear>15)?0.58:1.0;
 const gripFactor=THREE.MathUtils.clamp(
  smoothSurfaceGrip*tireGripPenalty*hydroplaneRisk*(vehicle.tireGripBonus||1.0),
  0.15,1.25
 );
 const brakeFadeFactor=brakeTemp>155?Math.max(0.55,1-(brakeTemp-155)/220):1.0;
 const wetBrakeFactor=(isWet?0.85:1.0)*(1-((100-componentHealth.brakes)/100)*0.22)*brakeFadeFactor;
 if(shiftCooldown>0)shiftCooldown=Math.max(0,shiftCooldown-dt);

 if(nitroActive&&nitro>0){
  nitro=Math.max(0,nitro-vehicle.nitroDrain*dt);
  if(nitro<=0){
   nitroActive=false;
   $("nitroBtn").classList.remove("active");
   showToast("NITRO DEPLETED");
  }
 }else if(!nitroActive&&accelerator){
  nitro=Math.min(vehicle.nitroCap,nitro+11*dt);
 }else if(!nitroActive){
  nitro=Math.min(vehicle.nitroCap,nitro+16*dt);
 }

 const brakeMult=vehicle.brake/95;
 let roadSlope=0;
 if(onFlyover){
  roadSlope=getFlyoverSlope(distance);
 }else if(onExpresswayViaduct){
  roadSlope=getExpresswaySlope(distance);
 }else if(onLoopRamp){
  roadSlope=getLoopRampSlope(ULTRA_ENGINE.activeLoopRamp,distance);
 }else if(activeBranch){
  const bP1=getBranchWorldPos(activeBranch,Math.max(activeBranch.entryM,distance-1.0));
  const bP2=getBranchWorldPos(activeBranch,Math.min(activeBranch.exitM,distance+1.0));
  roadSlope=Math.atan2(bP2.y-bP1.y,2.0);
 }else{
  roadSlope=getBaseRoadSlope(distance);
 }
 // True gravitational acceleration along slope (9.81 m/s^2 * 3.6 = 35.316 km/h/s, independent of mass)
 const slopeGravity=Math.sin(roadSlope)*35.316;

 if(gear==="D"){
  if(transmissionMode==="manual"){
   autoGear=clampInt(manualGear,1,6);
  }else{
   const absSpd=Math.abs(speed);
   if(absSpd<3&&autoGear>1){
    autoGear=1;
    shiftCooldown=0;
   }
   const throttleShiftBoost=throttleInput>0.7?8:0;
   if(shiftCooldown<=0){
    if(autoGear<6&&absSpd>(UPSHIFT_KMH[autoGear]+throttleShiftBoost)){
     autoGear++;
     shiftCooldown=0.52;
     playGearShiftSound(true,false);
    }else if(autoGear>1&&absSpd<DOWNSHIFT_KMH[autoGear]){
     autoGear--;
     shiftCooldown=0.42;
     playGearShiftSound(false,false);
    }
   }
  }
 }else{
  autoGear=1;
 }

 const pedalSens=pedalSensitivitySetting||1.0;
 const wantThrottle=(accelerator&&fuel>0&&!parked&&gear!=="P")?1:0;
 const wantBrake=(braking||handbrake)?1:0;
 throttleInput=THREE.MathUtils.lerp(throttleInput,wantThrottle,Math.min(1,dt*(wantThrottle?5.8:8.5)*pedalSens));
 brakeInput=THREE.MathUtils.lerp(brakeInput,wantBrake,Math.min(1,dt*(wantBrake?24.0:14.0)*pedalSens));
 brakePressure=THREE.MathUtils.lerp(brakePressure,wantBrake,Math.min(1,dt*20.0*pedalSens));

 if(handbrake||brakeInput>0.03||parked||gear==="P"||fuel<=0){
  if(cruiseSpeed!==null){
   cruiseSpeed=null;
   if($("cruiseBtn"))$("cruiseBtn").classList.remove("cruise-active");
  }
 }

 if(nitroActive&&(nitro<=0||parked||gear!=="D"||fuel<=0||damage>=100)){
  nitroActive=false;
  if($("nitroBtn"))$("nitroBtn").classList.remove("active");
 }
 const topSpeedBoost=nitroActive?1.16:1.0;
 const MANUAL_GEAR_CAP=[0,0.22,0.40,0.58,0.76,0.91,1.0];
 const manualCapMult=(gear==="D"&&transmissionMode==="manual")?(MANUAL_GEAR_CAP[manualGear]||1.0):1.0;
 const maxSpeed=gear==="R"?
  CONFIG.REVERSE_SPEED:vehicle.max*topSpeedBoost*damagePenalty*manualCapMult;
 const massPow=Math.pow(Math.max(0.55,vehicle.mass||1.0),0.68);
 const aeroDrag=(vehicle.dragCoeff||0.00056)*speed*Math.abs(speed);
 const baseRollRes=(vehicle.rollRes||0.45)*(0.68+0.32*(vehicle.mass||1.0));

 if(fuel<=0){
  touchAccel=false;
  keyAccel=false;
  accelerator=false;
  throttleInput=0;
  const coastDecel=(baseRollRes+Math.abs(aeroDrag))*dt;
  if(Math.abs(speed)<=coastDecel)speed=0;
  else speed-=Math.sign(speed)*coastDecel;
  speed-=slopeGravity*0.75*dt;
  if(Math.abs(speed)<1.0&&!fuelOutPromptShown){
   fuelOutPromptShown=true;
   if(coins<100){
    triggerEmergencyFuelPrompt();
   }else{
    showToast("⛽ OUT OF FUEL! TAP REFUEL BUTTON (100 BDT)");
   }
  }
 }else if(parked||gear==="P"){
  const parkHold=55*dt;
  if(Math.abs(speed)<=parkHold)speed=0;
  else speed-=Math.sign(speed)*parkHold;
 }else if(handbrake){
  const hbDecel=(64*Math.min(1.20,gripFactor)*brakeMult*wetBrakeFactor)*dt;
  if(Math.abs(speed)<=hbDecel)speed=0;
  else speed-=Math.sign(speed)*hbDecel;
 }else if(brakeInput>0.03){
  // High-bite responsive braking curve for crisp, realistic stopping power
  const brakeCurve=Math.pow(brakeInput,0.72)*(0.78+0.22*brakeInput);
  const wheelLockRisk=(brakeInput>0.84&&Math.abs(speed)>44&&gripFactor<0.85);
  absActiveNow=absEnabled&&wheelLockRisk;
  const lockPenalty=(!absEnabled&&wheelLockRisk)?0.78:1.0;
  const absPulse=absActiveNow?(0.94+0.06*Math.sin(performance.now()*0.065)):1.0;
  const speedBite=1.0+0.24*(1-Math.min(1,Math.abs(speed)/130));
  const decel=(70*brakeCurve*speedBite*Math.min(1.20,gripFactor)*brakeMult*wetBrakeFactor*absPulse*lockPenalty)*dt;
  if(Math.abs(speed)<=decel)speed=0;
  else speed-=Math.sign(speed)*decel;
 }else if(cruiseSpeed!==null&&gear==="D"&&throttleInput<=0.03){
  const effCruise=Math.min(cruiseSpeed,maxSpeed);
  const diff=effCruise-speed;
  speed+=THREE.MathUtils.clamp(diff*1.8-slopeGravity*0.35,-12,12)*dt;
 }else if(gear==="N"){
  const neutralDecel=(baseRollRes*0.75+Math.abs(aeroDrag))*dt;
  if(Math.abs(speed)<=neutralDecel)speed=0;
  else speed-=Math.sign(speed)*neutralDecel;
  if(Math.abs(speed)>=0.25||Math.abs(slopeGravity)>=0.65){
   speed-=slopeGravity*0.85*dt;
  }else{
   speed=0;
  }
 }else if(throttleInput>0.03){
  if(gear==="D"){
   if(speed<-0.5){
    // Applying forward drive while rolling back brakes smoothly first
    const recoveryBrake=28*throttleInput*dt;
    speed=Math.min(0,speed+recoveryBrake);
   }else{
    const accelMultiplier=nitroActive?1.62:1.0;
    const gearRatio=GEAR_RATIOS[autoGear]||1.0;
    const lugPenalty=(transmissionMode==="manual"&&manualGear>=4&&speed<16)?0.45:1.0;
    if(transmissionMode==="manual"&&manualGear>=3&&speed<7.5&&engineStallTimer<=0){
     engineStallTimer=1.5;
     speed*=0.6;
     playBumpThumpSound(0.9);
     showToast("⚠️ ENGINE STALLED! DOWNSHIFT TO 1ST GEAR [[]");
    }
    const gearTorque=(0.42+gearRatio*0.42)*lugPenalty;
    const rpmNorm=THREE.MathUtils.clamp((engineRPM-750)/6400,0,1);
    const torqueCurve=0.62+0.48*Math.sin(Math.pow(rpmNorm,0.85)*Math.PI);
    const speedRatio=THREE.MathUtils.clamp(speed/Math.max(20,maxSpeed),0,1.05);
    const highSpeedTaper=speedRatio>0.90?Math.max(0.08,1-(speedRatio-0.90)/0.12):1.0;
    const wheelSpinDemand=throttleInput*accelMultiplier*(gearTorque*0.78);
    const wheelSpinExcess=Math.max(0,wheelSpinDemand-(gripFactor*1.05));
    tcsActiveNow=(tcsEnabled&&driveMode!=="drift"&&wheelSpinExcess>0.05);
    const tcsCut=tcsActiveNow?Math.max(0.56,1-wheelSpinExcess*0.65):1.0;
    if(!tcsEnabled&&wheelSpinExcess>0.12&&Math.abs(speed)<65){
     tireWear=Math.min(100,tireWear+0.55*dt);
    }
    const driveAccel=(vehicle.accel*throttleInput*tcsCut*accelMultiplier*gearTorque*torqueCurve*highSpeedTaper*damagePenalty)/massPow;
    speed+=(driveAccel-slopeGravity-aeroDrag-baseRollRes*0.45)*dt;
   }
  }else if(gear==="R"){
   if(speed>0.5){
    const recoveryBrake=28*throttleInput*dt;
    speed=Math.max(0,speed-recoveryBrake);
   }else{
    const revFactor=THREE.MathUtils.clamp(1-Math.abs(speed)/CONFIG.REVERSE_SPEED,0.12,1.0);
    const revAccel=(vehicle.accel*0.54*throttleInput*revFactor*damagePenalty)/massPow;
    speed-=(revAccel+slopeGravity*0.75+aeroDrag)*dt;
   }
  }
 }else{
  // Off-throttle coasting, engine braking, and static-friction stiction at rest
  const engineBrk=(gear==="D"&&speed>2)?((vehicle.engineBrake||0.8)*(GEAR_RATIOS[autoGear]||1.0)*0.95):0;
  const autoCreep=(gear==="D"&&speed>=0&&speed<7.0&&slopeGravity<2.2)?2.4:0;
  if(Math.abs(speed)<0.25&&Math.abs(slopeGravity)<0.65&&autoCreep===0){
   speed=0;
  }else if(speed>0){
   const netDecel=baseRollRes+engineBrk+Math.abs(aeroDrag)+slopeGravity*0.72-autoCreep;
   speed=Math.max(0,speed-netDecel*dt);
  }else if(speed<0){
   const revNet=baseRollRes-slopeGravity*0.72;
   speed=Math.min(0,speed+revNet*dt);
  }else{
   // At standstill on a slope: creep forward on mild grades, or roll back on steep uphill
   if(autoCreep>0)speed+=autoCreep*dt;
   else if(slopeGravity>2.2)speed-=slopeGravity*0.55*dt;
   else if(slopeGravity<-1.2)speed-=slopeGravity*0.45*dt;
  }
 }

 if(gear==="D")speed=THREE.MathUtils.clamp(speed,-2.0,maxSpeed);
 else if(gear==="R")speed=THREE.MathUtils.clamp(speed,-CONFIG.REVERSE_SPEED,2.0);
 else speed=THREE.MathUtils.clamp(speed,-CONFIG.REVERSE_SPEED,maxSpeed);

 // Smooth longitudinal acceleration G-force for suspension dive/squat
 const instLongG=((speed-prevSpeed)/Math.max(0.001,dt))/35.316;
 smoothLongG=THREE.MathUtils.lerp(smoothLongG,THREE.MathUtils.clamp(instLongG,-1.1,1.1),Math.min(1,dt*10));

 // Advanced Speed-Sensitive Steering
 const rawInputSteer=THREE.MathUtils.clamp(
  (steering+(steerAssist==="tilt"?gyroSteer:0))*steerSensitivitySetting,-1,1
 );
 const deadzone=0.025;
 const absRaw=Math.abs(rawInputSteer);
 const curvedInputSteer=absRaw<=deadzone?0:Math.sign(rawInputSteer)*Math.pow((absRaw-deadzone)/(1-deadzone),1.12);

 const absSpdNow=Math.abs(speed);
 const steerSpeedScale=vehicle.steerSpeedScale||1.0;
 const steerSmoothing=(absSpdNow>110?7.8:(absSpdNow>55?10.5:14.5))*steerSpeedScale;
 const returnSmoothing=absRaw<=deadzone?(10.0+Math.min(5.0,absSpdNow*0.04)):steerSmoothing;
 smoothSteer=THREE.MathUtils.lerp(smoothSteer,curvedInputSteer,Math.min(1,dt*returnSmoothing));

 const ms=speed/3.6;
 const wheelLockedNoAbs=(!absEnabled&&brakeInput>0.80&&absSpdNow>38&&gripFactor<0.85);
 const steerLockMult=wheelLockedNoAbs?0.45:1.0;
 const combinedDemand=Math.min(1,Math.abs(smoothSteer)*(0.45+0.55*Math.min(1,absSpdNow/90))+brakeInput*0.35);
 const tractionLimit=Math.max(0.55,1-Math.max(0,combinedDemand-gripFactor)*0.45);
 const steerSensitivity=(vehicle.handling||1.0)*Math.min(1.12,gripFactor)*steerLockMult*tractionLimit;
 const wheelbase=vehicle.wheelbase||2.75;
 const frontLoadBias=THREE.MathUtils.clamp(0.50+(brakePressure*0.14)-(throttleInput*0.10),0.38,0.66);
 const drivetrainGrip=(vehicle.drivetrain==="AWD")?1.06:(vehicle.drivetrain==="FWD"?0.98:1.0);
 // Progressive high-speed attenuation: nimble in city, rock-solid on highway
 const speedAtten=1/(1+Math.pow(absSpdNow/56,1.45));
 const lowSpeedLockBoost=1+0.78*(1-THREE.MathUtils.clamp(absSpdNow/34,0,1));
 const wbSteerScale=THREE.MathUtils.clamp(Math.pow(2.75/wheelbase,0.45),0.74,1.30);
 const maxWheelAngle=0.39*lowSpeedLockBoost*speedAtten*steerSensitivity*drivetrainGrip*(0.88+frontLoadBias*0.24)*wbSteerScale;
 const dirSign=speed<-0.2?-1:1;
 const steerAngle=smoothSteer*maxWheelAngle;

 // Handbrake & Drift Traction Control (only slides at suitable speeds > 18 km/h, smooth recovery)
 const targetHbSlip=(handbrake&&absSpdNow>18)?THREE.MathUtils.clamp((absSpdNow-16)/36,0,0.45):0;
 handbrakeSlip=THREE.MathUtils.lerp(handbrakeSlip,targetHbSlip,Math.min(1,dt*(targetHbSlip>0?7.0:5.5)));
 const handbrakeSlipBoost=1+handbrakeSlip;

 const targetYawOffset=THREE.MathUtils.clamp(
  -steerAngle*dirSign*(0.34+Math.min(absSpdNow/165,0.20))*handbrakeSlipBoost,
  -0.36,0.36
 );
 const maxSafeYaw=Math.min(0.88,(8.6*Math.min(1.1,gripFactor)*(vehicle.latStiff||1.0))/Math.max(4.8,Math.abs(ms)));
 const yawRate=(absSpdNow<0.4)?0:THREE.MathUtils.clamp((ms/wheelbase)*Math.sin(steerAngle)*handbrakeSlipBoost,-maxSafeYaw,maxSafeYaw);
 const escStability=(escEnabled&&driveMode!=="drift")?0.05:0.18;
 const steerReturnRate=Math.abs(rawInputSteer)>0.05?0.02:escStability;
 carYawOffset=THREE.MathUtils.lerp(
  carYawOffset,
  absSpdNow<0.4?0:targetYawOffset,
  1-Math.pow(driveMode==="drift"?0.18:steerReturnRate,dt)
 );
 const escYawErr=Math.abs(carYawOffset-targetYawOffset);
 if(escEnabled&&driveMode!=="drift"&&absSpdNow>42&&(escYawErr>0.16||Math.abs(lateralVel)>3.2)){
  escActiveNow=true;
  carYawOffset=THREE.MathUtils.lerp(carYawOffset,targetYawOffset,Math.min(1,dt*4.5));
  lateralVel*=Math.max(0.84,1-3.6*dt);
  speed=Math.max(0,speed-Math.min(9,escYawErr*28)*dt);
 }
 const lateralG=(ms*yawRate)/9.81;
 const rollStiffScale=THREE.MathUtils.clamp((vehicle.cogHeight||0.85)*(38/(vehicle.suspStiff||38)),0.55,1.55);
 bodyRoll=THREE.MathUtils.lerp(bodyRoll,THREE.MathUtils.clamp(lateralG*0.040*rollStiffScale,-0.075,0.075),Math.min(1,dt*8.5));

 // Nighttime Driver Fatigue (cured by Tea Break or FM Radio)
 if(timeOfDay==="night"&&absSpdNow>10&&!radioPlaying){
  driverFatigue=Math.min(100,driverFatigue+0.55*dt);
  if(driverFatigue>=82){
   carHeading+=Math.sin(performance.now()*0.0022)*0.028*dt;
   if(Math.floor(performance.now()/1000)%12===0&&Math.random()<0.05){
    showToast("😴 NIGHT FATIGUE! DRINK TONG CHA [☕] OR TURN ON FM RADIO");
   }
  }
 }else if(radioPlaying||timeOfDay!=="night"){
  driverFatigue=Math.max(0,driverFatigue-1.5*dt);
 }

 // Kalboishakhi & Thunderstorm Coastal Crosswind Gusts
 if((weather==="kalboishakhi"||weather==="thunderstorm")&&absSpdNow>25&&!isInKarnaphuliTunnel(distance)){
  const gust=Math.sin(performance.now()*0.0018)*0.038*(weather==="kalboishakhi"?1.45:0.9);
  carHeading+=gust*dt;
  lateralVel+=gust*2.4*dt;
 }

 // True World-Space Steering & Motion (ZERO auto-turn on curves!)
 if(engineStallTimer>0){
  engineStallTimer=Math.max(0,engineStallTimer-dt);
  speed=THREE.MathUtils.lerp(speed,0,dt*2.5);
 }
 const signedYawRate=(absSpdNow<0.4)?0:THREE.MathUtils.clamp(-(ms/wheelbase)*Math.sin(steerAngle)*handbrakeSlipBoost,-maxSafeYaw,maxSafeYaw);
 carHeading+=signedYawRate*dt;
 if(carHeading>Math.PI)carHeading-=Math.PI*2;
 if(carHeading<-Math.PI)carHeading+=Math.PI*2;

 // [Step 3] Aerodynamic downforce + Pacejka progressive tire slip
 const aeroDownforce=1.0+Math.min(0.28,(ms*ms)*0.00014);
 const rearLoadBias=THREE.MathUtils.clamp(1.0-frontLoadBias,0.34,0.62);
 const effectiveRearGrip=gripFactor*aeroDownforce*(0.85+rearLoadBias*0.30)*(1-handbrakeSlip*0.65);
 const slipAngle=THREE.MathUtils.clamp(-carYawOffset*0.65-(lateralVel/Math.max(5.0,Math.abs(ms)+2.0))*0.35,-0.55,0.55);
 const pacejkaForce=computePacejkaSlipFactor(slipAngle,effectiveRearGrip,true,driveMode==="drift");
 const latAuthority=(driveMode==="drift"?0.94:0.20)*(1+handbrakeSlip*0.95)/(vehicle.latStiff||1.0);
 const targetLatVel=latAuthority*ms*pacejkaForce;
 const gripRecovery=THREE.MathUtils.clamp(effectiveRearGrip,0.35,1.25);
 const latRecoverRate=handbrake?vehicle.driftSlide:Math.min(0.032,vehicle.driftSlide/Math.max(0.65,gripRecovery));
 lateralVel=THREE.MathUtils.lerp(lateralVel,targetLatVel,1-Math.pow(latRecoverRate,dt));

 const prevDist=distance;
 const ds=ms*dt;
 worldX-=Math.sin(carHeading)*ds-Math.cos(carHeading)*lateralVel*dt;
 worldZ-=Math.cos(carHeading)*ds+Math.sin(carHeading)*lateralVel*dt;
 if(worldZ>12){worldZ=12;speed=Math.max(0,speed);}

 let prevBranch=activeBranch;
 activeBranch=null;
 let mainFrame=getRoadFrame(distance);
 let mainOffset=roadOffset;
 let branchProj=null;

 const onExpOrLoop=onExpresswayViaduct||(typeof ULTRA_ENGINE!=="undefined"&&Boolean(ULTRA_ENGINE.activeLoopRamp));
 if(!onFlyover&&!onExpOrLoop&&prevBranch){
  const bp=projectToBranch(prevBranch,worldX,worldZ,distance);
  const nearEntryReturn=(bp.rawM<prevBranch.entryM+75)&&(bp.roadOffset*(-prevBranch.side)>7.8);
  if(bp.rawM>=prevBranch.entryM-6&&bp.rawM<=prevBranch.exitM+4.5&&Math.abs(bp.roadOffset)<8.4&&!nearEntryReturn){
   activeBranch=prevBranch;
   branchProj=bp;
   distance=bp.m;
   mainFrame=getRoadFrame(distance);
   roadOffset=bp.roadOffset;
  }
 }

 if(!activeBranch){
  const proj=projectToHighway(worldX,worldZ,distance);
  distance=proj.m;
  mainFrame=proj.frame;
  mainOffset=proj.roadOffset;
  const mainHalfW=getZoneRoadWidth(distance)*0.5;
  if(!onFlyover&&!onExpOrLoop){
   for(const br of BRANCH_ROUTES){
    if(distance>=br.entryM-12&&distance<=br.entryM+180){
     if(distance<=br.entryM+95&&branchSteerPrompted!==br.id){
      branchSteerPrompted=br.id;
      showToast(`↰ ${br.name} (${br.bn}) • STEER ${br.side<0?"LEFT":"RIGHT"} OR STAY STRAIGHT`);
     }
     if(prevBranch!==br&&distance>=br.entryM+15){
      const brLat=getBranchLateralOffset(br,THREE.MathUtils.clamp(distance,br.entryM,br.exitM));
      const distToBranch=Math.abs(mainOffset-brLat);
      if((mainOffset*br.side)>(mainHalfW-4.2)&&distToBranch<8.2){
       activeBranch=br;
       roadOffset=THREE.MathUtils.clamp(mainOffset-brLat,-5.5,5.5);
       if(turnSignal===br.side){coins+=75;showToast(`✅ ENTERED ${br.name} • +75 BDT SIGNAL BONUS`);}
       else showToast(`🛣️ ENTERED ${br.name}`);
       updateStats();
       break;
      }
     }
    }
   }
  }
  if(!activeBranch){
   if(prevBranch){
    showToast(`🛣️ REJOINED MAIN HIGHWAY FROM ${prevBranch.name}`);
    if(typeof ULTRA_ENGINE!=="undefined"){
     ULTRA_ENGINE.branchExitGrace=1.45;
    }
   }
   if(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.branchExitGrace>0){
    ULTRA_ENGINE.branchExitGrace=Math.max(0,ULTRA_ENGINE.branchExitGrace-dt);
    const safeMain=mainHalfW-1.1;
    if(Math.abs(mainOffset)>safeMain){
     mainOffset=THREE.MathUtils.lerp(mainOffset,THREE.MathUtils.clamp(mainOffset,-safeMain,safeMain),Math.min(1,dt*3.0));
    }
   }
   roadOffset=mainOffset;
  }
 }

 totalDistance+=Math.abs(ds);
 if(gear!=="R"&&distance>prevDist){
  missionState.forwardDist+=(distance-prevDist);
 }

 // Rangamati 95 KM+ Scenic Summit & U-Turn Loop
 if(distance>=94800&&distance<=95500&&!triggeredRangamatiEnd){
  triggeredRangamatiEnd=true;
  coins+=2500;
  unlockedAchievements.add("RANGAMATI_SUMMIT");
  updateStats();
  saveGame();
  paused=true;
  resetControls();
  updateEngine();
  $("rangamatiLoopOverlay").classList.remove("hidden");
 }

 // Tire wear accumulation & realistic Tire Puncture at critical wear
 if(absSpdNow>15){
  const driftMult=(driveMode==="drift"&&Math.abs(smoothSteer)>0.4)?3.2:1.0;
  const brakeWear=(braking||handbrake)?2.4:0.4;
  tireWear=Math.min(100,tireWear+0.0018*absSpdNow*driftMult*brakeWear*dt);
 }
 if(!tirePunctured&&(tireWear>=96||componentHealth.tires<=30)&&absSpdNow>28){
  tirePunctured=true;
  puncturePullDir=(Math.random()>0.5?1:-1);
  cameraShake=Math.max(cameraShake,0.42);
  playCrashSound(false);
  showToast("🛞 TIRE PUNCTURED! STOP & PRESS REPAIR [WRENCH] TO FIX");
 }
 if(tirePunctured&&absSpdNow>6){
  carHeading+=puncturePullDir*0.095*dt;
  speed=Math.min(speed,58);
  suspVelocity+=Math.sin(performance.now()*0.04)*0.35*dt;
 }

 velocityX=lateralVel;

 const baseRoadY=getBaseRoadY(distance);
 const deckY=getFlyoverDeckY(distance);
 const flyHalfW=(typeof getFlyoverWidth==="function"?getFlyoverWidth(distance):CONFIG.FLYOVER_WIDTH)/2-1.1;

 if(typeof updateDrivableFlyoverLoops==="function")updateDrivableFlyoverLoops(dt,true);
 const curLoop=(typeof ULTRA_ENGINE!=="undefined")?ULTRA_ENGINE.activeLoopRamp:null;
 const relPlayerY=playerY-baseRoadY;
 if(!onFlyover){
  if(!curLoop&&!onExpresswayViaduct&&deckY>0.02&&(deckY<1.85||Math.abs(relPlayerY-deckY)<1.5)&&Math.abs(roadOffset)<flyHalfW){
   onFlyover=true;
   showToast("ASCENDING FLYOVER RAMP ▲");
  }
 }else{
  if(deckY<=0.02){
   onFlyover=false;
  }else{
   let atOpenMouth=false;
   if(typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
    for(let li=0;li<DRIVABLE_FLYOVER_LOOPS.length;li++){
     const lp=DRIVABLE_FLYOVER_LOOPS[li];
     const span=Math.max(1,lp.mEnd-lp.mStart);
     const tL=(distance-lp.mStart)/span;
     const inFwd=(tL>=-0.01&&tL<=0.24);
     const inRev=(lp.rejoinFlyover&&tL>=0.76&&tL<=1.01);
     if((inFwd||inRev)&&Math.sign(roadOffset)===Math.sign(lp.latFn(inRev?1:0))){atOpenMouth=true;break;}
    }
   }
   if(!atOpenMouth&&Math.abs(roadOffset)>flyHalfW){
    roadOffset=Math.sign(roadOffset)*flyHalfW;
    lateralVel*=0.2;
    velocityX=lateralVel;
    speed*=.98;
   }
  }
 }

 const expDeckY=onExpresswayViaduct?getExpresswayDeckY(distance):0;
 let loopDeckY=(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)?ULTRA_ENGINE.loopDeckY:0;
 if(!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&relPlayerY>1.5&&typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
  for(let li=0;li<DRIVABLE_FLYOVER_LOOPS.length;li++){
   const lp=DRIVABLE_FLYOVER_LOOPS[li];
   if(distance>=lp.mStart&&distance<=lp.mEnd){
    const tL=THREE.MathUtils.clamp((distance-lp.mStart)/Math.max(1,lp.mEnd-lp.mStart),0,1);
    const ly=lp.yFn(tL);
    if(ly>0.2&&Math.abs(roadOffset-lp.latFn(tL))<=lp.width*0.58&&Math.abs(relPlayerY-ly)<3.2){
     ULTRA_ENGINE.activeLoopRamp=lp;
     ULTRA_ENGINE.loopDeckY=ly;
     loopDeckY=ly;
     break;
    }
   }
  }
  if(!ULTRA_ENGINE.activeLoopRamp&&deckY>1.0&&Math.abs(roadOffset)<=flyHalfW+1.2&&Math.abs(relPlayerY-deckY)<3.2){
   onFlyover=true;
  }
 }
 const onAnyDeck=(onFlyover||expDeckY>0.05||loopDeckY>0.05);
 const roadSurfDelta=(!activeBranch&&!onAnyDeck&&typeof getRoadSurfaceDeltaY==="function")?getRoadSurfaceDeltaY(distance,roadOffset):0;
 const branchElev=(activeBranch&&typeof getBranchElevationOffset==="function")?getBranchElevationOffset(activeBranch,distance):0;
 const elevY=onFlyover?Math.max(0,deckY,loopDeckY):Math.max(expDeckY,loopDeckY);
 const targetGroundY=baseRoadY+elevY+roadSurfDelta+branchElev;
 const groundDropRate=(targetGroundY-prevPlayerGroundY)/Math.max(0.001,dt);
 prevPlayerGroundY=targetGroundY;
 playerY=THREE.MathUtils.lerp(playerY,targetGroundY,1-Math.pow(0.00001,dt));
 if(playerY<targetGroundY-0.015)playerY=targetGroundY-0.015;
 const landingDelta=playerY-targetGroundY;
 if(Math.abs(landingDelta)>0.12&&Math.abs(groundDropRate)>1.5){
  suspVelocity=THREE.MathUtils.clamp(suspVelocity-landingDelta*2.4,-1.1,1.1);
 }

 const fZonePlayer=getFlyoverZone(distance);
 const nearFlyoverBoundary=fZonePlayer&&((distance>=fZonePlayer.startM-16&&distance<=fZonePlayer.startM+16)||(distance>=fZonePlayer.endM-16&&distance<=fZonePlayer.endM+16));
 const activeLoopNow=(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp);
 // Center concrete divider collision (only on main highway, accounting for vehicle width)
 const divClearance=getDividerHalfWidth(distance)+playerVehicleDims.halfW;
 if(!activeBranch&&!onFlyover&&!onExpresswayViaduct&&!activeLoopNow&&deckY<=0.02&&area.divider&&!isIntersectionAt(distance)&&!nearFlyoverBoundary&&!isSpecialZoneAt(distance)&&Math.abs(roadOffset)<divClearance){
  roadOffset=roadOffset>=0?divClearance:-divClearance;
  lateralVel*=0.2;
  velocityX=lateralVel;
  const divAlign=Math.cos(carHeading-mainFrame.angle)>=0?mainFrame.angle:(mainFrame.angle+Math.PI);
  carHeading+=Math.atan2(Math.sin(divAlign-carHeading),Math.cos(divAlign-carHeading))*0.12;
  if(Math.abs(speed)>15&&performance.now()-lastCollision>800){
   handleCollision(Math.abs(speed)*0.65,mainFrame.cx,mainFrame.z);
  }
 }
 // Flyover ramp wall collision (only on main highway)
 if(!activeBranch&&!onFlyover&&!onExpresswayViaduct&&!activeLoopNow&&!nearFlyoverBoundary&&deckY>0.55&&deckY<=2.6&&Math.abs(roadOffset)<flyHalfW+1.35){
  roadOffset=THREE.MathUtils.lerp(roadOffset,(roadOffset>=0?1:-1)*(flyHalfW+1.35),0.65);
  lateralVel*=0.2;
  velocityX=lateralVel;
  if(Math.abs(speed)>22&&performance.now()-lastCollision>800){
   handleCollision(Math.abs(speed)*0.55,mainFrame.cx,mainFrame.z);
  }
 }
 // Low loop ramp side wall protection when driving on ground road (smooth push)
 if(!activeBranch&&!onFlyover&&!onExpresswayViaduct&&!activeLoopNow&&typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
  for(let li=0;li<DRIVABLE_FLYOVER_LOOPS.length;li++){
   const lp=DRIVABLE_FLYOVER_LOOPS[li];
   if(distance>=lp.mStart&&distance<=lp.mEnd){
    const lt=THREE.MathUtils.clamp((distance-lp.mStart)/Math.max(1,lp.mEnd-lp.mStart),0,1);
    const ly=lp.yFn(lt);
    if(ly>0.60&&ly<=2.35){
     const cLat=lp.latFn(lt);
     const clearW=lp.width*0.5+playerVehicleDims.halfW+0.15;
     if(Math.abs(roadOffset-cLat)<clearW-0.12){
      const targetClear=cLat+(roadOffset>=cLat?clearW:-clearW);
      roadOffset=THREE.MathUtils.lerp(roadOffset,targetClear,0.45);
      lateralVel*=0.35;
      velocityX=lateralVel;
     }
    }
   }
  }
 }
 // Under-flyover raised beautification enclosure & pillar collision (only on main highway)
 const underFlyClearance=1.28+playerVehicleDims.halfW;
 if(!activeBranch&&!onFlyover&&!onExpresswayViaduct&&!activeLoopNow&&deckY>2.2&&!isIntersectionAt(distance)&&!isBlockedRoadFeatureAt(distance)&&(distance%160)>=10&&Math.abs(roadOffset)<underFlyClearance){
  roadOffset=roadOffset>=0?underFlyClearance:-underFlyClearance;
  lateralVel*=0.2;
  velocityX=lateralVel;
  const divAlign=Math.cos(carHeading-mainFrame.angle)>=0?mainFrame.angle:(mainFrame.angle+Math.PI);
  carHeading+=Math.atan2(Math.sin(divAlign-carHeading),Math.cos(divAlign-carHeading))*0.12;
  if(Math.abs(speed)>15&&performance.now()-lastCollision>800){
   handleCollision(Math.abs(speed)*0.68,mainFrame.cx,mainFrame.z);
  }
 }else if(!activeBranch&&!onFlyover&&!onExpresswayViaduct&&!activeLoopNow&&deckY>2.6&&!isIntersectionAt(distance)&&Math.abs(roadOffset)<1.35){
  roadOffset=roadOffset>=0?1.35:-1.35;
  lateralVel*=0.2;
  velocityX=lateralVel;
  if(Math.abs(speed)>18&&performance.now()-lastCollision>800){
   handleCollision(Math.abs(speed)*0.7,mainFrame.cx,mainFrame.z);
  }
 }

 // Solid Toll Plaza, Police Checkpoint & Construction Collisions (only on main highway)
 if(!onFlyover&&!onExpresswayViaduct&&!(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.activeLoopRamp)&&!activeBranch){
  for(const tp of tollPlazas){
   if(Math.abs(distance-tp.meters)<4.5){
    for(const ix of [-12.5,-4.5,4.5,12.5]){
     if(Math.abs(roadOffset-ix)<1.75){
      roadOffset=ix+(roadOffset>=ix?1.75:-1.75);
      lateralVel*=0.2;
      velocityX=lateralVel;
      if(Math.abs(speed)>14&&performance.now()-lastCollision>800){
       handleCollision(Math.abs(speed)*0.75,mainFrame.cx+mainFrame.rightX*ix,mainFrame.z+mainFrame.rightZ*ix);
      }
     }
    }
   }
  }
  for(const cp of policeCheckpoints){
   if(Math.abs(distance-cp.meters)<2.5){
    for(const side of [-1,1]){
     const bx=side*13.8;
     if(Math.abs(roadOffset-bx)<2.1){
      roadOffset=bx-side*2.1;
      lateralVel*=0.2;
      velocityX=lateralVel;
      if(Math.abs(speed)>14&&performance.now()-lastCollision>800){
       handleCollision(Math.abs(speed)*0.7,mainFrame.cx+mainFrame.rightX*bx,mainFrame.z+mainFrame.rightZ*bx);
      }
     }
    }
   }
  }
  for(const cz of constructionZones){
   if(distance>=cz.startM&&distance<=cz.endM){
    const barrierEdge=cz.blockedSide*7.0;
    const hitBlocked=(cz.blockedSide>0&&roadOffset>barrierEdge)||(cz.blockedSide<0&&roadOffset<barrierEdge);
    if(hitBlocked){
     roadOffset=barrierEdge-(cz.blockedSide*0.18);
     lateralVel*=0.2;
     velocityX=lateralVel;
     if(Math.abs(speed)>14&&performance.now()-lastCollision>850){
      handleCollision(Math.abs(speed)*0.65,mainFrame.cx+mainFrame.rightX*barrierEdge,mainFrame.z+mainFrame.rightZ*barrierEdge);
     }
    }
   }
  }
 }

 // Roadside shoulder + guardrail limits (flared smoothly at branch junctions, aligned to branch tangent)
 let activeRoadW=getZoneRoadWidth(distance);
 if(activeBranch){
  const tEntry=THREE.MathUtils.clamp((distance-activeBranch.entryM)/75,0,1);
  const tExit=THREE.MathUtils.clamp((activeBranch.exitM-distance)/75,0,1);
  const mouthBlend=Math.min(tEntry,tExit);
  activeRoadW=11.2+4.8*(1-mouthBlend);
 }
 const alignAngle=activeBranch?getBranchTangentAngle(activeBranch,distance):mainFrame.angle;
 const nearFuelBay=!activeBranch&&!onFlyover&&petrolStations.some(ps=>Math.abs(distance-ps.meters)<20);
 const leftExtra=nearFuelBay?6.8:0;
 const asphaltHalf=activeRoadW/2-0.6;
 const onShoulder=!onElevatedSurface&&!nearFuelBay&&(Math.abs(roadOffset)>asphaltHalf);
 if(onShoulder&&absSpdNow>8){
  speed*=Math.max(0.95,1-0.25*dt);
  carDirt=Math.min(100,carDirt+1.8*dt);
  if(Math.random()<0.15)spawnImpactParticles(player.position.x,player.position.z,1,false);
 }
 let leftBranchMouthExtra=0,rightBranchMouthExtra=0;
 if(!activeBranch&&!onFlyover){
  for(const br of BRANCH_ROUTES){
   if((distance>=br.entryM-12&&distance<=br.entryM+180)||(distance>=br.exitM-120&&distance<=br.exitM+20)){
    const brLat=getBranchLateralOffset(br,THREE.MathUtils.clamp(distance,br.entryM,br.exitM));
    const extra=Math.max(0,Math.abs(brLat)+5.8-activeRoadW/2);
    if(br.side<0)leftBranchMouthExtra=Math.max(leftBranchMouthExtra,extra);
    else rightBranchMouthExtra=Math.max(rightBranchMouthExtra,extra);
   }
  }
 }
 const nearExpRamp=(distance>=7690&&distance<=7860)||(distance>=10940&&distance<=11110);
 const expresswayExtra=(onExpresswayViaduct||nearExpRamp)?16.5:0;
 const loopExitGrace=(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.loopExitGrace>0)?ULTRA_ENGINE.loopExitGrace:0;
 const branchExitGrace=(typeof ULTRA_ENGINE!=="undefined"&&ULTRA_ENGINE.branchExitGrace>0)?ULTRA_ENGINE.branchExitGrace:0;
 const loopExtra=activeLoopNow?28.0:(loopExitGrace*12.0);
 const branchGraceExtra=branchExitGrace*9.5;
 const vehEdgePad=Math.min(0.6,playerVehicleDims.halfW*0.35);
 const leftLimit=activeRoadW/2+0.65-vehEdgePad+leftExtra+leftBranchMouthExtra+expresswayExtra+loopExtra+branchGraceExtra;
 const roadLimit=activeRoadW/2+0.65-vehEdgePad+rightBranchMouthExtra+loopExtra+branchGraceExtra;
 if(onExpresswayViaduct){
  const vCenter=getExpresswayLateralCenter(distance,activeRoadW);
  const vMin=vCenter-4.1,vMax=vCenter+4.1;
  if(roadOffset<vMin){
   roadOffset=vMin;lateralVel=Math.max(0,lateralVel)*0.25;velocityX=lateralVel;
   const angDiffE=Math.atan2(Math.sin(alignAngle-carHeading),Math.cos(alignAngle-carHeading));
   carHeading+=angDiffE*0.08;
  }
  if(roadOffset>vMax){
   roadOffset=vMax;lateralVel=Math.min(0,lateralVel)*0.25;velocityX=lateralVel;
   const angDiffE=Math.atan2(Math.sin(alignAngle-carHeading),Math.cos(alignAngle-carHeading));
   carHeading+=angDiffE*0.08;
  }
 }
 const wallAlignAngle=Math.cos(carHeading-alignAngle)>=0?alignAngle:(alignAngle+Math.PI);
 if(roadOffset>roadLimit){
  roadOffset=roadLimit;
  lateralVel=Math.min(0,lateralVel)*0.25;
  velocityX=lateralVel;
  const angDiffR=Math.atan2(Math.sin(wallAlignAngle-carHeading),Math.cos(wallAlignAngle-carHeading));
  if(Math.abs(angDiffR)<0.95)carHeading+=angDiffR*0.04;
  speed*=.98;
  if(Math.abs(speed)>36&&performance.now()-lastCollision>950){
   handleCollision(Math.abs(speed)*0.35,player.position.x,player.position.z);
  }
 }
 if(roadOffset<-leftLimit){
  roadOffset=-leftLimit;
  lateralVel=Math.max(0,lateralVel)*0.25;
  velocityX=lateralVel;
  const angDiffL=Math.atan2(Math.sin(wallAlignAngle-carHeading),Math.cos(wallAlignAngle-carHeading));
  if(Math.abs(angDiffL)<0.95)carHeading+=angDiffL*0.04;
  speed*=.98;
  if(Math.abs(speed)>36&&performance.now()-lastCollision>950){
   handleCollision(Math.abs(speed)*0.35,player.position.x,player.position.z);
  }
 }

 // Monsoon Waterlogging Hydroplaning, Splashes & Engine Stall Risk
 if(isWet&&!onElevatedSurface&&Math.abs(speed)>18){
  for(const wz of waterlogZones){
   if(distance>=wz.startM&&distance<=wz.endM&&Math.sign(roadOffset)===wz.side&&Math.abs(roadOffset)>2.0){
    speed*=Math.max(0.85,1-0.42*dt);
    carHeading+=wz.side*Math.sin(performance.now()*0.015)*0.35*dt;
    spawnWaterSplash(player.position.x,player.position.z,4);
    playSplashSound();
    if((weather==="heavy_rain"||weather==="thunderstorm")&&Math.abs(speed)>85&&engineStallTimer<=0){
     engineStallTimer=0.55;
     showToast("🌊 জলাবদ্ধতায় চাকা স্লিপ করছে! গতি কমান");
    }
    break;
   }
  }
 }

 if(activeBranch){
  const bpWorld=getBranchWorldPos(activeBranch,THREE.MathUtils.clamp(distance,activeBranch.entryM,activeBranch.exitM));
  const bAng=getBranchTangentAngle(activeBranch,distance);
  worldX=bpWorld.x+roadOffset*Math.cos(bAng);
  worldZ=bpWorld.z-roadOffset*Math.sin(bAng);
 }else{
  worldX=mainFrame.cx+roadOffset*mainFrame.rightX;
  worldZ=mainFrame.z+roadOffset*mainFrame.rightZ;
 }
 const roadTangent=activeBranch?getBranchTangentAngle(activeBranch,distance):mainFrame.angle;
 const rampSlope=onFlyover?getFlyoverSlope(distance):(onExpresswayViaduct?getExpresswaySlope(distance):(activeLoopNow?getLoopRampSlope(activeLoopNow,distance):getBaseRoadSlope(distance)));

 player.position.x=worldX;
 player.position.z=worldZ;
 player.position.y=playerY;



 const isBike=(vehicles[selectedVehicle]?.type==="bike");
 const motionYawScale=Math.min(1,absSpdNow/28);
 const driftYawBonus=driveMode==="drift"?0.10:0.015;
 const targetRotation=carHeading+(carYawOffset*0.22-smoothSteer*driftYawBonus*dirSign)*motionYawScale;
 player.rotation.y=targetRotation;

 // 4-Wheel Independent Ground Contact Sampling (FL, FR, RL, RR)
 const halfTrack=(vehicle.width||2.1)*0.44;
 const halfWB=(vehicle.wheelbase||2.75)*0.5;
 const sinH=Math.sin(carHeading),cosH=Math.cos(carHeading);
 const flY=sampleWheelGroundY(worldX-sinH*halfWB-cosH*halfTrack,worldZ-cosH*halfWB+sinH*halfTrack,distance+halfWB,onFlyover,roadOffset-halfTrack);
 const frY=sampleWheelGroundY(worldX-sinH*halfWB+cosH*halfTrack,worldZ-cosH*halfWB-sinH*halfTrack,distance+halfWB,onFlyover,roadOffset+halfTrack);
 const rlY=sampleWheelGroundY(worldX+sinH*halfWB-cosH*halfTrack,worldZ+cosH*halfWB+sinH*halfTrack,distance-halfWB,onFlyover,roadOffset-halfTrack);
 const rrY=sampleWheelGroundY(worldX+sinH*halfWB+cosH*halfTrack,worldZ+cosH*halfWB-sinH*halfTrack,distance-halfWB,onFlyover,roadOffset+halfTrack);
 const terrainRoll=Math.atan2((flY+rlY)*0.5-(frY+rrY)*0.5,Math.max(0.8,halfTrack*2));
 const wheelSlope=Math.atan2((flY+frY)*0.5-(rlY+rrY)*0.5,Math.max(1.2,halfWB*2));

 // Motorcycles lean INTO the turn (-smoothSteer), cars roll OUTWARD (+bodyRoll) + terrain camber
 const bikeLean=isBike?(-smoothSteer*0.38*Math.min(1,absSpdNow/45)):0;
 const carRoll=isBike?0:(bodyRoll*0.48+terrainRoll*0.45+smoothSteer*0.005*motionYawScale);
 vehicleBody.rotation.z=THREE.MathUtils.lerp(
  vehicleBody.rotation.z,carRoll+bikeLean,1-Math.pow(.035,dt)
 );

 // 4-wheel weight transfer: realistic restrained braking nose-dive & throttle squat
 const shiftKick=(shiftCooldown>0.35&&gear==="D")?-0.005:0;
 const suspPitchScale=THREE.MathUtils.clamp((vehicle.cogHeight||0.85)*(38/(vehicle.suspStiff||38)),0.6,1.35);
 const accelPitch=THREE.MathUtils.clamp(-smoothLongG*0.018*suspPitchScale,-0.018,0.022)+shiftKick;
 const targetPitch=wheelSlope+accelPitch;
 suspensionPhase+=Math.abs(ms)*dt*2.0;

 // Speed breakers + realistic Dhaka/Chattogram road potholes
 const sbDistFromCenter=Math.abs((distance%CONFIG.CHUNK_LENGTH)-36);
 const inSpeedBumpZone=!onElevatedSurface&&!isMountain&&!isIntersectionAt(distance)&&!isSpecialZoneAt(distance)&&(area.style==="market"||area.style==="junction");
 const nearSpeedBump=inSpeedBumpZone&&sbDistFromCenter<1.6;
 const speedBumpLift=(inSpeedBumpZone&&sbDistFromCenter<0.85)?(0.22*Math.cos((sbDistFromCenter/0.85)*Math.PI*0.5)):0;
 const nearPothole=!onElevatedSurface&&!isIntersectionAt(distance)&&!isSpecialZoneAt(distance)&&(getPotholeAtDistance(distance)||((area.lowLying||isWet)&&Math.abs((distance%190)-95)<1.3))&&Math.abs(roadOffset)>3.5;
 if(nearSpeedBump&&Math.abs(speed)>8&&performance.now()-lastSpeedBumpTime>750){
  lastSpeedBumpTime=performance.now();
  suspVelocity=1.85;
  cameraShake=Math.max(cameraShake,0.30);
  playBumpThump();
  if(Math.abs(speed)>38){
   speed*=0.82;
   showToast("SPEED BREAKER • SLOW DOWN");
  }
 }else if(nearPothole&&absSpdNow>22&&performance.now()-lastSpeedBumpTime>1100){
  lastSpeedBumpTime=performance.now();
  suspVelocity=-0.95;
  cameraShake=Math.max(cameraShake,0.18);
  playBumpThump();
  carHeading+=(Math.random()-0.5)*0.035;
  if(isWet)carDirt=Math.min(100,carDirt+2.5);
 }
 // [Step 3] 4-Corner Independent Spring-Damper Suspension (FL, FR, RL, RR)
 const suspHealthMult=0.6+0.4*(componentHealth.suspension/100);
 const kStiff=(vehicle.suspStiff||38)*suspHealthMult;
 const cDamp=(vehicle.suspDamp||7.5);
 const pitchLoad=THREE.MathUtils.clamp(-smoothLongG*0.045,-0.04,0.05);
 const rollLoad=THREE.MathUtils.clamp(lateralG*0.042,-0.045,0.045);
 const cornerTargets={
  fl: THREE.MathUtils.clamp((flY-targetGroundY)*0.35+pitchLoad+rollLoad,-0.09,0.09),
  fr: THREE.MathUtils.clamp((frY-targetGroundY)*0.35+pitchLoad-rollLoad,-0.09,0.09),
  rl: THREE.MathUtils.clamp((rlY-targetGroundY)*0.35-pitchLoad+rollLoad,-0.09,0.09),
  rr: THREE.MathUtils.clamp((rrY-targetGroundY)*0.35-pitchLoad-rollLoad,-0.09,0.09)
 };
 for(const key of ["fl","fr","rl","rr"]){
  const ws=_wheelSusp[key];
  const err=ws.comp-cornerTargets[key];
  ws.vel+=(-err*kStiff-ws.vel*cDamp)*dt;
  ws.comp=THREE.MathUtils.clamp(ws.comp+ws.vel*dt,-0.11,0.11);
 }
 const avg4Corner=(_wheelSusp.fl.comp+_wheelSusp.fr.comp+_wheelSusp.rl.comp+_wheelSusp.rr.comp)*0.25;
 const suspPitchDelta=((_wheelSusp.rl.comp+_wheelSusp.rr.comp)-(_wheelSusp.fl.comp+_wheelSusp.fr.comp))*0.14;
 const suspRollDelta=((_wheelSusp.fl.comp+_wheelSusp.rl.comp)-(_wheelSusp.fr.comp+_wheelSusp.rr.comp))*0.14;
 suspVelocity+=(-suspCompression*kStiff-suspVelocity*cDamp)*dt;
 suspCompression=THREE.MathUtils.clamp(suspCompression+suspVelocity*dt,-0.08,0.09);
 const shoulderVib=onShoulder?(Math.sin(suspensionPhase*2.4)*0.008*Math.min(1,absSpdNow/45)):0;
 const roadRipple=(onElevatedSurface?0:Math.sin(suspensionPhase)*0.0018*Math.min(absSpdNow/110,1))+shoulderVib+(suspCompression*0.45+avg4Corner*0.25)+speedBumpLift;
 vehicleBody.rotation.x=THREE.MathUtils.lerp(vehicleBody.rotation.x,targetPitch+suspPitchDelta,1-Math.pow(0.010,dt));
 vehicleBody.rotation.z=THREE.MathUtils.lerp(vehicleBody.rotation.z,carRoll+bikeLean+suspRollDelta,1-Math.pow(0.015,dt));
 vehicleBody.position.y=Math.max(-0.06,vehicle.rideHeight+roadRipple);

 for(const wheel of wheelMeshes){
  wheel.rotation.x-=ms*dt*1.8;
 }
 for(let wi=0;wi<frontWheels.length;wi++){
  const wheel=frontWheels[wi];
  const isInner=(smoothSteer<0&&wheel.position.x<0)||(smoothSteer>0&&wheel.position.x>0);
  const ackermannMult=isInner?1.12:0.94;
  wheel.rotation.y=-smoothSteer*0.42*ackermannMult;
 }
 if(isFinalStep&&steeringElement){
  const targetWheelDeg=(steeringPointer!==null?(touchSteering*135):(steering*105));
  const lerpRate=steeringPointer!==null?22:12;
  visualSteerWheelDeg=THREE.MathUtils.lerp(visualSteerWheelDeg,targetWheelDeg,Math.min(1,dt*lerpRate));
  if(Math.abs(visualSteerWheelDeg)<0.2&&steeringPointer===null&&Math.abs(steering)<0.02)visualSteerWheelDeg=0;
  steeringElement.style.transform=`rotate(${visualSteerWheelDeg.toFixed(1)}deg)`;
 }

 const isBrakingNow=braking||handbrake;
 for(const lamp of brakeLamps){
  if(lamp.userData.baseScaleY===undefined)lamp.userData.baseScaleY=lamp.scale.y||0.16;
  lamp.material=isBrakingNow?M.red:(headlights?M.tailRunning:M.darkRed);
  lamp.scale.y=isBrakingNow?lamp.userData.baseScaleY*1.25:lamp.userData.baseScaleY;
 }
 for(const rLamp of reverseLamps){
  rLamp.material=(gear==="R"&&!parked)?M.reverseLampOn:M.headLampOff;
 }


 if(isFinalStep&&damage>55&&!parked&&Math.random()<(damage>80?0.35:0.14)){
  const sinDmg=Math.sin(carHeading),cosDmg=Math.cos(carHeading);
  if(typeof spawnImpactParticles==="function"){
   spawnImpactParticles(player.position.x-sinDmg*1.85,player.position.z-cosDmg*1.85,1,false);
  }
 }
 if(isFinalStep&&damage>78&&headlights&&typeof headLamps!=="undefined"&&headLamps.length>0){
  headLamps[0].visible=(Math.sin(performance.now()*0.045)>-0.25);
 }else if(isFinalStep&&typeof headLamps!=="undefined"&&headLamps.length>0){
  headLamps[0].visible=headlights;
 }
 if(!parked&&fuel>0){
  if(accelerator&&Math.abs(speed)>1){
   const loadMult=0.85+0.35*throttleInput+(roadSlope>0.02?0.15:0);
   fuel=Math.max(0,fuel-.00065*dt*Math.abs(speed)*loadMult*(nitroActive?2.2:1));
  }else{
   fuel=Math.max(0,fuel-0.0035*dt);
  }
 }

 const ratio=gear==="D"?(GEAR_RATIOS[autoGear]||1.0):gear==="R"?3.2:0;
 const targetRPM=gear==="N"||parked?(750+(accelerator?2800:0)):(780+Math.abs(speed)*24*ratio+(accelerator?420:0)+(nitroActive?650:0));
 engineRPM=THREE.MathUtils.lerp(engineRPM,Math.min(7800,targetRPM),Math.min(1,dt*8));
 // Thermal simulation: Engine Temp & Brake Fade Temp
 const prevEng=engineTemp;
 const engTarget=82+(engineRPM/7800)*24+(nitroActive?16:0)+(isMountain?7:0)-(absSpdNow*0.04);
 engineTemp=THREE.MathUtils.lerp(engineTemp,THREE.MathUtils.clamp(engTarget,78,124),dt*0.35);
 if(prevEng<114&&engineTemp>=114)showToast("🌡️ ENGINE OVERHEATING! EASE THROTTLE OR STOP TO COOL");
 const brkHeatGain=(braking||handbrake)&&absSpdNow>15?(absSpdNow*0.42):0;
 const brkCool=(35+absSpdNow*0.05);
 brakeTemp=THREE.MathUtils.clamp(brakeTemp+(brkHeatGain-(brakeTemp-brkCool)*0.18)*dt,32,240);
 if(isWet&&absSpdNow>20)carDirt=Math.min(100,carDirt+0.65*dt);
 if(policeHeat>0&&pursuitUnits.length===0){
  policeHeat=Math.max(0,policeHeat-1.8*dt);
 }
  if(!isFinalStep)return;
 const rpmInt=Math.round(engineRPM);
 if(_hudDomCache.rpm!==rpmInt){_hudDomCache.rpm=rpmInt;$("rpm").textContent=rpmInt;}
 const engInt=Math.round(engineTemp);
 if(_hudDomCache.eng!==engInt&&$("engTemp")){
  _hudDomCache.eng=engInt;
  $("engTemp").textContent=engInt+"°C";
  $("engTemp").style.color=engInt>108?"#ef4444":"var(--gold2)";
 }
 const brkInt=Math.round(brakeTemp);
 if(_hudDomCache.brk!==brkInt&&$("brkTemp")){
  _hudDomCache.brk=brkInt;
  $("brkTemp").textContent=brkInt+"°C";
  $("brkTemp").style.color=brkInt>155?"#f59e0b":"var(--gold2)";
 }
 // Glowing hot brake discs under heavy braking (110°C -> 240°C)
 const discGlowAlpha=THREE.MathUtils.clamp((brakeTemp-105)/120,0,0.88);
 for(let bi=0;bi<brakeGlows.length;bi++){
  brakeGlows[bi].material.opacity=discGlowAlpha;
 }
 // Visual bumper sag/tilt on structural damage
 for(let di=0;di<visualDamageParts.length;di++){
  const dp=visualDamageParts[di];
  const dmgNorm=THREE.MathUtils.clamp((damage-25)/75,0,1);
  if(dp.kind==="frontBumper"){
   dp.mesh.rotation.z=dmgNorm*0.11;
   dp.mesh.position.y=(dp.mesh.userData.baseY||0.55)-dmgNorm*0.14;
  }else if(dp.kind==="rearBumper"){
   dp.mesh.rotation.z=-dmgNorm*0.09;
   dp.mesh.position.y=(dp.mesh.userData.baseY||0.55)-dmgNorm*0.11;
  }
 }
 if(carPaint){
  carPaint.roughness=THREE.MathUtils.clamp(0.20+(carDirt/100)*0.55,0.20,0.75);
 }
 const spdInt=Math.round(Math.abs(speed));
 if(_hudDomCache.speed!==spdInt){_hudDomCache.speed=spdInt;$("speed").textContent=spdInt;}
 const gearStr=parked?"P":(gear==="D"?((transmissionMode==="manual"?"M":"D")+autoGear):gear);
 if(_hudDomCache.gear!==gearStr){_hudDomCache.gear=gearStr;$("gear").textContent=gearStr;}
 const assistEl=$("assistTags");
 if(assistEl){
  const absOn=absActiveNow;
  const tcsOn=tcsActiveNow;
  const escOn=escActiveNow;
  const assistKey=`${absEnabled?1:0}${absOn?1:0}${tcsEnabled?1:0}${tcsOn?1:0}${escEnabled?1:0}${escOn?1:0}`;
  if(assistEl.dataset.key!==assistKey){
   assistEl.dataset.key=assistKey;
   const cOff="#555",cIdle="#7ee0a3";
   assistEl.innerHTML=`<span style="color:${!absEnabled?cOff:(absOn?"#f59e0b":cIdle)}">ABS</span> • <span style="color:${!tcsEnabled?cOff:(tcsOn?"#38bdf8":cIdle)}">TCS</span> • <span style="color:${!escEnabled?cOff:(escOn?"#f43f5e":cIdle)}">ESC</span>`;
  }
 }

 const arcEl=$("speedGaugeArc");
 if(arcEl){
  const rpmFrac=THREE.MathUtils.clamp((engineRPM-700)/7100,0,1);
  const offStr=(125.6*(1-rpmFrac)).toFixed(1);
  const strokeCol=rpmFrac>0.84?"#ef4444":(nitroActive?"#00e5ff":"#d4af37");
  if(_hudDomCache.arcOff!==offStr){_hudDomCache.arcOff=offStr;arcEl.style.strokeDashoffset=offStr;}
  if(_hudDomCache.arcCol!==strokeCol){_hudDomCache.arcCol=strokeCol;arcEl.style.stroke=strokeCol;}
 }

 // Auto-cancel turn signal after lane change/curve
 if(turnSignal!==0&&Math.abs(distance-turnSignalCancelDist)>42&&Math.abs(smoothSteer)<0.12){
  turnSignal=0;
  if($("leftIndBtn"))$("leftIndBtn").classList.remove("ind-active");
  if($("rightIndBtn"))$("rightIndBtn").classList.remove("ind-active");
 }

 updateStats();

 if(cockpitGroup){
  const isBikeView=(vehicles[selectedVehicle]?.type==="bike");
  const showCockpit=(cameraMode===0&&!photoMode&&!isBikeView);
  cockpitGroup.visible=showCockpit;
  if(typeof driver!=="undefined"&&driver){
   driver.visible=!showCockpit;
   if(!showCockpit){
    const sAng=(smoothSteer||0)*0.28;
    if(driverLeftArmPivot)driverLeftArmPivot.rotation.y=sAng;
    if(driverRightArmPivot)driverRightArmPivot.rotation.y=sAng;
    if(driverHeadGroup)driverHeadGroup.rotation.y=(smoothSteer||0)*0.18;
   }
  }
  if(typeof vehicleBody!=="undefined"&&vehicleBody){
   for(let ci=0;ci<vehicleBody.children.length;ci++){
    const ch=vehicleBody.children[ci];
    if(ch===cockpitGroup||ch===driver)continue;
    if(ch.isLight||ch.isSprite)continue;
    if(typeof headlightCones!=="undefined"&&headlightCones.includes(ch))continue;
    if(typeof wheelMeshes!=="undefined"&&wheelMeshes.includes(ch))continue;
    if(ch.userData&&ch.userData.keepInCockpit)continue;
    ch.visible=!showCockpit;
   }
  }
  if(typeof cockpitDomeLight!=="undefined"&&cockpitDomeLight){
   const isDarkCab=(timeOfDay==="night"||timeOfDay==="evening"||(typeof isInKarnaphuliTunnel==="function"&&isInKarnaphuliTunnel(distance)));
   cockpitDomeLight.intensity=(showCockpit&&isDarkCab)?0.42:0;
  }
  if(typeof cockpitShifterPivot!=="undefined"&&cockpitShifterPivot){
   cockpitShifterPivot.rotation.x=parked?-0.22:(gear==="R"?-0.08:(gear==="N"?0.04:0.18));
  }
  if(cockpitWheelMesh)cockpitWheelMesh.rotation.z=-smoothSteer*1.4;
  if(cockpitSpeedNeedle){
   const sNorm=THREE.MathUtils.clamp(Math.abs(speed)/220,0,1);
   cockpitSpeedNeedle.rotation.z=2.1-sNorm*4.2;
  }
  if(cockpitRpmNeedle){
   const rNorm=THREE.MathUtils.clamp((engineRPM-700)/7100,0,1);
   cockpitRpmNeedle.rotation.z=2.1-rNorm*4.2;
  }
  wipersOn=showCockpit&&(manualWiper||weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
  if(wiperLeftPivot&&wiperRightPivot){
   wiperLeftPivot.visible=showCockpit;
   wiperRightPivot.visible=showCockpit;
   if(wipersOn){
    const sweepRate=(weather==="heavy_rain"||weather==="thunderstorm")?0.0085:0.0055;
    const angle=0.35+Math.sin(performance.now()*sweepRate)*0.75;
    wiperLeftPivot.rotation.z=angle;
    wiperRightPivot.rotation.z=angle;
   }else{
    wiperLeftPivot.rotation.z=-0.35;
    wiperRightPivot.rotation.z=-0.35;
   }
  }
  const cr=$("cockpitRain");
  if(cr){
   const isRainingNow=(weather==="rain"||weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi");
   if(showCockpit&&(isRainingNow||manualWiper)){
    if(cr.width!==innerWidth||cr.height!==innerHeight){cr.width=innerWidth;cr.height=innerHeight;}
    cr.style.display="block";
    const cctx=cr.getContext("2d");
    cctx.clearRect(0,0,cr.width,cr.height);
    if(cockpitDrops.length<55&&isRainingNow){
     for(let k=0;k<3;k++){
      cockpitDrops.push({
       x:cr.width*(0.08+Math.random()*0.84),
       y:Math.random()*cr.height*0.62,
       r:2.0+Math.random()*3.4,
       vy:18+Math.random()*32
      });
     }
    }
    const sweepAngle=wipersOn?(0.35+Math.sin(performance.now()*(weather==="heavy_rain"||weather==="thunderstorm"||weather==="kalboishakhi"?0.0085:0.0055))*0.75):-99;
    const pivotX=cr.width*0.5,pivotY=cr.height*0.95;
    for(let di=cockpitDrops.length-1;di>=0;di--){
     const d=cockpitDrops[di];
     d.y+=(d.vy+Math.abs(speed)*0.65)*dt;
     if(wipersOn){
      const dx=d.x-pivotX,dy=pivotY-d.y;
      const distP=Math.hypot(dx,dy);
      const angP=Math.atan2(dx,dy);
      if(distP<cr.height*0.78&&Math.abs(angP-sweepAngle)<0.18){
       cockpitDrops.splice(di,1);
       continue;
      }
     }
     if(d.y>cr.height*0.72){cockpitDrops.splice(di,1);continue;}
     cctx.fillStyle="rgba(210,235,255,0.44)";
     cctx.beginPath();cctx.arc(d.x,d.y,d.r,0,Math.PI*2);cctx.fill();
     cctx.strokeStyle="rgba(255,255,255,0.22)";cctx.lineWidth=1;cctx.stroke();
    }
   }else{
    cr.style.display="none";
    if(cockpitDrops.length)cockpitDrops.length=0;
   }
  }
 }
 for(const ps of petrolStations){
  if(Math.abs(distance-ps.meters)<16&&Math.abs(speed)<8&&performance.now()-lastStationInteract>8000){
   lastStationInteract=performance.now();
   if(fuel<95||damage>5){
    const cost=120;
    if(coins<cost){
     showToast(`⛽ ${ps.name}: NEED ${cost} BDT FOR SERVICE`);
    }else{
     coins-=cost;fuel=100;damage=0;tireWear=0;tirePunctured=false;fuelOutPromptShown=false;
     updateStats();saveGame();
     showToast(`⛽ ${ps.name}: REFUEL & REPAIR (-${cost} BDT)`);
    }
   }
  }
 }
}

function triggerEmergencyFuelPrompt(){
 paused=true;
 resetControls();
 updateEngine();
 $("resultTitle").textContent="OUT OF FUEL";
 $("resultTitle").style.color="var(--gold2)";
 $("resultSubtitle").textContent="WALLET BELOW 100 BDT — EMERGENCY ROADSIDE ASSISTANCE";
 $("resultDetails").innerHTML=`
  <div class="info-row"><span>LOCATION</span><span>${getArea(distance).name}</span></div>
  <div class="info-row"><span>WALLET BALANCE</span><span>${coins.toLocaleString()} BDT</span></div>
  <div class="info-row"><span>EMERGENCY OPTION</span><span>+15% FUEL (FREE)</span></div>
 `;
 $("resultContinueBtn").textContent="CALL EMERGENCY FUEL (+15% FREE)";
 $("resultOverlay").classList.remove("hidden");
}

const _statsDomCache={fuel:-1,nitro:-1,damage:-1,tire:-1,heat:-1,coins:-1};
const _hudDomCache={speed:-1,rpm:-1,gear:"",eng:-1,brk:-1,arcOff:"",arcCol:"",dist:"",mission:""};
function updateStats(){
 const v=getTunedVehicleStats();
 const fPct=Math.round(fuel);
 const nPct=Math.round((nitro/v.nitroCap)*100);
 const dPct=Math.round(damage);
 const tPct=Math.round(tireWear);
 const hPct=Math.round(policeHeat);
 if(_statsDomCache.fuel!==fPct){
  _statsDomCache.fuel=fPct;
  $("fuel").textContent=fPct+"%";
  $("fuelBar").style.width=fPct+"%";
 }
 if(_statsDomCache.nitro!==nPct){
  _statsDomCache.nitro=nPct;
  $("nitro").textContent=nPct+"%";
  $("nitroBar").style.width=nPct+"%";
 }
 if(_statsDomCache.damage!==dPct){
  _statsDomCache.damage=dPct;
  $("damage").textContent=dPct+"%";
  $("damageBar").style.width=dPct+"%";
 }
 if(_statsDomCache.tire!==tPct){
  _statsDomCache.tire=tPct;
  if($("tireWear"))$("tireWear").textContent=tPct+"%";
 }
 if(_statsDomCache.heat!==hPct){
  _statsDomCache.heat=hPct;
  if($("heatRow")){
   $("heatRow").style.display=policeHeat>=1?"block":"none";
   if($("heatVal"))$("heatVal").textContent=hPct+"%";
   if($("heatBar"))$("heatBar").style.width=hPct+"%";
  }
 }
 if(_statsDomCache.coins!==coins){
  _statsDomCache.coins=coins;
  $("hudScore").textContent=coins.toLocaleString()+" BDT";
 }
}

/* =========================================================
   MISSIONS & LOCATIONS
   ========================================================= */

function startMission(index){
 activeMissionIndex=clampInt(index,0,missions.length-1);
 cargoStability=100;
 missionState={
  initialized:true,
  startDist:distance,
  forwardDist:0,
  elapsed:0,
  crashes:0,
  fines:0,
  speedSamples:0,
  speedSum:0,
  flyoverDist:0,
  railwayWaited:false,
  railwayCrossed:false,
  railwayTarget:null,
  finished:false
 };
 saveGame();
}

function updateMissionProgress(dt){
 const m=missions[activeMissionIndex];
 if(!m||m.type==="free"||missionState.finished)return;

 missionState.elapsed+=dt;
 if(m.type==="railway_crossing"){
  $("missionBox").textContent=missionState.railwayCrossed?
   "RAILWAY CROSSING COMPLETE":
   missionState.railwayWaited?"TRAIN PASSED • CROSS AFTER GATE OPENS":"APPROACH CROSSING • STOP AND WAIT FOR TRAIN";
  if(missionState.railwayCrossed){
   missionState.finished=true;
   const firstCompletion=!completedMissions.includes(m.id);
   if(firstCompletion){
    awardCoins(m.reward);
    completedMissions.push(m.id);
   }
   updateStats();saveGame();
   triggerMissionComplete(m,0,0,firstCompletion);
  }
  return;
 }
 if(Math.abs(speed)>2){
  missionState.speedSamples++;
  missionState.speedSum+=Math.abs(speed);
  if(onFlyover){
   missionState.flyoverDist+=(Math.abs(speed)/3.6)*dt;
  }
 }

 const drivenKm=missionState.forwardDist/1000;
 if(m.type==="cargo_delivery"){
  if($("cargoStabilityRow"))$("cargoStabilityRow").style.display="block";
  if($("cargoStability"))$("cargoStability").textContent=Math.round(cargoStability)+"%";
  if(cargoStability<m.minStability){
   missionState.finished=true;
   triggerGameOver("CARGO DAMAGED","Cargo Stability dropped below "+m.minStability+"%!");
   return;
  }
 }else if($("cargoStabilityRow")){
  $("cargoStabilityRow").style.display="none";
 }
 const flyKm=missionState.flyoverDist/1000;

 if(m.timeLimit>0&&missionState.elapsed>m.timeLimit){
  missionState.finished=true;
  triggerGameOver("TIME EXPIRED",`You ran out of time on ${m.title}.`);
  return;
 }
 if(m.maxDamage!==undefined&&damage>m.maxDamage){
  missionState.finished=true;
  triggerGameOver("TOO MUCH DAMAGE",`Damage exceeded ${m.maxDamage}% on ${m.title}.`);
  return;
 }
 if(m.maxCrashes!==undefined&&missionState.crashes>m.maxCrashes){
  missionState.finished=true;
  triggerGameOver("MISSION FAILED","Too many traffic collisions during VIP transport.");
  return;
 }
 if(m.type==="no_fine_distance"&&missionState.fines>0){
  missionState.finished=true;
  triggerGameOver("TRAFFIC VIOLATION","You received a traffic fine during a clean-record mission.");
  return;
 }

 if(m.type==="timed_distance"){
  const leftTime=Math.max(0,Math.ceil(m.timeLimit-missionState.elapsed));
  $("missionBox").textContent=`${m.title}: ${drivenKm.toFixed(1)}/${m.targetKm} KM • ${leftTime}S`;
 }else if(m.type==="flyover_distance"){
  $("missionBox").textContent=`FLYOVER: ${flyKm.toFixed(2)}/${m.minFlyoverKm} KM • TOTAL: ${drivenKm.toFixed(1)}/${m.targetKm} KM`;
 }else{
  $("missionBox").textContent=`${m.title}: ${drivenKm.toFixed(1)}/${m.targetKm} KM`;
 }

 if(drivenKm>=m.targetKm){
  const avgSpd=missionState.speedSamples>0?missionState.speedSum/missionState.speedSamples:0;
  if(m.type==="speed_distance"&&avgSpd<m.minAvgSpeed){
   missionState.finished=true;
   triggerGameOver("SPEED TARGET MISSED",`Average speed was ${Math.round(avgSpd)} KM/H (Required: ${m.minAvgSpeed} KM/H).`);
   return;
  }
  if(m.type==="flyover_distance"&&flyKm<m.minFlyoverKm){
   missionState.finished=true;
   triggerGameOver("FLYOVER OBJECTIVE MISSED",`Drive onto the center flyover ramp for at least ${m.minFlyoverKm} KM.`);
   return;
  }

  missionState.finished=true;
  const firstCompletion=!completedMissions.includes(m.id);
  if(firstCompletion){
   awardCoins(m.reward);
   completedMissions.push(m.id);
  }
  const prevBest=bestRunTimes[m.id];
  if(!prevBest||missionState.elapsed<prevBest){
   bestRunTimes[m.id]=Math.round(missionState.elapsed);
  }
  updateStats();
  saveGame();
  triggerMissionComplete(m,drivenKm,avgSpd,firstCompletion);
 }
}

function updateLocation(){
 const loc=getArea(distance);
 const index=locations.indexOf(loc);

 if(index!==lastLocation){
  lastLocation=index;
  $("locationName").textContent=loc.name;
  const z=loc.zone;
  const biomeTag=(z==="marinedrive"||z==="inani"||z==="coxsbazar")?"উপকূল ও সমুদ্র":((z==="kaptai"||z==="ghagra_sitapahar"||z==="rangamati")?"পাহাড় ও লেক":((z==="tigerpass"||z==="chunati")?"টিলা ও বনভূমি":((z==="hathazari"||z==="raozan"||z==="patiya"||z==="dohazari"||z==="chakaria")?"গ্রামীণ ও বিল অঞ্চল":"চট্টগ্রাম মহানগর")));
  $("locationSub").textContent=`${loc.bn} • ${biomeTag}`;
  $("pauseLocationSub").textContent=`${loc.name} • ${loc.bn} (${biomeTag})`;
  showToast(`ENTERING ${loc.name} (${loc.bn})`);
  saveGame();
 }

 const next=getNextLocation(distance);
 const altTag=playerY>3&&!onFlyover?` • ALT ${Math.round(playerY)}M`:"";
 const levelTag=onFlyover?"FLYOVER ▲":(onExpresswayViaduct?"EXPRESSWAY ▲":(ULTRA_ENGINE?.activeLoopRamp?"FLYOVER LOOP ▲":driveMode.toUpperCase()+altTag));
 const trueKm=(getRoadArcLength(distance)/1000).toFixed(2);
 const distText=`DISTANCE: ${trueKm} KM • ${levelTag}`;
 // #distanceBox is hidden via CSS; skipped dead DOM write

 const m=missions[activeMissionIndex];
 if(!m||m.type==="free"){
  const fZone=getFlyoverZone(distance);
  let mText="RANGAMATI MOUNTAIN HIGHWAY • EXPLORE";
  if(fZone&&!onFlyover&&distance<fZone.startM+CONFIG.FLYOVER_RAMP_LEN){
   mText="FLYOVER AHEAD: CENTER = OVER | SIDE = UNDER";
  }else if(next){
   const remaining=(next.km*1000-distance)/1000;
   mText="NEXT: "+next.name+" • "+remaining.toFixed(1)+" KM";
  }
  // #missionBox is hidden via CSS; skipped dead DOM write
 }
}

/* =========================================================
   ENHANCED MINIMAP RADAR (UNIFORM RELATIVE (dx, dz) PROJECTION)
   ========================================================= */

function drawMap(){
 const canvas=$("mapCanvas");
 if(!drawMap._ctx)drawMap._ctx=canvas.getContext("2d");
 const ctx=drawMap._ctx;
 const W=canvas.width;
 const H=canvas.height;
 const cx=W/2;
 const cy=H/2;
 const SCALE=1.05;

 ctx.clearRect(0,0,W,H);
 const area=getArea(distance);
 const isHill=area.zone==="rangamati"||area.zone==="ghagra_sitapahar"||area.zone==="kaptai";

 ctx.fillStyle=isHill?"#0c1a12":"#0d120f";
 ctx.fillRect(0,0,W,H);

 const baseRoadX=getRoadCenterX(player.position.z);
 const baseZ=player.position.z;

 ctx.save();
 if(minimapRotate){
  ctx.translate(cx,cy);
  ctx.rotate(player.rotation.y);
  ctx.translate(-cx,-cy);
 }

 // Road asphalt ribbon in uniform relative (dx, dz) coordinates
 ctx.strokeStyle="#6e6e60";
 ctx.lineWidth=28;
 ctx.lineCap="round";
 ctx.beginPath();
 for(let dz=110;dz>=-135;dz-=10){
  const wz=baseZ+dz;
  const dx=getRoadCenterX(wz)-baseRoadX;
  const sx=cx+dx*SCALE;
  const sy=cy+dz*SCALE;
  if(dz===110)ctx.moveTo(sx,sy);
  else ctx.lineTo(sx,sy);
 }
 ctx.stroke();

 // Flyover cyan deck overlay
 const fZone=getFlyoverZone(distance);
 if(fZone){
  ctx.strokeStyle="#00f0ff";
  ctx.lineWidth=11;
  ctx.beginPath();
  let flyStarted=false;
  for(let dz=110;dz>=-135;dz-=10){
   const wz=baseZ+dz;
   const wm=Math.max(0,-wz);
   if(getFlyoverDeckY(wm)>0.1){
    const dx=getRoadCenterX(wz)-baseRoadX;
    const sx=cx+dx*SCALE;
    const sy=cy+dz*SCALE;
    if(!flyStarted){ctx.moveTo(sx,sy);flyStarted=true;}
    else ctx.lineTo(sx,sy);
   }
  }
  ctx.stroke();
 }

 // Elevated Expressway Viaduct overlay (3,700m - 7,100m)
 if(distance>=3540&&distance<=7260){
  ctx.strokeStyle="#f59e0b";
  ctx.lineWidth=7;
  ctx.beginPath();
  let expStarted=false;
  for(let dz=110;dz>=-135;dz-=10){
   const wz=baseZ+dz;
   const wm=Math.max(0,-wz);
   if(wm>=7700&&wm<=11100){
    const rwM=getZoneRoadWidth(wm);
    const expLat=getExpresswayLateralCenter(wm,rwM);
    const dx=(getRoadCenterX(wz)+expLat)-baseRoadX;
    const sx=cx+dx*SCALE;
    const sy=cy+dz*SCALE;
    if(!expStarted){ctx.moveTo(sx,sy);expStarted=true;}
    else ctx.lineTo(sx,sy);
   }
  }
  ctx.stroke();
 }

 // Drivable Flyover Loops overlay (2 No. Gate & Bahaddarhat)
 if(typeof DRIVABLE_FLYOVER_LOOPS!=="undefined"){
  for(const lp of DRIVABLE_FLYOVER_LOOPS){
   if(distance>=lp.mStart-145&&distance<=lp.mEnd+145){
    ctx.strokeStyle="#38bdf8";
    ctx.lineWidth=6;
    ctx.beginPath();
    for(let i=0;i<=16;i++){
     const t=i/16;
     const wm=THREE.MathUtils.lerp(lp.mStart,lp.mEnd,t);
     const fLp=getRoadFrame(wm);
     const lat=lp.latFn(t);
     const dx=(fLp.cx+fLp.rightX*lat)-baseRoadX;
     const dz=(fLp.z+fLp.rightZ*lat)-baseZ;
     const sx=cx+dx*SCALE;
     const sy=cy+dz*SCALE;
     if(i===0)ctx.moveTo(sx,sy);
     else ctx.lineTo(sx,sy);
    }
    ctx.stroke();
   }
  }
 }

 // Police Checkpoints & Toll Plazas
 for(const cp of policeCheckpoints){
  const dz=(-cp.meters)-baseZ;
  if(Math.abs(dz)<125){
   const dx=getRoadCenterX(-cp.meters)-baseRoadX;
   ctx.fillStyle="#2e86ff";
   ctx.fillRect(cx+dx*SCALE-14,cy+dz*SCALE-3,28,6);
  }
 }
 for(const tp of tollPlazas){
  const dz=(-tp.meters)-baseZ;
  if(Math.abs(dz)<125){
   const dx=getRoadCenterX(-tp.meters)-baseRoadX;
   ctx.fillStyle="#f2d477";
   ctx.fillRect(cx+dx*SCALE-15,cy+dz*SCALE-3.5,30,7);
  }
 }

 // Gold Center Dashed Line
 ctx.strokeStyle="#d4af37";
 ctx.lineWidth=2;
 ctx.setLineDash([8,7]);
 ctx.beginPath();
 for(let dz=110;dz>=-135;dz-=10){
  const wz=baseZ+dz;
  const dx=getRoadCenterX(wz)-baseRoadX;
  const sx=cx+dx*SCALE;
  const sy=cy+dz*SCALE;
  if(dz===110)ctx.moveTo(sx,sy);
  else ctx.lineTo(sx,sy);
 }
 ctx.stroke();
 ctx.setLineDash([]);

 // Connected GPS Route Line on Minimap (follows branch curves when targeting a branch)
 if(activeGpsRoute&&activeGpsRoute.nodes&&activeGpsRoute.nodes.length>1){
  const isBrDest=gpsDestinationIndex>=locations.length;
  const destObj=isBrDest?BRANCH_ROUTES[gpsDestinationIndex-locations.length]:locations[gpsDestinationIndex];
  if(destObj){
   const destMeters=isBrDest?((destObj.entryM+destObj.exitM)*0.5):(destObj.km*1000);
   const minRouteM=Math.min(distance,destMeters);
   const maxRouteM=Math.max(distance,destMeters);
   ctx.strokeStyle="#39e682";
   ctx.lineWidth=3.5;
   ctx.beginPath();
   let started=false;
   for(let dz=105;dz>=-125;dz-=12){
    const wz=baseZ+dz;
    const m=Math.max(0,-wz);
    if(m>=minRouteM-20&&m<=maxRouteM+20){
     let wx=getRoadCenterX(wz),wzPt=wz;
     if(isBrDest&&m>=destObj.entryM&&m<=destObj.exitM){
      const bf=getRoadFrame(m);
      const bLat=getBranchLateralOffset(destObj,m);
      wx=bf.cx+bf.rightX*bLat;
      wzPt=bf.z+bf.rightZ*bLat;
     }
     const dx=wx-baseRoadX;
     const sx=cx+dx*SCALE;
     const sy=cy+(wzPt-baseZ)*SCALE;
     if(!started){ctx.moveTo(sx,sy);started=true;}
     else ctx.lineTo(sx,sy);
    }
   }
   ctx.stroke();
  }
 }

 // Player Vehicle Arrow in uniform relative (dx, dz) coordinates
 const playerRelX=player.position.x-baseRoadX;
 ctx.save();
 ctx.translate(cx+playerRelX*SCALE,cy);
 ctx.rotate(-player.rotation.y);

 ctx.fillStyle=onFlyover?"#00f0ff":"#f2d477";
 ctx.beginPath();
 ctx.moveTo(0,-13);
 ctx.lineTo(-9,10);
 ctx.lineTo(9,10);
 ctx.closePath();
 ctx.fill();
 ctx.restore();

 // Zone labels drawn after ctx.restore() so they stay upright

 // Traffic Blips
 for(const car of traffic){
  if(!car.group.visible)continue;
  const dz=(car.worldZPos??car.z)-baseZ;
  if(Math.abs(dz)>115)continue;

  const dx=car.x-baseRoadX;
  const carOnFlyover=car.useFlyover&&getFlyoverDeckY(Math.max(0,-car.z))>0.1;
  ctx.fillStyle=carOnFlyover?"#00f0ff":(car.direction===1?"#ff6b6b":"#7ee0a3");
  ctx.beginPath();
  ctx.arc(cx+dx*SCALE,cy+dz*SCALE,3.2,0,Math.PI*2);
  ctx.fill();
 }

 // Branching Roads on Minimap
 for(const br of BRANCH_ROUTES){
  if(Math.abs(distance-(br.entryM+br.exitM)*0.5)<700){
   ctx.strokeStyle="#38bdf8";ctx.lineWidth=6;ctx.beginPath();
   for(let m=br.entryM;m<=br.exitM;m+=40){
    const bf=getRoadFrame(m);
    const lat=getBranchLateralOffset(br,m);
    const sx=cx+(bf.cx+bf.rightX*lat-baseRoadX)*SCALE;
    const sy=cy+(bf.z+bf.rightZ*lat-baseZ)*SCALE;
    if(m===br.entryM)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);
   }
   ctx.stroke();
  }
 }
 // Petrol Pumps, Railway Crossings, Passenger Stops & Speed Breakers on Minimap
 for(const ps of petrolStations){
  const dz=(-ps.meters)-baseZ;
  if(Math.abs(dz)<125){
   const dx=getRoadCenterX(-ps.meters)-baseRoadX;
   ctx.fillStyle="#22c55e";ctx.fillRect(cx+dx*SCALE+8,cy+dz*SCALE-5,9,9);
  }
 }
 for(const rc of railwayCrossings){
  const dz=(-rc.meters)-baseZ;
  if(Math.abs(dz)<125){
   const dx=getRoadCenterX(-rc.meters)-baseRoadX;
   ctx.fillStyle="#ef4444";ctx.fillRect(cx+dx*SCALE-16,cy+dz*SCALE-2,32,4);
  }
 }
 for(const pStop of passengerStops){
  const dz=(-pStop.meters)-baseZ;
  if(Math.abs(dz)<125){
   const dx=getRoadCenterX(-pStop.meters)-baseRoadX;
   ctx.fillStyle="#4ade80";ctx.beginPath();ctx.arc(cx+dx*SCALE-10,cy+dz*SCALE,5,0,Math.PI*2);ctx.fill();
  }
 }
 ctx.restore();

 // Live Doppler Weather Radar Overlay on Minimap during Rain/Storm/Fog
 if(weather!=="clear"){
  const sweep=(performance.now()*0.0022)%(Math.PI*2);
  ctx.save();
  ctx.translate(cx,cy);
  ctx.rotate(sweep);
  const rg=ctx.createLinearGradient(0,0,W*0.45,0);
  rg.addColorStop(0,weather==="kalboishakhi"?"rgba(245,158,11,0.32)":"rgba(56,189,248,0.28)");
  rg.addColorStop(1,"rgba(56,189,248,0)");
  ctx.fillStyle=rg;
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,W*0.46,-0.35,0.35);ctx.closePath();ctx.fill();
  ctx.restore();
 }
 // Upright Zone & Next Destination Labels
 ctx.fillStyle="#ffffff";
 ctx.font="bold 10px Arial";
 ctx.textAlign="center";
 ctx.fillText(area.name,cx,22);
 const next=getNextLocation(distance);
 if(next){
  ctx.fillStyle="#d4af37";
  ctx.font="bold 9px Arial";
  ctx.fillText(`→ ${next.name} (${((next.km*1000-distance)/1000).toFixed(1)}K)`,cx,H-14);
 }
}

/* =========================================================
   GRAPHICS QUALITY
   ========================================================= */

function applyGraphics(){
 if(!rendererReady||!renderer)return;
 const scales=QUALITY_DPR_SCALES;

 const shadowsOn=graphicsQuality!=="low";
 renderer.shadowMap.enabled=shadowsOn;
 renderer.shadowMap.autoUpdate=false;
 if(shadowsOn)renderer.shadowMap.needsUpdate=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 sun.castShadow=shadowsOn&&(timeOfDay!=="night");

 sun.shadow.radius=graphicsQuality==="ultra"?1.5:(graphicsQuality==="high"?1.8:2.2);
 sun.shadow.bias=graphicsQuality==="ultra"?-0.00014:(graphicsQuality==="high"?-0.00018:-0.00032);
 sun.shadow.normalBias=graphicsQuality==="ultra"?0.012:(graphicsQuality==="high"?0.016:0.024);
 const shadowRes=
  graphicsQuality==="ultra"?2048:
  graphicsQuality==="high"?2048:1024;
 if(sun.shadow.mapSize.x!==shadowRes){
  sun.shadow.mapSize.set(shadowRes,shadowRes);
  if(sun.shadow.map){
   sun.shadow.map.dispose();
   sun.shadow.map=null;
  }
 }

 syncRendererResolution(scales[graphicsQuality]);
 const bound=graphicsQuality==="ultra"?42:(graphicsQuality==="high"?48:54);
 sun.shadow.camera.left=-bound;sun.shadow.camera.right=bound;
 sun.shadow.camera.top=bound;sun.shadow.camera.bottom=-bound;
 sun.shadow.camera.updateProjectionMatrix();

 if(bloomPass){
  const allowBloom=(graphicsQuality!=="low");
  const dayB=(graphicsQuality==="ultra"?0.14:(graphicsQuality==="high"?0.10:0.0));
  bloomPass.enabled=allowBloom;
  bloomPass.strength=allowBloom?Math.max(dayB,streetLightFactor*0.26):0.0;
  bloomPass.threshold=0.90;
  bloomPass.radius=0.36;
 }
 if(window.colorGradePass){
  window.colorGradePass.enabled=(graphicsQuality==="ultra"||graphicsQuality==="high");
 }
 createRain();
}

/* =========================================================
   GAME STATE & OVERLAYS
   ========================================================= */

function resetControls(){
 touchAccel=false;
 touchBrake=false;
 keyAccel=false;
 keyBrake=false;
 keyHandbrake=false;
 toggleHandbrake=false;
 accelerator=false;
 braking=false;
 nitroActive=false;
 steering=0;
 touchSteering=0;
 smoothSteer=0;
 gyroSteer=0;
 throttleInput=0;
 brakeInput=0;
 brakePressure=0;
 carYawOffset=0;
 lateralSlip=0;
 bodyRoll=0;
 handbrakeSlip=0;
 smoothLongG=0;
 visualSteerWheelDeg=0;
 pressedDriveKeys.clear();
 handbrake=false;
 steeringPointer=null;
 steerStartAngle=null;
 steerLastAngle=null;
 steerAccumAngle=0;
 stopHorn();

 $("accelBtn").classList.remove("active");
 $("brakeBtn").classList.remove("active");
 $("hornBtn").classList.remove("active");
 $("nitroBtn").classList.remove("active");
 $("handbrakeBtn").classList.remove("active");
 if($("steerLeftBtn"))$("steerLeftBtn").classList.remove("active");
 if($("steerRightBtn"))$("steerRightBtn").classList.remove("active");

 $("steering").style.transform="rotate(0deg)";
 $("steering").classList.remove("steering-active");
}

const _SUPPRESSED_TOAST_RE = /^(HEADLIGHTS|HAZARD LIGHTS|🟡 YELLOW FOG|FOG LIGHTS|WIPERS |HANDBRAKE |HORN ACTIVATED|DIPPER FLASH|MUSIC |RADAR:|GEAR M|MODE:|HANDLING MODE|CLEAN PRO HUD|FULL HUD RESTORED|ASCENDING FLYOVER|ENTERING |CRUISE |📷 FILTER:|📍 TRIP A RESET|📊 PRO TELEMETRY|💾 )/i;
function showToast(message){
 if(typeof message==="string"&&_SUPPRESSED_TOAST_RE.test(message.trim()))return;
 const el=$("toast");
 el.textContent=message;
 el.classList.add("show");

 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>{
  el.classList.remove("show");
 },2200);
}

function updateMenuSummary(){
 const c=characters[selectedCharacter];
 const v=vehicles[selectedVehicle];
 const t=vehicleTunes[selectedVehicle]||{turbo:0,tires:0,brakes:0,nitroTank:0};
 const stage=t.turbo+t.tires+t.brakes+t.nitroTank;

 $("menuDriverName").textContent=c.name.toUpperCase();
 $("menuVehicleName").textContent=`${v.name} • LVL ${stage}`;
 $("menuCoins").textContent=coins.toLocaleString()+" BDT";
 renderAvatar($("menuAvatar"),c);
}

function triggerMissionComplete(m,drivenKm,avgSpd,firstCompletion=true){
 paused=true;
 resetControls();
 updateEngine();

 const earnedReward=firstCompletion?m.reward:0;
 $("resultTitle").textContent="MISSION COMPLETE";
 $("resultTitle").style.color="var(--gold2)";
 $("resultSubtitle").textContent=m.title;
 $("resultContinueBtn").textContent=(damage>=100)?(coins>=350?"CALL TOW TRUCK & REPAIR (-350 BDT)":"FREE EMERGENCY TOW (-0 BDT)"):"CONTINUE DRIVING";
 $("resultDetails").innerHTML=`
  <div class="info-row"><span>DRIVER</span><span>${characters[selectedCharacter].name}</span></div>
  <div class="info-row"><span>DISTANCE DRIVEN</span><span>${drivenKm.toFixed(2)} KM</span></div>
  <div class="info-row"><span>AVERAGE SPEED</span><span>${Math.round(avgSpd)} KM/H</span></div>
  <div class="info-row"><span>REWARD EARNED</span><span>${firstCompletion?("+"+earnedReward.toLocaleString()+" BDT"):"0 BDT (REPLAY)"}</span></div>
  <div class="info-row"><span>TOTAL BALANCE</span><span>${coins.toLocaleString()} BDT</span></div>
 `;
 $("resultOverlay").classList.remove("hidden");
}

function triggerGameOver(title,reason){
 paused=true;
 resetControls();
 updateEngine();

 $("resultTitle").textContent=title;
 $("resultTitle").style.color="var(--danger)";
 $("resultSubtitle").textContent=reason;
 $("resultContinueBtn").textContent=(damage>=100)?(coins>=350?"CALL TOW TRUCK & REPAIR (-350 BDT)":"FREE EMERGENCY TOW (-0 BDT)"):"CONTINUE DRIVING";
 $("resultDetails").innerHTML=`
  <div class="info-row"><span>DRIVER</span><span>${characters[selectedCharacter].name}</span></div>
  <div class="info-row"><span>LOCATION</span><span>${getArea(distance).name}</span></div>
  <div class="info-row"><span>DISTANCE</span><span>${(distance/1000).toFixed(2)} KM</span></div>
  <div class="info-row"><span>VEHICLE DAMAGE</span><span>${Math.round(damage)}%</span></div>
 `;
 $("resultOverlay").classList.remove("hidden");
}

function getMamunPerfSnapshot(){
 const info=renderer&&renderer.info?renderer.info:null;
 return{
  tier:perfState?perfState.tier:0,
  graphicsQuality,
  fps:perfState?Math.round(perfState.lastFps):null,
  avgFps:perfState?Math.round(perfState.avgFps):null,
  frameTimeMs:perfState?Number(perfState.frameTimeMs.toFixed(2)):null,
  maxFrameTimeMs:perfState?Number(perfState.maxFrameTimeMs.toFixed(2)):null,
  spikeCount:perfState?perfState.spikeCount:0,
  activeChunks:chunks?chunks.size:0,
  activeTraffic:traffic?traffic.length:0,
  activePedestrians:animatedPedestrians?animatedPedestrians.length:0,
  drawCalls:info&&info.render?info.render.calls:null,
  triangles:info&&info.render?info.render.triangles:null,
  geometries:info&&info.memory?info.memory.geometries:null,
  textures:info&&info.memory?info.memory.textures:null,
  programs:info&&info.programs?info.programs.length:null
 };
}
window.getMamunPerfSnapshot=getMamunPerfSnapshot;

function startGame(){
 if(running&&!paused&&$("mainMenu").classList.contains("hidden"))return;
 if(_saveRecoveredFromBackup){
  _saveRecoveredFromBackup=false;
  setTimeout(()=>showToast("♻️ BACKUP SAVE RECOVERED SAFELY"),700);
 }
 initAudio();
 engineOn();

 $("mainMenu").classList.add("hidden");
 $("tuningScreen").classList.add("hidden");
 $("garageScreen").classList.add("hidden");
 $("vehicleScreen").classList.add("hidden");
 $("missionsScreen").classList.add("hidden");
 $("settingsScreen").classList.add("hidden");
 $("profileScreen").classList.add("hidden");
 $("pauseOverlay").classList.add("hidden");
 $("resultOverlay").classList.add("hidden");

 $("hud").style.display="block";
 $("musicBtn").classList.toggle("active",musicEnabled);

 running=true;
 paused=false;
 photoMode=false;
 $("photoModeBar").classList.add("hidden");
 resetControls();

 if(!initialized){
  initializeWorld();
 }else if(traffic.length===0){
  createTraffic();
 }
 if(damage>=100){
  damage=0;
  fuel=100;
  fuelOutPromptShown=false;
  nitro=getTunedVehicleStats().nitroCap;
 }
 syncDriveModeButtons();
 applyEnvironment(true);
 if(renderer&&typeof renderer.compileAsync==="function"&&!startGame._shadersCompiled){startGame._shadersCompiled=true;renderer.compileAsync(scene,camera).catch(()=>{});}
 if(!missionState.initialized||missionState.finished){
  startMission(activeMissionIndex);
 }
 playEngineStartSound();
 updateEngine();
 updateBGM();
}

function pauseGame(){
 if(!running||paused)return;
 paused=true;
 lastTime=0;
 resetControls();
 $("pauseOverlay").classList.remove("hidden");
 if(radioPlaying){
  radioWasPlayingBeforePause=true;
  radioAudio.pause();
 }
 silenceContinuousAudio();
 updateEngine();
 updateBGM();
}

function resumeGame(){
 if(!running)return;
 paused=false;
 lastTime=0;
 $("pauseOverlay").classList.add("hidden");
 $("resultOverlay").classList.add("hidden");
 engineOn();
 if(radioWasPlayingBeforePause&&radioPlaying){
  radioWasPlayingBeforePause=false;
  const st=RADIO_STATIONS[currentRadioIndex];
  if(st&&st.url&&radioAudio.src&&!failedRadioStations.has(currentRadioIndex)){
   radioAudio.play().catch(()=>{});
  }
 }
 updateEngine();
 updateBGM();
}

function clearDynamicHazards(){
 if(typeof activeVipConvoy!=="undefined"&&activeVipConvoy){
  if(activeVipConvoy.group&&activeVipConvoy.group.parent)disposeGroup(activeVipConvoy.group);
  activeVipConvoy=null;
 }
 if(typeof activeStalledHazard!=="undefined"&&activeStalledHazard){
  if(activeStalledHazard.group&&activeStalledHazard.group.parent)disposeGroup(activeStalledHazard.group);
  activeStalledHazard=null;
 }
 if(typeof kalboishakhiDebris!=="undefined"){
  for(const d of kalboishakhiDebris){
   if(d.group&&d.group.parent)disposeGroup(d.group);
  }
  kalboishakhiDebris.length=0;
 }
 if(typeof onExpresswayViaduct!=="undefined")onExpresswayViaduct=false;
 if(typeof expresswayTollTriggered!=="undefined")expresswayTollTriggered=false;
 if(typeof activeBranch!=="undefined")activeBranch=null;
 if(typeof ULTRA_ENGINE!=="undefined"){
  ULTRA_ENGINE.activeLoopRamp=null;
  ULTRA_ENGINE.loopDeckY=0;
  ULTRA_ENGINE.loopExitGrace=0;
  ULTRA_ENGINE.branchExitGrace=0;
 }
 if(typeof policeCarLights!=="undefined"){
  for(let i=policeCarLights.length-1;i>=0;i--){
   const p=policeCarLights[i];
   if(!p||!p.blue||!p.blue.parent)policeCarLights.splice(i,1);
  }
 }
 if(typeof cuShuttleTrain!=="undefined"&&cuShuttleTrain)cuShuttleTrain.visible=false;
 if(typeof patengaJetGroup!=="undefined"&&patengaJetGroup)patengaJetGroup.visible=false;
}

function clearParticles(){
 for(let i=particles.length-1;i>=0;i--){
  releaseParticleMesh(particles[i].mesh);
 }
 particles.length=0;
 if(typeof windLeafParticles!=="undefined"){
  for(let i=windLeafParticles.length-1;i>=0;i--){
   releaseParticleMesh(windLeafParticles[i].mesh);
  }
  windLeafParticles.length=0;
 }
}

function returnHome(){
 resetRailwaySystem();
 clearDynamicHazards();
 clearTraffic();
 clearParticles();
 stopRadioFallback();
 radioAudio.pause();
 radioAudio.removeAttribute("src");
 radioPlaying=false;
 radioWasPlayingBeforePause=false;
 if($("radioBtn"))$("radioBtn").classList.remove("active");
 if($("radioPanel"))$("radioPanel").classList.add("hidden");
 setRadioStatus("Ready • Tap PLAY to tune in");
 running=false;
 paused=false;
 photoMode=false;
 $("photoModeBar").classList.add("hidden");
 resetControls();
 silenceContinuousAudio();

 $("pauseOverlay").classList.add("hidden");
 $("resultOverlay").classList.add("hidden");
 $("hud").style.display="none";
 $("mainMenu").classList.remove("hidden");

 updateMenuSummary();
 updateEngine();
 updateBGM();
 saveGame();
}

function restartGame(){
 resetRailwaySystem();
 clearDynamicHazards();
 clearParticles();
 distance=0;
 worldZ=0;
 speed=0;
 autoGear=1;
 engineRPM=750;
 engineTemp=82;
 brakeTemp=35;
 tireWear=0;
 tirePunctured=false;
 driverFatigue=0;
 lastTime=0;
 if(typeof vehicleTelemetry!=="undefined"){
  vehicleTelemetry.oilTemp=86;
  vehicleTelemetry.batteryVolts=12.8;
  vehicleTelemetry.tirePressurePSI=[32.0,32.0,32.0,32.0];
  vehicleTelemetry.brakePadLife=100;
 }
 suspCompression=0;
 suspVelocity=0;
 activePassenger=null;
 roadOffset=-6.8;
 playerY=0;
 onFlyover=false;
 activeBranch=null;
 velocityX=0;
 fuel=100;
 fuelOutPromptShown=false;
 nitro=getTunedVehicleStats().nitroCap;
 damage=0;
 policeHeat=0;
 componentHealth={engine:100,tires:100,suspension:100,brakes:100};
 gear="D";
 manualGear=1;
 parked=false;
 cruiseSpeed=null;
 carDirt=0;
 triggeredRangamatiEnd=false;
 echallanActive=false;
 branchSteerPrompted=null;
 cargoStability=100;
 engineStallTimer=0;
 turnSignal=0;
 hazard=false;
 cameraShake=0;
 shiftCooldown=0;
 lastCollision=0;
 if(carPaint)carPaint.roughness=0.20;
 if($("parkBtn"))$("parkBtn").classList.remove("active");
 if($("cruiseBtn"))$("cruiseBtn").classList.remove("cruise-active");
 if($("leftIndBtn"))$("leftIndBtn").classList.remove("ind-active");
 if($("rightIndBtn"))$("rightIndBtn").classList.remove("ind-active");
 if($("hazardBtn"))$("hazardBtn").classList.remove("active");
 if($("eventBanner"))$("eventBanner").style.display="none";
 if($("echallanOverlay"))$("echallanOverlay").classList.add("hidden");
 if($("rangamatiLoopOverlay"))$("rangamatiLoopOverlay").classList.add("hidden");
 if($("cargoStability"))$("cargoStability").textContent="100%";
 if($("speed"))$("speed").textContent="0";
 if($("rpm"))$("rpm").textContent="750";
 if($("engTemp")){$("engTemp").textContent="82°C";$("engTemp").style.color="var(--gold2)";}
 if($("brkTemp")){$("brkTemp").textContent="35°C";$("brkTemp").style.color="var(--gold2)";}
 if($("speedGaugeArc")){$("speedGaugeArc").style.strokeDashoffset="125.6";$("speedGaugeArc").style.stroke="#d4af37";}
 if($("gear"))$("gear").textContent=transmissionMode==="manual"?"M1":"D1";

 triggeredCheckpoints.clear();
 triggeredTolls.clear();
 triggeredSpeedTraps.clear();
 triggeredRedLights.clear();
 _statsDomCache.fuel=-1;_statsDomCache.nitro=-1;_statsDomCache.damage=-1;_statsDomCache.tire=-1;_statsDomCache.heat=-1;_statsDomCache.coins=-1;
 _hudDomCache.speed=-1;_hudDomCache.rpm=-1;_hudDomCache.gear="";_hudDomCache.eng=-1;_hudDomCache.brk=-1;_hudDomCache.arcOff="";_hudDomCache.arcCol="";_hudDomCache.dist="";_hudDomCache.mission="";

 worldX=getRoadCenterX(0)+roadOffset;
 carHeading=0;
 lateralVel=0;
 smoothSurfaceGrip=1.0;
 handbrakeSlip=0;
 smoothLongG=0;
 prevPlayerGroundY=0;
 player.position.set(worldX,0,0);
 player.rotation.set(0,0,0);
 lastLocation=-1;
 if(typeof resetCameraSmoothing==="function")resetCameraSmoothing();

 resetControls();
 for(const group of chunks.values()){
  disposeGroup(group);
 }
 chunks.clear();
 waterlogZones=[];

 createTraffic();
 updateWorld();
 updateLocation();
 drawMap();
 updateGpsHud();
 updateGearButtons();
 syncDriveModeButtons();
 updateStats();
 startMission(activeMissionIndex);

 resumeGame();
 saveGame();
 showToast("ROUTE RESTARTED");
}

/* =========================================================
   ENGINE TUNING & WORKSHOP UI
   ========================================================= */

let tuningOpenedFromPause=false;

function openTuningWorkshop(fromPause=false){
 tuningOpenedFromPause=fromPause;
 $("mainMenu").classList.add("hidden");
 $("pauseOverlay").classList.add("hidden");
 $("tuningScreen").classList.remove("hidden");
 renderTuningWorkshop();
}

function renderTuningWorkshop(){
 const stats=getTunedVehicleStats();
 const tune=vehicleTunes[selectedVehicle];

 $("tuneVehTitle").textContent=stats.name;
 $("tuneStatsSummary").textContent=`TOP: ${Math.round(stats.max)} KM/H • MODE: ${DRIVE_MODES[driveMode].label}`;
 $("tuneWallet").textContent=coins.toLocaleString()+" BDT";
 $("tuneModeBadge").textContent=DRIVE_MODES[driveMode].label;

 document.querySelectorAll("#tuneModePills .mode-pill").forEach(btn=>{
  btn.classList.toggle("active",btn.dataset.mode===driveMode);
 });

 const upgContainer=$("upgradeList");
 upgContainer.innerHTML="";

 UPGRADE_DEFS.forEach(u=>{
  const lvl=tune[u.key]||0;
  const isMax=lvl>=3;
  const cost=isMax?0:u.costs[lvl];

  const row=document.createElement("div");
  row.className="upgrade-row";
  row.innerHTML=`
   <div class="upgrade-info">
    <strong>${u.name} [STAGE ${lvl}/3]</strong>
    <span>${u.desc}</span>
   </div>
   <button class="upgrade-btn ${isMax?"maxed":""}">${isMax?"MAXED ✓":cost.toLocaleString()+" BDT"}</button>
  `;

  if(!isMax){
   row.querySelector("button").addEventListener("click",()=>{
    if(!spendCoins(cost)){
     showToast("INSUFFICIENT BDT! COMPLETE MISSIONS OR OVERTAKE");
     return;
    }
    tune[u.key]=lvl+1;
    nitro=getTunedVehicleStats().nitroCap;
    buildPlayerVehicle();
    renderTuningWorkshop();
    updateMenuSummary();
    saveGame();
    playTickSound(true);
    showToast(`${u.name} UPGRADED TO STAGE ${lvl+1}!`);
   });
  }

  upgContainer.appendChild(row);
 });

 const swatchBox=$("paintSwatches");
 swatchBox.innerHTML="";
 PAINT_SWATCHES.forEach(s=>{
  const dot=document.createElement("div");
  dot.className="swatch"+(tune.paintHex===s.hex?" active":"");
  dot.style.backgroundColor="#"+s.hex.toString(16).padStart(6,"0");
  dot.title=s.name;
  dot.addEventListener("click",()=>{
   tune.paintHex=s.hex;
   buildPlayerVehicle();
   renderTuningWorkshop();
   saveGame();
   showToast("PAINT: "+s.name.toUpperCase());
  });
  swatchBox.appendChild(dot);
 });

 const neonBox=$("neonSwatches");
 if(neonBox){
  neonBox.innerHTML="";
  [{name:"Neon Off",hex:0},{name:"Cyan Nitro",hex:0x00e5ff},{name:"Champagne Gold",hex:0xf2d477},{name:"Crimson",hex:0xff2820},{name:"Emerald",hex:0x22ee66}].forEach(n=>{
   const nd=document.createElement("div");
   nd.className="swatch"+((tune.neonHex||0)===n.hex?" active":"");
   nd.style.backgroundColor=n.hex===0?"#1a1d24":("#"+n.hex.toString(16).padStart(6,"0"));
   nd.title=n.name;
   nd.addEventListener("click",()=>{
    tune.neonHex=n.hex;
    buildPlayerVehicle();
    renderTuningWorkshop();
    saveGame();
    showToast("UNDERGLOW: "+n.name.toUpperCase());
   });
   neonBox.appendChild(nd);
  });
 }
 document.querySelectorAll("#rimStylePills .mode-pill").forEach(btn=>{
  btn.classList.toggle("active",btn.dataset.rim===(tune.rimStyle||"chrome"));
  btn.onclick=()=>{
   tune.rimStyle=btn.dataset.rim;
   buildPlayerVehicle();
   renderTuningWorkshop();
   saveGame();
   showToast("RIMS: "+btn.dataset.rim.toUpperCase());
  };
 });
}

document.querySelectorAll("#tuneModePills .mode-pill").forEach(btn=>{
 btn.addEventListener("click",()=>{
  driveMode=btn.dataset.mode;
  syncDriveModeButtons();
  renderTuningWorkshop();
  saveGame();
  showToast("HANDLING MODE: "+DRIVE_MODES[driveMode].label);
 });
});

function syncDriveModeButtons(){
 document.querySelectorAll("#driveModeStrip .dmode-btn").forEach(b=>{
  b.classList.toggle("active",b.dataset.dmode===driveMode);
 });
}

document.querySelectorAll("#driveModeStrip .dmode-btn").forEach(btn=>{
 btn.addEventListener("click",()=>{
  driveMode=btn.dataset.dmode;
  syncDriveModeButtons();
  saveGame();
  playTickSound(true);
  showToast("MODE: "+DRIVE_MODES[driveMode].label);
 });
});

/* =========================================================
   UI RENDERERS
   ========================================================= */

function renderCharacters(){
 const container=$("characterList");
 container.innerHTML="";

 const c=characters[0];
 selectedCharacter=0;

 const hero=document.createElement("div");
 hero.className="char-card selected";
 hero.style.cssText="padding:20px 14px 16px;margin-bottom:10px;cursor:default;background:linear-gradient(155deg,#18132a 0%,#142822 52%,#0c1018 100%);border:1.5px solid var(--gold2);box-shadow:0 10px 28px rgba(0,0,0,0.55),0 0 22px rgba(212,175,55,0.18);";

 const avatar=document.createElement("div");
 avatar.className="avatar-circle";
 avatar.style.cssText="width:86px;height:86px;font-size:30px;border:2.5px solid #f7df94;box-shadow:0 0 22px rgba(212,175,55,0.42);";
 renderAvatar(avatar,c);

 const nameWrap=document.createElement("div");
 nameWrap.style.cssText="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px;";
 const nameEl=document.createElement("div");
 nameEl.className="char-card-name";
 nameEl.style.cssText="font-size:16.5px;letter-spacing:1.1px;color:#fff4cc;";
 nameEl.textContent=c.name.toUpperCase();
 const badgeSvg=document.createElement("span");
 badgeSvg.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" fill="#38bdf8"><path d="M12 2l2.39 2.24 3.24-.42.9 3.14 2.9 1.54-.84 3.16L22 14.5l-2.32 2.3.42 3.24-3.14.9-1.54 2.9-3.16-.84L9.5 22l-2.3-2.32-3.24.42-.9-3.14-2.9-1.54.84-3.16L2 9.5l2.32-2.3-.42-3.24 3.14-.9 1.54-2.9 3.16.84L12 2zm-1.2 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z"/></svg>`;
 badgeSvg.style.display="inline-flex";
 nameWrap.appendChild(nameEl);
 nameWrap.appendChild(badgeSvg);

 const roleEl=document.createElement("div");
 roleEl.className="char-card-sub";
 roleEl.style.cssText="color:#7ee0a3;font-weight:800;letter-spacing:1px;font-size:10px;";
 roleEl.textContent=c.role.toUpperCase()+" • "+c.location.toUpperCase();

 hero.appendChild(avatar);
 hero.appendChild(nameWrap);
 hero.appendChild(roleEl);
 container.appendChild(hero);

 const details=document.createElement("div");
 details.className="tune-section";
 details.style.marginBottom="9px";
 details.innerHTML=`
  <div class="tune-section-title"><span>CREATOR PROFILE</span><span style="color:#7ee0a3">FOUNDER</span></div>
  <div class="info-row"><span>FULL NAME</span><span>${c.name}</span></div>
  <div class="info-row"><span>LOCATION</span><span>${c.location}</span></div>
  <div style="margin-top:8px;padding:10px 11px;border-left:3px solid var(--gold);background:rgba(212,175,55,0.06);border-radius:0 8px 8px 0;font-size:11.5px;line-height:1.6;color:#e2e8f0;text-align:left;">
   <div style="margin-bottom:6px;">MAMUN'S DRIVE is a passion-driven 3D driving simulator created by MD Abdul Al Mamun, bringing the roads and beauty of Chattogram and Rangamati into a virtual world.</div>
   <div style="color:#f2d477;font-weight:800;letter-spacing:.4px;">Built with passion. Driven by dreams.</div>
  </div>
 `;
 container.appendChild(details);

 const socialBox=document.createElement("div");
 socialBox.className="tune-section";
 socialBox.style.marginBottom="4px";
 socialBox.innerHTML=`
  <div class="tune-section-title"><span>CONNECT WITH MAMUN</span><span>OFFICIAL</span></div>
  <div class="social-btn-grid">
   <a class="social-btn fb" href="${c.facebook}" target="_blank" rel="noopener noreferrer">
    <span class="social-icon-ring">
     <svg viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
    </span>
    <span class="social-btn-title">Facebook</span>
    <span class="social-btn-sub">Profile</span>
   </a>
   <a class="social-btn li" href="${c.linkedin}" target="_blank" rel="noopener noreferrer">
    <span class="social-icon-ring">
     <svg viewBox="0 0 24 24"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"/></svg>
    </span>
    <span class="social-btn-title">LinkedIn</span>
    <span class="social-btn-sub">Connect</span>
   </a>
   <a class="social-btn gm" href="${c.email}">
    <span class="social-icon-ring">
     <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
    </span>
    <span class="social-btn-title">Gmail</span>
    <span class="social-btn-sub">Email</span>
   </a>
  </div>
 `;
 container.appendChild(socialBox);
}

function renderVehicles(){
 const container=$("vehicleList");
 container.innerHTML="";
 if($("glbStatusNote"))$("glbStatusNote").textContent=glbLoadStatus;

 vehicles.forEach((v,index)=>{
  const isOwned=ownedVehicles.has(index);
  const price=VEHICLE_PRICES[index]||0;
  const card=document.createElement("div");
  card.className="veh-card"+(index===selectedVehicle?" selected":"");

  const spdPct=Math.round((v.max/200)*100);
  const accPct=Math.round((v.accel/30)*100);
  const hndPct=Math.round((v.handling/1.15)*100);
  const brkPct=Math.round((v.brake/105)*100);

  card.innerHTML=`
   <div class="veh-card-header">
    <div class="veh-card-title">${v.name}${index===selectedVehicle?" ✓":""}</div>
    <div class="veh-card-tag">${isOwned?v.tag:`🔒 ${price.toLocaleString()} BDT`}</div>
   </div>
   <div class="veh-card-desc">${v.desc}</div>
   <div class="spec-grid">
    <div class="spec-item">TOP SPEED: ${v.max} KM/H<div class="spec-bar"><div class="spec-fill" style="width:${spdPct}%"></div></div></div>
    <div class="spec-item">ACCELERATION<div class="spec-bar"><div class="spec-fill" style="width:${accPct}%"></div></div></div>
    <div class="spec-item">HANDLING<div class="spec-bar"><div class="spec-fill" style="width:${hndPct}%"></div></div></div>
    <div class="spec-item">BRAKING<div class="spec-bar"><div class="spec-fill" style="width:${brkPct}%"></div></div></div>
   </div>
  `;

  card.addEventListener("click",()=>{
   if(!isOwned){
    if(!spendCoins(price)){
     showToast(`NEED ${price.toLocaleString()} BDT TO BUY ${v.name}`);
     return;
    }
    ownedVehicles.add(index);
    updateMenuSummary();
    saveGame();
    playTickSound(true);
    showToast(`🎉 PURCHASED ${v.name} FOR ${price.toLocaleString()} BDT!`);
   }
   changeVehicle(index);
   renderVehicles();
  });

  container.appendChild(card);
 });
}

function renderMissions(){
 const container=$("missionList");
 container.innerHTML="";

 missions.forEach((m,index)=>{
  const isDone=completedMissions.includes(m.id);
  const isActive=index===activeMissionIndex;

  const card=document.createElement("div");
  card.className="mission-card"+(isActive?" active-mission":"")+(isDone?" completed-mission":"");

  card.innerHTML=`
   <div class="mission-top">
    <div class="mission-title">${m.title}</div>
    <div class="mission-badge ${isDone?"done":""}">${isDone?"COMPLETED ✓":m.difficulty}</div>
   </div>
   <div class="mission-desc">${m.desc}</div>
   <div class="mission-foot">
    <span>REWARD: ${m.reward.toLocaleString()} BDT</span>
    <button class="mission-select-btn ${isActive?"":"secondary"}">${isActive?"SELECTED":"SELECT & DRIVE"}</button>
   </div>
  `;

  card.querySelector("button").addEventListener("click",()=>{
   if(m.type==="flyover_distance"&&distance>320){
    if(!initialized)initializeWorld();
    relocatePlayerTo(0,{roadOffset:0,branch:null,onFlyoverDeck:false});
   }else if(m.type==="railway_crossing"){
    resetRailwaySystem();
    if(distance>25500||(distance>6350&&distance<25200)){
     if(!initialized)initializeWorld();
     const targetStart=distance>25500?25450:6050;
     relocatePlayerTo(targetStart,{roadOffset:-6.8,branch:null,onFlyoverDeck:false});
    }
   }
   startMission(index);
   renderMissions();
   startGame();
   showToast("MISSION STARTED: "+m.title);
  });

  container.appendChild(card);
 });
}

function showProfile(){
 $("mainMenu").classList.add("hidden");
 $("profileScreen").classList.remove("hidden");
 if(totalDistance>=10000)unlockedAchievements.add("HIGHWAY_CRUISER_10KM");
 if(completedMissions.length>=1)unlockedAchievements.add("FIRST_MISSION");
  const achList=[
  {id:"FIRST_MISSION",label:"First Mission Complete"},
  {id:"HIGHWAY_CRUISER_10KM",label:"10 KM Highway Cruiser"},
  {id:"RANGAMATI_SUMMIT",label:"Rangamati 95 KM Summit"}
 ];
 const achHtml=achList.map(a=>`<div class="info-row"><span>🏆 ${a.label}</span><span>${unlockedAchievements.has(a.id)?"UNLOCKED ✓":"LOCKED"}</span></div>`).join("");

 $("profileData").innerHTML=`
  <div class="info-row"><span>ACTIVE DRIVER</span><span>${characters[selectedCharacter].name}</span></div>
  <div class="info-row"><span>ACTIVE VEHICLE</span><span>${vehicles[selectedVehicle].name}</span></div>
  <div class="info-row"><span>WALLET BALANCE</span><span>${coins.toLocaleString()} BDT</span></div>
  <div class="info-row"><span>MISSIONS COMPLETED</span><span>${completedMissions.length} / ${missions.length}</span></div>
  <div class="info-row"><span>CURRENT ROUTE</span><span>${(distance/1000).toFixed(2)} KM</span></div>
  <div class="info-row"><span>TOTAL CAREER DISTANCE</span><span>${(totalDistance/1000).toFixed(2)} KM</span></div>
  <div class="info-row"><span>TOLLS PAID</span><span>${totalTollsPaid.toLocaleString()} BDT</span></div>
  <div class="info-row"><span>TRAFFIC FINES</span><span>${totalFines}</span></div>
  <div class="info-row"><span>TOTAL COLLISIONS</span><span>${totalCollisions}</span></div>
  <div class="info-row"><span>CURRENT LOCATION</span><span>${getArea(distance).name}</span></div>
  <div class="line"></div>
  ${achHtml}
  <div class="line"></div>
  <div class="info-row"><span>ZONES DISCOVERED</span><span>${discoveredZones.size} / ${locations.length}</span></div>
  <div class="info-row"><span>ENGINE OIL TEMP</span><span>${Math.round(vehicleTelemetry.oilTemp)}°C</span></div>
  <div class="info-row"><span>BATTERY VOLTAGE</span><span>${vehicleTelemetry.batteryVolts.toFixed(1)} V</span></div>
  <div class="info-row"><span>BRAKE PAD LIFE</span><span>${Math.round(vehicleTelemetry.brakePadLife)}%</span></div>
 `;
}

/* =========================================================
   SETTINGS
   ========================================================= */

let settingsOpenedFromPause=false;

function openSettings(fromPause=false){
 settingsOpenedFromPause=fromPause;
 $("mainMenu").classList.add("hidden");
 $("pauseOverlay").classList.add("hidden");
 $("settingsScreen").classList.remove("hidden");

 $("weatherSelect").value=weatherMode==="auto"?"auto":weather;
 $("timeSelect").value=timeMode==="auto"?"auto":timeOfDay;
 $("qualitySelect").value=graphicsQuality;
 if($("autoResSelect"))$("autoResSelect").value=autoResScaling?"on":"off";
 if($("trafficDensitySelect"))$("trafficDensitySelect").value=trafficDensity;
 if($("steerControlSelect"))$("steerControlSelect").value=steerControlType;
 $("steerAssistSelect").value=steerAssist;
 if($("transmissionSelect"))$("transmissionSelect").value=transmissionMode;
 if($("absSelect"))$("absSelect").value=absEnabled?"on":"off";
 if($("tcsSelect"))$("tcsSelect").value=tcsEnabled?"on":"off";
 if($("escSelect"))$("escSelect").value=escEnabled?"on":"off";
 if($("steerSensRange"))$("steerSensRange").value=Math.round(steerSensitivitySetting*100);
 if($("steerSensLabel"))$("steerSensLabel").textContent=Math.round(steerSensitivitySetting*100)+"%";
 if($("pedalSensRange"))$("pedalSensRange").value=Math.round(pedalSensitivitySetting*100);
 if($("pedalSensLabel"))$("pedalSensLabel").textContent=Math.round(pedalSensitivitySetting*100)+"%";
 if($("camDistRange"))$("camDistRange").value=Math.round(cameraDistanceSetting*100);
 if($("camDistLabel"))$("camDistLabel").textContent=Math.round(cameraDistanceSetting*100)+"%";
 if($("camSensRange"))$("camSensRange").value=Math.round(cameraSensitivitySetting*100);
 if($("camSensLabel"))$("camSensLabel").textContent=Math.round(cameraSensitivitySetting*100)+"%";
 if($("ctrlSizeRange"))$("ctrlSizeRange").value=Math.round(controlScaleSetting*100);
 if($("ctrlSizeLabel"))$("ctrlSizeLabel").textContent=Math.round(controlScaleSetting*100)+"%";
 $("sfxVolume").value=Math.round(sfxVolume*100);
 $("bgmVolume").value=Math.round(bgmVolume*100);
 $("sfxVolLabel").textContent=Math.round(sfxVolume*100)+"%";
 $("bgmVolLabel").textContent=Math.round(bgmVolume*100)+"%";
}

function saveSettings(){
 const selW=$("weatherSelect").value;
 weatherMode=selW==="auto"?"auto":"manual";
 weather=weatherMode==="auto"?"clear":selW;
 if(!["clear","cloudy","overcast","rain","heavy_rain","thunderstorm","kalboishakhi","fog"].includes(weather))weather="clear";
 if($("autoResSelect"))autoResScaling=($("autoResSelect").value==="on");
 if($("trafficDensitySelect"))trafficDensity=$("trafficDensitySelect").value;
 const selectedTime=$("timeSelect").value;
 timeMode=selectedTime==="auto"?"auto":"manual";
 if(timeMode==="manual")timeOfDay=selectedTime;
 graphicsQuality=$("qualitySelect").value;
 if($("steerControlSelect"))steerControlType=$("steerControlSelect").value;
 steerAssist=$("steerAssistSelect").value;
 if(steerAssist!=="tilt")gyroSteer=0;
 if($("transmissionSelect")){
  transmissionMode=$("transmissionSelect").value;
  if(transmissionMode==="auto"&&Math.abs(speed)<5){
   autoGear=1;
   shiftCooldown=0;
  }
 }
 if($("absSelect"))absEnabled=($("absSelect").value==="on");
 if($("tcsSelect"))tcsEnabled=($("tcsSelect").value==="on");
 if($("escSelect"))escEnabled=($("escSelect").value==="on");
 if($("steerSensRange"))steerSensitivitySetting=Number($("steerSensRange").value)/100;
 if($("pedalSensRange"))pedalSensitivitySetting=Number($("pedalSensRange").value)/100;
 if($("camDistRange"))cameraDistanceSetting=Number($("camDistRange").value)/100;
 if($("camSensRange"))cameraSensitivitySetting=Number($("camSensRange").value)/100;
 if($("ctrlSizeRange")){
  controlScaleSetting=Number($("ctrlSizeRange").value)/100;
  document.documentElement.style.setProperty("--ctrl-scale",String(controlScaleSetting));
 }
 updateGearButtons();
  applySteerControlUI();
 sfxVolume=THREE.MathUtils.clamp(Number($("sfxVolume").value)/100,0,1);
 bgmVolume=THREE.MathUtils.clamp(Number($("bgmVolume").value)/100,0,1);
 applyAudioMixer();

 if(steerAssist==="tilt"&&typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
  DeviceOrientationEvent.requestPermission().catch(()=>{});
 }

 applyEnvironment(true);
 applyGraphics();
 updateBGM();

 for(const group of chunks.values()){
  disposeGroup(group);
 }
 chunks.clear();
 waterlogZones=[];
 updateWorld();
 renderOnce();

 saveGame();
 $("settingsScreen").classList.add("hidden");

 if(settingsOpenedFromPause&&running){
  $("pauseOverlay").classList.remove("hidden");
 }else if(running){
  $("hud").style.display="block";
 }else{
  $("mainMenu").classList.remove("hidden");
 }

 showToast("SETTINGS SAVED");
}

/* =========================================================
   MOBILE TOUCH, GYRO & KEYBOARD CONTROLS
   ========================================================= */

window.addEventListener("deviceorientation",e=>{
 if(steerAssist!=="tilt"||!running||paused)return;
 const orientAngle=(screen.orientation&&typeof screen.orientation.angle==="number")
  ?screen.orientation.angle
  :(typeof window.orientation==="number"?window.orientation:0);
 let tilt=0;
 if(orientAngle===90)tilt=typeof e.beta==="number"?e.beta:0;
 else if(orientAngle===-90||orientAngle===270)tilt=typeof e.beta==="number"?-e.beta:0;
 else if(orientAngle===180)tilt=typeof e.gamma==="number"?-e.gamma:0;
 else tilt=typeof e.gamma==="number"?e.gamma:0;

 if(Math.abs(tilt)<4){
  gyroSteer=0;
  return;
 }
 const adjusted=tilt-Math.sign(tilt)*4;
 gyroSteer=THREE.MathUtils.clamp(adjusted/24,-1,1);
});

function syncCombinedPedals(){
 accelerator=touchAccel||keyAccel;
 braking=touchBrake||keyBrake;
 handbrake=toggleHandbrake||keyHandbrake;
 if($("handbrakeBtn"))$("handbrakeBtn").classList.toggle("active",handbrake);
}

function holdButton(element,start,end){
 let activePid=null;
 const stop=e=>{
  if(e){
   if(activePid!==null&&e.pointerId!==undefined&&e.pointerId!==activePid)return;
   e.preventDefault();
  }
  if(activePid===null&&!element.classList.contains("active"))return;
  activePid=null;
  element.classList.remove("active");
  end();
 };

 element.addEventListener("pointerdown",e=>{
  if(!running||paused)return;
  if(activePid!==null&&activePid!==e.pointerId)return;
  e.preventDefault();
  activePid=e.pointerId;
  try{element.setPointerCapture(e.pointerId);}catch(_){}
  element.classList.add("active");
  start();
 });

 element.addEventListener("contextmenu",e=>e.preventDefault());
 element.addEventListener("pointerup",stop);
 element.addEventListener("pointercancel",stop);
 element.addEventListener("lostpointercapture",stop);
 window.addEventListener("pointerup",e=>{if(activePid===e.pointerId)stop(e);});
 window.addEventListener("pointercancel",e=>{if(activePid===e.pointerId)stop(e);});
}

holdButton($("accelBtn"),()=>{touchAccel=true;syncCombinedPedals();},()=>{touchAccel=false;syncCombinedPedals();});
holdButton($("brakeBtn"),()=>{touchBrake=true;syncCombinedPedals();},()=>{touchBrake=false;syncCombinedPedals();});
holdButton($("hornBtn"),triggerHornReaction,()=>{stopHorn();});
holdButton($("nitroBtn"),()=>{
 if(nitro>5){
  nitroActive=true;
  $("nitroBtn").classList.add("active");
  showToast("NITRO BOOST ENGAGED!");
 }
},()=>{
 nitroActive=false;
 $("nitroBtn").classList.remove("active");
});

const steeringElement=$("steering");
let steerStartAngle=null;
let steerAccumAngle=0;
let steerLastAngle=null;
const MAX_WHEEL_ROT_RAD=Math.PI*0.85;

function changeSteering(e){
 const rect=steeringElement.getBoundingClientRect();
 const cx=rect.left+rect.width/2;
 const dx=e.clientX-cx;
 const norm=THREE.MathUtils.clamp(dx/Math.max(24,rect.width*0.38),-1,1);
 touchSteering=Math.abs(norm)<0.05?0:norm;
 steerAccumAngle=touchSteering*MAX_WHEEL_ROT_RAD;
 steering=THREE.MathUtils.clamp(touchSteering+keyboardSteerValue(),-1,1);
}

function releaseSteering(e){
 if(e&&steeringPointer!==null&&e.pointerId!==undefined&&e.pointerId!==steeringPointer)return;
 steeringPointer=null;
 steerStartAngle=null;
 steerLastAngle=null;
 steerAccumAngle=0;
 touchSteering=0;
 steering=keyboardSteerValue();
 if(steeringElement)steeringElement.classList.remove("steering-active");
}

function keyboardSteerValue(){
 const left=pressedDriveKeys.has("arrowleft")||pressedDriveKeys.has("a");
 const right=pressedDriveKeys.has("arrowright")||pressedDriveKeys.has("d");
 return left===right?0:(left?-1:1);
}

function syncKeyboardInputs(){
 keyAccel=pressedDriveKeys.has("arrowup")||pressedDriveKeys.has("w");
 keyBrake=pressedDriveKeys.has("arrowdown")||pressedDriveKeys.has("s");
 keyHandbrake=pressedDriveKeys.has(" ");
 syncCombinedPedals();
 steering=THREE.MathUtils.clamp(touchSteering+keyboardSteerValue(),-1,1);
}


function applySteerControlUI(){
 const isBtns=(steerControlType==="buttons");
 if($("steering"))$("steering").style.display=isBtns?"none":"flex";
 if($("steerButtons"))$("steerButtons").style.display=isBtns?"flex":"none";
}
function syncArrowSteer(){
 const lBtn=$("steerLeftBtn"),rBtn=$("steerRightBtn");
 const lOn=lBtn&&lBtn.classList.contains("active");
 const rOn=rBtn&&rBtn.classList.contains("active");
 touchSteering=(lOn===rOn)?0:(lOn?-1:1);
 steering=THREE.MathUtils.clamp(touchSteering+keyboardSteerValue(),-1,1);
}
if($("steerLeftBtn")){
 holdButton($("steerLeftBtn"),syncArrowSteer,syncArrowSteer);
}
if($("steerRightBtn")){
 holdButton($("steerRightBtn"),syncArrowSteer,syncArrowSteer);
}

const steerHubEl=steeringElement?steeringElement.querySelector(".steer-hub"):null;
if(steerHubEl){
 const stopHubHorn=(e)=>{
  if(e)e.stopPropagation();
  steerHubEl.classList.remove("horn-active");
  stopHorn();
 };
 steerHubEl.addEventListener("pointerdown",e=>{
  if(!running||paused)return;
  e.preventDefault();
  e.stopPropagation();
  steerHubEl.classList.add("horn-active");
  try{steerHubEl.setPointerCapture(e.pointerId);}catch(_){}
  triggerHornReaction();
 });
 steerHubEl.addEventListener("pointerup",stopHubHorn);
 steerHubEl.addEventListener("pointercancel",stopHubHorn);
 steerHubEl.addEventListener("lostpointercapture",stopHubHorn);
}

steeringElement.addEventListener("contextmenu",e=>e.preventDefault());
steeringElement.addEventListener("pointerdown",e=>{
 if(!running||paused)return;
 if(steeringPointer!==null&&steeringPointer!==e.pointerId)return;
 e.preventDefault();
 steeringPointer=e.pointerId;
 steeringElement.classList.add("steering-active");
 try{steeringElement.setPointerCapture(e.pointerId);}catch(_){}
 changeSteering(e);
});

steeringElement.addEventListener("pointermove",e=>{
 if(steeringPointer===e.pointerId){
  changeSteering(e);
 }
});

steeringElement.addEventListener("pointerup",releaseSteering);
steeringElement.addEventListener("pointercancel",releaseSteering);
steeringElement.addEventListener("lostpointercapture",releaseSteering);
window.addEventListener("pointerup",e=>{if(steeringPointer===e.pointerId)releaseSteering(e);});
window.addEventListener("pointercancel",e=>{if(steeringPointer===e.pointerId)releaseSteering(e);});

function isTextInputFocused(e){
 const t=e&&e.target;
 if(!t)return false;
 if(t.isContentEditable)return true;
 const tag=t.tagName;
 return tag==="INPUT"||tag==="SELECT"||tag==="TEXTAREA";
}
window.addEventListener("keydown",e=>{
 if(isTextInputFocused(e)&&e.key!=="Escape")return;
 const key=e.key.toLowerCase();
 if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(key))e.preventDefault();
 if(e.repeat)return;
 if(key==="escape"&&running){
  const subModals=["fullMapOverlay","zoneExplorerOverlay","serviceGarageOverlay","careerRankOverlay","careerAppOverlay","gpsOverlay","settingsScreen","tuningScreen","codexOverlay","logbookOverlay","weatherRadarOverlay","audioMixerOverlay","controlsHelpOverlay","brtaManualOverlay"];
  const openModal=subModals.find(id=>$(id)&&!$(id).classList.contains("hidden"));
  if(openModal){
   $(openModal).classList.add("hidden");
   if(openModal==="weatherRadarOverlay"&&typeof radarAnimTimer!=="undefined"&&radarAnimTimer){
    clearInterval(radarAnimTimer);
    radarAnimTimer=null;
   }
   resumeGame();
  }else{
   paused?resumeGame():pauseGame();
  }
  return;
 }
 if(key==="m"&&running){
  if($("fullMapOverlay")&&!$("fullMapOverlay").classList.contains("hidden")){
   $("fullMapOverlay").classList.add("hidden");
   resumeGame();
  }else{
   openFullMap();
  }
  return;
 }
 if(!running||paused||photoMode)return;
 if(["arrowup","w","arrowdown","s","arrowleft","a","arrowright","d"," "].includes(key)){
  pressedDriveKeys.add(key);
  syncKeyboardInputs();
 }
 if(key==="h")triggerHornReaction();
 if(key==="f")triggerHeadlightDipper();
 if(key==="q")toggleTurnSignal(-1);
 if(key==="e")toggleTurnSignal(1);
 if(key==="n"&&nitro>5){
  nitroActive=true;
  $("nitroBtn").classList.add("active");
  showToast("NITRO BOOST ENGAGED!");
 }
 if(key==="v"&&$("wiperBtn"))$("wiperBtn").click();
 if(key==="c"&&$("cruiseBtn"))$("cruiseBtn").click();
 if(key==="["&&transmissionMode==="manual")shiftManualGear(-1);
 if(key==="]"&&transmissionMode==="manual")shiftManualGear(1);
});

window.addEventListener("keyup",e=>{
 const key=e.key.toLowerCase();
 pressedDriveKeys.delete(key);
 syncKeyboardInputs();
 if(key==="n"){
  nitroActive=false;
  $("nitroBtn").classList.remove("active");
 }
});

function safePauseOnHide(){
 if(running)saveGame();
 resetControls();
 const modalOpen=!$("gpsOverlay").classList.contains("hidden")||
  !$("echallanOverlay").classList.contains("hidden")||
  !$("rangamatiLoopOverlay").classList.contains("hidden")||
  !$("resultOverlay").classList.contains("hidden");
 if(running&&!paused&&!photoMode&&!modalOpen)pauseGame();
}
window.addEventListener("blur",safePauseOnHide);
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){
  safePauseOnHide();
  silenceContinuousAudio();
  bgmAudio.pause();
  radioAudio.pause();
  if(audioContext&&audioContext.state==="running"){
   audioContext.suspend().catch(()=>{});
  }
 }else{
  if(audioContext&&audioContext.state==="suspended"&&running&&!paused){
   audioContext.resume().catch(()=>{});
  }
  updateBGM();
 }
});

/* =========================================================
   UI EVENT LISTENERS
   ========================================================= */

$("playBtn").addEventListener("click",startGame);

$("tuningBtn").addEventListener("click",()=>openTuningWorkshop(false));
$("pauseTuningBtn").addEventListener("click",()=>openTuningWorkshop(true));
$("tuningBack").addEventListener("click",()=>{
 $("tuningScreen").classList.add("hidden");
 if(tuningOpenedFromPause&&running){
  $("pauseOverlay").classList.remove("hidden");
 }else{
  $("mainMenu").classList.remove("hidden");
  updateMenuSummary();
 }
});

$("missionsBtn").addEventListener("click",()=>{
 $("mainMenu").classList.add("hidden");
 $("missionsScreen").classList.remove("hidden");
 renderMissions();
});
$("missionsBack").addEventListener("click",()=>{
 $("missionsScreen").classList.add("hidden");
 $("mainMenu").classList.remove("hidden");
});

$("garageBtn").addEventListener("click",()=>{
 $("mainMenu").classList.add("hidden");
 $("garageScreen").classList.remove("hidden");
 renderCharacters();
});
$("garageBack").addEventListener("click",()=>{
 $("garageScreen").classList.add("hidden");
 $("mainMenu").classList.remove("hidden");
});

$("vehicleBtn").addEventListener("click",()=>{
 $("mainMenu").classList.add("hidden");
 $("vehicleScreen").classList.remove("hidden");
 renderVehicles();
});
 if($("flipGlbBtn"))$("flipGlbBtn").onclick=()=>{
  if(!customCarModel){showToast("NO .GLB MODEL LOADED YET");return;}
  customCarModel.rotation.y+=Math.PI;
  const b=new THREE.Box3().setFromObject(customCarModel);
  const c=new THREE.Vector3();
  b.getCenter(c);
  customCarModel.position.set(-c.x,-b.min.y,-c.z);
  if(initialized&&vehicles[selectedVehicle]?.type==="glb"){
   buildPlayerVehicle();
   renderOnce();
  }
  showToast("🔄 .GLB CAR ORIENTATION FLIPPED 180°");
 };
if($("loadGlbFileBtn")&&$("glbFileInput")){
 $("loadGlbFileBtn").addEventListener("click",()=>$("glbFileInput").click());
 $("glbFileInput").addEventListener("change",e=>{
  const file=e.target.files&&e.target.files[0];
  if(!file)return;
  showToast("LOADING "+file.name.toUpperCase()+"...");
  const reader=new FileReader();
  reader.onload=ev=>{
   gltfLoader.parse(
    ev.target.result,
    "",
    gltf=>{
     userLoadedCustomGlb=true;
     glbLoadSessionId++;
     prepareCustomGLBModel(gltf.scene);
     changeVehicle(0);
     renderVehicles();
     showToast("CUSTOM GLB LOADED: "+file.name.toUpperCase());
    },
    err=>{
     console.error("GLB parse error:",err);
     glbLoadStatus="GLB Parse Error: "+(err&&err.message?err.message:"Invalid GLB");
     if($("glbStatusNote"))$("glbStatusNote").textContent=glbLoadStatus;
     showToast("FAILED TO PARSE GLB FILE");
    }
   );
  };
  reader.readAsArrayBuffer(file);
  e.target.value="";
 });
}

$("vehicleBack").addEventListener("click",()=>{
 $("vehicleScreen").classList.add("hidden");
 $("mainMenu").classList.remove("hidden");
});

$("settingsBtn").addEventListener("click",()=>openSettings(false));
$("pauseSettingsBtn").addEventListener("click",()=>openSettings(true));
$("settingsBack").addEventListener("click",saveSettings);

$("sfxVolume").addEventListener("input",e=>{
 $("sfxVolLabel").textContent=e.target.value+"%";
});
$("bgmVolume").addEventListener("input",e=>{
 $("bgmVolLabel").textContent=e.target.value+"%";
});
if($("steerSensRange")){
 $("steerSensRange").addEventListener("input",e=>{
  $("steerSensLabel").textContent=e.target.value+"%";
 });
}
if($("pedalSensRange")){
 $("pedalSensRange").addEventListener("input",e=>{
  $("pedalSensLabel").textContent=e.target.value+"%";
 });
}
if($("camDistRange")){
 $("camDistRange").addEventListener("input",e=>{
  $("camDistLabel").textContent=e.target.value+"%";
 });
}
if($("camSensRange")){
 $("camSensRange").addEventListener("input",e=>{
  $("camSensLabel").textContent=e.target.value+"%";
 });
}
if($("ctrlSizeRange")){
 $("ctrlSizeRange").addEventListener("input",e=>{
  $("ctrlSizeLabel").textContent=e.target.value+"%";
 });
}

$("statsBtn").addEventListener("click",showProfile);
$("profileBack").addEventListener("click",()=>{
 $("profileScreen").classList.add("hidden");
 $("mainMenu").classList.remove("hidden");
});

$("pauseBtn").addEventListener("click",pauseGame);
$("resumeBtn").addEventListener("click",resumeGame);
$("restartBtn").addEventListener("click",restartGame);
$("homeBtn").addEventListener("click",returnHome);

$("resultContinueBtn").addEventListener("click",()=>{
 $("resultOverlay").classList.add("hidden");
 if(fuel<=0&&coins<100){
  fuel=15;
  fuelOutPromptShown=false;
  updateStats();
  saveGame();
  resumeGame();
  showToast("⛽ EMERGENCY FUEL DELIVERED (+15% FREE)");
  return;
 }
 if(damage>=100){
  const paidTow=coins>=350;
  if(paidTow){
   coins-=350;
   damage=15;tireWear=0;tirePunctured=false;engineTemp=82;
   componentHealth={engine:85,tires:85,suspension:85,brakes:85};
  }else{
   damage=35;tireWear=Math.min(tireWear,60);tirePunctured=false;engineTemp=88;
   componentHealth={engine:65,tires:65,suspension:65,brakes:65};
  }
  const curLoop=(typeof ULTRA_ENGINE!=="undefined")?ULTRA_ENGINE.activeLoopRamp:null;
  relocatePlayerTo(distance,{
   roadOffset:activeBranch?-2.0:(onFlyover?-2.2:(onExpresswayViaduct?undefined:-6.8)),
   branch:activeBranch,
   onFlyoverDeck:onFlyover,
   onExpressway:onExpresswayViaduct,
   loopRamp:curLoop,
   clearTripState:false
  });
  updateStats();saveGame();resumeGame();
  showToast(paidTow?"🚛 TOW RECOVERY COMPLETE (-350 BDT) • DRIVE CAREFULLY!":"🆘 FREE EMERGENCY TOW COMPLETE • DRIVE TO WORKSHOP");
 }else{
  activeMissionIndex=0;
  startMission(0);
  resumeGame();
 }
});
$("resultRestartBtn").addEventListener("click",restartGame);

$("musicBtn").addEventListener("click",()=>{
 musicEnabled=!musicEnabled;
 $("musicBtn").classList.toggle("active",musicEnabled);
 updateBGM();
 saveGame();
 showToast(musicEnabled?"MUSIC ON":"MUSIC OFF");
});

$("cameraBtn").addEventListener("click",()=>{
 cameraMode=(cameraMode+1)%4;
 showToast(
  cameraMode===0?"COCKPIT VIEW":
  cameraMode===1?"CHASE CAMERA":
  cameraMode===2?"HIGH FOLLOW CAMERA":"LOW HOOD / BUMPER CAM"
 );
 saveGame();
});

$("photoBtn").addEventListener("click",()=>{
 if(!running)return;
 photoMode=true;
 paused=true;
 resetControls();
 $("hud").style.display="none";
 $("photoModeBar").classList.remove("hidden");
 updateEngine();
 showToast("PHOTO MODE • ADJUST ANGLE & CAPTURE");
});

$("photoAngleBtn").addEventListener("click",()=>{
 photoAngleOffset+=Math.PI/4;
});

$("photoZoomBtn").addEventListener("click",()=>{
 photoZoomDist=photoZoomDist===9.5?6.2:photoZoomDist===6.2?14.0:9.5;
});

$("photoSnapBtn").addEventListener("click",()=>{
 if(!rendererReady||!renderer||webglContextLost){
  showToast("CANVAS UNAVAILABLE");
  return;
 }
 renderOnce();
 try{
  const srcCanvas=renderer.domElement;
  const outCanvas=document.createElement("canvas");
  outCanvas.width=srcCanvas.width;
  outCanvas.height=srcCanvas.height;
  const octx=outCanvas.getContext("2d");
  const activeFilter=(typeof PHOTO_FILTERS!=="undefined"&&PHOTO_FILTERS[photoFilterIndex])?PHOTO_FILTERS[photoFilterIndex].css:"none";
  if(octx){
   octx.filter=activeFilter||"none";
   octx.drawImage(srcCanvas,0,0);
  }
  const link=document.createElement("a");
  link.download=`mamuns-drive-${Date.now()}.png`;
  link.href=(octx?outCanvas:srcCanvas).toDataURL("image/png");
  link.click();
  showToast("SCREENSHOT SAVED!");
 }catch(e){
  showToast("PHOTO CAPTURED");
 }
});

$("photoExitBtn").addEventListener("click",()=>{
 photoMode=false;
 paused=false;
 $("photoModeBar").classList.add("hidden");
 $("hud").style.display="block";
 engineOn();
});

$("lightBtn").addEventListener("click",()=>{
 if(!headlights){
  headlights=true;highBeam=false;
  showToast("HEADLIGHTS: LOW BEAM");
 }else if(!highBeam){
  highBeam=true;
  showToast("HEADLIGHTS: HIGH BEAM");
 }else{
  headlights=false;highBeam=false;
  showToast("HEADLIGHTS OFF");
 }
 syncHeadlightVisuals();
 playTickSound(true);
});

function toggleTurnSignal(dir){
 turnSignal=(turnSignal===dir)?0:dir;
 turnSignalCancelDist=distance;
 if($("leftIndBtn"))$("leftIndBtn").classList.toggle("ind-active",turnSignal===-1);
 if($("rightIndBtn"))$("rightIndBtn").classList.toggle("ind-active",turnSignal===1);
 playTickSound(true);
}
if($("leftIndBtn"))$("leftIndBtn").addEventListener("click",()=>toggleTurnSignal(-1));
if($("rightIndBtn"))$("rightIndBtn").addEventListener("click",()=>toggleTurnSignal(1));

$("hazardBtn").addEventListener("click",()=>{
 hazard=!hazard;
 $("hazardBtn").classList.toggle("active",hazard);
 playTickSound(hazard);
 showToast(hazard?"HAZARD LIGHTS ON":"HAZARD LIGHTS OFF");
});

$("handbrakeBtn").addEventListener("click",()=>{
 toggleHandbrake=!toggleHandbrake;
 syncCombinedPedals();
 if(navigator.vibrate)navigator.vibrate(12);
 playHandbrakeSound(handbrake);
 showToast(handbrake?"HANDBRAKE ENGAGED":"HANDBRAKE RELEASED");
});

let _lastRepairActionMs=0;
let _lastRefuelActionMs=0;

$("parkBtn").addEventListener("click",()=>{
 const now=performance.now();
 if(now-_lastRepairActionMs<600)return;
 _lastRepairActionMs=now;
 if(Math.abs(speed)>3){
  showToast("STOP VEHICLE TO PARK & REPAIR");
  return;
 }
 parked=!parked;
 $("parkBtn").classList.toggle("active",parked);
 if(parked){
  gear="P";
  updateGearButtons();
  if(damage>0||tireWear>15||tirePunctured){
   const repairCost=150;
   if(!spendCoins(repairCost)){
    showToast(`NEED ${repairCost} BDT FOR FULL REPAIR`);
   }else{
    damage=0;
    tireWear=0;
    tirePunctured=false;
    carDirt=0;
    engineTemp=82;
    componentHealth={engine:100,tires:100,suspension:100,brakes:100};
    for(let di=0;di<visualDamageParts.length;di++){
     const dp=visualDamageParts[di];
     dp.mesh.rotation.z=0;
     dp.mesh.position.y=dp.mesh.userData.baseY||0.55;
    }
    updateStats();
    saveGame();
    showToast(`GARAGE SERVICE (-${repairCost} BDT) • REPAIRED 100%`);
   }
  }else{
   showToast("VEHICLE PARKED");
  }
 }else{
  gear="D";
  updateGearButtons();
  showToast("READY TO DRIVE");
 }
});

$("refuelBtn").addEventListener("click",()=>{
 const now=performance.now();
 if(now-_lastRefuelActionMs<1000)return;
 if(Math.abs(speed)>3){
  showToast("STOP VEHICLE TO REFUEL");
  return;
 }
 if(fuel>=99){
  showToast("FUEL TANK ALREADY FULL");
  return;
 }
 const nearStation=!onFlyover&&!activeBranch&&petrolStations.find(ps=>Math.abs(distance-ps.meters)<32);
 if(!nearStation&&fuel>15){
  let nearest=petrolStations[0],bestD=Infinity;
  for(const ps of petrolStations){
   const d=Math.abs(ps.meters-distance);
   if(d<bestD){bestD=d;nearest=ps;}
  }
  showToast(`⛽ পাম্পের কাছে থামুন • নিকটতম: ${nearest.name} (${(bestD/1000).toFixed(1)} KM)`);
  return;
 }
 _lastRefuelActionMs=now;
 const fuelCost=100;
 if(!spendCoins(fuelCost)){
  if(fuel<=0){
   fuel=15;
   fuelOutPromptShown=false;
   updateStats();
   saveGame();
   playTickSound(true);
   showToast("⛽ EMERGENCY FUEL DELIVERED (+15% FREE)");
   return;
  }
  showToast(`NEED ${fuelCost} BDT TO REFUEL`);
  return;
 }
 fuel=100;
 fuelOutPromptShown=false;
 updateStats();
 saveGame();
 playTickSound(true);
 showToast(nearStation?`⛽ ${nearStation.name} (-${fuelCost} BDT) • 100%`:`FUEL REFILLED (-${fuelCost} BDT) • 100%`);
});

$("resetCarBtn").addEventListener("click",()=>{
 const keepBranch=activeBranch&&distance<activeBranch.exitM-20?activeBranch:null;
 const curLoop=(typeof ULTRA_ENGINE!=="undefined")?ULTRA_ENGINE.activeLoopRamp:null;
 relocatePlayerTo(distance,{
  roadOffset:keepBranch?-2.0:(onFlyover?-2.2:(onExpresswayViaduct?undefined:-6.8)),
  branch:keepBranch,
  onFlyoverDeck:onFlyover,
  onExpressway:onExpresswayViaduct,
  loopRamp:curLoop,
  clearTripState:false,
  rebuildChunks:false,
  respawnTraffic:false
 });
 playTickSound(true);
 showToast("VEHICLE RECOVERED ON LANE");
});

function updateGearButtons(){
 $("parkGearBtn").classList.toggle("active",gear==="P");
 $("reverseBtn").classList.toggle("active",gear==="R");
 $("neutralBtn").classList.toggle("active",gear==="N");
 $("driveBtn").classList.toggle("active",gear==="D");
 const showMan=(transmissionMode==="manual"&&gear==="D");
 if($("shiftDownBtn"))$("shiftDownBtn").classList.toggle("hidden",!showMan);
 if($("shiftUpBtn"))$("shiftUpBtn").classList.toggle("hidden",!showMan);
}
function shiftManualGear(delta){
 if(gear!=="D"||transmissionMode!=="manual")return;
 manualGear=clampInt(manualGear+delta,1,6);
 autoGear=manualGear;
 shiftCooldown=0.25;
 playGearShiftSound(delta>0,false);
 showToast("GEAR M"+manualGear);
}

function setGear(newGear){
 if(newGear==="P"&&Math.abs(speed)>3){
  showToast("COME TO A FULL STOP BEFORE SHIFTING TO PARK");
  return;
 }
 if(newGear==="R"&&speed>3){
  showToast("STOP VEHICLE BEFORE SHIFTING TO REVERSE");
  return;
 }
 if(newGear==="D"&&speed<-3){
  showToast("STOP VEHICLE BEFORE SHIFTING TO DRIVE");
  return;
 }
 if(gear==="R"&&newGear!=="R"&&newGear!=="N"&&speed<-5){
  showToast("STOP VEHICLE BEFORE SHIFTING FROM REVERSE");
  return;
 }
 gear=newGear;
 parked=(newGear==="P");
 if(newGear!=="D"&&cruiseSpeed!==null){
  cruiseSpeed=null;
  if($("cruiseBtn"))$("cruiseBtn").classList.remove("cruise-active");
 }
 $("parkBtn").classList.toggle("active",parked);
 updateGearButtons();
 if(navigator.vibrate)navigator.vibrate(10);
 playGearShiftSound(true,true);
}

$("parkGearBtn").addEventListener("click",()=>setGear("P"));
$("reverseBtn").addEventListener("click",()=>setGear("R"));
$("neutralBtn").addEventListener("click",()=>setGear("N"));
$("driveBtn").addEventListener("click",()=>setGear("D"));
if($("shiftDownBtn"))$("shiftDownBtn").addEventListener("click",()=>shiftManualGear(-1));
if($("shiftUpBtn"))$("shiftUpBtn").addEventListener("click",()=>shiftManualGear(1));

window.addEventListener("resize",()=>{
 _mirrorRectCache=null;
 const scales=QUALITY_DPR_SCALES;
 const cap=autoResScaling&&perfState.tier>0?(perfState.tier===2?1.0:1.15):scales[graphicsQuality];
 syncRendererResolution(cap);
 const rainCanvas=$("rainOverlay");
 rainCanvas.width=innerWidth;
 rainCanvas.height=innerHeight;
});

/* =========================================================
   WORLD INITIALIZATION & MAIN ANIMATION LOOP
   ========================================================= */

const _sunDirTmp=new THREE.Vector3();
const _sunSnapRight=new THREE.Vector3();
const _sunSnapUp=new THREE.Vector3();
const _sunSnapFwd=new THREE.Vector3();
function syncSunToPlayer(){
 if(typeof skySunVec!=="undefined"&&skySunVec.lengthSq()>0.1&&skySunVec.y>-0.04){
  _sunDirTmp.copy(skySunVec).normalize();
  if(typeof sunDisc!=="undefined")sunDisc.position.copy(_sunDirTmp).multiplyScalar(900);
 }else{
  _sunDirTmp.set(0.45,0.76,-0.46).normalize();
 }
 const shadowW=(sun.shadow.camera.right-sun.shadow.camera.left)||84;
 const mapW=sun.shadow.mapSize.x||2048;
 const texel=shadowW/mapW;
 // Orthonormal light-space basis for jitter-free texel snapping
 _sunSnapFwd.copy(_sunDirTmp);
 _sunSnapRight.set(0,1,0).cross(_sunSnapFwd);
 if(_sunSnapRight.lengthSq()<1e-4)_sunSnapRight.set(1,0,0);
 _sunSnapRight.normalize();
 _sunSnapUp.copy(_sunSnapFwd).cross(_sunSnapRight).normalize();
 const px=player.position.x,py=playerY,pz=player.position.z;
 const uCoord=Math.round((px*_sunSnapRight.x+py*_sunSnapRight.y+pz*_sunSnapRight.z)/texel)*texel;
 const vCoord=Math.round((px*_sunSnapUp.x+py*_sunSnapUp.y+pz*_sunSnapUp.z)/texel)*texel;
 const wCoord=(px*_sunSnapFwd.x+py*_sunSnapFwd.y+pz*_sunSnapFwd.z);
 const snapX=_sunSnapRight.x*uCoord+_sunSnapUp.x*vCoord+_sunSnapFwd.x*wCoord;
 const snapY=_sunSnapRight.y*uCoord+_sunSnapUp.y*vCoord+_sunSnapFwd.y*wCoord;
 const snapZ=_sunSnapRight.z*uCoord+_sunSnapUp.z*vCoord+_sunSnapFwd.z*wCoord;
 const elevDist=165;
 sun.position.set(snapX+_sunDirTmp.x*elevDist,snapY+Math.max(32,_sunDirTmp.y*elevDist),snapZ+_sunDirTmp.z*elevDist);
 sun.target.position.set(snapX,snapY,snapZ);
 sun.target.updateMatrixWorld();
}

function initializeWorld(){
 if(!rendererReady||!renderer){
  throw rendererInitError||new Error("WebGL renderer is unavailable.");
 }
 if(initialized)return;
 playerY=getBaseRoadY(distance)+(onFlyover?getFlyoverDeckY(distance):((typeof onExpresswayViaduct!=="undefined"&&onExpresswayViaduct)?getExpresswayDeckY(distance):0));
 if(!Number.isFinite(worldX))worldX=getRoadCenterX(-distance)+roadOffset;
 if(!Number.isFinite(carHeading))carHeading=getRoadTangentAngle(-distance);
 player.position.set(worldX,playerY,worldZ);
 player.rotation.y=carHeading;
 syncSunToPlayer();

 buildBengaliBillboardTextures();
 buildPlayerVehicle();
 setupFogLightsOnVehicle();
 attachCockpitNavScreen();
 updateCharacter();
 applyEnvironment(false);
 applyGraphics();
 updateWorld();
 createRailwaySystem();
 if(typeof ensureCUShuttleTrain==="function")ensureCUShuttleTrain();
 createAmbientWildlife();
 createTraffic();
 updateLocation();
 updateStats();
 if(gpsDestinationIndex>=0){
  const restored=rebuildGpsRoute();
  if(!restored)saveGame();
 }else{
  updateGpsHud();
 }
 drawMap();

 initialized=true;
}

function startAnimationLoop(){
 if(engineShutdown||animationLoopStarted)return;
 animationLoopStarted=true;
 lastTime=0;
 animationFrameId=requestAnimationFrame(animate);
}
function stopAnimationLoop(){
 engineShutdown=true;
 animationLoopStarted=false;
 if(animationFrameId!==null){
  cancelAnimationFrame(animationFrameId);
  animationFrameId=null;
 }
}
function animate(now){
 if(engineShutdown){
  animationLoopStarted=false;
  animationFrameId=null;
  return;
 }
 animationFrameId=requestAnimationFrame(animate);

 if(!lastTime)lastTime=now;
 const dt=Math.min((now-lastTime)/1000,0.05);
 lastTime=now;
 if(!animate._fpsN){animate._fpsN=0;animate._fpsAcc=0;animate._lowFpsStrikes=0;}
 animate._fpsN++;animate._fpsAcc+=dt;
 if(animate._fpsN>=90){
  const avgFps=animate._fpsN/Math.max(0.001,animate._fpsAcc);
  if(avgFps<28&&!window._mobilePerfTrim){
   animate._lowFpsStrikes++;
   if(animate._lowFpsStrikes>=2){
    window._mobilePerfTrim=true;
    if(typeof syncRendererResolution==="function")syncRendererResolution(1.25);
   }
  }else if(avgFps>=42){
   animate._lowFpsStrikes=0;
  }
  animate._fpsN=0;animate._fpsAcc=0;
 }

 if(running){
  if(!paused){
   try{
   updatePlayer(dt);
   syncSunToPlayer();
   updatePooledStreetLights();
   updateWorld();
   updateTraffic(dt);
   updatePedestrians(dt);
   updateHighwayEvents(dt);
   updatePolicePursuit(dt);
   updateRailwaySystem(dt);
   updateParticles(dt);
   updateAmbientWildlife(dt);
   updateWindLeavesAndMist(dt);
   updateRain(dt);
   waterTexture.offset.x=(waterTexture.offset.x+dt*0.015)%1;
   waterTexture.offset.y=(waterTexture.offset.y+dt*0.008)%1;
   waterNormalTex.offset.x=(waterNormalTex.offset.x-dt*0.018)%1;
   waterNormalTex.offset.y=(waterNormalTex.offset.y+dt*0.012)%1;
 if(typeof _patengaAssets!=="undefined"&&_patengaAssets){
  if(_patengaAssets.seaNormalTex){
   _patengaAssets.seaNormalTex.offset.x=(_patengaAssets.seaNormalTex.offset.x+dt*0.014)%1;
   _patengaAssets.seaNormalTex.offset.y=(_patengaAssets.seaNormalTex.offset.y-dt*0.010)%1;
  }
  if(typeof updatePatengaDynamicWorld==="function")updatePatengaDynamicWorld(dt);
  const _tNowS=performance.now()*0.001;
  if(typeof _coastalSeaUniforms!=="undefined")_coastalSeaUniforms.uSeaTime.value=_tNowS;
  if(typeof skyMat!=="undefined"&&skyMat.uniforms&&skyMat.uniforms.uSkyTime)skyMat.uniforms.uSkyTime.value=_tNowS;
 }
   const tSec=now*0.001;
   if(graphicsQuality!=="low"){
    const windMult=(weather==="thunderstorm"||weather==="heavy_rain")?1.9:(weather==="rain"?1.4:1.0);
    for(let wi=0;wi<windSwayObjects.length;wi++){
     const w=windSwayObjects[wi];
     const pZ=w.obj.parent?w.obj.parent.position.z:0;
     if(Math.abs((pZ+w.obj.position.z)-worldZ)<95){
      w.obj.rotation.z=w.baseZ+Math.sin(tSec*1.45+w.phase)*w.amp*windMult;
     }
    }
   }
   if(distance>=54000&&distance<=89000){
    for(const grp of chunks.values()){
     for(const obj of grp.children){
      if(obj.userData&&obj.userData.isKaptaiBoat){
       if(obj.userData.baseY===undefined)obj.userData.baseY=obj.position.y;
       const cAmp=obj.userData.cruiseAmp||10.5;
       const cSpd=obj.userData.cruiseSpeed||0.16;
       const drift=Math.sin(tSec*cSpd+obj.userData.phase)*cAmp;
       obj.position.z=obj.userData.baseZ+drift;
       obj.position.y=obj.userData.baseY+Math.sin(tSec*1.35+obj.userData.phase)*0.065;
       obj.rotation.z=Math.sin(tSec*1.25+obj.userData.phase)*0.028;
       obj.rotation.x=Math.cos(tSec*0.9+obj.userData.phase)*0.015;
      }
     }
    }
   }
   updateLocation();
   gpsHudAccumulator+=dt;
   if(gpsHudAccumulator>=0.2){
    gpsHudAccumulator=0;
    updateGpsHud();
   }
   updateMissionProgress(dt);
   updateEngine();
   if(!animate._mapT)animate._mapT=0;
   animate._mapT+=dt;
   if(animate._mapT>=0.05){
    animate._mapT=0;
    drawMap();
   }
   }catch(frameErr){console.warn("Frame update recovered:",frameErr);}
  }
  if(!paused||photoMode){
   updateCamera(dt);
  }

  blinkState=Math.floor(now/420)%2===0;
  if(damage>70&&headlights){
   const flicker=(Math.sin(now*0.043)*Math.cos(now*0.071))>-0.35;
   for(let hi=0;hi<headLamps.length;hi++){
    headLamps[hi].intensity=flicker?(timeOfDay==="night"?26:12):1.5;
    if(headlightCones[hi])headlightCones[hi].visible=flicker;
   }
  }
  for(const pl of policeCarLights){
   pl.blue.visible=blinkState;
   pl.red.visible=!blinkState;
  }

  if(typeof skyGroup!=="undefined"){
   skyGroup.position.copy(player.position);
   if(typeof cloudShaderMat!=="undefined"&&cloudGroup.visible){
    const tSec=now*0.001;
    cloudShaderMat.uniforms.uTime.value=tSec;
    if(clouds.length){
     for(let ci=0;ci<clouds.length;ci++){
      const c=clouds[ci],ud=c.userData;
      const a=ud.baseAng+tSec*ud.speed;
      c.position.set(Math.cos(a)*ud.dist,ud.alt+Math.sin(tSec*0.35+ud.driftPhase)*2.5,Math.sin(a)*ud.dist);
      c.rotation.y=-a+Math.PI*0.5;
     }
    }
   }
  }
  if(!paused){
   if(hazard){
    for(const lamp of hazardLamps)lamp.visible=blinkState;
    if(cockpitLeftInd)cockpitLeftInd.visible=blinkState;
    if(cockpitRightInd)cockpitRightInd.visible=blinkState;
    if(blinkState!==lastBlinkState)playTickSound(blinkState);
   }else if(turnSignal!==0){
    for(let hi=0;hi<hazardLamps.length;hi++){
     const isLeft=(hi<2);
     hazardLamps[hi].visible=(turnSignal===-1?isLeft:!isLeft)&&blinkState;
    }
    if(cockpitLeftInd)cockpitLeftInd.visible=(turnSignal===-1&&blinkState);
    if(cockpitRightInd)cockpitRightInd.visible=(turnSignal===1&&blinkState);
    if(blinkState!==lastBlinkState)playTickSound(blinkState);
   }else{
    for(const lamp of hazardLamps)lamp.visible=false;
    if(cockpitLeftInd)cockpitLeftInd.visible=false;
    if(cockpitRightInd)cockpitRightInd.visible=false;
   }
   lastBlinkState=blinkState;

   saveAccumulator+=dt;
   if(saveAccumulator>=30){
    saveAccumulator=0;
    if(typeof requestIdleCallback==="function"){
     requestIdleCallback(()=>saveGame(),{timeout:1500});
    }else{
     setTimeout(()=>saveGame(),0);
    }
   }

   const ftMs=dt*1000;
   perfState.frameTimeMs=ftMs;
   if(ftMs>perfState.maxFrameTimeMs)perfState.maxFrameTimeMs=ftMs;
   if(dt>0.045)perfState.spikeCount++;
   if(dt>0.001)perfState.lastFps=1/dt;
   perfState.frames++;
   perfState.accumMs+=ftMs;
   if(perfState.cooldown>0)perfState.cooldown-=dt;
   if(perfState.frames>=60){
    const avgFps=1000/(perfState.accumMs/perfState.frames);
    perfState.avgFps=avgFps;
    perfState.frames=0;
    perfState.accumMs=0;
    if(autoResScaling&&perfState.cooldown<=0){
     if(avgFps<27&&perfState.tier<2){
      perfState.tier++;
      perfState.cooldown=4.0;
      syncRendererResolution(perfState.tier===2?0.95:1.15);
      if(perfState.tier>=2){
       if(typeof bloomPass!=="undefined"&&bloomPass)bloomPass.enabled=false;
       if(window.colorGradePass)window.colorGradePass.enabled=false;
       if(typeof sun!=="undefined"&&sun)sun.castShadow=false;
       if(renderer&&renderer.shadowMap)renderer.shadowMap.autoUpdate=false;
      }else if(perfState.tier===1){
       if(window.colorGradePass)window.colorGradePass.enabled=false;
       if(renderer&&renderer.shadowMap)renderer.shadowMap.autoUpdate=false;
      }
     }else if(avgFps>48&&perfState.tier>0){
      perfState.tier--;
      perfState.cooldown=5.0;
      if(perfState.tier===0)applyGraphics();
      else{
       syncRendererResolution(1.15);
       if(typeof bloomPass!=="undefined"&&bloomPass)bloomPass.enabled=(graphicsQuality!=="low");
       if(typeof sun!=="undefined"&&sun)sun.castShadow=(graphicsQuality!=="low"&&timeOfDay!=="night");
      }
     }
    }
   }
  }
 }

 if(!running&&initialized&&!document.hidden){
  if(!animate._showroomAng)animate._showroomAng=0.55;
  animate._showroomAng+=dt*0.20;
  const rDist=6.8;
  const lookY=playerY+0.95;
  camera.position.set(
   player.position.x+Math.sin(animate._showroomAng)*rDist,
   playerY+2.25,
   player.position.z+Math.cos(animate._showroomAng)*rDist
  );
  camera.lookAt(player.position.x,lookY,player.position.z);
  renderOnce();
 }else if(running&&(!paused||photoMode)&&!document.hidden){
  if(window._playerHeadFogConesMat){
   const isFoggyHill=(distance>=52000&&distance<=120000);
   const isWetW=(typeof weather!=="undefined"&&weather!=="clear");
   const targetOp=(timeOfDay==="night")?0.36:((timeOfDay==="evening"||isWetW)?0.18:(isFoggyHill?0.09:0.0));
   window._playerHeadFogConesMat.opacity+=(targetOp-window._playerHeadFogConesMat.opacity)*0.08;
  }
  if(renderer.shadowMap&&renderer.shadowMap.enabled&&!renderer.shadowMap.autoUpdate&&sun.castShadow){
   renderer.shadowMap.needsUpdate=true;
  }
  renderOnce();
 }
}

/* =========================================================
   BOOT SEQUENCE (AWAITING BENGALI FONTS & GLB ASSETS)
   ========================================================= */

function showBootRecoveryUI(err){
 const loadingEl=$("loading");
 const statusEl=$("loadingStatus");
 if(!loadingEl)return;
 loadingEl.style.display="flex";
 const msg=(err&&err.message)?err.message:"Unable to initialize 3D WebGL engine.";
 if(statusEl){
  statusEl.style.color="#fca5a5";
  statusEl.textContent="ENGINE RECOVERY REQUIRED: "+msg;
 }
 let recBox=$("bootRecoveryBox");
 if(!recBox){
  recBox=document.createElement("div");
  recBox.id="bootRecoveryBox";
  recBox.style.cssText="margin-top:12px;display:flex;flex-direction:column;gap:8px;align-items:center;max-width:340px;";
  recBox.innerHTML=`
   <div style="font-size:11px;color:#cbd5e1;line-height:1.45;">Your saved progress is safe. Check WebGL/browser hardware acceleration and retry.</div>
   <button class="menu-btn" id="bootRetryBtn" style="min-width:200px;">RETRY ENGINE START</button>
  `;
  loadingEl.appendChild(recBox);
  $("bootRetryBtn").addEventListener("click",()=>{
   recBox.remove();
   
boot();
  });
 }
}

async function boot(){
 if(bootInProgress||bootCompleted)return;
 bootInProgress=true;
 try{
  loadSave();
  applySteerControlUI();
  updateMenuSummary();

  $("loadingStatus").style.color="#999";
  $("loadingStatus").textContent="LOADING BENGALI TYPOGRAPHY & 3D ASSETS...";
  if(document.fonts&&document.fonts.ready){
   await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2000))]);
  }
  await Promise.race([
   loadCustomGLB(),
   new Promise(resolve=>setTimeout(()=>resolve(false),8000))
  ]);

  $("loadingStatus").textContent="GENERATING CHATTOGRAM TO RANGAMATI WORLD...";
  initializeWorld();
  updateGearButtons();
  const isTouchDev=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches;
  if($("mobileHint"))$("mobileHint").textContent=isTouchDev?"STEER WHEEL • GAS / BRAKE PEDALS • TAP MINIMAP":"STEER [A/D] • GAS/BRAKE [W/S] • [Q/E] SIGNAL • [H] HORN";
  renderOnce();

  if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")){
   if(location.protocol==="https:"||location.protocol==="http:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
  }
  bootCompleted=true;
  setTimeout(()=>{
   $("loading").style.display="none";
   startAnimationLoop();
  },450);
 }catch(err){
  console.error("Critical boot/world initialization error:",err);
  showBootRecoveryUI(err);
 }finally{
  bootInProgress=false;
 }
}
