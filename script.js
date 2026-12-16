const STORAGE_KEYS = {
  CLICKS: "c3sl_hoclieuso_clicks_v1",
  THEME: "c3sl_hoclieuso_theme_v1"
};

const CATEGORIES = [
  { id: "all", name: "Tất cả môn học", color: "#0969da" },
  { id: "khtn", name: "Khoa học Tự nhiên", color: "#3b82f6" },
  { id: "khxh", name: "Khoa học Xã hội", color: "#e11d48" },
  { id: "nntin", name: "Ngoại ngữ & Tin học", color: "#2563eb" },
  { id: "nttc", name: "Nghệ thuật - Thể chất - HĐTN", color: "#059669" }
];

const monhoc = [
  {
    stt: 1,
    name: "Âm nhạc",
    label: "Học liệu số_Âm nhạc",
    category: "nttc",
    categoryName: "Nghệ thuật - Thể chất - HĐTN",
    color: "#ec4899",
    bgSoft: "rgba(236, 72, 153, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2F%C3%82m%20nh%E1%BA%A1c%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F%C3%82m%20nh%E1%BA%A1c&share=cgqmIFSRlpLuRLfn%5FvSLKTXeEgUDd5XnPMVvm7JezPcZAvATjA",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>`
  },
  {
    stt: 2,
    name: "Công nghệ-CN",
    label: "Học liệu số_CNCN",
    category: "khtn",
    categoryName: "Khoa học Tự nhiên",
    color: "#f59e0b",
    bgSoft: "rgba(245, 158, 11, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FC%C3%B4ng%20ngh%E1%BB%87%5FCN%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FCNCN&share=cgq0pu6%5FoY75TKSBqjfdxrYaEgUDj6WN%2D8shgu6WmLpQIk6%5F5g",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>`
  },
  {
    stt: 3,
    name: "Công nghệ-NN",
    label: "Học liệu số_CNNN",
    category: "khtn",
    categoryName: "Khoa học Tự nhiên",
    color: "#16a34a",
    bgSoft: "rgba(22, 163, 74, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FC%C3%B4ng%20ngh%E1%BB%87%5FNN%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FCNNN&share=cgp50MC%5FDgkfS5xnSC4akmNhEgUDCbntBzZIBCkTMJANxMymbw",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 19V6m0 0c-2.5 0-5 1.5-5 4.5S9.5 15 12 15m0-9c2.5 0 5 1.5 5 4.5S14.5 15 12 15m-6 4h12"/>`
  },
  {
    stt: 4,
    name: "Địa lý",
    label: "Học liệu số_Địa lý",
    category: "khxh",
    categoryName: "Khoa học Xã hội",
    color: "#0ea5e9",
    bgSoft: "rgba(14, 165, 233, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2F%C4%90%E1%BB%8Ba%20l%C3%BD%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F%C4%90%E1%BB%8Ba%20l%C3%BD&share=cgp%5Fi9itD5OdSbLUtHuPyHJqEgUDu4nTlvZQhFzUrksKLjYknA",
    icon: `<circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18"/>`
  },
  {
    stt: 5,
    name: "GDKT_PL",
    label: "Học liệu số_GDKTPL",
    category: "khxh",
    categoryName: "Khoa học Xã hội",
    color: "#6366f1",
    bgSoft: "rgba(99, 102, 241, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FGDKT%5FPL%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FGDKTPL&share=cgrj7ukqJwelRZcfu8h6p0E7EgUDLWTNus077%2DKx6H5dCa9kfQ",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/>`
  },
  {
    stt: 6,
    name: "GDQP-AN",
    label: "Học liệu số_GDQP_AN",
    category: "nttc",
    categoryName: "Nghệ thuật - Thể chất - HĐTN",
    color: "#059669",
    bgSoft: "rgba(5, 150, 105, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FGDQP%5FAN%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FGDQP%5FAN&share=cgod%5FrIgibU4T7W8yHvVt3S0EgUDhgz7yRqj%2D%5F%5FNvhZpSKDeyw",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>`
  },
  {
    stt: 7,
    name: "GDTC",
    label: "Học liệu số_GDTC",
    category: "nttc",
    categoryName: "Nghệ thuật - Thể chất - HĐTN",
    color: "#ea580c",
    bgSoft: "rgba(234, 88, 12, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FGDTC%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FGDTC&share=cgqqNHdF2gW2R5Uj5MB%5FgRgZEgUDsjEDdelh2L6RqoaMlkNpzQ",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>`
  },
  {
    stt: 8,
    name: "Hóa học",
    label: "Học liệu số_Hóa học",
    category: "khtn",
    categoryName: "Khoa học Tự nhiên",
    color: "#8b5cf6",
    bgSoft: "rgba(139, 92, 246, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FH%C3%B3a%20h%E1%BB%8Dc%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FH%C3%B3a%20h%E1%BB%8Dc&share=cgq7%2DSRMsIhwQY%5FpvYQdxt1XEgUDYX2ZzUwniSTnHeVgK%5FD5tQ",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-4 0v5.5L5.5 18A2 2 0 007.2 21h9.6a2 2 0 001.7-3L13 8.5V3"/>`
  },
  {
    stt: 9,
    name: "Lịch sử",
    label: "Học liệu số_Lịch sử",
    category: "khxh",
    categoryName: "Khoa học Xã hội",
    color: "#b45309",
    bgSoft: "rgba(180, 83, 9, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FL%E1%BB%8Bch%20s%E1%BB%AD%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FL%E1%BB%8Bch%20s%E1%BB%AD&share=cgpGLrBOrfELS7qzhBP9GRR1EgUDu60QFspqLFFn8oyjNHYKbw",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>`
  },
  {
    stt: 10,
    name: "Ngoại ngữ_Tiếng Anh",
    label: "Học liệu số_Tiếng Anh",
    category: "nntin",
    categoryName: "Ngoại ngữ & Tin học",
    color: "#2563eb",
    bgSoft: "rgba(37, 99, 235, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FNgo%E1%BA%A1i%20ng%E1%BB%AF%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FTi%E1%BA%BFng%20Anh&share=cgr9%5Fky8Z00zTIhvmvX5Z%2DJfEgUDEbuBmZyvh%5F7vWW4c%2DuWvLw",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>`
  },
  {
    stt: 11,
    name: "Ngữ văn",
    label: "Học liệu số_Ngữ văn",
    category: "khxh",
    categoryName: "Khoa học Xã hội",
    color: "#e11d48",
    bgSoft: "rgba(225, 29, 72, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FNg%E1%BB%AF%20v%C4%83n%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FNg%E1%BB%AF%20v%C4%83n&share=cgppHHGhkdTUSolytTitId2nEgUDRfP78PoO2GYfZ%5FfKAf9C4A",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>`
  },
  {
    stt: 12,
    name: "Sinh học",
    label: "Học liệu số_Sinh học",
    category: "khtn",
    categoryName: "Khoa học Tự nhiên",
    color: "#10b981",
    bgSoft: "rgba(16, 185, 129, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FSinh%20h%E1%BB%8Dc%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FSinh%20h%E1%BB%8Dc&share=cgppuBz%5FYKBoQaERf3b24MWUEgUDrI8FXzubUcXlbfVXs6GJ4Q",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18m-4-15c2 2 6 2 8 0M8 12c2 2 6 2 8 0M8 18c2-2 6-2 8 0"/>`
  },
  {
    stt: 13,
    name: "Tin học",
    label: "Học liệu số_Tin học",
    category: "nntin",
    categoryName: "Ngoại ngữ & Tin học",
    color: "#0284c7",
    bgSoft: "rgba(2, 132, 199, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FTin%20h%E1%BB%8Dc%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FTin%20h%E1%BB%8Dc&share=cgpjKQkrpXfiTLJII04I%2D3M9EgUD9mB9B6qOMG5dGYQ2CnXTYQ",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>`
  },
  {
    stt: 14,
    name: "Toán học",
    label: "Học liệu số_Toán học",
    category: "khtn",
    categoryName: "Khoa học Tự nhiên",
    color: "#3b82f6",
    bgSoft: "rgba(59, 130, 246, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FTo%C3%A1n%20h%E1%BB%8Dc%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FTo%C3%A1n%20h%E1%BB%8Dc&share=cgreCfrnCRUQTamVWVRRDuSCEgUDLVeNhS%5Fg6UACs7C6KxkNrw",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M9 7v11m6-11v11M7 18h10"/>`
  },
  {
    stt: 15,
    name: "HĐ TN_HN",
    label: "Học liệu số_HĐ TN_HN",
    category: "nttc",
    categoryName: "Nghệ thuật - Thể chất - HĐTN",
    color: "#14b8a6",
    bgSoft: "rgba(20, 184, 166, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FH%C4%90%20TN%2DHN%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FH%C4%90%20TN%5FHN&share=cgrwuMqV25UVSbaCQ2SpiP9rEgUDL8WOVD3HbFecy4EFFED%5FQg",
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>`
  },
  {
    stt: 16,
    name: "Vật lý",
    label: "Học liệu số_Vật lý",
    category: "khtn",
    categoryName: "Khoa học Tự nhiên",
    color: "#7c3aed",
    bgSoft: "rgba(124, 58, 237, 0.12)",
    url: "https://thptluongsonpt-my.sharepoint.com/:f:/r/personal/admin_thptluongsonpt_onmicrosoft_com/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fadmin%5Fthptluongsonpt%5Fonmicrosoft%5Fcom%2FDocuments%2FC3SL%5FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5F2026%2D2027%2FV%E1%BA%ADt%20l%C3%AD%2FH%E1%BB%8Dc%20li%E1%BB%87u%20s%E1%BB%91%5FV%E1%BA%ADt%20l%C3%BD&share=cgpS6nvNlfeVSJ5qSu13%5F%5FFCEgUDwl9ug8gdoBPqC8OMUCdJdA",
    icon: `<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(150 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)"/>`
  }
];

const state = {
  items: monhoc,
  clicks: {},
  filters: {
    category: "all",
    search: "",
    sort: "stt"
  },
  theme: "light"
};

const elements = {};
let lastFocusedBeforeModal = null;

function cacheElements() {
  elements.categoryNav = document.getElementById("category-nav");
  elements.mobileCategoryBar = document.getElementById("mobile-category-bar");
  elements.sidebarTotalBadge = document.getElementById("sidebar-total-badge");
  elements.statTotalSubjects = document.getElementById("stat-total-subjects");
  elements.statVisibleSubjects = document.getElementById("stat-visible-subjects");
  elements.statFilterLabel = document.getElementById("stat-filter-label");
  elements.statTotalClicks = document.getElementById("stat-total-clicks");
  elements.statTopSubject = document.getElementById("stat-top-subject");
  elements.statTopClicks = document.getElementById("stat-top-clicks");
  elements.searchInput = document.getElementById("search-input");
  elements.clearSearchBtn = document.getElementById("clear-search-btn");
  elements.sortSelect = document.getElementById("sort-select");
  elements.sectionHeading = document.getElementById("section-heading");
  elements.sectionCount = document.getElementById("section-count");
  elements.subjectGrid = document.getElementById("subject-grid");
  elements.emptyState = document.getElementById("empty-state");
  elements.resetFiltersBtn = document.getElementById("reset-filters-btn");
  elements.resetStatsBtn = document.getElementById("reset-stats-btn");
  elements.themeToggleBtn = document.getElementById("theme-toggle-btn");
  elements.themeIcon = document.getElementById("theme-icon");
  elements.themeLabel = document.getElementById("theme-label");
  elements.confirmModal = document.getElementById("confirm-modal");
  elements.modalCloseBtn = document.getElementById("modal-close-btn");
  elements.modalCancelBtn = document.getElementById("modal-cancel-btn");
  elements.modalConfirmBtn = document.getElementById("modal-confirm-btn");
  elements.toastContainer = document.getElementById("toast-container");
}

function init() {
  cacheElements();
  loadData();
  applyTheme();
  bindEvents();
  render();
}

function loadData() {
  state.clicks = loadClicksFromStorage();
  state.theme = loadThemeFromStorage();
}

function loadClicksFromStorage() {
  const initial = {};
  for (const item of state.items) {
    initial[item.stt] = 0;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLICKS);
    if (!raw) {
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      for (const item of state.items) {
        const count = Number(parsed[item.stt]);
        initial[item.stt] = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
      }
    }
  } catch (error) {
    console.error("Không thể đọc dữ liệu lượt click:", error);
  }
  return initial;
}

function saveClicksToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.CLICKS, JSON.stringify(state.clicks));
  } catch (error) {
    console.error("Không thể lưu lượt click:", error);
    showToast("Không thể lưu lượt click vào trình duyệt.");
  }
}

function loadThemeFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch (error) {
    console.error("Không thể đọc thiết lập giao diện:", error);
  }
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function saveThemeToStorage(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error("Không thể lưu thiết lập giao diện:", error);
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const isDark = state.theme === "dark";
  elements.themeLabel.textContent = isDark ? "Tối" : "Sáng";
  elements.themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Đang dùng giao diện tối, nhấn để chuyển sáng" : "Đang dùng giao diện sáng, nhấn để chuyển tối"
  );
  elements.themeIcon.innerHTML = isDark
    ? `<path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>`
    : `<circle cx="12" cy="12" r="4"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>`;
}

function bindEvents() {
  elements.categoryNav.addEventListener("click", handleCategoryClick);
  elements.mobileCategoryBar.addEventListener("click", handleCategoryClick);

  elements.searchInput.addEventListener("input", (event) => {
    state.filters.search = event.target.value;
    renderMain();
    renderStatus();
  });

  elements.clearSearchBtn.addEventListener("click", () => {
    state.filters.search = "";
    elements.searchInput.value = "";
    elements.searchInput.focus();
    renderMain();
    renderStatus();
  });

  elements.sortSelect.addEventListener("change", (event) => {
    state.filters.sort = event.target.value;
    renderMain();
  });

  elements.resetFiltersBtn.addEventListener("click", () => {
    state.filters.category = "all";
    state.filters.search = "";
    elements.searchInput.value = "";
    render();
  });

  elements.subjectGrid.addEventListener("click", handleRepoLinkClick);
  elements.subjectGrid.addEventListener("auxclick", (event) => {
    if (event.button === 1) {
      handleRepoLinkClick(event);
    }
  });

  elements.themeToggleBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveThemeToStorage(state.theme);
    applyTheme();
  });

  elements.resetStatsBtn.addEventListener("click", openConfirmModal);
  elements.modalCloseBtn.addEventListener("click", closeConfirmModal);
  elements.modalCancelBtn.addEventListener("click", closeConfirmModal);
  elements.confirmModal.addEventListener("click", (event) => {
    if (event.target === elements.confirmModal) {
      closeConfirmModal();
    }
  });
  elements.modalConfirmBtn.addEventListener("click", confirmResetClicks);

  document.addEventListener("keydown", handleGlobalKeydown);
}

function handleCategoryClick(event) {
  const button = event.target.closest("[data-category]");
  if (!button) {
    return;
  }
  const category = button.dataset.category;
  if (!category || category === state.filters.category) {
    return;
  }
  state.filters.category = category;
  renderCategories();
  renderMain();
  renderStatus();
}

function handleRepoLinkClick(event) {
  const link = event.target.closest("a[data-subject-stt]");
  if (!link) {
    return;
  }
  const stt = Number(link.dataset.subjectStt);
  const subject = state.items.find((item) => item.stt === stt);
  if (!subject) {
    return;
  }

  const nextCount = (state.clicks[stt] || 0) + 1;
  state.clicks[stt] = nextCount;
  saveClicksToStorage();

  // Cập nhật trực tiếp badge của thẻ đang bấm để giữ nguyên focus trên link
  const card = link.closest(".subject-card");
  if (card) {
    const counterEl = card.querySelector("[data-click-count]");
    if (counterEl) {
      counterEl.textContent = formatClickLabel(nextCount);
      counterEl.closest(".click-counter")?.classList.add("has-clicks");
    }
  }

  renderStatus();
  if (state.filters.sort === "clicks-desc") {
    renderMain();
  }
  showToast(`Đang mở "${subject.name}" (lượt #${nextCount})`);
}

function handleGlobalKeydown(event) {
  if (event.key === "Escape" && !elements.confirmModal.hidden) {
    closeConfirmModal();
    return;
  }

  if (
    event.key === "/" &&
    document.activeElement !== elements.searchInput &&
    elements.confirmModal.hidden &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName || "")
  ) {
    event.preventDefault();
    elements.searchInput.focus();
  }
}

function openConfirmModal() {
  lastFocusedBeforeModal = document.activeElement;
  elements.confirmModal.hidden = false;
  elements.modalCancelBtn.focus();
}

function closeConfirmModal() {
  elements.confirmModal.hidden = true;
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
  }
}

function confirmResetClicks() {
  for (const item of state.items) {
    state.clicks[item.stt] = 0;
  }
  saveClicksToStorage();
  closeConfirmModal();
  renderMain();
  renderStatus();
  showToast("Đã đặt lại toàn bộ số lượt click về 0.");
}

function normalizeVietnamese(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function getFilteredItems() {
  const query = normalizeVietnamese(state.filters.search);
  const filtered = state.items.filter((item) => {
    const matchesCategory =
      state.filters.category === "all" || item.category === state.filters.category;
    if (!matchesCategory) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = normalizeVietnamese(`${item.name} ${item.label} ${item.categoryName}`);
    return haystack.includes(query);
  });

  const sorted = [...filtered];
  if (state.filters.sort === "clicks-desc") {
    sorted.sort((a, b) => {
      const diff = (state.clicks[b.stt] || 0) - (state.clicks[a.stt] || 0);
      return diff !== 0 ? diff : a.stt - b.stt;
    });
  } else if (state.filters.sort === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  } else {
    sorted.sort((a, b) => a.stt - b.stt);
  }

  return sorted;
}

function getCategoryCount(categoryId) {
  if (categoryId === "all") {
    return state.items.length;
  }
  return state.items.filter((item) => item.category === categoryId).length;
}

function formatClickLabel(count) {
  return `${count} lượt mở`;
}

function render() {
  renderCategories();
  renderMain();
  renderStatus();
}

function renderCategories() {
  elements.sidebarTotalBadge.textContent = String(state.items.length);

  const sidebarFrag = document.createDocumentFragment();
  const mobileFrag = document.createDocumentFragment();

  for (const category of CATEGORIES) {
    const isActive = state.filters.category === category.id;
    const count = getCategoryCount(category.id);

    // Desktop sidebar button
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `category-item${isActive ? " is-active" : ""}`;
    btn.dataset.category = category.id;
    btn.setAttribute("aria-pressed", String(isActive));

    const left = document.createElement("span");
    left.className = "category-item-main";

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.backgroundColor = category.color;

    const label = document.createElement("span");
    label.className = "category-item-name";
    label.textContent = category.name;

    left.append(dot, label);

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = String(count);

    btn.append(left, badge);
    sidebarFrag.appendChild(btn);

    // Mobile pill button
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `mobile-pill${isActive ? " is-active" : ""}`;
    pill.dataset.category = category.id;
    pill.setAttribute("aria-pressed", String(isActive));

    const pillDot = document.createElement("span");
    pillDot.className = "category-dot";
    pillDot.style.backgroundColor = category.color;

    const pillLabel = document.createElement("span");
    pillLabel.textContent = `${category.name} (${count})`;

    pill.append(pillDot, pillLabel);
    mobileFrag.appendChild(pill);
  }

  elements.categoryNav.replaceChildren(sidebarFrag);
  elements.mobileCategoryBar.replaceChildren(mobileFrag);
}

function renderMain() {
  const filtered = getFilteredItems();
  const hasSearch = Boolean(state.filters.search.trim());
  elements.clearSearchBtn.hidden = !hasSearch;

  const activeCategory = CATEGORIES.find((cat) => cat.id === state.filters.category);
  elements.sectionHeading.textContent = activeCategory ? activeCategory.name : "Danh sách môn học";
  elements.sectionCount.textContent = `${filtered.length} kho lưu trữ`;

  if (filtered.length === 0) {
    elements.subjectGrid.replaceChildren();
    elements.subjectGrid.hidden = true;
    elements.emptyState.hidden = false;
    return;
  }

  elements.subjectGrid.hidden = false;
  elements.emptyState.hidden = true;

  const frag = document.createDocumentFragment();
  for (const item of filtered) {
    frag.appendChild(createSubjectCard(item));
  }
  elements.subjectGrid.replaceChildren(frag);
}

function createSubjectCard(item) {
  const clicks = state.clicks[item.stt] || 0;

  const card = document.createElement("article");
  card.className = "subject-card";

  // Top row
  const top = document.createElement("div");
  top.className = "subject-card-top";

  const identity = document.createElement("div");
  identity.className = "subject-identity";

  const iconBox = document.createElement("div");
  iconBox.className = "subject-icon";
  iconBox.style.setProperty("--subject-color", item.color);
  iconBox.style.setProperty("--subject-bg", item.bgSoft);
  iconBox.setAttribute("aria-hidden", "true");

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.75");
  svg.innerHTML = item.icon;
  iconBox.appendChild(svg);

  const headings = document.createElement("div");
  headings.className = "subject-headings";

  const nameEl = document.createElement("h3");
  nameEl.className = "subject-name";
  nameEl.textContent = item.name;

  const labelEl = document.createElement("p");
  labelEl.className = "subject-label";
  labelEl.textContent = item.label;
  labelEl.title = item.label;

  headings.append(nameEl, labelEl);
  identity.append(iconBox, headings);

  const sttBadge = document.createElement("span");
  sttBadge.className = "subject-stt";
  sttBadge.textContent = `#${String(item.stt).padStart(2, "0")}`;

  top.append(identity, sttBadge);

  // Meta row: category + click count
  const meta = document.createElement("div");
  meta.className = "subject-meta";

  const categoryTag = document.createElement("span");
  categoryTag.className = "subject-category-tag";

  const dot = document.createElement("span");
  dot.className = "category-dot";
  dot.style.backgroundColor = item.color;

  const catText = document.createElement("span");
  catText.textContent = item.categoryName;
  categoryTag.append(dot, catText);

  const counter = document.createElement("span");
  counter.className = `click-counter${clicks > 0 ? " has-clicks" : ""}`;
  counter.title = "Số lượt mở kho học liệu trên trình duyệt này";

  const eyeSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  eyeSvg.setAttribute("viewBox", "0 0 24 24");
  eyeSvg.setAttribute("fill", "none");
  eyeSvg.setAttribute("stroke", "currentColor");
  eyeSvg.setAttribute("stroke-width", "1.9");
  eyeSvg.setAttribute("aria-hidden", "true");
  eyeSvg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>`;

  const countText = document.createElement("span");
  countText.dataset.clickCount = String(item.stt);
  countText.textContent = formatClickLabel(clicks);

  counter.append(eyeSvg, countText);
  meta.append(categoryTag, counter);

  // Footer link
  const footer = document.createElement("div");
  footer.className = "subject-footer";

  const link = document.createElement("a");
  link.className = "subject-open-link";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.dataset.subjectStt = String(item.stt);
  link.setAttribute("aria-label", `Mở kho học liệu ${item.name} trong tab mới`);

  const linkText = document.createElement("span");
  linkText.textContent = "Mở kho học liệu";

  const extSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  extSvg.setAttribute("viewBox", "0 0 24 24");
  extSvg.setAttribute("fill", "none");
  extSvg.setAttribute("stroke", "currentColor");
  extSvg.setAttribute("stroke-width", "1.9");
  extSvg.setAttribute("aria-hidden", "true");
  extSvg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>`;

  link.append(linkText, extSvg);
  footer.appendChild(link);

  card.append(top, meta, footer);
  return card;
}

function renderStatus() {
  const visibleCount = getFilteredItems().length;
  const activeCategory = CATEGORIES.find((cat) => cat.id === state.filters.category);
  const totalClicks = Object.values(state.clicks).reduce((sum, val) => sum + val, 0);

  let topSubject = null;
  let maxClicks = 0;
  for (const item of state.items) {
    const count = state.clicks[item.stt] || 0;
    if (count > maxClicks) {
      maxClicks = count;
      topSubject = item;
    }
  }

  elements.statTotalSubjects.textContent = String(state.items.length);
  elements.statVisibleSubjects.textContent = String(visibleCount);
  elements.statFilterLabel.textContent = activeCategory ? activeCategory.name : "Tất cả môn học";
  elements.statTotalClicks.textContent = String(totalClicks);

  if (topSubject && maxClicks > 0) {
    elements.statTopSubject.textContent = topSubject.name;
    elements.statTopSubject.title = topSubject.name;
    elements.statTopClicks.textContent = `${maxClicks} lượt click`;
  } else {
    elements.statTopSubject.textContent = "Chưa có dữ liệu";
    elements.statTopSubject.removeAttribute("title");
    elements.statTopClicks.textContent = "0 lượt click";
  }

  elements.resetStatsBtn.disabled = totalClicks === 0;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  elements.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2800);
}

document.addEventListener("DOMContentLoaded", init);
