export interface TableInfo {
  id: string;
  number: number;
  label: string;
  name: string;
  isVip?: boolean;
  zone?: string;
  description?: string;
}

export interface GuestInfo {
  id: string;
  name: string;
  tableNumber: number;
  tableLabel: string;
  tableName: string;
  seat?: string;
  role?: string;
  notes?: string;
  aliases?: string[];
}

export const TABLES: TableInfo[] = [
  {
    id: "vip-1",
    number: -1,
    label: "VIP 1",
    name: "VIP 1",
    isVip: true,
    zone: "VIP Area",
    description: "VIP Table 1",
  },
  {
    id: "vip-2",
    number: -2,
    label: "VIP 2",
    name: "VIP 2",
    isVip: true,
    zone: "VIP Area",
    description: "VIP Table 2",
  },
  {
    id: "table-1",
    number: 1,
    label: "Table 1",
    name: "Table 1",
    description: "Table 1",
  },
  {
    id: "table-2",
    number: 2,
    label: "Table 2",
    name: "Table 2",
    description: "Table 2",
  },
  {
    id: "table-3",
    number: 3,
    label: "Table 3",
    name: "Table 3",
    description: "Table 3",
  },
  {
    id: "table-4",
    number: 4,
    label: "Table 4",
    name: "Table 4",
    description: "Table 4",
  },
  {
    id: "table-5",
    number: 5,
    label: "Table 5",
    name: "Table 5",
    description: "Table 5",
  },
  {
    id: "table-6",
    number: 6,
    label: "Table 6",
    name: "Table 6",
    description: "Table 6",
  },
  {
    id: "table-7",
    number: 7,
    label: "Table 7",
    name: "Table 7",
    description: "Table 7",
  },
  {
    id: "table-8",
    number: 8,
    label: "Table 8",
    name: "Table 8",
    description: "Table 8",
  },
  {
    id: "table-9",
    number: 9,
    label: "Table 9",
    name: "Table 9",
    description: "Table 9",
  },
  {
    id: "table-10",
    number: 10,
    label: "Table 10",
    name: "Table 10",
    description: "Table 10",
  },
  {
    id: "table-11",
    number: 11,
    label: "Table 11",
    name: "Table 11",
    description: "Table 11",
  },
  {
    id: "table-12",
    number: 12,
    label: "Table 12",
    name: "Table 12",
    description: "Table 12",
  },
  {
    id: "table-13",
    number: 13,
    label: "Table 13",
    name: "Table 13",
    description: "Table 13",
  },
  {
    id: "table-14",
    number: 14,
    label: "Table 14",
    name: "Table 14",
    description: "Table 14",
  },
  {
    id: "table-15",
    number: 15,
    label: "Table 15",
    name: "Table 15",
    description: "Table 15",
  },
  {
    id: "table-16",
    number: 16,
    label: "Table 16",
    name: "Table 16",
    description: "Table 16 (6 named guests, 2 open placeholders)",
  },
  {
    id: "table-17",
    number: 17,
    label: "Table 17",
    name: "Table 17",
    description: "Table 17 (Renz Peña, 4 Media seats, 3 open placeholders)",
  },
];

export const GUESTS: GuestInfo[] = [
  // VIP 1 (17 guests)
  {
    id: "g-04",
    name: "Mr. Millier Listangco",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Father of the Bride",
    aliases: ["Mr. Millier F. Listangco", "Millier Listangco", "Papa Millier", "Miller"],
  },
  {
    id: "g-05",
    name: "Mrs. Paz Listangco",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Mother of the Bride",
    aliases: ["Mrs. Paz R. Listangco", "Paz Listangco", "Mama Paz", "Paz"],
  },
  {
    id: "g-39",
    name: "Mrs. Rosemarie Velasco",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Rosemarie Velasco", "Rosemarie", "Rose Velasco"],
  },
  {
    id: "g-02",
    name: "Mrs. Jonna Palaña",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Mother of the Groom",
    aliases: ["Mrs. Jonna B. Palaña", "Jonna Palaña", "Jonna Silao", "Mama Jonna", "Jonna"],
  },
  {
    id: "g-07",
    name: "Pastor Jonathan Ernacio",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Solemnizing Officer",
    aliases: ["Pastor Jonathan F. Ernacio", "Jonathan Ernacio", "Pastor Jonathan", "Ptr Jonathan", "Jonathan"],
  },
  {
    id: "g-08",
    name: "Vanessa Lynn Ernacio",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Mrs. Vanessa Lynn Ernacio", "Vanessa Ernacio", "Vanessa Lynn", "Vanessa"],
  },
  {
    id: "g-37",
    name: "Mrs. Nenita Putan",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Nenita Putan", "Nenita"],
  },
  {
    id: "g-09",
    name: "Pastor Arvin Mingoy",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Arvin Mingoy", "Ptr Arvin", "Arvin"],
  },
  {
    id: "g-23",
    name: "Dra. Teresa Mingoy",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Teresa Mingoy", "Dr Teresa Mingoy", "Tess Mingoy", "Teresa"],
  },
  {
    id: "g-10",
    name: "Pastor Rhenald Lagrimas",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Rhenald Lagrimas", "Ptr Rhenald", "Rhenald"],
  },
  {
    id: "g-24",
    name: "Mrs. Thelma Lagrimas",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Thelma Lagrimas", "Thelma"],
  },
  {
    id: "g-11",
    name: "Pastor Reynaldo Fallesgon",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Reynaldo Fallesgon", "Ptr Reynaldo", "Reynaldo", "Rey"],
  },
  {
    id: "g-25",
    name: "Mrs. Grace Jeanette Fallesgon",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Grace Fallesgon", "Grace Jeanette", "Jeanette"],
  },
  {
    id: "g-14",
    name: "Pastor Joel Abegonia",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Joel Abegonia", "Ptr Joel", "Joel"],
  },
  {
    id: "g-28",
    name: "Mrs. Imee Abegonia",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    role: "Principal Sponsor",
    aliases: ["Imee Abegonia", "Imee"],
  },
  {
    id: "g-77",
    name: "Pastor Lemuel Lagrimas",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    aliases: ["Lemuel Lagrimas", "Ptr Lemuel", "Lemuel"],
  },
  {
    id: "g-78",
    name: "Mrs. Premsiree Rose Lagrimas",
    tableNumber: -1,
    tableLabel: "VIP 1",
    tableName: "VIP 1",
    aliases: ["Premsiree Rose Lagrimas", "Premsiree Lagrimas", "Premsiree"],
  },

  // VIP 2 (17 guests)
  {
    id: "g-01",
    name: "Noel Silao",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Father of the Groom",
    aliases: ["Mr. Noel A. Silao", "Papa Noel", "Noel"],
  },
  {
    id: "g-79",
    name: "Estrella Silao",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    aliases: ["Estrella"],
  },
  {
    id: "g-18",
    name: "Aniano Silao, Jr.",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mr. Aniano Silao, Jr.", "Aniano Silao", "Junior Silao", "Aniano"],
  },
  {
    id: "g-32",
    name: "Mrs. Jennifer Silao",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Jennifer Silao", "Jenny Silao", "Jennifer"],
  },
  {
    id: "g-19",
    name: "Isidro Urbiztondo",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mr. Isidro Urbiztondo", "Isidro", "Sidro"],
  },
  {
    id: "g-33",
    name: "Rosalinda Urbiztondo",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mrs. Linda Urbiztondo", "Linda Urbiztondo", "Linda", "Rosalinda"],
  },
  {
    id: "g-15",
    name: "Hon. Cong. Sergio Dagooc",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Sergio Dagooc", "Cong Dagooc", "Sergio"],
  },
  {
    id: "g-29",
    name: "Mrs. Amitha Dagooc",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Amitha Dagooc", "Amitha"],
  },
  {
    id: "g-16",
    name: "Br. Gen. George Banzon",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Hon. Br. Gen. George Banzon", "George Banzon", "Gen Banzon", "George"],
  },
  {
    id: "g-17",
    name: "Rolando Gutang",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mr. Rolando Gutang", "Rolando", "Rolly"],
  },
  {
    id: "g-31",
    name: "Belinda Gutang",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mrs. Belinda Gutang", "Belinda", "Baby Gutang"],
  },
  {
    id: "g-20",
    name: "Cleto Sescon",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mr. Cleto Sescon", "Cleto"],
  },
  {
    id: "g-34",
    name: "Arlyn Sescon",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mrs. Arlyn Sescon", "Arlyn"],
  },
  {
    id: "g-41",
    name: "Mary Grace Kimura",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Mrs. Mary Grace Kimura", "Grace Kimura", "Mary Grace"],
  },
  {
    id: "g-22",
    name: "Mr. Loreto Sayson",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Loreto Sayson", "Loreto"],
  },
  {
    id: "g-36",
    name: "Mrs. Shirley Sayson",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Shirley Sayson", "Shirley"],
  },
  {
    id: "g-38",
    name: "Mrs. Gabriela Tañedo",
    tableNumber: -2,
    tableLabel: "VIP 2",
    tableName: "VIP 2",
    role: "Principal Sponsor",
    aliases: ["Gabriela Tanedo", "Gabriela Tañedo", "Gaby Tañedo", "Gabriela"],
  },

  // Table 1 (8 guests)
  {
    id: "g-49",
    name: "Pastor Kristian Clavecillas",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    role: "Groomsman",
    aliases: ["Ptr. Kristian Clavecillas", "Kristian Clavecillas", "Ptr Kristian", "Kristian"],
  },
  {
    id: "g-80",
    name: "Pastor Mart Alvin Molina",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    aliases: ["Mart Alvin Molina", "Ptr Mart Alvin", "Mart Molina"],
  },
  {
    id: "g-06",
    name: "Kristene Joy Molina",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    role: "Matron of Honor",
    aliases: ["Mrs. Kristene Joy Molina", "Kristene Molina", "Kristene Joy", "Tin-tin", "Kristene"],
  },
  {
    id: "g-44",
    name: "Leonardo Aris Putan",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    role: "Veil Sponsor",
    aliases: ["Mr. Leonardo Aris Putan", "Leonardo Putan", "Aris Putan", "Leonardo Aris"],
  },
  {
    id: "g-45",
    name: "Mary Grace Putan",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    role: "Veil Sponsor",
    aliases: ["Mrs. Mary Grace Putan", "Grace Putan"],
  },
  {
    id: "g-56",
    name: "Joan Battung",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    role: "Bridesmaid",
    aliases: ["Ms. Joan Battung", "Joan"],
  },
  {
    id: "g-81",
    name: "Michael Aguhayon",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    aliases: ["Michael"],
  },
  {
    id: "g-82",
    name: "Jhong Pujanes",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1",
    aliases: ["Jhong"],
  },

  // Table 2 (8 guests)
  {
    id: "g-48",
    name: "Mark Laurenz Listangco",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    role: "Groomsman",
    aliases: ["Mr. Mark Laurenz Listangco", "Laurenz Listangco", "Mark Laurenz", "Laurenz"],
  },
  {
    id: "g-42",
    name: "Mark Daniel Torrente",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    role: "Candle Sponsor",
    aliases: ["Mr. Mark Daniel Torrente", "Mark Torrente", "Daniel Torrente"],
  },
  {
    id: "g-43",
    name: "Jennica Pico",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    role: "Candle Sponsor",
    aliases: ["Ms. Jennica Pico", "Jennica"],
  },
  {
    id: "g-53",
    name: "John Carlo Perillo",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    role: "Groomsman",
    aliases: ["Mr. John Carlo Perillo", "JC Perillo", "Carlo Perillo"],
  },
  {
    id: "g-59",
    name: "Stephanie Jane Gonzales",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    role: "Bridesmaid",
    aliases: ["Ms. Stephanie Jane Gonzales", "Stephanie Gonzales", "Steph Gonzales", "Stephanie"],
  },
  {
    id: "g-60",
    name: "Kyla Clavecillas",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    role: "Bridesmaid",
    aliases: ["Ms. Kyla Clavecillas", "Kyla"],
  },
  {
    id: "g-83",
    name: "Pastor Enrico Casilag",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    aliases: ["Enrico Casilag", "Ptr Enrico", "Enrico"],
  },
  {
    id: "g-58",
    name: "Alpha Joy Fallesgon",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    role: "Bridesmaid",
    aliases: ["Ms. Alpha Joy Fallesgon", "Alpha Fallesgon", "Alpha Joy", "Alpha"],
  },

  // Table 3 (8 guests)
  {
    id: "g-84",
    name: "Dulcesimo Rodriguez",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Dulcesimo"],
  },
  {
    id: "g-85",
    name: "Francisca Rodriguez",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Francisca"],
  },
  {
    id: "g-86",
    name: "Rowena Zaw",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Rowena"],
  },
  {
    id: "g-87",
    name: "Rochell Romua",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Rochell"],
  },
  {
    id: "g-88",
    name: "Jerry Rodriguez",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Jerry"],
  },
  {
    id: "g-89",
    name: "Lourdez Rodriguez",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Lourdez"],
  },
  {
    id: "g-90",
    name: "John Carlo Rodriguez",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    aliases: ["JC Rodriguez"],
  },
  {
    id: "g-91",
    name: "Rolando Velasco",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    aliases: ["Rolando"],
  },

  // Table 4 (8 guests)
  {
    id: "g-92",
    name: "Zaldy Rodriguez",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    aliases: ["Zaldy"],
  },
  {
    id: "g-93",
    name: "Rowence Rodriguez",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    aliases: ["Rowence"],
  },
  {
    id: "g-74",
    name: "Zameerah Erich Rodriguez",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    role: "Flower Girl",
    aliases: ["Zameerah Rodriguez", "Zameerah Erich", "Zameerah"],
  },
  {
    id: "g-94",
    name: "Randy Alvaran",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    aliases: ["Randy"],
  },
  {
    id: "g-95",
    name: "Racel Jean Monarez",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    aliases: ["Racel Monarez", "Racel Jean", "Racel"],
  },
  {
    id: "g-96",
    name: "Reynold Monares",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    aliases: ["Reynold"],
  },
  {
    id: "g-97",
    name: "Arjohn Tresvalles",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    aliases: ["Arjohn"],
  },
  {
    id: "g-98",
    name: "Angelyn Tresvalles",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2",
    aliases: ["Angelyn"],
  },

  // Table 5 (8 guests)
  {
    id: "g-99",
    name: "Ranulfo Perillo",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Ranulfo"],
  },
  {
    id: "g-100",
    name: "Rosemarie Ranoco",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Rosemarie"],
  },
  {
    id: "g-101",
    name: "Emystel Montejo",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Emystel"],
  },
  {
    id: "g-102",
    name: "Sonia Gonzales",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Sonia"],
  },
  {
    id: "g-103",
    name: "Catalino Gonzales",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Catalino"],
  },
  {
    id: "g-104",
    name: "Kenneth Gonzales",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Kenneth"],
  },
  {
    id: "g-105",
    name: "Leonor Castro",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Leonor"],
  },
  {
    id: "g-106",
    name: "Shiryl Listangco",
    tableNumber: 5,
    tableLabel: "Table 5",
    tableName: "Table 5",
    aliases: ["Shiryl"],
  },

  // Table 6 (8 guests)
  {
    id: "g-67",
    name: "Jabez James Mancio",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    role: "White Aisle Runner",
    aliases: ["Mr. Jabez James Mancio", "Jabez Mancio", "Jabez"],
  },
  {
    id: "g-107",
    name: "Jhonrey Faraon",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    aliases: ["Jhonrey"],
  },
  {
    id: "g-55",
    name: "Trisha Mae Lingad",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    role: "Bridesmaid",
    aliases: ["Ms. Trisha Mae Lingad", "Trisha Lingad", "Trisha"],
  },
  {
    id: "g-54",
    name: "Danica Rose Aricayos",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    role: "Bridesmaid",
    aliases: ["Ms. Danica Rose Aricayos", "Danica Aricayos", "Danica Rose", "Danica"],
  },
  {
    id: "g-108",
    name: "Shanelle Dela Cruz",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    aliases: ["Shanelle"],
  },
  {
    id: "g-109",
    name: "Maria Rose Gonzales",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    aliases: ["Maria Rose"],
  },
  {
    id: "g-110",
    name: "Kimberly Mae De Asas",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    aliases: ["Kimberly De Asas", "Kimberly"],
  },
  {
    id: "g-111",
    name: "Estifanie Padua",
    tableNumber: 6,
    tableLabel: "Table 6",
    tableName: "Table 6",
    aliases: ["Estifanie"],
  },

  // Table 7 (8 guests)
  {
    id: "g-112",
    name: "Raul Clavecillas",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    aliases: ["Raul"],
  },
  {
    id: "g-113",
    name: "Olivia Clavecillas",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    aliases: ["Olivia"],
  },
  {
    id: "g-114",
    name: "Bea Fallesgon",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    aliases: ["Bea"],
  },
  {
    id: "g-115",
    name: "Joash Abegonia",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 7)",
    aliases: ["Joash"],
  },
  {
    id: "g-76",
    name: "Zatthu Jehiah Ernacio",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    role: "Here Comes The Bride",
    aliases: ["Zatthu Ernacio", "Zatthu Jehiah", "Zatthu"],
  },
  {
    id: "g-116",
    name: "Alfredo Putan Jr.",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    aliases: ["Alfredo Putan", "Alfredo"],
  },
  {
    id: "g-117",
    name: "Uzelle Putan",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    aliases: ["Uzelle"],
  },
  {
    id: "g-68",
    name: "Amari Isibeal Putan",
    tableNumber: 7,
    tableLabel: "Table 7",
    tableName: "Table 7",
    role: "Flower Girl",
    aliases: ["Amari Putan", "Amari Isibeal", "Amari"],
  },

  // Table 8 (8 guests)
  {
    id: "g-118",
    name: "Rene Adolfo",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Rene"],
  },
  {
    id: "g-119",
    name: "Neda Adolfo",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Neda"],
  },
  {
    id: "g-120",
    name: "Lester John Gonzales",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Lester Gonzales", "Lester John"],
  },
  {
    id: "g-121",
    name: "Jessa Gonzales",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Jessa"],
  },
  {
    id: "g-122",
    name: "Ezekiel Combo",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Ezekiel"],
  },
  {
    id: "g-123",
    name: "Angel Combo",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Angel"],
  },
  {
    id: "g-124",
    name: "Kim Clavecillas",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Kim"],
  },
  {
    id: "g-125",
    name: "Karen Clavecillas",
    tableNumber: 8,
    tableLabel: "Table 8",
    tableName: "Table 8",
    aliases: ["Karen"],
  },

  // Table 9 (7 guests)
  {
    id: "g-46",
    name: "Richard Jimenez",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    role: "Cord Sponsor",
    aliases: ["Mr. Richard Jimenez", "Richard"],
  },
  {
    id: "g-47",
    name: "Junylen Jimenez",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    role: "Cord Sponsor",
    aliases: ["Mrs. Junylen Jimenez", "Junylen"],
  },
  {
    id: "g-50",
    name: "John Carlo Ederio",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    role: "Groomsman",
    aliases: ["Mr. John Carlo Ederio", "JC Ederio", "John Carlo"],
  },
  {
    id: "g-126",
    name: "Carol Sebastian",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    aliases: ["Carol"],
  },
  {
    id: "g-51",
    name: "Melvin Velasco",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    role: "Groomsman",
    aliases: ["Mr. Melvin Velasco", "Melvin"],
  },
  {
    id: "g-57",
    name: "Alyssa Charlotte Velasco",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    role: "Bridesmaid",
    notes: "Matched from Ms. Alyssa Charlotte Lopez — verify surname update",
    aliases: ["Ms. Alyssa Charlotte Lopez", "Alyssa Charlotte Lopez", "Alyssa Lopez", "Charlotte Lopez", "Alyssa"],
  },
  {
    id: "g-52",
    name: "Kevin Aquino",
    tableNumber: 9,
    tableLabel: "Table 9",
    tableName: "Table 9",
    role: "Groomsman",
    aliases: ["Mr. Kevin Aquino", "Kevin"],
  },

  // Table 10 (7 guests)
  {
    id: "g-127",
    name: "Rheymarl Salazar",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Rheymarl"],
  },
  {
    id: "g-128",
    name: "Rhenalou Salazar",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Rhenalou"],
  },
  {
    id: "g-129",
    name: "Lester Formoso",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Lester Formoso", "Lester"],
  },
  {
    id: "g-130",
    name: "Segfred Bajora",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Segfred"],
  },
  {
    id: "g-131",
    name: "Joshua Bejo",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Joshua Bejo"],
  },
  {
    id: "g-132",
    name: "Edward de Peralta",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Edward"],
  },
  {
    id: "g-133",
    name: "Ralph Vasquez",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10",
    aliases: ["Ralph"],
  },

  // Table 11 (8 guests)
  {
    id: "g-134",
    name: "Gertrudes Silao",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    aliases: ["Gertrudes"],
  },
  {
    id: "g-64",
    name: "Psalm Silao",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    role: "Bible Bearer",
    aliases: ["Ms. Psalm Silao", "Psalm"],
  },
  {
    id: "g-62",
    name: "Precious Love Palaña",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    role: "Bridesmaid",
    aliases: ["Ms. Precious love Palaña", "Precious love Palaña", "Precious Palana", "Precious Palaña", "Precious"],
  },
  {
    id: "g-135",
    name: "Trisha Lopio",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    aliases: ["Trisha"],
  },
  {
    id: "g-136",
    name: "Lita Uy",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    aliases: ["Lita"],
  },
  {
    id: "g-137",
    name: "Atty Lovely Uy-Castro",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    aliases: ["Atty. Lovely Uy-Castro", "Lovely Uy-Castro", "Lovely Castro"],
  },
  {
    id: "g-138",
    name: "Michael Castro",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    aliases: ["Michael"],
  },
  {
    id: "g-139",
    name: "Edith Lim",
    tableNumber: 11,
    tableLabel: "Table 11",
    tableName: "Table 11",
    aliases: ["Edith"],
  },

  // Table 12 (8 guests)
  {
    id: "g-140",
    name: "Joshua Verdejo",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    aliases: ["Joshua Verdejo"],
  },
  {
    id: "g-141",
    name: "Vangie Lyn Verdejo",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    aliases: ["Vangie Verdejo", "Vangie"],
  },
  {
    id: "g-70",
    name: "Gabby Adele Verdejo",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    role: "Flower Girl",
    aliases: ["Gabby Verdejo", "Gabby Adele", "Gabby"],
  },
  {
    id: "g-71",
    name: "Gaily Andreea Verdejo",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    role: "Flower Girl",
    aliases: ["Gaily Andrea Verdejo", "Gaily Verdejo", "Gaily Andrea", "Gaily"],
  },
  {
    id: "g-142",
    name: "Victoria Derla",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    aliases: ["Vicky Derla", "Mrs Vicky Derla", "Victoria"],
  },
  {
    id: "g-143",
    name: "Adonis Sabio",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    aliases: ["Adonis"],
  },
  {
    id: "g-144",
    name: "Ester Sabio",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    aliases: ["Ester"],
  },
  {
    id: "g-69",
    name: "Samantha Abia Sabio",
    tableNumber: 12,
    tableLabel: "Table 12",
    tableName: "Table 12",
    role: "Flower Girl",
    aliases: ["Samantha Sabio", "Samantha Abia", "Samantha", "Sam"],
  },

  // Table 13 (8 guests)
  {
    id: "g-145",
    name: "Carmelo Aranas",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 13)",
    aliases: ["Carmelo"],
  },
  {
    id: "g-146",
    name: "Jorina Aranas",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 13)",
    aliases: ["Jorina"],
  },
  {
    id: "g-147",
    name: "Anica Aranas",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 13)",
    aliases: ["Anica"],
  },
  {
    id: "g-148",
    name: "Geraldine Quiño",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 13)",
    aliases: ["Geraldine Quino", "Geraldine"],
  },
  {
    id: "g-149",
    name: "Liza Banzon",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    aliases: ["Liza"],
  },
  {
    id: "g-150",
    name: "Jane Banzon",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    aliases: ["Jane"],
  },
  {
    id: "g-151",
    name: "Trisha Banzon",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    aliases: ["Trisha Banzon"],
  },
  {
    id: "g-152",
    name: "Dithy Banzon",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 13)",
    aliases: ["Dithy"],
  },

  // Table 14 (8 guests)
  {
    id: "g-03",
    name: "Christian Joel Silao",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    role: "Best Man",
    aliases: ["Mr. Christian Joel Silao", "Christian Silao", "Joel Silao", "CJ Silao", "Christian"],
  },
  {
    id: "g-61",
    name: "Merapie Pacatan",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    role: "Bridesmaid",
    aliases: ["Ms. Merapie Pacatan", "Merapie"],
  },
  {
    id: "g-65",
    name: "AG Carrina Aranas",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    role: "Coin Bearer",
    aliases: ["Ms. AG Carrina Aranas", "Carrina Aranas", "AG Aranas", "Carrina"],
  },
  {
    id: "g-66",
    name: "George Ethan Matthew Palana",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    role: "White Aisle Runner",
    aliases: ["Mr. George Ethan Matthew Palana", "George Ethan Palana", "Ethan Palana", "George Palana"],
  },
  {
    id: "g-63",
    name: "Gerome Xhandroe Matthew Palaña",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    role: "Ring Bearer",
    aliases: ["Mr. Gerome Xhandroe Matthew Palaña", "Gerome Matthew Palaña", "Gerome Palaña", "Xhandroe Matthew", "Gerome"],
  },
  {
    id: "g-153",
    name: "Riza Banzon",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    aliases: ["Riza"],
  },
  {
    id: "g-154",
    name: "Archie Palana",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    notes: "Not listed in AP Seating Plan (1).pdf — requires manual verification (previously Table 14)",
    aliases: ["Archie Palaña", "Archie"],
  },
  {
    id: "g-75",
    name: "Marchie Palana",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    role: "Flower Girl",
    aliases: ["Marchie Palaña", "Marchie"],
  },

  // Table 15 (9 guests)
  {
    id: "g-155",
    name: "Atty Dante Tan",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Atty. Dante Tan", "Dante Tan"],
  },
  {
    id: "g-156",
    name: "Joel Cheang",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Joel Cheang"],
  },
  {
    id: "g-157",
    name: "Jose Joan Atillo",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Jose Joan"],
  },
  {
    id: "g-158",
    name: "Danny Arrubio",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Danny"],
  },
  {
    id: "g-159",
    name: "Gival Sumaoy",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Gival"],
  },
  {
    id: "g-160",
    name: "Alvin Mendoza",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Alvin"],
  },
  {
    id: "g-72",
    name: "Athena Cithtrine Mendoza",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    role: "Flower Girl",
    aliases: ["Athena Mendoza", "Athena Cithtrine", "Athena"],
  },
  {
    id: "g-161",
    name: "Crystal Mendoza",
    tableNumber: 15,
    tableLabel: "Table 15",
    tableName: "Table 15",
    aliases: ["Crystal"],
  },
  {
    id: "g-162",
    name: "April Rose Ann Banzon",
    tableNumber: 14,
    tableLabel: "Table 14",
    tableName: "Table 14",
    aliases: ["April Banzon", "April Rose Ann", "April"],
  },

  // Table 16 (6 named guests; 2 '-' placeholders)
  {
    id: "g-163",
    name: "Renz Peña",
    tableNumber: 17,
    tableLabel: "Table 17",
    tableName: "Table 17",
    aliases: ["Renz Pena", "Renz"],
  },
  {
    id: "g-164",
    name: "Elias Derla",
    tableNumber: 16,
    tableLabel: "Table 16",
    tableName: "Table 16",
    aliases: ["Elias"],
  },
  {
    id: "g-165",
    name: "Rex Gonzales",
    tableNumber: 16,
    tableLabel: "Table 16",
    tableName: "Table 16",
    aliases: ["Rex"],
  },
  {
    id: "g-166",
    name: "Gerson Mancio",
    tableNumber: 16,
    tableLabel: "Table 16",
    tableName: "Table 16",
    aliases: ["Gerson"],
  },

  // Newly added guests from AP Seating Plan (1).pdf
  {
    id: "g-167",
    name: "Rain Zaw",
    tableNumber: 3,
    tableLabel: "Table 3",
    tableName: "Table 3",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Rain"],
  },
  {
    id: "g-168",
    name: "Vivian Alvaran",
    tableNumber: 4,
    tableLabel: "Table 4",
    tableName: "Table 4",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Vivian"],
  },
  {
    id: "g-169",
    name: "Christian Magtira",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Christian"],
  },
  {
    id: "g-170",
    name: "Jan Marie Traquiña",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Jan Marie Traquina", "Jan Marie"],
  },
  {
    id: "g-171",
    name: "Isabel Graciano",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Isabel"],
  },
  {
    id: "g-172",
    name: "Bambam Adarna",
    tableNumber: 13,
    tableLabel: "Table 13",
    tableName: "Table 13",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Bambam"],
  },
  {
    id: "g-173",
    name: "Atty. Jade Lorenzo",
    tableNumber: 16,
    tableLabel: "Table 16",
    tableName: "Table 16",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Jade Lorenzo", "Atty Jade Lorenzo", "Jade"],
  },
  {
    id: "g-174",
    name: "Jen Garcia",
    tableNumber: 16,
    tableLabel: "Table 16",
    tableName: "Table 16",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Jen"],
  },
  {
    id: "g-175",
    name: "Ronalinn Albalos",
    tableNumber: 16,
    tableLabel: "Table 16",
    tableName: "Table 16",
    notes: "Added from AP Seating Plan (1).pdf",
    aliases: ["Ronalinn"],
  },

  // Existing guests not listed in AP Seating Plan.pdf (preserved for manual review)
  {
    id: "g-12",
    name: "Pastor Rodolfo Mancio",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1 — Principal Sponsors (Gentlemen)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["Rodolfo Mancio", "Ptr Rodolfo", "Rodolfo", "Rudy"],
  },
  {
    id: "g-13",
    name: "Pastor Michael Lagrimas",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1 — Principal Sponsors (Gentlemen)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification (VIP 1 lists Pastor Lemuel Lagrimas)",
    aliases: ["Michael Lagrimas", "Ptr Michael", "Mike Lagrimas", "Michael"],
  },
  {
    id: "g-21",
    name: "Mr. John Elven Vega",
    tableNumber: 1,
    tableLabel: "Table 1",
    tableName: "Table 1 — Principal Sponsors (Gentlemen)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["John Elven Vega", "Elven Vega", "John Elven"],
  },
  {
    id: "g-26",
    name: "Mrs. Estelita Mancio",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2 — Principal Sponsors (Ladies)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["Estelita Mancio", "Estelita", "Lita"],
  },
  {
    id: "g-27",
    name: "Mrs. Julie Ann Rose Lagrimas",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2 — Principal Sponsors (Ladies)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification (VIP 1 lists Mrs. Premsiree Rose Lagrimas)",
    aliases: ["Julie Ann Lagrimas", "Julie Ann Rose", "Julie Ann"],
  },
  {
    id: "g-30",
    name: "Atty. Maria Dulce Banzon",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2 — Principal Sponsors (Ladies)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["Maria Dulce Banzon", "Atty Dulce Banzon", "Dulce Banzon", "Dulce"],
  },
  {
    id: "g-35",
    name: "Mrs. Nelissa Vega",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2 — Principal Sponsors (Ladies)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["Nelissa Vega", "Nelissa"],
  },
  {
    id: "g-40",
    name: "Mrs. Ruby Watanabe",
    tableNumber: 2,
    tableLabel: "Table 2",
    tableName: "Table 2 — Principal Sponsors (Ladies)",
    role: "Principal Sponsor",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["Ruby Watanabe", "Ruby"],
  },
  {
    id: "g-73",
    name: "Lasuli Eill David",
    tableNumber: 10,
    tableLabel: "Table 10",
    tableName: "Table 10 — Little Stars & Bearers Family",
    role: "Flower Girl",
    notes: "Not listed in AP Seating Plan.pdf — requires manual verification",
    aliases: ["Lasuli David", "Lasuli Eill", "Lasuli"],
  },
];

/**
 * Format display label for a guest's assigned table (supports VIP 1, VIP 2, and Table 1-16)
 */
export function getGuestTableLabel(guest: GuestInfo): string {
  if (guest.tableLabel) return guest.tableLabel;
  return guest.tableNumber < 0
    ? `VIP ${Math.abs(guest.tableNumber)}`
    : `Table ${guest.tableNumber}`;
}

/**
 * Remove diacritics, punctuation, and extra whitespace for fuzzy matching
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Search guests with predictive matching across names, roles, and aliases
 */
export function searchGuests(query: string, maxResults = 8): GuestInfo[] {
  const cleanQuery = normalizeText(query);
  if (!cleanQuery) return [];

  const terms = cleanQuery.split(/\s+/).filter(Boolean);

  const scored = GUESTS.map((guest) => {
    const normName = normalizeText(guest.name);
    const normRole = normalizeText(guest.role || "");
    const normAliases = (guest.aliases || []).map(normalizeText);

    let score = 0;

    // Exact match gets highest score
    if (normName === cleanQuery) {
      score += 100;
    } else if (normName.startsWith(cleanQuery)) {
      score += 60;
    } else if (normName.includes(cleanQuery)) {
      score += 40;
    }

    // Check aliases
    for (const alias of normAliases) {
      if (alias === cleanQuery) score += 90;
      else if (alias.startsWith(cleanQuery)) score += 50;
      else if (alias.includes(cleanQuery)) score += 30;
    }

    // Check each sub-term
    const allText = `${normName} ${normRole} ${normAliases.join(" ")}`;
    const allTermsMatch = terms.every((term) => allText.includes(term));

    if (allTermsMatch) {
      score += 20 * terms.length;
    }

    // Check role match
    if (normRole.includes(cleanQuery)) {
      score += 15;
    }

    return { guest, score };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.guest.name.localeCompare(b.guest.name))
    .slice(0, maxResults)
    .map((item) => item.guest);
}

/**
 * Get other guests sitting at the same table (companions)
 */
export function getTableCompanions(tableNumber: number, excludeGuestId?: string): GuestInfo[] {
  return GUESTS.filter(
    (g) => g.tableNumber === tableNumber && g.id !== excludeGuestId
  );
}

/**
 * Get table info by number
 */
export function getTableInfo(tableNumber: number): TableInfo | undefined {
  return TABLES.find((t) => t.number === tableNumber);
}

/**
 * Get all tables with their assigned guests
 */
export function getAllTablesWithGuests(): Array<{ table: TableInfo; guests: GuestInfo[] }> {
  return TABLES.map((table) => ({
    table,
    guests: GUESTS.filter((g) => g.tableNumber === table.number),
  }));
}
