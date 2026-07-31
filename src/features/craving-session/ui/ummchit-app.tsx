"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion as useSystemReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  Heart,
  Home,
  MapPin,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Wind,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

import { syncSessionRecord } from "../api/sync-record";
import { submitFoodRequest } from "../api/submit-food-request";
import {
  FOOD_CATEGORIES,
  FOOD_IMAGES,
  FOODS,
} from "../model/food-catalog";
import {
  DEFAULT_DECONSTRUCTION,
  FOOD_DECONSTRUCTIONS,
} from "../model/food-deconstruction";
import {
  DEFAULT_EXAMPLE_PRICE,
  FOOD_EXAMPLE_PRICES,
} from "../model/food-prices";
import {
  estimateActivityMinutes,
  FOOD_NUTRITION,
  type FoodNutrition,
} from "../model/food-nutrition";
import { DEFAULT_XRAY, FOOD_XRAY } from "../model/food-xray";
import { useUmmchitStore } from "../model/store";
import type {
  FakeDeliveryOrder,
  FoodCategory,
  FoodId,
  FoodOption,
  Outcome,
  SessionRecord,
} from "../model/types";

const FOOD_CARD_COLORS = [
  "bg-[#2b2623]",
  "bg-[#302824]",
  "bg-[#272a27]",
  "bg-[#29272d]",
  "bg-[#302a25]",
  "bg-[#2e272a]",
  "bg-[#252a2d]",
  "bg-[#2c292f]",
];

const INTERRUPTION_MISSIONS = [
  {
    id: "pushups",
    emoji: "💪",
    title: "팔굽혀펴기 10개",
    body: "천천히 할 수 있는 만큼만 해보세요. 손목이나 어깨가 불편하면 바로 건너뛰어도 돼요.",
    completionLabel: "움직였어요",
    color: "border-[#d9d2ef] bg-[#eee9ff] shadow-[0_7px_0_#ddd5f4]",
  },
  {
    id: "water",
    emoji: "💧",
    title: "물 한 컵 마시기",
    body: "차갑거나 미지근한 물을 몇 모금 천천히 마셔보세요.",
    completionLabel: "물 마셨어요",
    color: "border-[#cbded2] bg-[var(--mint)] shadow-[0_7px_0_#d1e6d9]",
  },
  {
    id: "brush",
    emoji: "🪥",
    title: "양치 먼저 하기",
    body: "입안을 상쾌하게 바꾸고, 끝난 뒤 먹고 싶은 마음을 다시 살펴보세요.",
    completionLabel: "양치했어요",
    color: "border-[#cddde8] bg-[#e7f2f8] shadow-[0_7px_0_#d3e5ee]",
  },
  {
    id: "walk",
    emoji: "🚶‍♀️",
    title: "3분만 걸어보기",
    body: "집 안이나 가까운 곳을 가볍게 걸으며 음식 생각에서 잠깐 시선을 옮겨보세요.",
    completionLabel: "걸었어요",
    color: "border-[#d6dfc9] bg-[#eef4e5] shadow-[0_7px_0_#dce8cf]",
  },
  {
    id: "stairs",
    emoji: "🪜",
    title: "계단 한 번 오르기",
    body: "안전한 계단이 있을 때만 한 층 정도 다녀오세요. 불편하면 건너뛰어도 돼요.",
    completionLabel: "다녀왔어요",
    color: "border-[#ead9bf] bg-[#fff0d9] shadow-[0_7px_0_#efdfc7]",
  },
  {
    id: "stretch",
    emoji: "🙆‍♀️",
    title: "온몸 스트레칭",
    body: "어깨를 돌리고 팔과 옆구리를 천천히 늘리며 세 번 깊게 호흡해보세요.",
    completionLabel: "스트레칭했어요",
    color: "border-[#ead2db] bg-[#fae9ef] shadow-[0_7px_0_#efd7e0]",
  },
] as const;

const FAKE_DELIVERY_STORES = [
  {
    id: "crispy-lab",
    name: "바삭연구소",
    category: "튀김 · 야식",
    rating: "4.8",
    foodIds: ["chicken", "donkatsu", "dumplings"],
  },
  {
    id: "night-noodle",
    name: "야식면공방",
    category: "면 · 한 그릇",
    rating: "4.6",
    foodIds: ["ramyeon", "jjajangmyeon", "pasta"],
  },
  {
    id: "today-snack",
    name: "오늘도분식",
    category: "분식 · 간식",
    rating: "4.7",
    foodIds: ["tteokbokki", "kimbap", "dumplings"],
  },
  {
    id: "melting-club",
    name: "멜팅버거클럽",
    category: "버거 · 피자",
    rating: "4.5",
    foodIds: ["burger", "pizza", "steak"],
  },
  {
    id: "moon-dessert",
    name: "달밤디저트",
    category: "디저트 · 달콤",
    rating: "4.9",
    foodIds: ["dessert", "icecream", "bingsu", "donut", "chocolate"],
  },
  {
    id: "fire-table",
    name: "불향한상",
    category: "고기 · 매운맛",
    rating: "4.6",
    foodIds: ["jokbal", "bossam", "gopchang", "samgyeopsal", "malatang"],
  },
  {
    id: "small-sushi",
    name: "작은초밥상",
    category: "초밥 · 아시안",
    rating: "4.8",
    foodIds: ["sushi", "dumplings", "malatang"],
  },
  {
    id: "golden-chicken",
    name: "금빛치킨 성수점",
    category: "치킨 · 튀김",
    rating: "4.7",
    foodIds: ["chicken", "dumplings", "tteokbokki"],
  },
  {
    id: "midnight-chicken",
    name: "자정치킨",
    category: "치킨 · 야식",
    rating: "4.5",
    foodIds: ["chicken", "pizza", "ramyeon"],
  },
  {
    id: "crispy-house",
    name: "크리스피하우스",
    category: "치킨 · 돈가스",
    rating: "4.9",
    foodIds: ["chicken", "donkatsu", "dumplings"],
  },
  {
    id: "red-pan-snack",
    name: "빨간팬 분식",
    category: "떡볶이 · 분식",
    rating: "4.4",
    foodIds: ["tteokbokki", "kimbap", "ramyeon", "dumplings"],
  },
  {
    id: "school-snack",
    name: "학교앞 그집",
    category: "분식 · 김밥",
    rating: "4.8",
    foodIds: ["tteokbokki", "kimbap", "dumplings"],
  },
  {
    id: "spicy-ricecake",
    name: "맵단떡볶이",
    category: "떡볶이 · 매운맛",
    rating: "4.6",
    foodIds: ["tteokbokki", "ramyeon", "kimbap"],
  },
  {
    id: "oven-pizza",
    name: "오븐마을피자",
    category: "피자 · 파스타",
    rating: "4.7",
    foodIds: ["pizza", "pasta", "chicken"],
  },
  {
    id: "slice-club",
    name: "슬라이스클럽",
    category: "피자 · 버거",
    rating: "4.5",
    foodIds: ["pizza", "burger", "donut"],
  },
  {
    id: "cheese-night",
    name: "치즈가득한밤",
    category: "피자 · 양식",
    rating: "4.8",
    foodIds: ["pizza", "pasta", "steak"],
  },
  {
    id: "one-bowl-ramen",
    name: "한그릇라면관",
    category: "라면 · 김밥",
    rating: "4.3",
    foodIds: ["ramyeon", "kimbap", "dumplings"],
  },
  {
    id: "late-night-noodle",
    name: "심야면옥",
    category: "라면 · 짜장면",
    rating: "4.7",
    foodIds: ["ramyeon", "jjajangmyeon", "malatang"],
  },
  {
    id: "double-patty",
    name: "더블패티룸",
    category: "수제버거 · 양식",
    rating: "4.8",
    foodIds: ["burger", "pizza", "steak"],
  },
  {
    id: "burger-station",
    name: "버거정거장",
    category: "버거 · 감자튀김",
    rating: "4.4",
    foodIds: ["burger", "chicken", "donut"],
  },
  {
    id: "warm-bakery",
    name: "따뜻한빵집",
    category: "베이커리 · 디저트",
    rating: "4.9",
    foodIds: ["bakery", "donut", "dessert", "chocolate"],
  },
  {
    id: "bread-cloud",
    name: "빵구름 공방",
    category: "빵 · 도넛",
    rating: "4.7",
    foodIds: ["bakery", "donut", "chocolate"],
  },
  {
    id: "sweet-drawer",
    name: "달콤서랍",
    category: "디저트 · 초콜릿",
    rating: "4.6",
    foodIds: ["dessert", "chocolate", "donut", "icecream"],
  },
  {
    id: "icecream-planet",
    name: "아이스크림행성",
    category: "아이스크림 · 빙수",
    rating: "4.8",
    foodIds: ["icecream", "bingsu", "dessert"],
  },
  {
    id: "snow-bowl",
    name: "눈꽃한그릇",
    category: "빙수 · 디저트",
    rating: "4.5",
    foodIds: ["bingsu", "icecream", "chocolate"],
  },
  {
    id: "pig-feast",
    name: "돼지한상",
    category: "족발 · 보쌈",
    rating: "4.7",
    foodIds: ["jokbal", "bossam", "samgyeopsal"],
  },
  {
    id: "night-jokbal",
    name: "밤도깨비족발",
    category: "족발 · 야식",
    rating: "4.6",
    foodIds: ["jokbal", "bossam", "gopchang"],
  },
  {
    id: "bossam-kitchen",
    name: "오늘보쌈",
    category: "보쌈 · 한식",
    rating: "4.9",
    foodIds: ["bossam", "jokbal", "kimbap"],
  },
  {
    id: "fire-gopchang",
    name: "불꽃곱창",
    category: "곱창 · 삼겹살",
    rating: "4.5",
    foodIds: ["gopchang", "samgyeopsal", "malatang"],
  },
  {
    id: "iron-pan-pork",
    name: "철판삼겹",
    category: "삼겹살 · 고기",
    rating: "4.7",
    foodIds: ["samgyeopsal", "gopchang", "steak"],
  },
  {
    id: "sushi-train",
    name: "초밥열차",
    category: "초밥 · 만두",
    rating: "4.6",
    foodIds: ["sushi", "dumplings", "donkatsu"],
  },
  {
    id: "blue-sushi",
    name: "푸른접시초밥",
    category: "초밥 · 일식",
    rating: "4.8",
    foodIds: ["sushi", "donkatsu", "dumplings"],
  },
  {
    id: "king-donkatsu",
    name: "왕돈가스상회",
    category: "돈가스 · 일식",
    rating: "4.5",
    foodIds: ["donkatsu", "sushi", "ramyeon"],
  },
  {
    id: "black-bean-house",
    name: "검은춘장",
    category: "짜장면 · 중식",
    rating: "4.7",
    foodIds: ["jjajangmyeon", "dumplings", "malatang"],
  },
  {
    id: "mala-lab",
    name: "마라실험실",
    category: "마라탕 · 중식",
    rating: "4.8",
    foodIds: ["malatang", "dumplings", "jjajangmyeon"],
  },
  {
    id: "hot-mala",
    name: "얼얼마라",
    category: "마라탕 · 매운맛",
    rating: "4.4",
    foodIds: ["malatang", "ramyeon", "gopchang"],
  },
  {
    id: "dumpling-workshop",
    name: "만두작업실",
    category: "만두 · 분식",
    rating: "4.9",
    foodIds: ["dumplings", "tteokbokki", "kimbap"],
  },
  {
    id: "pasta-attic",
    name: "파스타다락방",
    category: "파스타 · 스테이크",
    rating: "4.7",
    foodIds: ["pasta", "steak", "pizza"],
  },
  {
    id: "steak-table",
    name: "스테이크테이블",
    category: "스테이크 · 양식",
    rating: "4.8",
    foodIds: ["steak", "pasta", "burger"],
  },
  {
    id: "snack-box",
    name: "과자보관소",
    category: "과자 · 초콜릿",
    rating: "4.3",
    foodIds: ["snack", "chocolate", "donut"],
  },
  {
    id: "movie-snack",
    name: "무비나잇스낵",
    category: "과자 · 디저트",
    rating: "4.6",
    foodIds: ["snack", "dessert", "icecream"],
  },
  { id: "mothers-table", name: "엄마손한상", category: "비빔밥 · 한식", rating: "4.8", foodIds: ["bibimbap", "kimchi_stew", "bulgogi"] },
  { id: "pot-day", name: "오늘의뚝배기", category: "찌개 · 한식", rating: "4.6", foodIds: ["kimchi_stew", "army_stew", "bibimbap"] },
  { id: "bibim-garden", name: "비빔정원", category: "비빔밥 · 건강식", rating: "4.7", foodIds: ["bibimbap", "salad", "japchae"] },
  { id: "stew-24", name: "찌개24시", category: "김치찌개 · 야식", rating: "4.4", foodIds: ["kimchi_stew", "army_stew", "ramyeon"] },
  { id: "army-base", name: "부대찌개기지", category: "부대찌개 · 전골", rating: "4.8", foodIds: ["army_stew", "ramyeon", "dumplings"] },
  { id: "cold-house", name: "차가운면옥", category: "냉면 · 만두", rating: "4.7", foodIds: ["cold_noodles", "dumplings", "galbi"] },
  { id: "chuncheon-grill", name: "춘천철판집", category: "닭갈비 · 볶음밥", rating: "4.9", foodIds: ["dakgalbi", "fried_rice", "cold_noodles"] },
  { id: "fire-chicken-pan", name: "불닭철판", category: "닭갈비 · 매운맛", rating: "4.5", foodIds: ["dakgalbi", "tteokbokki", "ramyeon"] },
  { id: "bulgogi-workshop", name: "불고기공방", category: "불고기 · 한식", rating: "4.8", foodIds: ["bulgogi", "bibimbap", "japchae"] },
  { id: "galbi-archive", name: "갈비기록관", category: "갈비 · 고기", rating: "4.7", foodIds: ["galbi", "bulgogi", "cold_noodles"] },
  { id: "japchae-room", name: "잡채방앗간", category: "잡채 · 한식", rating: "4.6", foodIds: ["japchae", "bibimbap", "dumplings"] },
  { id: "pho-saigon", name: "포사이공", category: "쌀국수 · 베트남", rating: "4.8", foodIds: ["pho", "fried_rice", "dumplings"] },
  { id: "noodle-street", name: "쌀국수거리", category: "쌀국수 · 아시안", rating: "4.5", foodIds: ["pho", "pad_thai", "fried_rice"] },
  { id: "bangkok-night", name: "방콕의밤", category: "팟타이 · 태국", rating: "4.7", foodIds: ["pad_thai", "curry", "fried_rice"] },
  { id: "thai-pan", name: "타이팬키친", category: "태국요리 · 볶음면", rating: "4.6", foodIds: ["pad_thai", "pho", "curry"] },
  { id: "curry-island", name: "카레섬", category: "카레 · 돈가스", rating: "4.9", foodIds: ["curry", "donkatsu", "fried_rice"] },
  { id: "curry-101", name: "카레101", category: "카레 · 덮밥", rating: "4.4", foodIds: ["curry", "gyudon", "udon"] },
  { id: "udon-family", name: "우동가족", category: "우동 · 일식", rating: "4.7", foodIds: ["udon", "donkatsu", "soba"] },
  { id: "soba-forest", name: "메밀숲", category: "소바 · 냉면", rating: "4.8", foodIds: ["soba", "cold_noodles", "udon"] },
  { id: "japanese-bowl", name: "일본식한그릇", category: "규동 · 우동", rating: "4.6", foodIds: ["gyudon", "udon", "curry"] },
  { id: "gyudon-lab", name: "규동연구소", category: "규동 · 덮밥", rating: "4.7", foodIds: ["gyudon", "fried_rice", "soba"] },
  { id: "fresh-poke", name: "프레시포케", category: "포케 · 샐러드", rating: "4.9", foodIds: ["poke", "salad", "sushi"] },
  { id: "salmon-bowl", name: "연어한그릇", category: "포케 · 초밥", rating: "4.8", foodIds: ["poke", "sushi", "salad"] },
  { id: "taco-garage", name: "타코차고", category: "타코 · 멕시칸", rating: "4.7", foodIds: ["taco", "burrito", "hotdog"] },
  { id: "mexico-table", name: "멕시코식탁", category: "타코 · 부리토", rating: "4.6", foodIds: ["taco", "burrito", "fried_rice"] },
  { id: "burrito-box", name: "부리토박스", category: "부리토 · 멕시칸", rating: "4.5", foodIds: ["burrito", "taco", "salad"] },
  { id: "sandwich-factory", name: "샌드위치공장", category: "샌드위치 · 브런치", rating: "4.8", foodIds: ["sandwich", "salad", "coffee"] },
  { id: "morning-sandwich", name: "아침샌드", category: "샌드위치 · 토스트", rating: "4.7", foodIds: ["sandwich", "toast", "smoothie"] },
  { id: "hotdog-parade", name: "핫도그퍼레이드", category: "핫도그 · 패스트푸드", rating: "4.5", foodIds: ["hotdog", "corn_dog", "burger"] },
  { id: "newyork-hotdog", name: "뉴욕핫도그룸", category: "핫도그 · 양식", rating: "4.6", foodIds: ["hotdog", "sandwich", "burger"] },
  { id: "green-salad", name: "초록샐러드", category: "샐러드 · 포케", rating: "4.9", foodIds: ["salad", "poke", "sandwich"] },
  { id: "salad-pantry", name: "샐러드팬트리", category: "샐러드 · 브런치", rating: "4.7", foodIds: ["salad", "sandwich", "smoothie"] },
  { id: "risotto-kitchen", name: "리조또키친", category: "리조또 · 파스타", rating: "4.8", foodIds: ["risotto", "pasta", "lasagna"] },
  { id: "italian-table", name: "이탈리안테이블", category: "파스타 · 리조또", rating: "4.7", foodIds: ["pasta", "risotto", "pizza"] },
  { id: "lasagna-oven", name: "라자냐오븐", category: "라자냐 · 양식", rating: "4.6", foodIds: ["lasagna", "pizza", "pasta"] },
  { id: "waffle-house", name: "와플하우스", category: "와플 · 디저트", rating: "4.8", foodIds: ["waffle", "icecream", "coffee"] },
  { id: "waffle-garden", name: "와플정원", category: "와플 · 크로플", rating: "4.7", foodIds: ["waffle", "croffle", "smoothie"] },
  { id: "pancake-sunday", name: "팬케이크선데이", category: "팬케이크 · 브런치", rating: "4.9", foodIds: ["pancake", "coffee", "sandwich"] },
  { id: "brunch-room", name: "브런치룸", category: "팬케이크 · 샌드위치", rating: "4.6", foodIds: ["pancake", "sandwich", "salad"] },
  { id: "macaron-atelier", name: "마카롱아틀리에", category: "마카롱 · 디저트", rating: "4.8", foodIds: ["macaron", "dessert", "coffee"] },
  { id: "macaron-shelf", name: "마카롱선반", category: "마카롱 · 초콜릿", rating: "4.5", foodIds: ["macaron", "chocolate", "donut"] },
  { id: "croffle-club", name: "크로플클럽", category: "크로플 · 카페", rating: "4.7", foodIds: ["croffle", "waffle", "icecream"] },
  { id: "cafe-croffle", name: "카페크로플", category: "크로플 · 커피", rating: "4.6", foodIds: ["croffle", "coffee", "macaron"] },
  { id: "bubbletea-station", name: "버블티정거장", category: "버블티 · 음료", rating: "4.8", foodIds: ["bubbletea", "smoothie", "macaron"] },
  { id: "pearl-lab", name: "펄연구소", category: "밀크티 · 디저트", rating: "4.7", foodIds: ["bubbletea", "coffee", "dessert"] },
  { id: "latte-room", name: "달콤라떼룸", category: "커피 · 베이커리", rating: "4.6", foodIds: ["coffee", "bakery", "croffle"] },
  { id: "coffee-cloud", name: "커피구름", category: "커피 · 케이크", rating: "4.8", foodIds: ["coffee", "dessert", "sandwich"] },
  { id: "smoothie-bar", name: "스무디바", category: "스무디 · 과일", rating: "4.7", foodIds: ["smoothie", "salad", "bubbletea"] },
  { id: "fruit-blender", name: "과일블렌더", category: "스무디 · 디저트", rating: "4.5", foodIds: ["smoothie", "icecream", "waffle"] },
  { id: "toast-lab", name: "토스트연구소", category: "토스트 · 샌드위치", rating: "4.8", foodIds: ["toast", "sandwich", "coffee"] },
  { id: "street-toast", name: "길모퉁이토스트", category: "토스트 · 간식", rating: "4.6", foodIds: ["toast", "corn_dog", "kimbap"] },
  { id: "cheese-corn-dog", name: "치즈쭉핫도그", category: "핫도그 · 분식", rating: "4.7", foodIds: ["corn_dog", "tteokbokki", "hotdog"] },
  { id: "hotdog-snack", name: "핫도그분식점", category: "핫도그 · 떡볶이", rating: "4.4", foodIds: ["corn_dog", "tteokbokki", "ramyeon"] },
  { id: "home-meal", name: "집밥한끼", category: "한식 · 찌개", rating: "4.9", foodIds: ["kimchi_stew", "bibimbap", "bulgogi"] },
  { id: "meat-bowl", name: "고기덮밥상회", category: "덮밥 · 고기", rating: "4.7", foodIds: ["gyudon", "bulgogi", "fried_rice"] },
  { id: "sea-dining", name: "바다식당", category: "초밥 · 포케", rating: "4.8", foodIds: ["sushi", "poke", "soba"] },
  { id: "dumpling-night", name: "만두의밤", category: "만두 · 야식", rating: "4.6", foodIds: ["dumplings", "ramyeon", "corn_dog"] },
  { id: "cafe-moon", name: "카페달빛", category: "카페 · 디저트", rating: "4.7", foodIds: ["coffee", "croffle", "macaron", "dessert"] },
  { id: "midnight-market", name: "심야푸드마켓", category: "야식 · 종합", rating: "4.5", foodIds: ["chicken", "tteokbokki", "burger", "ramyeon"] },
] as const;

interface DistortionPreset {
  name: string;
  description: string;
  filter: string;
  scale: number;
  background: string;
  x: string;
  y: string;
  rotate: number;
  mirror: boolean;
  tint: string;
  tintOpacity: number;
}

const BLUE_DISTORTION: DistortionPreset = {
  name: "쨍한 파랑",
  description: "비비드 블루 모노톤",
  filter: "grayscale(1) contrast(1.12) brightness(.96)",
  scale: 1.2,
  background: "#1261ff",
  x: "0%",
  y: "0%",
  rotate: 0,
  mirror: false,
  tint: "#0057ff",
  tintOpacity: 0.96,
};

type Tab = "today" | "fake" | "history" | "settings";
type SessionStep =
  | "food"
  | "pause"
  | "deconstruct"
  | "xray"
  | "money"
  | "energy"
  | "challenge"
  | "action"
  | "amount"
  | "result";
type InterventionStep = Exclude<SessionStep, "food" | "amount" | "result">;

function shuffledInterventionSteps(
  includeEnergy: boolean,
): InterventionStep[] {
  const steps: InterventionStep[] = includeEnergy
    ? [
        "pause",
        "deconstruct",
        "xray",
        "money",
        "energy",
        "challenge",
        "action",
      ]
    : [
        "pause",
        "deconstruct",
        "xray",
        "money",
        "challenge",
        "action",
      ];

  for (let index = steps.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [steps[index], steps[swapIndex]] = [steps[swapIndex], steps[index]];
  }

  return steps;
}

interface Draft {
  foodId: FoodId | null;
  foodLabel: string;
  hungerBefore: number;
  cravingBefore: number;
  hungerAfter: number;
  cravingAfter: number;
  context: string;
  hasSymptoms: boolean;
  outcome: Outcome | null;
}

const EMPTY_DRAFT: Draft = {
  foodId: null,
  foodLabel: "",
  hungerBefore: 0,
  cravingBefore: 0,
  hungerAfter: 0,
  cravingAfter: 0,
  context: "",
  hasSymptoms: false,
  outcome: null,
};

function formatToday() {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date());
}

function currentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function isCurrentMonth(date: string) {
  const target = new Date(date);
  const now = new Date();
  return (
    target.getFullYear() === now.getFullYear() &&
    target.getMonth() === now.getMonth()
  );
}

function formatCountdown(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function isToday(date: string) {
  const target = new Date(date);
  const now = new Date();
  return (
    target.getFullYear() === now.getFullYear() &&
    target.getMonth() === now.getMonth() &&
    target.getDate() === now.getDate()
  );
}

function isThisWeek(date: string) {
  const target = new Date(date);
  const start = new Date();
  const daysFromMonday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - daysFromMonday);
  start.setHours(0, 0, 0, 0);
  return target >= start;
}

function estimatedEnergy(records: SessionRecord[]) {
  const estimates = records.flatMap((record) => {
    if (record.outcome !== "passed") return [];
    const nutrition = FOOD_NUTRITION[record.foodId];
    if (!nutrition) return [];
    return [Math.round((nutrition.calories[0] + nutrition.calories[1]) / 2)];
  });

  return {
    total: estimates.reduce((sum, value) => sum + value, 0),
    count: estimates.length,
  };
}

function tapHaptic(enabled: boolean) {
  if (enabled && typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(12);
  }
}

export function UmmchitApp() {
  const [tab, setTab] = useState<Tab>("today");
  const [sessionOpen, setSessionOpen] = useState(false);
  const [step, setStep] = useState<SessionStep>("food");
  const [interventionOrder, setInterventionOrder] = useState<
    InterventionStep[]
  >([]);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [foodSuggestion, setFoodSuggestion] = useState("");
  const [foodRequestState, setFoodRequestState] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [challengeSecondsLeft, setChallengeSecondsLeft] = useState(300);
  const [missionRound, setMissionRound] = useState(1);
  const [missionIndex, setMissionIndex] = useState(0);
  const [totalDelaySeconds, setTotalDelaySeconds] = useState(0);

  const systemReducedMotion = useSystemReducedMotion();
  const {
    hasOnboarded,
    completeOnboarding,
    records,
    addRecord,
    quietMode,
    setQuietMode,
    reducedMotion,
    setReducedMotion,
    hapticsEnabled,
    setHapticsEnabled,
    monthlyBudgets,
    setMonthlyBudget,
    clearRecords,
  } = useUmmchitStore();

  const shouldReduceMotion = Boolean(systemReducedMotion || reducedMotion);
  const selectedNutrition = draft.foodId
    ? FOOD_NUTRITION[draft.foodId]
    : undefined;
  const isImmersiveStep = interventionOrder.includes(
    step as InterventionStep,
  );

  useEffect(() => {
    if (!sessionOpen || step !== "pause") return;
    if (secondsLeft <= 0) return;

    const timeout = window.setTimeout(() => {
      if (secondsLeft === 1) {
        setSecondsLeft(0);
        setTotalDelaySeconds((current) => current + 1);
        const pauseIndex = interventionOrder.indexOf("pause");
        setStep(interventionOrder[pauseIndex + 1] ?? "result");
        tapHaptic(hapticsEnabled);
        return;
      }
      const nextSeconds = secondsLeft - 1;
      setSecondsLeft(nextSeconds);
      setTotalDelaySeconds((current) => current + 1);
    }, 1000);
    return () => window.clearTimeout(timeout);
  }, [hapticsEnabled, interventionOrder, secondsLeft, sessionOpen, step]);

  useEffect(() => {
    if (!sessionOpen || step !== "challenge") return;
    if (challengeSecondsLeft <= 0) return;

    const timeout = window.setTimeout(() => {
      if (challengeSecondsLeft === 1) {
        setChallengeSecondsLeft(0);
        setTotalDelaySeconds((current) => current + 1);
        const challengeIndex = interventionOrder.indexOf("challenge");
        setStep(interventionOrder[challengeIndex + 1] ?? "result");
        tapHaptic(hapticsEnabled);
        return;
      }

      setChallengeSecondsLeft(challengeSecondsLeft - 1);
      setTotalDelaySeconds((current) => current + 1);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [
    challengeSecondsLeft,
    hapticsEnabled,
    interventionOrder,
    sessionOpen,
    step,
  ]);

  const todayRecords = useMemo(
    () => records.filter((record) => isToday(record.createdAt)),
    [records],
  );

  function startSession() {
    setDraft(EMPTY_DRAFT);
    setFoodSuggestion("");
    setFoodRequestState("idle");
    setInterventionOrder([]);
    setStep("food");
    setSecondsLeft(90);
    setChallengeSecondsLeft(300);
    setMissionRound(1);
    setMissionIndex(
      Math.floor(Math.random() * INTERRUPTION_MISSIONS.length),
    );
    setTotalDelaySeconds(0);
    setSessionOpen(true);
    tapHaptic(hapticsEnabled);
  }

  function closeSession() {
    setSessionOpen(false);
    setStep("food");
    setInterventionOrder([]);
  }

  function selectFood(food: FoodOption) {
    setDraft((current) => ({
      ...current,
      foodId: food.id,
      foodLabel: food.label,
    }));
    tapHaptic(hapticsEnabled);
  }

  function startInterventions() {
    if (!draft.foodId) return;
    const order = shuffledInterventionSteps(Boolean(selectedNutrition));
    setInterventionOrder(order);
    setSecondsLeft(90);
    setChallengeSecondsLeft(300);
    setStep(order[0]);
    tapHaptic(hapticsEnabled);
  }

  function advanceIntervention(currentStep: InterventionStep) {
    const currentIndex = interventionOrder.indexOf(currentStep);
    const nextStep = interventionOrder[currentIndex + 1];
    setStep(nextStep ?? "result");
  }

  async function requestFood() {
    const suggestion = foodSuggestion.trim();
    if (!suggestion || foodRequestState === "sending") return;

    setFoodRequestState("sending");
    try {
      await submitFoodRequest(suggestion);
      setFoodSuggestion("");
      setFoodRequestState("sent");
    } catch {
      setFoodRequestState("error");
    }
  }

  function chooseOutcome(outcome: Outcome) {
    if (outcome === "eat") {
      setStep("amount");
      return;
    }

    if (outcome === "passed") {
      finishSession(outcome);
      return;
    }

    setMissionRound((current) => current + 1);
    setMissionIndex(
      (current) =>
        (current +
          1 +
          Math.floor(Math.random() * (INTERRUPTION_MISSIONS.length - 1))) %
        INTERRUPTION_MISSIONS.length,
    );
    const order = shuffledInterventionSteps(Boolean(selectedNutrition));
    setInterventionOrder(order);
    setSecondsLeft(90);
    setChallengeSecondsLeft(300);
    setDraft((current) => ({
      ...current,
      hungerAfter: 0,
      cravingAfter: 0,
    }));
    setStep(order[0]);
    tapHaptic(hapticsEnabled);
  }

  function finishBecauseOkay() {
    if (!draft.foodId) {
      closeSession();
      return;
    }

    finishSession("passed");
  }

  function exitBecauseHungry() {
    if (!draft.foodId) {
      closeSession();
      return;
    }
    finishSession("eat");
  }

  function finishSession(outcome: Outcome, orderAmount?: number) {
    const now = new Date().toISOString();
    const record: SessionRecord = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}`,
      foodId: draft.foodId ?? "other",
      foodLabel: draft.foodLabel || "음식",
      hungerBefore: draft.hungerBefore,
      cravingBefore: draft.cravingBefore,
      hungerAfter: draft.hungerAfter || undefined,
      cravingAfter: draft.cravingAfter || undefined,
      context: draft.context || undefined,
      interventionSeconds: totalDelaySeconds,
      missionRounds: missionRound,
      orderAmount: outcome === "eat" ? orderAmount : undefined,
      avoidedAmount:
        outcome === "passed"
          ? (draft.foodId ? FOOD_EXAMPLE_PRICES[draft.foodId] : undefined) ??
            DEFAULT_EXAMPLE_PRICE
          : undefined,
      outcome,
      createdAt: now,
    };

    addRecord(record);
    void syncSessionRecord(record).catch(() => {
      // Local-first: a future background sync can retry this record.
    });
    setDraft((current) => ({ ...current, outcome }));
    setStep("result");
    tapHaptic(hapticsEnabled);
  }

  if (!hasOnboarded) {
    return (
      <Onboarding
        onComplete={() => {
          completeOnboarding();
          tapHaptic(hapticsEnabled);
        }}
        reduceMotion={shouldReduceMotion}
      />
    );
  }

  return (
    <main className="app-shell dark-shell relative">
      <AnimatePresence mode="wait">
        {sessionOpen ? (
          <motion.section
            key="session"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
            className="min-h-[inherit]"
          >
            {isImmersiveStep ? (
              <ImmersiveHeader
                progress={
                  (interventionOrder.indexOf(step as InterventionStep) + 1) /
                  interventionOrder.length
                }
                onClose={closeSession}
                onHungry={exitBecauseHungry}
              />
            ) : (
              <SessionHeader
                progress={step === "food" ? 0.12 : step === "amount" ? 0.94 : 1}
                onClose={closeSession}
                onHungry={exitBecauseHungry}
                onOkay={() => {
                  if (draft.outcome !== null) {
                    closeSession();
                    return;
                  }
                  finishBecauseOkay();
                }}
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {step === "food" && (
                  <FoodStep
                    selected={draft.foodId}
                    foodSuggestion={foodSuggestion}
                    requestState={foodRequestState}
                    onFoodSuggestionChange={(value) => {
                      setFoodSuggestion(value);
                      if (foodRequestState !== "idle") {
                        setFoodRequestState("idle");
                      }
                    }}
                    onSelect={selectFood}
                    onRequestFood={requestFood}
                    onContinue={startInterventions}
                  />
                )}

                {step === "pause" && (
                  <PauseStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    secondsLeft={secondsLeft}
                    distortion={BLUE_DISTORTION}
                    quietMode={quietMode}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onSkip={() => advanceIntervention("pause")}
                  />
                )}

                {step === "deconstruct" && (
                  <FoodDeconstructionStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onContinue={() => advanceIntervention("deconstruct")}
                  />
                )}

                {step === "xray" && (
                  <FoodXrayStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onContinue={() => advanceIntervention("xray")}
                  />
                )}

                {step === "money" && (
                  <MoneyBurnStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onContinue={() => advanceIntervention("money")}
                  />
                )}

                {step === "energy" && selectedNutrition && (
                  <EnergyCheckStep
                    foodLabel={draft.foodLabel}
                    nutrition={selectedNutrition}
                    reduceMotion={shouldReduceMotion}
                    onContinue={() => advanceIntervention("energy")}
                  />
                )}

                {step === "challenge" && (
                  <ChallengeStep
                    secondsLeft={challengeSecondsLeft}
                    reduceMotion={shouldReduceMotion}
                    onOkay={() => finishSession("passed")}
                    onSkip={() => advanceIntervention("challenge")}
                  />
                )}

                {step === "action" && (
                  <ActionStep
                    mission={INTERRUPTION_MISSIONS[missionIndex]}
                    reduceMotion={shouldReduceMotion}
                    onOkay={() => finishSession("passed")}
                    onContinue={() => advanceIntervention("action")}
                  />
                )}

                {step === "amount" && (
                  <OrderAmountStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    onSubmit={(amount) => finishSession("eat", amount)}
                  />
                )}

                {step === "result" && draft.outcome === null && (
                  <OutcomeStep
                    onChoose={chooseOutcome}
                  />
                )}

                {step === "result" && draft.outcome !== null && (
                  <ResultStep
                    outcome={draft.outcome}
                    foodLabel={draft.foodLabel}
                    onDone={closeSession}
                    onRestart={startSession}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.section>
        ) : (
          <motion.section
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[inherit] pb-24"
          >
            {tab === "today" && (
              <TodayView
                records={todayRecords}
                allRecords={records}
                monthlyBudget={monthlyBudgets[currentMonthKey()]}
                onMonthlyBudget={(amount) =>
                  setMonthlyBudget(currentMonthKey(), amount)
                }
                onStart={startSession}
                onFakeDelivery={() => setTab("fake")}
                onHistory={() => setTab("history")}
              />
            )}
            {tab === "fake" && (
              <FakeDeliveryCommunity
                reduceMotion={shouldReduceMotion}
                onClose={() => setTab("today")}
              />
            )}
            {tab === "history" && <HistoryView records={records} />}
            {tab === "settings" && (
              <SettingsView
                quietMode={quietMode}
                reducedMotion={reducedMotion}
                hapticsEnabled={hapticsEnabled}
                onQuietMode={setQuietMode}
                onReducedMotion={setReducedMotion}
                onHaptics={setHapticsEnabled}
                onClear={clearRecords}
              />
            )}
            <BottomNav tab={tab} onChange={setTab} />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

function Onboarding({
  onComplete,
  reduceMotion,
}: {
  onComplete: () => void;
  reduceMotion: boolean;
}) {
  const [page, setPage] = useState(0);
  const pages = [
    {
      kicker: "반가워요, 음칫이에요",
      title: "먹고 싶은 마음에\n잠깐 여유를 줄게요",
      body: "갑자기 음식이 떠오르는 순간, 혼자 참는 대신 90초만 같이 있어봐요.",
      icon: Sparkles,
      color: "bg-[linear-gradient(145deg,#49372f,#211b18)]",
    },
    {
      kicker: "이건 꼭 약속할게요",
      title: "배고프면,\n당연히 먹어야 해요",
      body: "음칫은 식사를 막는 앱이 아니에요. 몸이 보내는 배고픔은 놓치지 않도록 알려드릴게요.",
      icon: Heart,
      color: "bg-[linear-gradient(145deg,#51432d,#211c17)]",
    },
    {
      kicker: "결정은 언제나 내 몫",
      title: "조금 쉬었다가,\n내가 고를게요",
      body: "낯선 색, 느린 호흡, 물 한 모금. 작은 틈 뒤에도 먹고 싶다면 편안하게 먹어요.",
      icon: Wind,
      color: "bg-[linear-gradient(145deg,#3d354c,#1e1a22)]",
    },
  ];
  const item = pages[page];
  const Icon = item.icon;

  return (
    <main className="app-shell dark-shell flex min-h-[100dvh] flex-col overflow-x-hidden overflow-y-auto px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(24px,env(safe-area-inset-top))]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-lg font-bold">
          <LogoMark />
          음칫!
        </div>
        {page < pages.length - 1 && (
          <button
            onClick={onComplete}
            className="min-h-11 px-2 text-sm font-medium text-[var(--muted)]"
          >
            건너뛰기
          </button>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-start py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            className="w-full min-w-0"
            initial={reduceMotion ? false : { opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -14 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={cn(
                "paper-noise relative mb-7 flex h-[min(36dvh,330px)] w-full items-center justify-center overflow-hidden rounded-[40px] border border-white/10",
                item.color,
              )}
            >
              <span className="absolute left-6 top-6 rotate-[-4deg] rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-bold text-white/70">
                90 sec pause
              </span>
              <span className="absolute right-5 top-12 text-4xl" aria-hidden>
                ✦
              </span>
              <span className="absolute bottom-8 left-8 text-3xl" aria-hidden>
                ◡̈
              </span>
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { scale: [0.92, 1.08, 0.92], opacity: [0.8, 1, 0.8] }
                }
                transition={{ duration: 7, repeat: Infinity }}
                className="flex size-36 items-center justify-center rounded-[45%_55%_42%_58%] border border-white/10 bg-white/8"
              >
                <Icon size={50} strokeWidth={1.8} className="text-[#efb08d]" />
              </motion.div>
            </div>
            <p className="eyebrow mb-3 text-[var(--primary)]">
              {item.kicker}
            </p>
            <h1 className="friendly-title whitespace-pre-line text-[33px] leading-[1.22] font-extrabold tracking-[-0.045em]">
              {item.title}
            </h1>
            <p className="mt-5 max-w-md text-[16px] leading-7 text-[var(--muted)]">
              {item.body}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div>
        <div className="mb-5 flex gap-2" aria-label={`${page + 1} / 3`}>
          {pages.map((_, index) => (
            <div
              key={index}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === page
                  ? "w-8 bg-[var(--primary)]"
                  : "w-2 bg-[var(--border)]",
              )}
            />
          ))}
        </div>
        <Button
          className="w-full"
          onClick={() =>
            page === pages.length - 1 ? onComplete() : setPage(page + 1)
          }
        >
          {page === pages.length - 1 ? "좋아, 시작해볼래" : "다음 이야기"}
          <ArrowRight size={18} />
        </Button>
        <p className="mt-4 text-center text-xs leading-5 text-[var(--muted)]">
          음칫은 의료 서비스나 섭식장애 치료를 대신하지 않아요
        </p>
      </div>
    </main>
  );
}

function TodayView({
  records,
  allRecords,
  monthlyBudget,
  onMonthlyBudget,
  onStart,
  onFakeDelivery,
  onHistory,
}: {
  records: SessionRecord[];
  allRecords: SessionRecord[];
  monthlyBudget?: number;
  onMonthlyBudget: (amount: number) => void;
  onStart: () => void;
  onFakeDelivery: () => void;
  onHistory: () => void;
}) {
  const [budgetInput, setBudgetInput] = useState(
    monthlyBudget ? String(monthlyBudget) : "",
  );
  const [editingBudget, setEditingBudget] = useState(!monthlyBudget);
  const monthlyRecords = allRecords.filter((record) =>
    isCurrentMonth(record.createdAt),
  );
  const monthlySpent = monthlyRecords.reduce(
    (sum, record) => sum + (record.orderAmount ?? 0),
    0,
  );
  const monthlyAvoided = monthlyRecords.reduce(
    (sum, record) => sum + (record.avoidedAmount ?? 0),
    0,
  );
  const budgetDifference = (monthlyBudget ?? 0) - monthlySpent;
  const won = new Intl.NumberFormat("ko-KR");

  return (
    <div className="px-5 pb-8 pt-[max(32px,env(safe-area-inset-top))]">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">
            {formatToday()} · UMMCHIT
          </p>
          <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em]">
            오늘, 잠깐 멈춤
          </h1>
        </div>
        <LogoMark />
      </header>

      <section className="paper-noise relative overflow-hidden rounded-[38px] border border-white/12 bg-[linear-gradient(150deg,#3a302b_0%,#211c19_75%)] p-6 shadow-[0_24px_70px_rgba(0,0,0,.22)]">
        <span className="absolute -right-10 top-12 size-40 rounded-full border-[28px] border-white/5" />
        <span className="absolute right-7 top-7 rotate-12 text-3xl text-[#e8af8d]" aria-hidden>
          ✦
        </span>
        <div className="relative mb-16 flex items-start justify-between">
          <span className="text-[11px] font-bold tracking-[0.14em] text-[#d5b7a4]">
            RANDOM IMMERSIVE SCENES
          </span>
          <span className="rotate-3 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-xs font-bold text-white/70">
            배고프면 바로 먹기
          </span>
        </div>
        <h2 className="friendly-title relative text-[34px] leading-[1.18] font-extrabold tracking-[-0.055em]">
          자꾸 생각나는 음식,
          <br />
          잠깐 같이 볼까?
        </h2>
        <p className="relative mt-4 text-[15px] leading-6 text-white/55">
          매번 다른 순서로 음식 생각의 흐름을 잠깐 바꿔볼게요.
        </p>
        <Button className="relative mt-8 w-full bg-[#f5eee9] text-[#2a211d] shadow-none hover:bg-white" onClick={onStart}>
          음칫, 잠깐 멈춰보기
          <ArrowRight size={18} />
        </Button>
      </section>

      <button
        type="button"
        onClick={onFakeDelivery}
        className="paper-noise relative mt-5 w-full overflow-hidden rounded-[30px] border border-[#50db91]/25 bg-[linear-gradient(135deg,#17382a,#20241f)] p-5 text-left shadow-[0_18px_50px_rgba(0,0,0,.18)]"
      >
        <span className="absolute -right-6 -top-8 size-28 rounded-full bg-[#1fc779]/12" />
        <span className="relative flex items-center justify-between">
          <span>
            <span className="block text-[10px] font-black tracking-[0.16em] text-[#67dfa0]">
              FAKE DELIVERY COMMUNITY
            </span>
            <span className="mt-2 block text-[22px] font-black tracking-[-0.04em]">
              페이크잇츠
            </span>
            <span className="mt-1 block text-xs leading-5 text-white/45">
              주문은 가짜로, 아쉬운 후기는 함께 봐요
            </span>
          </span>
          <span className="flex size-12 items-center justify-center rounded-2xl bg-[#1fc779] text-[#0d2d1e]">
            <ShoppingBag size={23} />
          </span>
        </span>
      </button>

      <FakeDeliveryTop3 onOpen={onFakeDelivery} />

      <section className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#cdb8aa]">
              MONTHLY FOOD MONEY
            </p>
            <h2 className="mt-1 text-xl font-extrabold">이번 달 식비</h2>
          </div>
          {monthlyBudget && !editingBudget && (
            <button
              type="button"
              onClick={() => setEditingBudget(true)}
              className="min-h-10 px-2 text-xs font-bold text-[var(--muted)]"
            >
              예산 수정
            </button>
          )}
        </div>

        {editingBudget ? (
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-bold">이번 달 식비 예산을 입력해주세요</p>
            <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
              기록한 주문 금액과 비교해서 남은 금액을 보여드려요.
            </p>
            <div className="mt-4 flex gap-2">
              <div className="flex min-h-13 flex-1 items-center rounded-2xl border border-white/10 bg-black/20 px-4">
                <input
                  inputMode="numeric"
                  value={budgetInput}
                  onChange={(event) =>
                    setBudgetInput(event.target.value.replace(/\D/g, "").slice(0, 8))
                  }
                  placeholder="예: 400000"
                  aria-label="이번 달 식비 예산"
                  className="min-w-0 flex-1 bg-transparent text-lg font-extrabold text-white outline-none placeholder:text-white/20"
                />
                <span className="text-sm font-bold text-white/35">원</span>
              </div>
              <button
                type="button"
                disabled={Number(budgetInput) < 10000}
                onClick={() => {
                  onMonthlyBudget(Number(budgetInput));
                  setEditingBudget(false);
                }}
                className="min-w-20 rounded-2xl bg-[#f0b28e] px-4 text-sm font-extrabold text-[#2b211c] disabled:opacity-35"
              >
                저장
              </button>
            </div>
            <div className="mt-3 flex gap-2">
              {[300000, 400000, 500000].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setBudgetInput(String(amount))}
                  className="min-h-9 flex-1 rounded-full border border-white/10 bg-white/5 text-xs font-bold text-white/55"
                >
                  {amount / 10000}만 원
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#272220]">
            <div className="grid grid-cols-2 gap-px bg-white/10">
              <div className="bg-[#272220] p-5">
                <p className="text-xs text-[var(--muted)]">이번 달 주문</p>
                <p className="mt-2 text-2xl font-extrabold tabular-nums">
                  {won.format(monthlySpent)}원
                </p>
              </div>
              <div className="bg-[#272220] p-5">
                <p className="text-xs text-[var(--muted)]">
                  {budgetDifference >= 0 ? "남은 예산" : "예산 초과"}
                </p>
                <p
                  className={cn(
                    "mt-2 text-2xl font-extrabold tabular-nums",
                    budgetDifference >= 0 ? "text-[#9fd0b0]" : "text-[#f29b91]",
                  )}
                >
                  {won.format(Math.abs(budgetDifference))}원
                </p>
              </div>
            </div>
            <div className="border-t border-white/10 bg-[linear-gradient(135deg,rgba(240,178,142,.13),rgba(255,255,255,.03))] p-5">
              <p className="text-xs font-bold tracking-[0.12em] text-[#d6b09a]">
                주문을 미룬 추정 금액
              </p>
              <p className="mt-2 text-[34px] font-black tracking-[-0.055em] text-[#f0b28e] tabular-nums">
                {won.format(monthlyAvoided)}원
              </p>
              <p className="mt-1 text-xs text-white/35">
                ‘이제 괜찮아요’로 끝난 음식의 앱 예시 금액 합계
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">오늘의 작은 기록</h2>
          <button
            onClick={onHistory}
            className="min-h-11 px-2 text-sm font-semibold text-[var(--primary)]"
          >
            전체 보기
          </button>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="text-3xl font-extrabold text-[#f0b28e]">{records.length}번</p>
          <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
            오늘 잠깐 멈춰봤어요
          </p>
        </div>
      </section>

      <EnergyReferenceSection
        todayRecords={records}
        allRecords={allRecords}
      />
    </div>
  );
}

function EnergyReferenceSection({
  todayRecords,
  allRecords,
}: {
  todayRecords: SessionRecord[];
  allRecords: SessionRecord[];
}) {
  const today = estimatedEnergy(todayRecords);
  const week = estimatedEnergy(
    allRecords.filter((record) => isThisWeek(record.createdAt)),
  );
  const todayItems = todayRecords.flatMap((record) => {
    if (record.outcome !== "passed") return [];
    const nutrition = FOOD_NUTRITION[record.foodId];
    if (!nutrition) return [];
    return [
      {
        id: record.id,
        label: record.foodLabel,
        calories: Math.round(
          (nutrition.calories[0] + nutrition.calories[1]) / 2,
        ),
      },
    ];
  });
  const number = new Intl.NumberFormat("ko-KR");

  return (
    <section className="mt-7">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-extrabold">오늘 미룬 예상 칼로리</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            ‘이제 괜찮아요’로 마친 기록 기준
          </p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-[#d7b6a1]">
          참고용 추정
        </span>
      </div>

      <div className="paper-noise overflow-hidden rounded-[30px] border border-white/10 bg-[#272220]">
        <div className="grid grid-cols-2 gap-px bg-white/10">
          <div className="bg-[#272220] p-5">
            <p className="text-xs font-semibold text-[var(--muted)]">오늘</p>
            <p className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#f0b28e] tabular-nums">
              {today.total > 0 ? `약 ${number.format(today.total)}` : "—"}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
              kcal · {today.count}건
            </p>
          </div>
          <div className="bg-[#272220] p-5">
            <p className="text-xs font-semibold text-[var(--muted)]">이번 주</p>
            <p className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#f0b28e] tabular-nums">
              {week.total > 0 ? `약 ${number.format(week.total)}` : "—"}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[var(--muted)]">
              kcal · {week.count}건
            </p>
          </div>
        </div>

        {todayItems.length > 0 ? (
          <div className="space-y-2 border-t border-white/10 bg-black/10 p-4">
            {todayItems.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
              >
                <p className="text-sm font-bold">{item.label} 주문 미룸</p>
                <p className="text-sm font-extrabold text-[#f0b28e] tabular-nums">
                  약 {number.format(item.calories)} kcal
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="border-t border-white/10 bg-black/10 px-5 py-4 text-center text-xs text-[var(--muted)]">
            완료 기록이 생기면 음식별 추정치가 여기에 보여요.
          </p>
        )}
      </div>

      <p className="mt-3 px-1 text-[11px] leading-5 text-[var(--muted)]">
        대표 1인분의 중간값이며 실제 주문량·조리법·이후 섭취는 반영하지
        않아요. 실제로 절약된 열량을 의미하지 않습니다.
      </p>
    </section>
  );
}

function FoodStep({
  selected,
  foodSuggestion,
  requestState,
  onFoodSuggestionChange,
  onSelect,
  onRequestFood,
  onContinue,
}: {
  selected: FoodId | null;
  foodSuggestion: string;
  requestState: "idle" | "sending" | "sent" | "error";
  onFoodSuggestionChange: (value: string) => void;
  onSelect: (food: FoodOption) => void;
  onRequestFood: () => void;
  onContinue: () => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | FoodCategory>("all");
  const normalizedQuery = query.trim().toLocaleLowerCase("ko-KR");
  const filteredFoods = FOODS.filter((food) => {
    const inCategory = category === "all" || food.category === category;
    if (!inCategory) return false;
    if (!normalizedQuery) return true;
    return [food.label, ...food.aliases].some((keyword) =>
      keyword.toLocaleLowerCase("ko-KR").includes(normalizedQuery),
    );
  });
  return (
    <div className="px-5 pb-8">
      <div className="mb-7">
        <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">CHOOSE A FOOD</p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.055em]">
          지금 머릿속에
          <br />
          뭐가 떠올라?
        </h1>
        <p className="mt-3 text-[15px] text-[var(--muted)]">
          정답은 없어요. 제일 가까운 걸 톡 눌러봐요.
        </p>
      </div>

      <label className="flex min-h-13 items-center gap-3 rounded-[22px] border border-white/12 bg-white/5 px-4 focus-within:border-[#d9a082]">
        <Search size={18} className="shrink-0 text-[#989e99]" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="먹고 싶은 음식 검색"
          aria-label="먹고 싶은 음식 검색"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/30"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="flex size-8 items-center justify-center rounded-full text-[var(--muted)]"
            aria-label="검색어 지우기"
          >
            <X size={16} />
          </button>
        )}
      </label>

      <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FOOD_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            className={cn(
              "min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
              category === item.id
                ? "border-[#efb08d] bg-[#efb08d] text-[#2b211c]"
                : "border-white/12 bg-white/5 text-[var(--muted)]",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mb-3 mt-2 flex items-center justify-between">
        <p className="text-xs font-semibold text-[var(--muted)]">
          실사 음식 {filteredFoods.length}개
        </p>
        <p className="text-[11px] text-[#9aa19c]">기기에 저장된 사진</p>
      </div>

      {filteredFoods.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
        {filteredFoods.map((food, index) => (
          <button
            key={food.id}
            onClick={() => onSelect(food)}
            className={cn(
              "paper-noise flex min-h-24 items-center gap-3 border px-4 text-left transition",
              index % 3 === 0
                ? "rounded-[26px_26px_10px_26px]"
                : index % 3 === 1
                  ? "rounded-[26px_10px_26px_26px]"
                  : "rounded-[26px]",
              selected === food.id
                ? "translate-y-[-2px] border-[#efb08d] shadow-[0_0_0_1px_#efb08d]"
                : "border-white/10",
              FOOD_CARD_COLORS[index % FOOD_CARD_COLORS.length],
            )}
          >
            <span className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black/20">
              <Image
                src={FOOD_IMAGES[food.id] as string}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <span className="font-semibold">{food.label}</span>
            {selected === food.id && (
              <Check
                className="ml-auto text-[var(--primary)]"
                size={18}
                strokeWidth={2.5}
              />
            )}
          </button>
        ))}
        </div>
      ) : (
        <div className="rounded-[26px] border border-dashed border-white/15 bg-white/4 px-5 py-8 text-center">
          <p className="font-bold">아직 사진이 없는 음식이에요</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            아래 요청란으로 추가를 제안할 수 있어요.
          </p>
        </div>
      )}

      <div className="mt-4 rounded-[24px] border border-white/10 bg-white/5 p-4">
        <p className="text-sm font-extrabold">이런 음식 추가해주세요!</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          원하는 음식을 보내주시면 확인한 뒤 목록에 추가할게요.
        </p>
        <div className="mt-3 flex gap-2">
          <input
            value={foodSuggestion}
            onChange={(event) => onFoodSuggestionChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onRequestFood();
            }}
            maxLength={30}
            placeholder="예: 닭발"
            aria-label="추가를 요청할 음식"
            className="min-w-0 flex-1 rounded-2xl border border-white/8 bg-black/20 px-3.5 text-[14px] text-white outline-none placeholder:text-white/30"
          />
          <Button
            size="sm"
            variant="secondary"
            disabled={!foodSuggestion.trim() || requestState === "sending"}
            onClick={onRequestFood}
          >
            {requestState === "sending" ? "보내는 중" : "요청하기"}
          </Button>
        </div>
        {requestState === "sent" && (
          <p role="status" className="mt-2 text-xs font-semibold text-[#9acbab]">
            요청을 보냈어요. 확인 후 추가할게요!
          </p>
        )}
        {requestState === "error" && (
          <p role="alert" className="mt-2 text-xs font-semibold text-[#f29b91]">
            요청을 보내지 못했어요. 잠시 후 다시 시도해주세요.
          </p>
        )}
      </div>

      <Button
        className="mt-7 w-full"
        disabled={!selected}
        onClick={onContinue}
      >
        다음
        <ArrowRight size={18} />
      </Button>
    </div>
  );
}

function PauseStep({
  foodId,
  foodLabel,
  secondsLeft,
  distortion,
  quietMode,
  reduceMotion,
  onOkay,
  onSkip,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  secondsLeft: number;
  distortion: DistortionPreset;
  quietMode: boolean;
  reduceMotion: boolean;
  onOkay: () => void;
  onSkip: () => void;
}) {
  const progress = (90 - secondsLeft) / 90;
  const foodImage = foodId ? FOOD_IMAGES[foodId] : undefined;
  const stage =
    secondsLeft > 60
      ? {
          label: "바라보기",
          title: "낯설어진 화면을 보며\n천천히 내쉬어보세요.",
        }
      : secondsLeft > 30
        ? {
            label: "힘 풀기",
            title: "어깨의 힘을 풀고\n시선을 잠깐 멀리 둬요.",
          }
        : {
            label: "호흡하기",
            title: "들숨보다 날숨을\n조금 더 길게 해보세요.",
          };

  return (
    <div className="immersive-scene relative flex flex-col overflow-hidden bg-[#0759e8] text-white">
      {quietMode || !foodImage ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { scale: [0.75, 1.18, 0.75], rotate: [0, 18, 0] }
            }
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="size-72 rounded-[42%_58%_46%_54%] bg-[#8db8ff]/75 blur-sm"
          />
        </div>
      ) : (
        <motion.div
          className="absolute inset-0"
          animate={
            reduceMotion
              ? { scale: distortion.scale }
              : { scale: [1.18, 1.32, 1.18], x: ["-2%", "2%", "-2%"] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: distortion.filter }}
        >
          <Image
            src={foodImage}
            alt={`낯선 색으로 바뀐 ${foodLabel}`}
            fill
            priority
            sizes="(max-width: 560px) 100vw, 560px"
            className="object-cover"
          />
        </motion.div>
      )}

      {!quietMode && foodImage && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: distortion.tint,
            mixBlendMode: "color",
            opacity: distortion.tintOpacity,
          }}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,21,65,.2)_0%,rgba(2,22,68,.05)_35%,rgba(2,16,50,.9)_100%)]" />

      <div className="immersive-scene relative z-10 flex flex-col px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))]">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-white/70">
            RANDOM SCENE · {stage.label}
          </p>
          <motion.h1
            key={stage.label}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="friendly-title mt-3 whitespace-pre-line text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]"
          >
            {stage.title}
          </motion.h1>
        </div>

        <div className="mt-auto">
          <div className="mb-5 flex items-center gap-4">
            <div
              className="relative flex size-20 items-center justify-center rounded-full border border-white/25 bg-black/20 backdrop-blur-xl"
              aria-label={`${secondsLeft}초 남음`}
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="rgba(255,255,255,.2)"
                  strokeWidth="3"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - progress}
                />
              </svg>
              <span className="text-xl font-extrabold tabular-nums">
                {secondsLeft}
              </span>
            </div>
            <p className="max-w-52 text-sm leading-6 text-white/75">
              화면을 해결하려 하지 말고, 색과 형태만 천천히 바라보세요.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOkay}
              className="min-h-13 rounded-full bg-white px-4 text-sm font-extrabold text-[#123b78]"
            >
              이제 괜찮아요
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-13 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-xl"
            >
              건너뛰기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


function FoodDeconstructionStep({
  foodId,
  foodLabel,
  reduceMotion,
  onOkay,
  onContinue,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  reduceMotion: boolean;
  onOkay: () => void;
  onContinue: () => void;
}) {
  const [opened, setOpened] = useState(false);
  const foodImage = foodId ? FOOD_IMAGES[foodId] : undefined;
  const ingredients =
    (foodId ? FOOD_DECONSTRUCTIONS[foodId] : undefined) ??
    DEFAULT_DECONSTRUCTION;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_20%_8%,#765f53_0%,transparent_30%),linear-gradient(160deg,#2e2724_0%,#181412_72%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      <p className="text-xs font-bold tracking-[0.18em] text-[#cdb8aa]">
        FOOD DECONSTRUCTION
      </p>
      <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
        완성된 {foodLabel},
        <br />
        재료로 다시 볼까요?
      </h1>

      <div className="relative mx-auto mt-8 size-[230px]">
        <div className="absolute inset-0 grid grid-cols-3 overflow-visible rounded-[34px]">
          {Array.from({ length: 9 }, (_, index) => {
            const column = index % 3;
            const row = Math.floor(index / 3);

            return (
              <motion.div
                key={index}
                animate={
                  opened && !reduceMotion
                    ? {
                        x: (column - 1) * 42,
                        y: (row - 1) * 34,
                        rotate: (index - 4) * 2.5,
                        scale: 0.9,
                        opacity: 0.28,
                      }
                    : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                }
                transition={{
                  duration: 0.85,
                  delay: reduceMotion ? 0 : index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "border border-black/10 bg-[#51443d]",
                  index === 0 && "rounded-tl-[34px]",
                  index === 2 && "rounded-tr-[34px]",
                  index === 6 && "rounded-bl-[34px]",
                  index === 8 && "rounded-br-[34px]",
                )}
                style={
                  foodImage
                    ? {
                        backgroundImage: `url(${foodImage})`,
                        backgroundPosition: `${column * 50}% ${row * 50}%`,
                        backgroundSize: "300% 300%",
                      }
                    : undefined
                }
              />
            );
          })}
        </div>
        <motion.div
          initial={false}
          animate={{ opacity: opened ? 1 : 0, scale: opened ? 1 : 0.8 }}
          transition={{ delay: reduceMotion ? 0 : 0.48, duration: 0.45 }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="rounded-full border border-white/15 bg-black/70 px-4 py-2 text-sm font-extrabold backdrop-blur-xl">
            {foodLabel}의 안쪽
          </span>
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {opened && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7"
          >
            <p className="text-center text-2xl text-white/45" aria-hidden>
              ↓
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {ingredients.map((ingredient, index) => (
                <motion.div
                  key={ingredient}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduceMotion ? 0 : 0.55 + index * 0.1 }}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 text-sm font-bold backdrop-blur-lg",
                    index === ingredients.length - 1 &&
                      ingredients.length % 2 === 1 &&
                      "col-span-2",
                  )}
                >
                  <span className="size-2 rounded-full bg-[#e4b08b]" />
                  {ingredient}
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs leading-5 text-white/45">
              좋고 나쁜 재료를 가르는 게 아니라, 완성된 이미지를 잠깐 다르게
              보는 장면이에요.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-7">
        {!opened ? (
          <>
            <button
              type="button"
              onClick={() => setOpened(true)}
              className="min-h-14 w-full rounded-full bg-[#f3d1b8] px-5 text-sm font-extrabold text-[#33251f]"
            >
              재료로 해체하기
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="mt-2 min-h-11 w-full text-sm font-bold text-white/55"
            >
              건너뛰기
            </button>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOkay}
              className="min-h-13 rounded-full bg-white px-3 text-sm font-extrabold text-[#33251f]"
            >
              이제 괜찮아요
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="min-h-13 rounded-full border border-white/15 bg-white/10 px-3 text-sm font-bold text-white"
            >
              다음 장면
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function FoodXrayStep({
  foodId,
  foodLabel,
  reduceMotion,
  onOkay,
  onContinue,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  reduceMotion: boolean;
  onOkay: () => void;
  onContinue: () => void;
}) {
  const [activeLayer, setActiveLayer] = useState(0);
  const foodImage = foodId ? FOOD_IMAGES[foodId] : undefined;
  const estimate = (foodId ? FOOD_XRAY[foodId] : undefined) ?? DEFAULT_XRAY;
  const layers = [
    {
      label: "겉모습",
      value: "완성된 음식 이미지",
      unit: "",
      color: "#e8d8ca",
      overlay: "rgba(255,255,255,0)",
      filter: "none",
    },
    {
      label: "지방층",
      value: `${estimate.fat[0]}~${estimate.fat[1]}`,
      unit: "g 추정",
      color: "#ffd36e",
      overlay: "rgba(255,190,55,.28)",
      filter: "grayscale(.25) sepia(.65) saturate(1.6) contrast(1.08)",
    },
    {
      label: "당류",
      value: `${estimate.sugars[0]}~${estimate.sugars[1]}`,
      unit: "g 추정",
      color: "#ff8ac4",
      overlay: "rgba(255,74,167,.25)",
      filter: "grayscale(.3) sepia(.4) hue-rotate(275deg) saturate(1.8)",
    },
    {
      label: "나트륨",
      value: `${estimate.sodium[0].toLocaleString("ko-KR")}~${estimate.sodium[1].toLocaleString("ko-KR")}`,
      unit: "mg 추정",
      color: "#69e6ff",
      overlay: "rgba(25,205,255,.24)",
      filter: "grayscale(.75) sepia(.55) hue-rotate(145deg) saturate(2.2)",
    },
  ];
  const layer = layers[activeLayer];
  const isLastLayer = activeLayer === layers.length - 1;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_80%_8%,#173d43_0%,transparent_32%),linear-gradient(165deg,#09191d_0%,#050b0d_75%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-[#72d7df]">
            FOOD X-RAY · ESTIMATE
          </p>
          <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
            {foodLabel}의 안쪽을
            <br />
            한 층씩 스캔해요
          </h1>
        </div>
        <span className="mb-1 shrink-0 font-mono text-xs font-bold text-white/35">
          0{activeLayer + 1}/04
        </span>
      </div>

      <div className="relative mx-auto mt-7 aspect-square w-full max-w-[300px] overflow-hidden rounded-[34px] border border-[#72d7df]/25 bg-[#102126] shadow-[0_30px_100px_rgba(0,0,0,.4)]">
        {foodImage ? (
          <Image
            src={foodImage}
            alt={`${foodLabel} 추정 스캔 화면`}
            fill
            priority
            sizes="300px"
            className="object-cover transition-[filter] duration-700"
            style={{ filter: layer.filter }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-7xl">
            🍽️
          </div>
        )}
        <motion.div
          key={activeLayer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none absolute inset-0 transition-colors duration-500"
          style={{ backgroundColor: layer.overlay }}
        />
        {!reduceMotion && (
          <motion.div
            key={`scan-${activeLayer}`}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: [0, 290], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.55, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 top-0 h-px shadow-[0_0_22px_4px_currentColor]"
            style={{ color: layer.color, backgroundColor: layer.color }}
          />
        )}
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-2xl border border-white/10 bg-black/65 p-4 backdrop-blur-xl">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-white/45">
              LAYER UNLOCKED
            </p>
            <p className="mt-1 text-lg font-extrabold" style={{ color: layer.color }}>
              {layer.label}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold tabular-nums">{layer.value}</p>
            {layer.unit && (
              <p className="mt-0.5 text-[10px] font-semibold text-white/45">
                {layer.unit}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 grid w-full max-w-[300px] grid-cols-4 gap-2">
        {layers.map((item, index) => (
          <div key={item.label} className="text-center">
            <div
              className={cn(
                "h-1.5 rounded-full transition-colors",
                index <= activeLayer ? "bg-[#72d7df]" : "bg-white/10",
              )}
            />
            <p
              className={cn(
                "mt-2 text-[10px] font-bold",
                index <= activeLayer ? "text-white/75" : "text-white/25",
              )}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-5 max-w-sm text-center text-xs leading-5 text-white/40">
        실제 촬영이나 성분 분석이 아닌 대표 1인분 기준 추정치예요. 제품과
        조리법에 따라 크게 달라질 수 있어요.
      </p>

      <div className="mt-7">
        <button
          type="button"
          onClick={() =>
            isLastLayer
              ? onContinue()
              : setActiveLayer((current) => current + 1)
          }
          className="min-h-14 w-full rounded-full bg-[#72d7df] px-5 text-sm font-extrabold text-[#092025] shadow-[0_10px_35px_rgba(75,213,225,.18)]"
        >
          {isLastLayer ? "스캔 완료 · 다음 장면" : "다음 레이어 스캔"}
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOkay}
            className="min-h-12 rounded-full bg-white/90 px-3 text-sm font-extrabold text-[#12272a]"
          >
            이제 괜찮아요
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 rounded-full border border-white/10 bg-white/5 px-3 text-sm font-bold text-white/70"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}

function MoneyBurnStep({
  foodId,
  foodLabel,
  reduceMotion,
  onOkay,
  onContinue,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  reduceMotion: boolean;
  onOkay: () => void;
  onContinue: () => void;
}) {
  const [frequency, setFrequency] = useState<"weekly" | "thrice" | "daily">(
    "daily",
  );
  const price =
    (foodId ? FOOD_EXAMPLE_PRICES[foodId] : undefined) ??
    DEFAULT_EXAMPLE_PRICE;
  const foodEmoji = FOODS.find((food) => food.id === foodId)?.emoji ?? "🍽️";
  const frequencies = [
    { id: "weekly" as const, label: "주 1회", count: 4 },
    { id: "thrice" as const, label: "주 3회", count: 12 },
    { id: "daily" as const, label: "매일", count: 30 },
  ];
  const selectedFrequency = frequencies.find((item) => item.id === frequency)!;
  const monthlyTotal = price * selectedFrequency.count;
  const monthlyLabel =
    monthlyTotal >= 10000 && monthlyTotal % 10000 === 0
      ? `${monthlyTotal / 10000}만 원`
      : `${monthlyTotal.toLocaleString("ko-KR")}원`;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_20%_0%,#713827_0%,transparent_30%),linear-gradient(165deg,#2c1712_0%,#100b09_78%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      {!reduceMotion && (
        <motion.div
          aria-hidden
          animate={{ y: [20, -40], opacity: [0, 0.5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeOut" }}
          className="absolute right-10 top-64 text-5xl blur-[1px]"
        >
          🔥
        </motion.div>
      )}

      <p className="text-xs font-bold tracking-[0.18em] text-[#efad86]">
        MONEY BURN · SCENARIO
      </p>
      <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
        한 번의 주문을
        <br />
        한 달로 늘려보면
      </h1>

      <div className="relative mt-8 overflow-hidden rounded-[34px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(0,0,0,.28)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/8 text-3xl">
              {foodEmoji}
            </span>
            <div>
              <p className="text-sm font-extrabold">{foodLabel}</p>
              <p className="mt-1 text-xs text-white/35">앱 내 예시 주문가</p>
            </div>
          </div>
          <p className="text-2xl font-extrabold tabular-nums">
            {price.toLocaleString("ko-KR")}원
          </p>
        </div>

        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xl text-[#efad86]" aria-hidden>
            ↓
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <p className="text-center text-xs font-bold tracking-[0.14em] text-white/35">
          30일 반복 시나리오
        </p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={frequency}
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            className="mt-3 text-center text-[48px] leading-none font-black tracking-[-0.065em] text-[#ffb184] tabular-nums"
          >
            {monthlyLabel}
          </motion.p>
        </AnimatePresence>
        <p className="mt-3 text-center text-sm text-white/45">
          {price.toLocaleString("ko-KR")}원 × {selectedFrequency.count}회
        </p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {frequencies.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFrequency(item.id)}
            aria-pressed={frequency === item.id}
            className={cn(
              "min-h-12 rounded-full border text-sm font-bold transition",
              frequency === item.id
                ? "border-[#ffb184] bg-[#ffb184] text-[#33180f]"
                : "border-white/10 bg-white/5 text-white/55",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-center text-xs leading-5 text-white/40">
        실제 지출이나 절약액이 아니며, 같은 주문을 반복한다고 가정한 비교
        장면이에요. 매장·옵션·배달비에 따라 달라져요.
      </p>

      <div className="mt-7">
        <button
          type="button"
          onClick={onContinue}
          className="min-h-14 w-full rounded-full bg-[#ffb184] px-5 text-sm font-extrabold text-[#33180f]"
        >
          확인했어요 · 다음 장면
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOkay}
            className="min-h-12 rounded-full bg-white/90 px-3 text-sm font-extrabold text-[#33180f]"
          >
            이제 괜찮아요
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 rounded-full border border-white/10 bg-white/5 px-3 text-sm font-bold text-white/65"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}

interface FakeDeliveryReview {
  id: string;
  storeName: string;
  foodLabel: string;
  reason: string;
  nickname: string;
  createdAt: string;
  reactionCount: number;
  reactedByMe: boolean;
  reportedByMe: boolean;
}

function fakeDeliveryStage(order: FakeDeliveryOrder, now: number | null) {
  if (now === null) return "placed" as const;
  const elapsedMinutes =
    (now - new Date(order.createdAt).getTime()) / 60000;
  if (elapsedMinutes >= order.etaMinutes) return "arrived" as const;
  if (elapsedMinutes >= order.etaMinutes * 0.55) return "delivering" as const;
  if (elapsedMinutes >= order.etaMinutes * 0.4) return "picked_up" as const;
  if (elapsedMinutes >= 1) return "cooking" as const;
  return "placed" as const;
}

function fakeDeliveryStageLabel(stage: ReturnType<typeof fakeDeliveryStage>) {
  return {
    placed: "주문이 접수됐어요",
    cooking: "가게에서 조리 중이에요",
    picked_up: "라이더가 음식을 픽업했어요",
    delivering: "라이더가 배달 중이에요",
    arrived: "가상 음식이 도착했어요",
  }[stage];
}

function readSavedFakeReactionIds() {
  try {
    const value = JSON.parse(
      window.localStorage.getItem("ummchit-fake-reactions") ?? "[]",
    );
    return new Set<string>(
      Array.isArray(value)
        ? value.filter((item): item is string => typeof item === "string")
        : [],
    );
  } catch {
    return new Set<string>();
  }
}

const SEED_FAKE_REVIEWS: FakeDeliveryReview[] = [
  {
    id: "seed-1",
    storeName: "바삭연구소",
    foodLabel: "치킨",
    reason: "기름지고 짠맛이 강할 것 같아요.",
    nickname: "멈춤고수 184",
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    reactionCount: 28,
    reactedByMe: false,
    reportedByMe: false,
  },
  {
    id: "seed-2",
    storeName: "야식면공방",
    foodLabel: "라면",
    reason: "가격에 비해 만족감이 아쉬울 것 같아요.",
    nickname: "야식탈출 052",
    createdAt: new Date(Date.now() - 43 * 60 * 1000).toISOString(),
    reactionCount: 19,
    reactedByMe: false,
    reportedByMe: false,
  },
  {
    id: "seed-3",
    storeName: "멜팅버거클럽",
    foodLabel: "햄버거",
    reason: "먹고 나면 생각보다 금방 질릴 것 같아요.",
    nickname: "한번더생각 731",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    reactionCount: 13,
    reactedByMe: false,
    reportedByMe: false,
  },
];

function FakeDeliveryTop3({ onOpen }: { onOpen: () => void }) {
  const [ranking, setRanking] = useState<FakeDeliveryReview[]>(
    [...SEED_FAKE_REVIEWS].sort(
      (a, b) => b.reactionCount - a.reactionCount,
    ),
  );

  useEffect(() => {
    let active = true;
    void fetch("/api/v1/auth/anonymous", { method: "POST" })
      .catch(() => undefined)
      .then(() => fetch("/api/v1/fake-delivery-reviews"))
      .then(async (response) => {
        if (!response.ok) return;
        const payload = (await response.json()) as {
          reviews?: FakeDeliveryReview[];
        };
        if (active && payload.reviews?.length) {
          const now = new Date().getTime();
          setRanking(
            payload.reviews
              .filter(
                (item) =>
                  now - new Date(item.createdAt).getTime() <=
                  7 * 24 * 60 * 60 * 1000,
              )
              .sort((a, b) => b.reactionCount - a.reactionCount),
          );
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mt-7">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="text-[10px] font-black tracking-[0.15em] text-[#f0b28e]">
            COMMUNITY TOP 3
          </p>
          <h2 className="mt-1 text-xl font-black">이번 주 억까 랭킹</h2>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="min-h-10 px-2 text-xs font-black text-[var(--primary)]"
        >
          전체 보기
        </button>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#272220] text-left"
      >
        {ranking.slice(0, 3).map((item, index) => (
          <span
            key={item.id}
            className="flex gap-3 border-b border-white/8 p-4 last:border-b-0"
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-black",
                index === 0
                  ? "bg-[#f0b28e] text-[#2b211c]"
                  : "bg-white/8 text-white/55",
              )}
            >
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-black text-[#d9b7a3]">
                {item.foodLabel} · {item.nickname}
              </span>
              <span className="mt-1 block truncate text-sm font-bold text-white/75">
                {item.reason}
              </span>
            </span>
            <span className="shrink-0 text-xs font-black text-[#f0b28e]">
              🔥 {item.reactionCount}
            </span>
          </span>
        ))}
      </button>
      <p className="mt-2 px-1 text-[10px] text-white/30">
        ‘억까 인정’을 많이 받은 가상 음식 리뷰 순위
      </p>
    </section>
  );
}

function FakeDeliveryCommunity({
  reduceMotion,
  onClose,
}: {
  reduceMotion: boolean;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<
    | "feed"
    | "orders"
    | "league"
    | "location"
    | "stores"
    | "menu"
    | "checkout"
    | "review"
    | "done"
  >("stores");
  const {
    fakeDeliveryOrders,
    addFakeDeliveryOrder,
    markFakeDeliveryOrderReviewed,
  } = useUmmchitStore();
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);
  const [clock, setClock] = useState<number | null>(null);
  const [locationSeed, setLocationSeed] = useState(0);
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "loading" | "allowed" | "denied"
  >("idle");
  const [reviews, setReviews] = useState<FakeDeliveryReview[]>(SEED_FAKE_REVIEWS);
  const [reviewState, setReviewState] = useState<
    "idle" | "sending" | "error" | "blocked"
  >("idle");
  const initialStoreIndex = 0;
  const [storeId, setStoreId] = useState<string>(
    FAKE_DELIVERY_STORES[initialStoreIndex].id,
  );
  const [menuId, setMenuId] = useState<FoodId>("chicken");
  const [review, setReview] = useState("");
  const [storeSearch, setStoreSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | FoodCategory
  >("all");
  const [storeSort, setStoreSort] = useState<
    "recommended" | "rating" | "distance" | "fast"
  >("recommended");
  const [maxMinimumOrder, setMaxMinimumOrder] = useState<number | null>(null);
  const rotatedStores = [
    ...FAKE_DELIVERY_STORES.slice(locationSeed % FAKE_DELIVERY_STORES.length),
    ...FAKE_DELIVERY_STORES.slice(0, locationSeed % FAKE_DELIVERY_STORES.length),
  ];
  const cravingStore = FAKE_DELIVERY_STORES[initialStoreIndex];
  const stores = [
    cravingStore,
    ...rotatedStores.filter((store) => store.id !== cravingStore.id),
  ];
  const normalizedSearch = storeSearch.trim().toLowerCase();
  const visibleStores = stores
    .filter((store) => {
      if (!normalizedSearch) return true;
      const menuLabels = store.foodIds
        .map((id) => FOODS.find((food) => food.id === id)?.label ?? "")
        .join(" ");
      return `${store.name} ${store.category} ${menuLabels}`
        .toLowerCase()
        .includes(normalizedSearch);
    })
    .filter((store) =>
      selectedCategory === "all"
        ? true
        : store.foodIds.some(
            (id) =>
              FOODS.find((food) => food.id === id)?.category ===
              selectedCategory,
          ),
    )
    .filter((store) => {
      if (maxMinimumOrder === null) return true;
      const minimumOrder = Math.min(
        ...store.foodIds.map(
          (id) => FOOD_EXAMPLE_PRICES[id] ?? DEFAULT_EXAMPLE_PRICE,
        ),
      );
      return minimumOrder <= maxMinimumOrder;
    })
    .sort((a, b) => {
      if (storeSort === "rating") return Number(b.rating) - Number(a.rating);
      const aIndex = stores.findIndex((store) => store.id === a.id);
      const bIndex = stores.findIndex((store) => store.id === b.id);
      if (storeSort === "distance") {
        return (
          ((locationSeed + aIndex * 7) % 18) -
          ((locationSeed + bIndex * 7) % 18)
        );
      }
      if (storeSort === "fast") {
        return ((aIndex * 5) % 13) - ((bIndex * 5) % 13);
      }
      return aIndex - bIndex;
    })
    .slice(0, 30);
  const recommendedOffset = locationSeed % FOODS.length;
  const recommendedFoods = [
    ...FOODS.slice(recommendedOffset),
    ...FOODS.slice(0, recommendedOffset),
  ].slice(0, 10);
  const selectedStore =
    FAKE_DELIVERY_STORES.find((store) => store.id === storeId) ?? cravingStore;
  const menus = selectedStore.foodIds
    .map((id) => FOODS.find((food) => food.id === id))
    .filter((food): food is FoodOption => Boolean(food));
  const selectedMenu =
    FOODS.find((food) => food.id === menuId) ?? menus[0] ?? FOODS[0];
  const selectedPrice =
    FOOD_EXAMPLE_PRICES[selectedMenu.id] ?? DEFAULT_EXAMPLE_PRICE;
  const deliveryMinutes =
    18 +
    ((locationSeed +
      FAKE_DELIVERY_STORES.findIndex((store) => store.id === selectedStore.id)) %
      13);
  const reviewPresets = [
    "사진보다 덜 먹음직스러워 보여요.",
    "가격에 비해 만족감이 아쉬울 것 같아요.",
    "기름지고 짠맛이 강할 것 같아요.",
    "먹고 나면 생각보다 금방 질릴 것 같아요.",
  ];
  const currentOrder =
    fakeDeliveryOrders.find((order) => order.id === currentOrderId) ??
    fakeDeliveryOrders[0];
  const currentStage = currentOrder
    ? fakeDeliveryStage(currentOrder, clock)
    : "placed";
  const currentRemainingMinutes = currentOrder
    ? Math.max(
        0,
        Math.ceil(
          currentOrder.etaMinutes -
            (clock === null
              ? 0
              : (clock - new Date(currentOrder.createdAt).getTime()) / 60000),
        ),
      )
    : deliveryMinutes;
  const weeklyReviews = [...reviews]
    .filter(
      (item) =>
        clock === null ||
        clock - new Date(item.createdAt).getTime() <= 7 * 24 * 60 * 60 * 1000,
    )
    .sort((a, b) => b.reactionCount - a.reactionCount);

  function findNearbyStores() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("denied");
      setPhase("stores");
      return;
    }

    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const seed = Math.abs(
          Math.round(position.coords.latitude * 1000) +
            Math.round(position.coords.longitude * 1000),
        );
        setLocationSeed(seed);
        setLocationStatus("allowed");
        setPhase("stores");
      },
      () => {
        setLocationStatus("denied");
        setPhase("stores");
      },
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 },
    );
  }

  function chooseStore(nextStore: (typeof FAKE_DELIVERY_STORES)[number]) {
    setStoreId(nextStore.id);
    setMenuId(nextStore.foodIds[0]);
    setPhase("menu");
  }

  function chooseRecommendedFood(food: FoodOption) {
    const nextStore = stores.find((store) =>
      (store.foodIds as readonly string[]).includes(food.id),
    );
    if (!nextStore) return;
    setStoreId(nextStore.id);
    setMenuId(food.id);
    setPhase("menu");
  }

  function placeFakeOrder() {
    const order: FakeDeliveryOrder = {
      id: crypto.randomUUID(),
      storeId: selectedStore.id,
      storeName: selectedStore.name,
      foodId: selectedMenu.id,
      foodLabel: selectedMenu.label,
      price: selectedPrice,
      etaMinutes: deliveryMinutes,
      createdAt: new Date().toISOString(),
      reviewWritten: false,
    };
    addFakeDeliveryOrder(order);
    setCurrentOrderId(order.id);
    setClock(new Date().getTime());
    setPhase("done");

    if ("Notification" in window) {
      if (Notification.permission === "default") {
        void Notification.requestPermission();
      }
      const notices = [
        { delay: 60_000, body: `${order.storeName}에서 조리를 시작했어요.` },
        {
          delay: Math.max(120_000, order.etaMinutes * 0.4 * 60_000),
          body: `${order.foodLabel}을 라이더가 픽업했어요.`,
        },
        {
          delay: order.etaMinutes * 60_000,
          body: "가상 음식이 도착했어요. 이제 억까 리뷰를 남겨보세요.",
        },
      ];
      notices.forEach(({ delay, body }) => {
        window.setTimeout(() => {
          if (Notification.permission === "granted") {
            new Notification("페이크잇츠", { body, icon: "/icon.svg" });
          }
        }, delay);
      });
    }
  }

  useEffect(() => {
    const restoreTimeout = window.setTimeout(() => {
      const savedReactionIds = readSavedFakeReactionIds();
      setReviews((current) =>
        current.map((item) =>
          savedReactionIds.has(item.id) ? { ...item, reactedByMe: true } : item,
        ),
      );
    }, 0);

    let active = true;
    void fetch("/api/v1/auth/anonymous", { method: "POST" })
      .catch(() => undefined)
      .then(() => fetch("/api/v1/fake-delivery-reviews"))
      .then(async (response) => {
        if (!response.ok) return;
        const payload = (await response.json()) as {
          reviews?: FakeDeliveryReview[];
        };
        if (active && payload.reviews?.length) setReviews(payload.reviews);
      })
      .catch(() => undefined);
    return () => {
      active = false;
      window.clearTimeout(restoreTimeout);
    };
  }, []);

  useEffect(() => {
    if (!currentOrderId && fakeDeliveryOrders[0]) {
      const restoreTimeout = window.setTimeout(
        () => setCurrentOrderId(fakeDeliveryOrders[0].id),
        0,
      );
      return () => window.clearTimeout(restoreTimeout);
    }
  }, [currentOrderId, fakeDeliveryOrders]);

  useEffect(() => {
    const initialClockTimeout = window.setTimeout(
      () => setClock(new Date().getTime()),
      0,
    );
    const clockInterval = window.setInterval(
      () => setClock(new Date().getTime()),
      15_000,
    );
    return () => {
      window.clearTimeout(initialClockTimeout);
      window.clearInterval(clockInterval);
    };
  }, []);

  async function publishReview() {
    if (!review.trim() || reviewState === "sending") return;
    setReviewState("sending");

    try {
      await fetch("/api/v1/auth/anonymous", { method: "POST" });
      const response = await fetch("/api/v1/fake-delivery-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeId: selectedStore.id,
          storeName: selectedStore.name,
          foodId: selectedMenu.id,
          foodLabel: selectedMenu.label,
          reason: review.trim(),
        }),
      });
      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as {
          error?: { code?: string };
        } | null;
        if (errorPayload?.error?.code === "REVIEW_BLOCKED") {
          setReviewState("blocked");
          return;
        }
        throw new Error("review write failed");
      }
      const payload = (await response.json()) as {
        review: FakeDeliveryReview;
      };
      setReviews((current) => [payload.review, ...current]);
      if (currentOrderId) markFakeDeliveryOrderReviewed(currentOrderId);
      setPhase("feed");
      setReviewState("idle");
    } catch {
      const localReview: FakeDeliveryReview = {
        id: `local-${crypto.randomUUID()}`,
        storeName: selectedStore.name,
        foodLabel: selectedMenu.label,
        reason: review,
        nickname: "나의 가상 후기",
        createdAt: new Date().toISOString(),
        reactionCount: 0,
        reactedByMe: false,
        reportedByMe: false,
      };
      setReviews((current) => [localReview, ...current]);
      if (currentOrderId) markFakeDeliveryOrderReviewed(currentOrderId);
      setPhase("feed");
      setReviewState("error");
    }
  }

  async function toggleReaction(reviewId: string) {
    const target = reviews.find((item) => item.id === reviewId);
    if (!target || target.reactedByMe) return;

    if (reviewId.startsWith("seed-") || reviewId.startsWith("local-")) {
      setReviews((current) =>
        current.map((item) =>
          item.id === reviewId
            ? {
                ...item,
                reactionCount: item.reactionCount + 1,
                reactedByMe: true,
              }
            : item,
        ),
      );
      const savedReactionIds = readSavedFakeReactionIds();
      savedReactionIds.add(reviewId);
      window.localStorage.setItem(
        "ummchit-fake-reactions",
        JSON.stringify([...savedReactionIds]),
      );
      return;
    }

    try {
      await fetch("/api/v1/auth/anonymous", { method: "POST" });
      const response = await fetch(
        `/api/v1/fake-delivery-reviews/${reviewId}/reaction`,
        { method: "POST" },
      );
      if (!response.ok) return;
      const payload = (await response.json()) as { reactionCount: number };
      setReviews((current) =>
        current.map((item) =>
          item.id === reviewId
            ? {
                ...item,
                reactionCount: payload.reactionCount,
                reactedByMe: true,
              }
            : item,
        ),
      );
    } catch {
      // 공개 피드는 네트워크가 복구되면 다시 반응할 수 있어요.
    }
  }

  async function reportReview(reviewId: string) {
    const target = reviews.find((item) => item.id === reviewId);
    if (!target || target.reportedByMe) return;
    const reason = window.prompt(
      "신고 이유를 입력해주세요: 개인정보 / 괴롭힘 / 혐오 / 스팸 / 기타",
      "기타",
    );
    if (!reason) return;
    const reasonMap: Record<string, string> = {
      개인정보: "personal_info",
      괴롭힘: "harassment",
      혐오: "hate",
      스팸: "spam",
      기타: "other",
    };
    const reportReason = reasonMap[reason.trim()] ?? "other";

    if (reviewId.startsWith("seed-") || reviewId.startsWith("local-")) {
      setReviews((current) =>
        current.map((item) =>
          item.id === reviewId ? { ...item, reportedByMe: true } : item,
        ),
      );
      return;
    }

    try {
      await fetch("/api/v1/auth/anonymous", { method: "POST" });
      const response = await fetch(
        `/api/v1/fake-delivery-reviews/${reviewId}/report`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: reportReason }),
        },
      );
      if (!response.ok) return;
      const payload = (await response.json()) as { hidden?: boolean };
      setReviews((current) =>
        payload.hidden
          ? current.filter((item) => item.id !== reviewId)
          : current.map((item) =>
              item.id === reviewId ? { ...item, reportedByMe: true } : item,
            ),
      );
    } catch {
      // 네트워크가 복구되면 다시 신고할 수 있어요.
    }
  }

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[#f4f5ef] pb-[max(110px,calc(env(safe-area-inset-bottom)+92px))] text-[#17201d]">
      <div className="sticky top-0 z-20 border-b border-black/8 bg-[#f4f5ef]/92 px-5 pb-3 pt-[max(12px,env(safe-area-inset-top))] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {phase !== "location" && phase !== "stores" && phase !== "done" && (
              <button
                type="button"
                onClick={() =>
                  setPhase(
                    phase === "menu"
                      ? "stores"
                      : phase === "checkout"
                        ? "menu"
                        : phase === "review"
                          ? "checkout"
                          : "stores",
                  )
                }
                className="mr-1 flex size-9 items-center justify-center rounded-full bg-black/5"
                aria-label="가짜 배달앱 이전 화면"
              >
                ←
              </button>
            )}
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#1fc779] text-lg">
              ㅍ
            </span>
            <div>
              <p className="text-sm font-black">페이크잇츠</p>
              <p className="text-[9px] font-bold tracking-[0.12em] text-black/35">
                FAKE DELIVERY
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#17201d] px-3 py-1.5 text-[10px] font-bold text-white">
              실제 주문 아님
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="페이크잇츠 닫기"
              className="flex size-9 items-center justify-center rounded-full bg-black/5"
            >
              <X size={17} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-6">
        {phase === "orders" && (
          <div>
            <p className="text-[10px] font-black tracking-[0.15em] text-[#15995d]">
              MY FAKE ORDERS
            </p>
            <h1 className="mt-2 text-[30px] font-black tracking-[-0.05em]">
              가상 주문 내역
            </h1>
            <p className="mt-2 text-sm text-black/40">
              주문 상태와 내가 남긴 리뷰를 다시 볼 수 있어요.
            </p>
            {fakeDeliveryOrders.length > 0 ? (
              <div className="mt-6 space-y-3">
                {fakeDeliveryOrders.map((order) => {
                  const stage = fakeDeliveryStage(order, clock);
                  const elapsed =
                    clock === null
                      ? 0
                      : (clock - new Date(order.createdAt).getTime()) / 60000;
                  const remaining = Math.max(
                    0,
                    Math.ceil(order.etaMinutes - elapsed),
                  );
                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => {
                        setCurrentOrderId(order.id);
                        setStoreId(order.storeId);
                        setMenuId(order.foodId);
                        setPhase("done");
                      }}
                      className="w-full rounded-[24px] border border-black/8 bg-white p-5 text-left"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span>
                          <span className="block text-xs font-bold text-[#15995d]">
                            {fakeDeliveryStageLabel(stage)}
                          </span>
                          <span className="mt-2 block text-lg font-black">
                            {order.storeName}
                          </span>
                          <span className="mt-1 block text-sm text-black/40">
                            {order.foodLabel} · {order.price.toLocaleString("ko-KR")}원
                          </span>
                        </span>
                        <span className="rounded-full bg-[#dff7ea] px-3 py-1.5 text-[10px] font-black text-[#127c4d]">
                          {stage === "arrived" ? "도착" : `${remaining}분`}
                        </span>
                      </span>
                      <span className="mt-4 block border-t border-black/8 pt-3 text-xs font-bold text-black/35">
                        {order.reviewWritten ? "✓ 억까 리뷰 작성 완료" : "리뷰 작성 가능"}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-7 rounded-[26px] border border-black/8 bg-white p-8 text-center">
                <p className="text-3xl">🛵</p>
                <p className="mt-3 text-sm font-black">아직 가상 주문이 없어요</p>
                <button
                  type="button"
                  onClick={() => setPhase("stores")}
                  className="mt-5 min-h-11 rounded-full bg-[#17201d] px-5 text-xs font-black text-white"
                >
                  메뉴 둘러보기
                </button>
              </div>
            )}
          </div>
        )}

        {phase === "league" && (
          <div>
            <p className="text-[10px] font-black tracking-[0.15em] text-[#15995d]">
              WEEKLY LEAGUE
            </p>
            <h1 className="mt-2 text-[30px] font-black tracking-[-0.05em]">
              이번 주 억까 리그
            </h1>
            <p className="mt-2 text-sm leading-6 text-black/40">
              최근 7일 동안 ‘억까 인정’을 가장 많이 받은 리뷰예요.
            </p>
            <div className="mt-6 rounded-[28px] bg-[#17201d] p-5 text-white">
              {weeklyReviews.slice(0, 3).map((item, index) => (
                <div
                  key={item.id}
                  className="flex gap-3 border-b border-white/10 py-4 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1fc779] text-lg font-black text-[#092b1c]">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-black text-[#67dfa0]">
                      {index === 0
                        ? "👑 이번 주 최고의 억까"
                        : index === 1
                          ? "💸 가성비 억까상"
                          : "🍽️ 음식 해체상"}
                    </span>
                    <span className="mt-1 block text-sm font-black">
                      {item.foodLabel} · {item.nickname}
                    </span>
                    <span className="mt-1 block truncate text-xs text-white/45">
                      {item.reason}
                    </span>
                  </span>
                  <span className="text-xs font-black text-[#f0b28e]">
                    🔥 {item.reactionCount}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {weeklyReviews.slice(3, 10).map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPhase("feed")}
                  className="flex w-full items-center gap-3 rounded-[20px] border border-black/8 bg-white p-4 text-left"
                >
                  <span className="font-black text-black/30">{index + 4}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-bold">
                    {item.foodLabel} · {item.reason}
                  </span>
                  <span className="text-xs font-black text-[#b8643d]">
                    🔥 {item.reactionCount}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === "feed" && (
          <div>
            <div className="rounded-[30px] bg-[#17201d] p-6 text-white">
              <p className="text-[10px] font-black tracking-[0.16em] text-[#67dfa0]">
                REVIEW COMMUNITY
              </p>
              <h1 className="mt-2 text-[32px] leading-[1.15] font-black tracking-[-0.055em]">
                페이크잇츠
                <br />억까 리뷰 광장
              </h1>
              <p className="mt-3 text-sm leading-6 text-white/45">
                가상 주문을 마친 유저들이 남긴 음식 억까를 모아봐요.
              </p>
              <button
                type="button"
                onClick={() => setPhase("stores")}
                className="mt-6 min-h-13 w-full rounded-full bg-[#1fc779] px-5 text-sm font-black text-[#092b1c]"
              >
                배달앱 메인으로 돌아가기
              </button>
            </div>

            <div className="mb-3 mt-7 flex items-center justify-between">
              <h2 className="text-xl font-black">최근 공개 후기</h2>
              <span className="text-xs font-bold text-black/35">
                {reviews.length}개
              </span>
            </div>
            <div className="space-y-3">
              {reviews.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[24px] border border-black/8 bg-white p-5 shadow-[0_8px_24px_rgba(23,32,29,.05)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-black text-[#15995d]">
                      {item.nickname}
                    </p>
                    <p className="text-[10px] text-black/30">
                      {new Intl.DateTimeFormat("ko-KR", {
                        month: "numeric",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      }).format(new Date(item.createdAt))}
                    </p>
                  </div>
                  <p className="mt-3 text-sm font-black">
                    {item.storeName} · {item.foodLabel}
                  </p>
                  <p className="mt-2 text-[15px] leading-6 text-black/65">
                    {item.reason}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={item.reportedByMe}
                      onClick={() => reportReview(item.id)}
                      className="min-h-9 px-1 text-[10px] font-bold text-black/30 disabled:text-black/20"
                    >
                      {item.reportedByMe ? "신고됨" : "신고"}
                    </button>
                    <button
                      type="button"
                      disabled={item.reactedByMe}
                      onClick={() => toggleReaction(item.id)}
                      className={cn(
                        "min-h-9 rounded-full border px-3 text-xs font-black",
                        item.reactedByMe
                          ? "border-[#15995d]/20 bg-[#dff7ea] text-[#127c4d]"
                          : "border-black/8 bg-black/[.03] text-black/55",
                      )}
                    >
                      {item.reactedByMe ? "✓ 인정했어요" : "🔥 억까 인정"} {item.reactionCount}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {phase === "location" && (
          <div className="flex min-h-[560px] flex-col">
            <div className="flex flex-1 flex-col justify-center">
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -10, 0], rotate: [-3, 3, -3] }
                }
                transition={{ duration: 4, repeat: Infinity }}
                className="flex size-24 items-center justify-center rounded-[38%_62%_44%_56%] bg-[#d9f8e8] text-[#15995d]"
              >
                <MapPin size={42} />
              </motion.div>
              <p className="mt-8 text-xs font-bold tracking-[0.15em] text-[#15995d]">
                LOCATION-BASED FICTION
              </p>
              <h1 className="mt-3 text-[36px] leading-[1.15] font-black tracking-[-0.055em]">
                내 주변의 가짜 가게를
                <br />
                찾아볼까요?
              </h1>
              <p className="mt-4 text-sm leading-6 text-black/45">
                실제 결제 없는 가상 주문을 끝까지 따라가 봐요. <br />
                현재 위치는 가게 거리와 순서를 만드는 데만 사용하며 저장하거나
                서버로 보내지 않아요.
              </p>
            </div>
            <button
              type="button"
              onClick={findNearbyStores}
              disabled={locationStatus === "loading"}
              className="min-h-14 w-full rounded-full bg-[#1fc779] px-5 text-sm font-black text-[#092b1c] disabled:opacity-50"
            >
              {locationStatus === "loading"
                ? "가짜 가게 찾는 중..."
                : "내 위치로 가짜 가게 찾기"}
            </button>
            <button
              type="button"
              onClick={() => {
                setLocationStatus("denied");
                setPhase("stores");
              }}
              className="mt-2 min-h-11 text-sm font-bold text-black/40"
            >
              위치 없이 둘러보기
            </button>
          </div>
        )}

        {phase === "stores" && (
          <div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={findNearbyStores}
                disabled={locationStatus === "loading"}
                className="flex min-w-0 items-center gap-2 text-left"
              >
                <MapPin size={19} className="shrink-0 text-[#15995d]" />
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold text-black/35">
                    배달 받을 가상 주소
                  </span>
                  <span className="block truncate text-sm font-black">
                    {locationStatus === "loading"
                      ? "현재 위치 확인 중..."
                      : locationStatus === "allowed"
                        ? "현재 위치 근처"
                        : "가상동 100-1"}⌄
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPhase("feed")}
                className="min-h-10 shrink-0 rounded-full bg-[#17201d] px-3 text-[11px] font-black text-white"
              >
                🔥 억까 리뷰
              </button>
            </div>

            <label className="mt-5 flex min-h-13 items-center gap-3 rounded-[18px] bg-black/[.055] px-4">
              <Search size={19} className="text-black/35" />
              <input
                value={storeSearch}
                onChange={(event) => setStoreSearch(event.target.value)}
                placeholder="가게나 메뉴를 검색해보세요"
                className="min-w-0 flex-1 bg-transparent text-sm font-bold outline-none placeholder:text-black/25"
              />
            </label>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPhase("orders")}
                className="min-h-12 rounded-2xl border border-black/8 bg-white text-xs font-black"
              >
                🛵 주문 내역
              </button>
              <button
                type="button"
                onClick={() => setPhase("league")}
                className="min-h-12 rounded-2xl border border-black/8 bg-white text-xs font-black"
              >
                🏆 주간 리그
              </button>
              <button
                type="button"
                onClick={() => setPhase("feed")}
                className="min-h-12 rounded-2xl border border-black/8 bg-white text-xs font-black"
              >
                🔥 억까 광장
              </button>
            </div>

            <div className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FOOD_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "min-h-10 shrink-0 rounded-full px-4 text-xs font-black",
                    selectedCategory === category.id
                      ? "bg-[#17201d] text-white"
                      : "border border-black/8 bg-white text-black/45",
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between">
              <h1 className="text-[24px] font-black tracking-[-0.045em]">
                오늘 뭐 먹지?
              </h1>
              <span className="text-[10px] font-bold text-black/30">
                추천 메뉴
              </span>
            </div>
            <div className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {recommendedFoods.map((food) => (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => chooseRecommendedFood(food)}
                  className="w-28 shrink-0 text-left"
                >
                  <span className="relative block aspect-square overflow-hidden rounded-[22px] bg-black/5">
                    <Image
                      src={food.image}
                      alt={food.label}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-base shadow-sm">
                      {food.emoji}
                    </span>
                  </span>
                  <span className="mt-2 block truncate text-sm font-black">
                    {food.label}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-black/35">
                    {(FOOD_EXAMPLE_PRICES[food.id] ?? DEFAULT_EXAMPLE_PRICE).toLocaleString("ko-KR")}원~
                  </span>
                </button>
              ))}
            </div>

            <div className="mb-3 mt-7 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold text-[#15995d]">
                  {locationStatus === "allowed" ? "내 주변" : "가상 동네"}
                </p>
                <h2 className="mt-1 text-xl font-black">배달 가능한 가게</h2>
              </div>
              <span className="text-xs font-bold text-black/30">
                {visibleStores.length}곳
              </span>
            </div>
            <div className="-mx-5 mb-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[
                ["recommended", "추천순"],
                ["rating", "평점순"],
                ["distance", "가까운순"],
                ["fast", "배달 빠른순"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    setStoreSort(
                      id as "recommended" | "rating" | "distance" | "fast",
                    )
                  }
                  className={cn(
                    "min-h-9 shrink-0 rounded-full px-3 text-[11px] font-black",
                    storeSort === id
                      ? "bg-[#dff7ea] text-[#127c4d]"
                      : "border border-black/8 bg-white text-black/40",
                  )}
                >
                  {label}
                </button>
              ))}
              {[
                [10000, "최소주문 1만원↓"],
                [15000, "최소주문 1.5만원↓"],
              ].map(([amount, label]) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() =>
                    setMaxMinimumOrder(
                      maxMinimumOrder === amount ? null : Number(amount),
                    )
                  }
                  className={cn(
                    "min-h-9 shrink-0 rounded-full px-3 text-[11px] font-black",
                    maxMinimumOrder === amount
                      ? "bg-[#dff7ea] text-[#127c4d]"
                      : "border border-black/8 bg-white text-black/40",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {visibleStores.map((store, index) => {
                const coverFood =
                  FOODS.find((food) => food.id === store.foodIds[0]) ?? FOODS[0];
                const distance = (
                  0.3 +
                  ((locationSeed + index * 7) % 18) / 10
                ).toFixed(1);
                const minimumOrder = Math.min(
                  ...store.foodIds.map(
                    (id) =>
                      FOOD_EXAMPLE_PRICES[id] ?? DEFAULT_EXAMPLE_PRICE,
                  ),
                );

                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => chooseStore(store)}
                    className="flex w-full items-center gap-4 rounded-[24px] border border-black/8 bg-white p-3 text-left shadow-[0_8px_24px_rgba(23,32,29,.06)]"
                  >
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-[18px] bg-black/5">
                      <Image
                        src={coverFood.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base font-black">
                        {store.name}
                      </span>
                      <span className="mt-1 block text-xs text-black/40">
                        ★ {store.rating} · {store.category}
                      </span>
                      <span className="mt-2 block text-xs font-bold text-[#15995d]">
                        {distance}km · 가상 배달 {18 + ((index * 5) % 13)}분
                      </span>
                      <span className="mt-1 block text-[10px] text-black/30">
                        최소주문 {minimumOrder.toLocaleString("ko-KR")}원
                      </span>
                    </span>
                  </button>
                );
              })}
              {visibleStores.length === 0 && (
                <div className="rounded-[24px] border border-black/8 bg-white p-8 text-center text-sm font-bold text-black/35">
                  검색 결과가 없어요
                </div>
              )}
            </div>
          </div>
        )}

        {phase === "menu" && (
          <div>
            <p className="text-xs font-bold text-[#15995d]">가상 매장</p>
            <h1 className="mt-1 text-[30px] font-black tracking-[-0.05em]">
              {selectedStore.name}
            </h1>
            <p className="mt-2 text-sm text-black/40">
              ★ {selectedStore.rating} · {selectedStore.category}
            </p>
            <div className="mt-6 space-y-3">
              {menus.map((menu) => {
                const menuPrice =
                  FOOD_EXAMPLE_PRICES[menu.id] ?? DEFAULT_EXAMPLE_PRICE;
                return (
                  <button
                    key={menu.id}
                    type="button"
                    onClick={() => {
                      setMenuId(menu.id);
                      setPhase("checkout");
                    }}
                    className="flex w-full items-center gap-4 border-b border-black/8 py-4 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-black">{menu.label}</span>
                      <span className="mt-1 block text-sm text-black/40">
                        가장 많이 찾는 가상 메뉴
                      </span>
                      <span className="mt-3 block font-black tabular-nums">
                        {menuPrice.toLocaleString("ko-KR")}원
                      </span>
                    </span>
                    <span className="relative size-24 shrink-0 overflow-hidden rounded-[20px] bg-black/5">
                      <Image
                        src={menu.image}
                        alt={menu.label}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {phase === "checkout" && (
          <div className="flex min-h-[560px] flex-col">
            <div className="flex flex-1 flex-col justify-center">
              <ShoppingBag size={38} className="text-[#15995d]" />
              <p className="mt-6 text-xs font-bold tracking-[0.14em] text-[#15995d]">
                FAKE CHECKOUT
              </p>
              <h1 className="mt-2 text-[34px] font-black tracking-[-0.055em]">
                주문 직전이에요
              </h1>
              <div className="mt-7 rounded-[26px] border border-black/8 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-black/35">{selectedStore.name}</p>
                    <p className="mt-1 text-lg font-black">{selectedMenu.label}</p>
                  </div>
                  <p className="text-xl font-black tabular-nums">
                    {selectedPrice.toLocaleString("ko-KR")}원
                  </p>
                </div>
                <div className="mt-5 border-t border-dashed border-black/10 pt-4 text-xs leading-5 text-black/40">
                  가상 주소 · 현재 위치 근처
                  <br />
                  결제수단 · 실제 결제되지 않음
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={placeFakeOrder}
              className="min-h-14 w-full rounded-full bg-[#1fc779] px-5 text-sm font-black text-[#092b1c]"
            >
              {selectedPrice.toLocaleString("ko-KR")}원 가짜 주문하기
            </button>
          </div>
        )}

        {phase === "review" && (
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#15995d]">
              PUBLIC COMMUNITY REVIEW
            </p>
            <h1 className="mt-2 text-[32px] leading-[1.18] font-black tracking-[-0.05em]">
              이 음식의 억까 포인트를
              <br />
              마음껏 써주세요
            </h1>
            <p className="mt-3 text-sm leading-6 text-black/40">
              억까 리뷰만 달아주세요. 실제 가게나 사람을 공격하는 곳이 아니라
              가상 음식에 대한 과장된 불평을 노는 커뮤니티예요.
            </p>
            <div className="mt-7 space-y-2.5">
              {reviewPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setReview(preset)}
                  className={cn(
                    "w-full rounded-[20px] border p-4 text-left text-sm font-bold leading-6",
                    review === preset
                      ? "border-[#15995d] bg-[#dff7ea]"
                      : "border-black/8 bg-white",
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>
            <textarea
              value={review}
              onChange={(event) => setReview(event.target.value.slice(0, 180))}
              placeholder="예: 이 돈이면 집에서 계란프라이 열 장 먹는 게 낫겠어요"
              aria-label="공개 억까 리뷰"
              className="mt-4 min-h-28 w-full resize-none rounded-[22px] border border-black/10 bg-white p-4 text-sm font-medium outline-none placeholder:text-black/25 focus:border-[#15995d]"
            />
            <p className="mt-2 text-right text-[10px] font-bold text-black/25">
              {review.length}/180
            </p>
            {reviewState === "blocked" && (
              <p className="mt-2 rounded-2xl bg-[#fff0e8] px-4 py-3 text-xs font-bold leading-5 text-[#a95736]">
                개인정보, 링크 또는 공격적인 표현이 포함되어 게시할 수 없어요.
              </p>
            )}
            <button
              type="button"
              disabled={!review.trim() || reviewState === "sending"}
              onClick={publishReview}
              className="mt-5 min-h-14 w-full rounded-full bg-[#17201d] px-5 text-sm font-black text-white disabled:opacity-35"
            >
              {reviewState === "sending" ? "공개 중..." : "커뮤니티에 공개하기"}
            </button>
          </div>
        )}

        {phase === "done" && (
          <div className="flex min-h-[650px] flex-col">
            <div>
              <p className="text-xs font-black tracking-[0.12em] text-[#15995d]">
                {fakeDeliveryStageLabel(currentStage)}
              </p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <h1 className="text-[34px] leading-none font-black tracking-[-0.055em]">
                  {currentStage === "arrived"
                    ? "가상 배달 도착"
                    : `약 ${currentRemainingMinutes}분 뒤 도착`}
                </h1>
                <span className="shrink-0 rounded-full bg-[#dff7ea] px-3 py-1.5 text-[10px] font-black text-[#127c4d]">
                  {currentStage === "arrived" ? "도착 완료" : "가상 배달 중"}
                </span>
              </div>
              <p className="mt-3 text-sm text-black/40">
                {currentStage === "placed"
                  ? "가게에서 주문을 확인하고 있어요"
                  : currentStage === "cooking"
                    ? "따뜻하게 조리하고 있어요"
                    : currentStage === "arrived"
                      ? "문 앞에 가상 음식을 두었어요"
                      : "라이더 위치가 실시간으로 움직이고 있어요"}
              </p>

              <div className="relative mt-6 h-[270px] overflow-hidden rounded-[28px] border border-black/8 bg-[#e4e8df]">
                <span className="absolute -left-8 top-8 h-10 w-[125%] rotate-[16deg] bg-white/80 shadow-[0_0_0_1px_rgba(0,0,0,.04)]" />
                <span className="absolute -left-10 bottom-11 h-12 w-[125%] -rotate-[12deg] bg-white/75 shadow-[0_0_0_1px_rgba(0,0,0,.04)]" />
                <span className="absolute left-[32%] -top-10 h-[140%] w-9 rotate-[7deg] bg-white/65" />
                <span className="absolute left-5 top-5 h-12 w-16 rounded-lg bg-[#cbd4c6]" />
                <span className="absolute right-8 top-8 h-16 w-20 rounded-xl bg-[#d2d8cb]" />
                <span className="absolute bottom-5 left-16 h-14 w-24 rounded-xl bg-[#cad2c5]" />
                <span className="absolute bottom-7 right-5 h-12 w-16 rounded-lg bg-[#d5dacd]" />
                <svg
                  viewBox="0 0 360 270"
                  className="absolute inset-0 size-full"
                  aria-hidden="true"
                >
                  <path
                    d="M65 208 C98 165 118 194 151 145 S220 108 292 63"
                    fill="none"
                    stroke="#1fc779"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="11 9"
                  />
                </svg>
                <div className="absolute bottom-[33px] left-[43px] flex flex-col items-center">
                  <span className="flex size-11 items-center justify-center rounded-full border-4 border-white bg-[#17201d] text-lg text-white shadow-lg">
                    ⌂
                  </span>
                  <span className="mt-1 rounded-full bg-white px-2 py-1 text-[9px] font-black shadow-sm">
                    도착지
                  </span>
                </div>
                <motion.div
                  animate={
                    reduceMotion
                      ? undefined
                      : { x: [0, 8, 0], y: [0, -5, 0] }
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute right-[48px] top-[35px] flex flex-col items-center"
                >
                  <span className="flex size-12 items-center justify-center rounded-full border-4 border-white bg-[#1fc779] text-xl shadow-lg">
                    {currentStage === "arrived" ? "✓" : "🛵"}
                  </span>
                  <span className="mt-1 rounded-full bg-[#17201d] px-2 py-1 text-[9px] font-black text-white shadow-sm">
                    라이더
                  </span>
                </motion.div>
              </div>

              <div className="mt-4 rounded-[22px] border border-black/8 bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black">{selectedStore.name}</p>
                    <p className="mt-1 truncate text-xs text-black/35">
                      {selectedMenu.label} · 가상 주문번호 F-{String(deliveryMinutes).padStart(2, "0")}27
                    </p>
                  </div>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#dff7ea]">
                    <ShoppingBag size={18} className="text-[#15995d]" />
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPhase("review")}
              className="mt-6 min-h-14 w-full rounded-full bg-[#17201d] px-5 text-sm font-black text-white"
            >
              기다리면서 억까 리뷰 쓰기
            </button>
            <button
              type="button"
              onClick={() => setPhase("stores")}
              className="mt-2 min-h-11 text-sm font-bold text-black/40"
            >
              배달앱 메인으로
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function EnergyCheckStep({
  foodLabel,
  nutrition,
  reduceMotion,
  onContinue,
}: {
  foodLabel: string;
  nutrition: FoodNutrition;
  reduceMotion: boolean;
  onContinue: () => void;
}) {
  const midpoint = Math.round(
    (nutrition.calories[0] + nutrition.calories[1]) / 2,
  );
  const femaleWalk = estimateActivityMinutes(
    nutrition.calories,
    60,
    "walk",
  );
  const calorieChoices = [
    midpoint + 200,
    midpoint,
    Math.max(100, midpoint - 200),
  ];
  const walkChoices: [number, number][] = [
    [Math.max(5, femaleWalk[0] - 35), Math.max(10, femaleWalk[1] - 35)],
    [femaleWalk[0] + 35, femaleWalk[1] + 35],
    femaleWalk,
  ];
  const [calorieAnswer, setCalorieAnswer] = useState<number | null>(null);
  const [walkAnswer, setWalkAnswer] = useState<number | null>(null);
  const calorieCorrect = calorieAnswer === midpoint;
  const walkCorrect =
    walkAnswer !== null && walkChoices[walkAnswer] === femaleWalk;
  const allCorrect = calorieCorrect && walkCorrect;

  return (
    <div className="immersive-scroll relative overflow-x-hidden bg-[radial-gradient(circle_at_90%_10%,#6599e8_0%,transparent_32%),linear-gradient(155deg,#102c58_0%,#214d85_48%,#dceaff_140%)] px-5 pb-[max(28px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-white">
      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { y: [0, 24, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 top-44 size-72 rounded-full border-[46px] border-white/5"
      />
      <p className="text-xs font-bold tracking-[0.18em] text-[#bcd5fa]">
        ENERGY TRANSLATION
      </p>
      <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
        잠깐 미룬 선택을
        <br />
        숫자로 살펴볼게요
      </h1>
      <p className="mt-3 text-[15px] leading-6 text-white/65">
        아래 수치는 음식의 에너지 크기를 이해하기 위한 참고예요.
      </p>

      <MissionEnergyCard foodLabel={foodLabel} nutrition={nutrition} />

      <section className="relative mt-5 rounded-[28px] border border-white/25 bg-white/95 p-5 text-[#26354b] shadow-[0_24px_70px_rgba(2,18,46,.25)] backdrop-blur-xl">
        <p className="text-xs font-extrabold text-[var(--primary)]">
          읽었는지 짧게 확인해요
        </p>
        <h2 className="mt-1.5 text-lg font-extrabold">
          방금 본 숫자를 기억하나요?
        </h2>

        <QuizQuestion
          number={1}
          question={`${foodLabel}은 약 몇 kcal일까요?`}
          choices={calorieChoices.map(
            (calories) => `${calories.toLocaleString("ko-KR")} kcal`,
          )}
          selectedIndex={
            calorieAnswer === null
              ? null
              : calorieChoices.indexOf(calorieAnswer)
          }
          correctIndex={calorieChoices.indexOf(midpoint)}
          onSelect={(index) => setCalorieAnswer(calorieChoices[index])}
        />

        <QuizQuestion
          number={2}
          question="성인 여성(60kg)이 빠르게 걷는다면 몇 분 정도일까요?"
          choices={walkChoices.map(
            ([from, to]) => `${from}~${to}분`,
          )}
          selectedIndex={walkAnswer}
          correctIndex={walkChoices.indexOf(femaleWalk)}
          onSelect={setWalkAnswer}
        />

        <Button
          className="mt-6"
          disabled={!allCorrect}
          onClick={onContinue}
        >
          {allCorrect ? "확인했어요, 다음으로" : "두 문제를 맞히면 다음으로"}
          <ArrowRight size={18} />
        </Button>
      </section>
    </div>
  );
}

function QuizQuestion({
  number,
  question,
  choices,
  selectedIndex,
  correctIndex,
  onSelect,
}: {
  number: number;
  question: string;
  choices: string[];
  selectedIndex: number | null;
  correctIndex: number;
  onSelect: (index: number) => void;
}) {
  const isCorrect = selectedIndex === correctIndex;

  return (
    <fieldset className="mt-5">
      <legend className="text-sm leading-6 font-bold">
        <span className="mr-2 text-[var(--primary)]">Q{number}.</span>
        {question}
      </legend>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {choices.map((choice, index) => {
          const selected = selectedIndex === index;

          return (
            <button
              key={choice}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(index)}
              className={cn(
                "min-h-12 rounded-2xl border px-2 py-2.5 text-xs font-bold transition",
                selected && index === correctIndex
                  ? "border-[#82b194] bg-[#eef8f1] text-[#3f7051]"
                  : selected
                    ? "border-[#e49b91] bg-[#fff1ef] text-[#a94d43]"
                    : "border-[var(--border)] bg-[#faf7f3] text-[var(--muted)]",
              )}
            >
              {choice}
            </button>
          );
        })}
      </div>
      {selectedIndex !== null && (
        <p
          role="status"
          className={cn(
            "mt-2 text-xs font-semibold",
            isCorrect ? "text-[#4f7d5f]" : "text-[#b2564c]",
          )}
        >
          {isCorrect
            ? "맞아요!"
            : "안내 카드의 숫자를 한 번 더 확인해보세요."}
        </p>
      )}
    </fieldset>
  );
}

function MissionEnergyCard({
  foodLabel,
  nutrition,
}: {
  foodLabel: string;
  nutrition: FoodNutrition;
}) {
  const midpoint = Math.round(
    (nutrition.calories[0] + nutrition.calories[1]) / 2,
  );
  const references = [
    { label: "성인 여성 예시", weight: 60 },
    { label: "성인 남성 예시", weight: 70 },
  ];

  return (
    <section className="paper-noise mt-4 rounded-[26px_26px_10px_26px] border border-[#cbd9ed] bg-[#edf4ff] p-4 text-[#26354b] shadow-[0_4px_0_#d7e2f1]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-[#4b70a0]">
            이 주문을 잠깐 미루면
          </p>
          <p className="mt-1 text-sm font-extrabold text-[#26354b]">
            {foodLabel} 약 {midpoint.toLocaleString("ko-KR")} kcal
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#4b70a0]">
          1인분 추정
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        {references.map((reference) => {
          const walk = estimateActivityMinutes(
            nutrition.calories,
            reference.weight,
            "walk",
          );
          const jog = estimateActivityMinutes(
            nutrition.calories,
            reference.weight,
            "jog",
          );

          return (
            <div
              key={reference.label}
              className="rounded-xl bg-white/85 px-3 py-2.5 text-xs"
            >
              <p className="font-bold text-[#26354b]">
                {reference.label} · {reference.weight}kg
              </p>
              <p className="mt-1 leading-5 text-[var(--muted)]">
                빠르게 걷기 {walk[0]}~{walk[1]}분 · 조깅 {jog[0]}~
                {jog[1]}분 정도의 에너지
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-2.5 text-[10px] leading-4 text-[#788493]">
        음식과 운동을 반드시 교환해야 한다는 뜻이 아닌 에너지 크기
        참고치예요. 조리법과 활동 강도에 따라 달라질 수 있어요.
      </p>
    </section>
  );
}

function ChallengeStep({
  secondsLeft,
  reduceMotion,
  onOkay,
  onSkip,
}: {
  secondsLeft: number;
  reduceMotion: boolean;
  onOkay: () => void;
  onSkip: () => void;
}) {
  const progress = (300 - secondsLeft) / 300;

  return (
    <div className="immersive-scene relative flex flex-col overflow-hidden bg-[linear-gradient(160deg,#d9f0ec_0%,#a9d8d2_48%,#5d9794_130%)] px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-[#173e40]">
      <motion.span
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { scale: [0.8, 1.15, 0.8], opacity: [0.2, 0.45, 0.2] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 top-20 size-80 rounded-full bg-white/40 blur-2xl"
      />
      <div className="relative flex flex-1 flex-col">
        <p className="text-xs font-bold tracking-[0.18em] text-[#477b79]">
          RANDOM SCENE · FIVE MINUTES
        </p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
          지금 결정하지 않고
          <br />
          5분만 두어볼게요
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-[#47706f]">
          참는 시험이 아니라, 충동과 행동 사이에 시간을 만드는 중이에요.
        </p>

        <div className="relative flex flex-1 items-center justify-center py-8">
          <div className="relative flex size-64 items-center justify-center rounded-full border border-white/50 bg-white/30 shadow-[0_30px_90px_rgba(28,91,88,.18)] backdrop-blur-xl">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 192 192">
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="rgba(255,255,255,.45)"
                strokeWidth="4"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                fill="none"
                stroke="#245e5c"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - progress}
              />
            </svg>
            <div className="relative">
              <p className="text-6xl font-extrabold tracking-[-0.06em] tabular-nums text-[#173e40]">
                {formatCountdown(secondsLeft)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" onClick={onOkay} className="min-h-13 rounded-full bg-[#173e40] px-4 text-sm font-extrabold text-white">
          이제 괜찮아요
        </button>
        <button type="button" onClick={onSkip} className="min-h-13 rounded-full border border-[#477b79]/30 bg-white/35 px-4 text-sm font-bold backdrop-blur-xl">
          건너뛰기
        </button>
      </div>
    </div>
  );
}

function ActionStep({
  mission,
  reduceMotion,
  onContinue,
  onOkay,
}: {
  mission: (typeof INTERRUPTION_MISSIONS)[number];
  reduceMotion: boolean;
  onContinue: () => void;
  onOkay: () => void;
}) {
  return (
    <div
      className={cn(
        "immersive-scene relative flex flex-col overflow-hidden px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(108px,calc(env(safe-area-inset-top)+88px))] text-[#332c2a]",
        mission.color,
      )}
    >
      <motion.div
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { rotate: [0, 16, 0], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-20 top-32 size-64 rounded-[40%_60%_45%_55%] bg-white/35 blur-xl"
      />
      <div className="relative flex flex-1 flex-col">
        <p className="text-xs font-bold tracking-[0.18em] text-black/45">
          RANDOM SCENE · INTERRUPT
        </p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.05em]">
          지금의 나한테
          <br />
          작은 친절 하나
        </h1>

        <div className="flex flex-1 flex-col justify-center py-8">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -12, 0], rotate: [-5, 4, -5] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex size-32 items-center justify-center rounded-[42%_58%_46%_54%] bg-white/80 text-6xl shadow-[0_24px_70px_rgba(60,55,45,.12)]"
          >
            {mission.emoji}
          </motion.div>
          <h2 className="mt-8 text-[32px] font-extrabold tracking-[-0.045em]">
            {mission.title}
          </h2>
          <p className="mt-3 max-w-sm text-[16px] leading-7 text-black/55">
            {mission.body}
          </p>
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={onContinue}
          className="min-h-14 w-full rounded-full bg-[#332c2a] px-5 text-sm font-extrabold text-white shadow-[0_8px_30px_rgba(51,44,42,.16)]"
        >
          {mission.completionLabel} · 다음으로
        </button>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOkay}
            className="min-h-12 rounded-full bg-white/75 px-3 text-sm font-bold"
          >
            이제 괜찮아요
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 rounded-full border border-black/10 bg-white/25 px-3 text-sm font-bold"
          >
            건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
}


function OrderAmountStep({
  foodId,
  foodLabel,
  onSubmit,
}: {
  foodId: FoodId | null;
  foodLabel: string;
  onSubmit: (amount: number) => void;
}) {
  const examplePrice =
    (foodId ? FOOD_EXAMPLE_PRICES[foodId] : undefined) ??
    DEFAULT_EXAMPLE_PRICE;
  const [amount, setAmount] = useState(String(examplePrice));
  const numericAmount = Number(amount);

  return (
    <div className="flex min-h-[calc(100dvh-100px)] flex-col px-5 pb-8">
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">
          ORDER AMOUNT
        </p>
        <h1 className="friendly-title mt-3 text-[34px] leading-[1.2] font-extrabold tracking-[-0.055em]">
          {foodLabel},
          <br />
          얼마에 주문할까요?
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-[var(--muted)]">
          실제 결제할 금액을 입력하면 이번 달 주문 금액에 추가돼요.
        </p>

        <div className="mt-8 rounded-[30px] border border-white/10 bg-white/5 p-5">
          <label className="flex min-h-20 items-center rounded-2xl border border-white/10 bg-black/20 px-5 focus-within:border-[#f0b28e]">
            <input
              autoFocus
              inputMode="numeric"
              value={amount}
              onChange={(event) =>
                setAmount(event.target.value.replace(/\D/g, "").slice(0, 8))
              }
              aria-label="실제 주문 금액"
              className="min-w-0 flex-1 bg-transparent text-[36px] font-black tracking-[-0.05em] text-[#f0b28e] outline-none"
            />
            <span className="ml-2 text-lg font-bold text-white/40">원</span>
          </label>
          <p className="mt-3 text-center text-xs text-white/35">
            앱 예시 금액은 {examplePrice.toLocaleString("ko-KR")}원이에요.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[examplePrice, examplePrice + 5000, examplePrice + 10000].map(
              (price) => (
                <button
                  key={price}
                  type="button"
                  onClick={() => setAmount(String(price))}
                  className={cn(
                    "min-h-10 rounded-full border text-xs font-bold",
                    numericAmount === price
                      ? "border-[#f0b28e] bg-[#f0b28e] text-[#2b211c]"
                      : "border-white/10 bg-white/5 text-white/50",
                  )}
                >
                  {price.toLocaleString("ko-KR")}
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={numericAmount < 100 || numericAmount > 10000000}
        onClick={() => onSubmit(numericAmount)}
        className="min-h-14 w-full rounded-full bg-[#f0b28e] px-5 text-sm font-extrabold text-[#2b211c] disabled:opacity-35"
      >
        {numericAmount.toLocaleString("ko-KR")}원 기록하고 마치기
      </button>
    </div>
  );
}

function OutcomeStep({ onChoose }: {
  onChoose: (outcome: Outcome) => void;
}) {
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col px-5 pb-8">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto flex size-20 rotate-[-5deg] items-center justify-center rounded-[45%_55%_42%_58%] bg-white/8 text-[#efb08d]">
          <Heart size={34} strokeWidth={1.7} />
        </div>
        <h1 className="friendly-title mt-7 text-center text-[30px] leading-[1.3] font-extrabold tracking-[-0.045em]">
          아직 먹고 싶은 마음이 있어?
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-center text-[15px] leading-6 text-[var(--muted)]">
          어떤 선택도 괜찮아요. 지금의 몸과 마음에 더 편안한 쪽을 골라주세요.
        </p>
      </div>

      <div className="space-y-2.5">
        <Button className="w-full" onClick={() => onChoose("passed")}>
          이제 괜찮아요
          <Check size={18} />
        </Button>
        <Button
          className="w-full"
          variant="secondary"
          onClick={() => onChoose("unsure")}
        >
          아직 생각나요 · 다음 미션
          <ArrowRight size={18} />
        </Button>
        <Button
          className="w-full"
          variant="ghost"
          onClick={() => onChoose("eat")}
        >
          그래도 먹을래요
        </Button>
      </div>
    </div>
  );
}

function ResultStep({
  outcome,
  foodLabel,
  onDone,
  onRestart,
}: {
  outcome: Outcome;
  foodLabel: string;
  onDone: () => void;
  onRestart: () => void;
}) {
  const content =
    outcome === "eat"
      ? {
          icon: "🥣",
          kicker: "나를 위한 선택",
          title: "이제 편안하게\n먹어도 괜찮아요.",
          body: `${foodLabel}이 계속 생각난다면 앉아서 천천히 맛을 느끼며 먹어보세요.`,
          card: "가능하면 탄수화물과 단백질을 함께 챙기면 몸이 더 편안할 수 있어요.",
        }
      : outcome === "passed"
        ? {
            icon: "🌿",
            kicker: "작은 틈을 만들었어요",
            title: "충동이 잠깐\n지나갔어요.",
            body: "다시 올라와도 자연스러워요. 그때도 몸의 상태를 먼저 살펴보면 돼요.",
            card: "먹지 않은 것이 성공인 건 아니에요. 내 상태를 살피고 선택한 것이 중요해요.",
          }
        : {
            icon: "☁️",
            kicker: "모르는 마음도 괜찮아요",
            title: "조금 더 두고\n살펴봐도 좋아요.",
            body: "5분 뒤 다시 확인하거나 지금 먹어도 괜찮아요. 어느 쪽도 잘못된 선택이 아니에요.",
            card: "앱을 반복해서 켜기보다 몸이 배고프다면 편안한 음식을 챙겨주세요.",
          };

  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col px-5 pb-8">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto flex size-24 rotate-[-4deg] items-center justify-center rounded-[42%_58%_46%_54%] border border-white/10 bg-white/8 text-4xl">
          {content.icon}
        </div>
        <p className="mt-7 text-center text-sm font-semibold text-[var(--primary)]">
          {content.kicker}
        </p>
        <h1 className="mt-2 whitespace-pre-line text-center text-[31px] leading-[1.25] font-bold tracking-[-0.04em]">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-center text-[15px] leading-7 text-[var(--muted)]">
          {content.body}
        </p>
        <div className="mx-auto mt-7 w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-[var(--muted)]">
          {content.card}
        </div>
      </div>

      <Button className="w-full" onClick={onDone}>
        오늘로 돌아가기
      </Button>
      {outcome === "unsure" && (
        <Button className="mt-2 w-full" variant="ghost" onClick={onRestart}>
          다시 확인하기
        </Button>
      )}
    </div>
  );
}

function HistoryView({ records }: { records: SessionRecord[] }) {
  const foodCounts = new Map<string, number>();
  const hourCounts = new Map<number, number>();
  const dayCounts = new Map<number, number>();
  records.forEach((record) => {
    foodCounts.set(record.foodLabel, (foodCounts.get(record.foodLabel) ?? 0) + 1);
    const createdAt = new Date(record.createdAt);
    hourCounts.set(createdAt.getHours(), (hourCounts.get(createdAt.getHours()) ?? 0) + 1);
    dayCounts.set(createdAt.getDay(), (dayCounts.get(createdAt.getDay()) ?? 0) + 1);
  });
  const topFood = [...foodCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topHour = [...hourCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topDay = [...dayCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const dayLabels = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];

  return (
    <div className="px-5 pb-8 pt-[max(32px,env(safe-area-inset-top))]">
      <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">HISTORY</p>
          <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em]">
            나를 알아가는 중
          </h1>

      <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-5">
        <p className="text-3xl font-extrabold text-[#f0b28e]">{records.length}번</p>
        <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
          지금까지 잠깐 멈춰봤어요
        </p>
      </div>

      <section className="mt-6">
        <div className="mb-3">
          <p className="text-[10px] font-black tracking-[0.15em] text-[#cdb8aa]">
            CRAVING PATTERN
          </p>
          <h2 className="mt-1 text-xl font-extrabold">나의 충동 패턴</h2>
        </div>
        {records.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 rounded-[26px] border border-white/10 bg-[linear-gradient(135deg,rgba(240,178,142,.15),rgba(255,255,255,.04))] p-5">
              <p className="text-xs font-bold text-[#d7b6a1]">가장 자주 생각난 음식</p>
              <p className="mt-2 text-[28px] font-black text-[#f0b28e]">
                {topFood?.[0] ?? "—"}
              </p>
              <p className="mt-1 text-xs text-white/35">최근 기록 중 {topFood?.[1] ?? 0}번</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] text-[var(--muted)]">자주 찾은 시간</p>
              <p className="mt-2 text-lg font-black">
                {topHour ? `${topHour[0]}시대` : "—"}
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] text-[var(--muted)]">자주 찾은 요일</p>
              <p className="mt-2 text-lg font-black">
                {topDay ? dayLabels[topDay[0]] : "—"}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm text-[var(--muted)]">
            기록이 쌓이면 음식·시간·요일 패턴을 보여드려요.
          </div>
        )}
      </section>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-lg font-bold">최근 세션</h2>
        <span className="text-xs text-[var(--muted)]">최근 100개까지 저장</span>
      </div>

      {records.length === 0 ? (
        <div className="mt-4 rounded-[28px] border border-dashed border-white/15 bg-white/3 p-8 text-center">
          <BarChart3 className="mx-auto text-[#9aa19c]" size={28} />
          <p className="mt-4 font-semibold">아직 기록이 없어요</p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            첫 90초를 시작하면 여기에 변화가 기록돼요.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {records.map((record) => (
            <article
              key={record.id}
              className="surface-card flex items-center gap-4 rounded-[26px_26px_10px_26px] p-4"
            >
              <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--surface-subtle)] text-2xl">
                {FOOD_IMAGES[record.foodId] ? (
                  <Image
                    src={FOOD_IMAGES[record.foodId] as string}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  "🍽️"
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-bold">{record.foodLabel}</h3>
                  {record.context && (
                    <span className="shrink-0 rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-[#efb08d]">
                      {record.context}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {new Intl.DateTimeFormat("ko-KR", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }).format(new Date(record.createdAt))}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[var(--muted)]">
                  {record.outcome === "passed"
                    ? "지나갔어요"
                    : record.outcome === "eat"
                      ? "먹기로 했어요"
                      : "더 지켜봤어요"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-[var(--muted)]">
        먹기로 한 세션도 똑같이 소중한 기록이에요. 음칫은 식사를 성공이나
        실패로 평가하지 않아요.
      </div>
    </div>
  );
}

function SettingsView({
  quietMode,
  reducedMotion,
  hapticsEnabled,
  onQuietMode,
  onReducedMotion,
  onHaptics,
  onClear,
}: {
  quietMode: boolean;
  reducedMotion: boolean;
  hapticsEnabled: boolean;
  onQuietMode: (enabled: boolean) => void;
  onReducedMotion: (enabled: boolean) => void;
  onHaptics: (enabled: boolean) => void;
  onClear: () => void;
}) {
  const [infoPage, setInfoPage] = useState<"safety" | "privacy" | null>(null);

  if (infoPage) {
    return (
      <SettingsInfoView
        page={infoPage}
        onBack={() => setInfoPage(null)}
      />
    );
  }

  return (
    <div className="px-5 pb-8 pt-[max(32px,env(safe-area-inset-top))]">
      <p className="text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">PREFERENCES</p>
      <h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em]">
        내게 편한 방식
      </h1>

      <section className="mt-7">
        <h2 className="mb-3 px-1 text-sm font-semibold text-[var(--muted)]">
          경험과 접근성
        </h2>
        <div className="surface-card overflow-hidden rounded-[28px_28px_12px_28px]">
          <SettingToggle
            title="조용한 모드"
            body="음식 이미지 없이 호흡 원만 표시해요."
            checked={quietMode}
            onChange={onQuietMode}
          />
          <SettingToggle
            title="모션 줄이기"
            body="확대와 화면 이동 애니메이션을 최소화해요."
            checked={reducedMotion}
            onChange={onReducedMotion}
          />
          <SettingToggle
            title="가벼운 진동"
            body="단계가 바뀔 때 짧은 햅틱을 사용해요."
            checked={hapticsEnabled}
            onChange={onHaptics}
            last
          />
        </div>
      </section>

      <section className="mt-7">
        <h2 className="mb-3 px-1 text-sm font-semibold text-[var(--muted)]">
          안전과 데이터
        </h2>
        <div className="surface-card overflow-hidden rounded-[28px_28px_12px_28px]">
          <SettingsRow
            title="음칫의 안전 원칙"
            onClick={() => setInfoPage("safety")}
          />
          <SettingsRow
            title="개인정보 처리 안내"
            onClick={() => setInfoPage("privacy")}
          />
          <button
            onClick={() => {
              if (window.confirm("이 기기에 저장된 모든 기록을 삭제할까요?")) {
                onClear();
              }
            }}
            className="flex min-h-16 w-full items-center px-5 text-left text-sm font-semibold text-[#ef8f86]"
          >
            모든 기록 삭제
          </button>
        </div>
      </section>

      <div className="paper-noise mt-7 rounded-[28px] border border-white/10 bg-white/5 p-5">
        <p className="font-bold text-[#efb08d]">기억해 주세요</p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          음칫은 의료 서비스가 아니며 식사를 대신하지 않아요. 반복적인 폭식,
          구토 또는 극단적인 제한으로 어려움이 있다면 전문가의 도움을 받아보세요.
        </p>
      </div>

      <p className="mt-7 text-center text-xs text-[#9aa19c]">
        음칫 MVP 0.1.0 · 로컬 우선 저장
      </p>
    </div>
  );
}

function SettingsInfoView({
  page,
  onBack,
}: {
  page: "safety" | "privacy";
  onBack: () => void;
}) {
  const isSafety = page === "safety";

  return (
    <div className="px-5 pb-10 pt-[max(24px,env(safe-area-inset-top))]">
      <button
        type="button"
        onClick={onBack}
        className="flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--muted)]"
      >
        <span aria-hidden>←</span>
        설정으로
      </button>

      <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#cdb8aa]">
        {isSafety ? "SAFETY PRINCIPLES" : "PRIVACY NOTICE"}
      </p>
      <h1 className="mt-2 text-[34px] leading-[1.18] font-extrabold tracking-[-0.055em]">
        {isSafety ? "음칫의 안전 원칙" : "개인정보 처리 안내"}
      </h1>
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
        {isSafety
          ? "음식과 내 몸을 벌주지 않고, 잠깐 생각할 틈만 만드는 것이 음칫의 기준이에요."
          : "음칫에서 어떤 정보가 기기와 서버에 저장되고 공개되는지 알려드려요."}
      </p>

      {isSafety ? <SafetyPrinciples /> : <PrivacyNotice />}

      <p className="mt-7 text-center text-[11px] text-white/30">
        마지막 업데이트 · 2026년 8월 1일
      </p>
    </div>
  );
}

function SafetyPrinciples() {
  const principles = [
    {
      number: "01",
      title: "배고프면 먹는 것이 우선이에요",
      body: "음칫은 정상적인 식사나 배고픔을 참게 하는 앱이 아니에요. 몸이 배고프거나 어지럽고 기운이 없다면 미션보다 식사를 먼저 선택하세요.",
    },
    {
      number: "02",
      title: "먹는 선택을 실패로 표시하지 않아요",
      body: "먹기, 미루기, 아직 모르겠다는 선택을 성공과 실패로 평가하지 않아요. 기록은 나를 이해하기 위한 참고일 뿐이에요.",
    },
    {
      number: "03",
      title: "칼로리와 운동량은 참고용이에요",
      body: "표시되는 열량·가격·활동 시간은 대표값을 이용한 추정치예요. 먹은 음식을 운동으로 반드시 상쇄해야 한다는 뜻이 아니에요.",
    },
    {
      number: "04",
      title: "의료 서비스가 아니에요",
      body: "음칫은 진단, 치료, 영양 처방을 제공하지 않아요. 폭식, 구토, 극단적인 음식 제한이나 신체 증상이 반복되면 앱 대신 의료 전문가의 도움을 받아주세요.",
    },
    {
      number: "05",
      title: "페이크잇츠는 전부 가상이에요",
      body: "가게, 주문, 배달 위치, 라이더와 결제 화면은 모두 연출이며 실제 주문이나 결제는 일어나지 않아요. 실제 가게나 사람을 리뷰 대상으로 삼지 마세요.",
    },
    {
      number: "06",
      title: "커뮤니티에서 사람을 공격하지 않아요",
      body: "억까 리뷰는 가상 음식에 대한 놀이예요. 개인정보, 혐오 표현, 협박, 성적 표현, 자해 조장 또는 실제 인물을 겨냥한 내용은 작성하지 마세요.",
    },
  ];

  return (
    <div className="mt-7 space-y-3">
      {principles.map((item) => (
        <section
          key={item.number}
          className="rounded-[26px] border border-white/10 bg-white/5 p-5"
        >
          <p className="text-[10px] font-black tracking-[0.14em] text-[#efb08d]">
            PRINCIPLE {item.number}
          </p>
          <h2 className="mt-2 text-lg font-extrabold">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {item.body}
          </p>
        </section>
      ))}
      <div className="rounded-[26px] border border-[#ef8f86]/20 bg-[#ef8f86]/8 p-5">
        <p className="font-extrabold text-[#ef9d94]">지금 즉시 위험하다면</p>
        <p className="mt-2 text-sm leading-6 text-white/55">
          앱 사용을 멈추고 가까운 사람, 지역 응급실 또는 긴급 구조기관에 바로
          도움을 요청하세요.
        </p>
      </div>
    </div>
  );
}

function PrivacyNotice() {
  const sections = [
    {
      title: "기기에 저장되는 정보",
      body: "접근성 설정, 월 식비 예산, 세션 기록은 먼저 현재 기기에 저장돼요. 브라우저 저장 공간을 지우거나 ‘모든 기록 삭제’를 누르면 이 기기의 기록이 삭제돼요.",
    },
    {
      title: "서버에 전송되는 정보",
      body: "익명 사용자 식별자, 음식 선택과 세션 결과, 주문·절약 금액, 음식 추가 요청, 페이크잇츠 리뷰와 반응이 서비스 운영을 위해 Supabase 서버에 전송될 수 있어요.",
    },
    {
      title: "공개되는 정보",
      body: "페이크잇츠에 게시한 닉네임, 가상 가게와 메뉴, 리뷰 내용, 억까 인정 수는 다른 사용자에게 공개돼요. 이름, 연락처, 주소 등 개인정보를 리뷰에 쓰지 마세요.",
    },
    {
      title: "위치 정보",
      body: "위치 권한을 허용하면 가상 가게의 거리와 순서를 만드는 동안에만 사용해요. 정확한 좌표를 저장하거나 음칫 서버로 전송하지 않아요.",
    },
    {
      title: "로그인과 쿠키",
      body: "별도 회원가입 없이 익명 계정을 만들고 로그인 상태를 유지하기 위한 인증 쿠키를 사용해요. 이 식별자는 세션과 커뮤니티 반응의 중복을 구분하는 데 사용돼요.",
    },
    {
      title: "보관과 삭제",
      body: "기기 기록은 사용자가 삭제할 때까지 보관돼요. ‘모든 기록 삭제’는 현재 기기의 기록을 지우는 기능이며, 서버에 동기화된 정보와 공개 리뷰까지 함께 삭제하는 기능은 아직 제공하지 않아요.",
    },
    {
      title: "외부 서비스",
      body: "인증과 데이터 저장을 위해 Supabase를 사용해요. 음칫은 위치 좌표를 광고 사업자에게 제공하거나 맞춤 광고를 위해 사용하지 않아요.",
    },
  ];

  return (
    <div className="mt-7 overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
      {sections.map((item) => (
        <section
          key={item.title}
          className="border-b border-white/10 p-5 last:border-b-0"
        >
          <h2 className="text-base font-extrabold">{item.title}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {item.body}
          </p>
        </section>
      ))}
    </div>
  );
}

function SettingToggle({
  title,
  body,
  checked,
  onChange,
  last = false,
}: {
  title: string;
  body: string;
  checked: boolean;
  onChange: (enabled: boolean) => void;
  last?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex min-h-20 items-center gap-4 px-5 py-4",
        !last && "border-b border-[var(--border)]",
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{body}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-8 w-13 shrink-0 rounded-full transition-colors",
          checked ? "bg-[var(--primary)]" : "bg-white/15",
        )}
      >
        <span
          className={cn(
            "absolute left-1 top-1 size-6 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    </div>
  );
}

function SettingsRow({
  title,
  onClick,
}: {
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-16 w-full items-center border-b border-[var(--border)] px-5 text-left"
    >
      <span className="flex-1 text-sm font-semibold">{title}</span>
      <ChevronRight size={18} className="text-[#9aa19c]" />
    </button>
  );
}

function ImmersiveHeader({
  progress,
  onClose,
  onHungry,
}: {
  progress: number;
  onClose: () => void;
  onHungry: () => void;
}) {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-5 pt-[max(18px,env(safe-area-inset-top))]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="미션 종료"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#17202c]/75 text-white shadow-lg backdrop-blur-xl"
        >
          <X size={19} />
        </button>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/15 backdrop-blur-sm">
          <motion.div
            className="h-full rounded-full bg-white"
            animate={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>
        <button
          type="button"
          onClick={onHungry}
          className="min-h-10 rounded-full bg-[#17202c]/75 px-3 text-[10px] font-black text-white backdrop-blur-xl"
        >
          진짜 배고파요
        </button>
      </div>
    </header>
  );
}

function SessionHeader({
  progress,
  onClose,
  onHungry,
  onOkay,
}: {
  progress: number;
  onClose: () => void;
  onHungry: () => void;
  onOkay: () => void;
}) {
  return (
    <header className="px-5 pb-7 pt-[max(20px,env(safe-area-inset-top))]">
      <div className="relative mb-5 flex items-center justify-between">
        <button
          onClick={onClose}
          aria-label="세션 닫기"
          className="flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/5"
        >
          <X size={20} />
        </button>
        <div className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm font-bold">
          <LogoMark small />
          음칫!
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onHungry}
            className="min-h-10 rounded-full bg-[#efb08d] px-3 text-[10px] font-black text-[#2b211c]"
          >
            진짜 배고파요
          </button>
          <button
            type="button"
            onClick={onOkay}
            className="min-h-10 rounded-full border border-white/12 bg-white/5 px-3 text-[10px] font-extrabold text-white/75"
          >
            이제 괜찮아요
          </button>
        </div>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-[var(--border)]">
        <motion.div
          className="h-full rounded-full bg-[var(--primary)]"
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </header>
  );
}

function BottomNav({
  tab,
  onChange,
}: {
  tab: Tab;
  onChange: (tab: Tab) => void;
}) {
  const items = [
    { id: "today" as const, label: "오늘", icon: Home },
    { id: "fake" as const, label: "페이크잇츠", icon: ShoppingBag },
    { id: "history" as const, label: "기록", icon: BarChart3 },
    { id: "settings" as const, label: "설정", icon: Settings },
  ];

  return (
    <nav className="safe-bottom fixed inset-x-4 bottom-3 z-30 mx-auto flex w-[calc(100%-2rem)] max-w-[520px] justify-around rounded-[24px] border border-white/12 bg-[#211d1b]/94 px-5 pt-1.5 shadow-[0_14px_45px_rgba(0,0,0,.35)] backdrop-blur-xl">
      {items.map((item) => {
        const Icon = item.icon;
        const active = tab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex min-h-14 min-w-16 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-bold",
              active
                ? "text-[var(--primary)] after:absolute after:bottom-0 after:h-1 after:w-5 after:rounded-full after:bg-[var(--primary)]"
                : "text-[#8f8580]",
            )}
          >
            <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

function LogoMark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex rotate-[-5deg] items-center justify-center rounded-[42%_58%_46%_54%] bg-[var(--primary)] text-[#2b211c] shadow-[0_4px_0_rgba(0,0,0,.22)]",
        small ? "size-7" : "size-11",
      )}
      aria-hidden
    >
      <span className={cn("font-black", small ? "text-xs" : "text-xl")}>음</span>
    </span>
  );
}
