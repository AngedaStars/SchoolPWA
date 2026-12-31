"use strict";
const ICONS={"Circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","Save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","Library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","Club":"<path d=\"M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z\"/><path d=\"M12 17.66L12 22\"/>","Sunrise":"<path d=\"M12 2v8\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m8 6 4-4 4 4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>","Sunset":"<path d=\"M12 10V2\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m16 6-4 4-4-4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>","Download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","Contact":"<path d=\"M16 2v2\"/><path d=\"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"11\" r=\"3\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/>","MessageCircle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","Copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","SlidersHorizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","Upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","Edit":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>","Pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","Delete":"<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\"/><path d=\"m12 9 6 6\"/><path d=\"m18 9-6 6\"/>","Type":"<path d=\"M12 4v16\"/><path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\"/><path d=\"M9 20h6\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","Clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","CalendarClock":"<path d=\"M16 14v2.2l1.6 1\"/><path d=\"M16 2v4\"/><path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"/><path d=\"M3 10h5\"/><path d=\"M8 2v4\"/><circle cx=\"16\" cy=\"16\" r=\"6\"/>","View":"<path d=\"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2\"/><path d=\"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><path d=\"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0\"/>","Receipt":"<path d=\"M12 17V7\"/><path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\"/><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>","Landmark":"<path d=\"M10 18v-7\"/><path d=\"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>","ChartColumn":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","Code":"<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>","Briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","Component":"<path d=\"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/><path d=\"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/>","Section":"<path d=\"M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0\"/><path d=\"M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","Bed":"<path d=\"M2 4v16\"/><path d=\"M2 8h18a2 2 0 0 1 2 2v10\"/><path d=\"M2 17h20\"/><path d=\"M6 8v9\"/>","LayoutDashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","GraduationCap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","UsersRound":"<path d=\"M18 21a8 8 0 0 0-16 0\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>","School":"<path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M18 4.933V21\"/><path d=\"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6\"/><path d=\"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11\"/><path d=\"M6 4.933V21\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>","CalendarCheck":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","Banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>","Building2":"<path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>","MessagesSquare":"<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\"/><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\"/>","ChartNoAxesCombined":"<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>","Settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","LogOut":"<path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>","PanelLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/>","Search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","Database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","Cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>","Bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","Clock3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>","UserRoundPlus":"<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M19 16v6\"/><path d=\"M22 19h-6\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","UserPlus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>","CalendarPlus":"<path d=\"M16 19h6\"/><path d=\"M16 2v4\"/><path d=\"M19 16v6\"/><path d=\"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5\"/><path d=\"M3 10h18\"/><path d=\"M8 2v4\"/>","Import":"<path d=\"M12 3v12\"/><path d=\"m8 11 4 4 4-4\"/><path d=\"M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","Users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","BedDouble":"<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/><path d=\"M12 4v6\"/><path d=\"M2 18h20\"/>","UserCheck":"<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","Armchair":"<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","Trash2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","ChevronLeft":"<path d=\"m15 18-6-6 6-6\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","Mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","Reply":"<path d=\"M20 18v-2a4 4 0 0 0-4-4H4\"/><path d=\"m9 17-5-5 5-5\"/>","Phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","RefreshCw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","KeyRound":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","DatabaseBackup":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 12a9 3 0 0 0 5 2.69\"/><path d=\"M21 9.3V5\"/><path d=\"M3 5v14a9 3 0 0 0 6.47 2.88\"/><path d=\"M12 12v4h4\"/><path d=\"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16\"/>","MonitorSmartphone":"<path d=\"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8\"/><path d=\"M10 19v-3.96 3.15\"/><path d=\"M7 19h5\"/><rect width=\"6\" height=\"10\" x=\"16\" y=\"12\" rx=\"2\"/>","UserRound":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","Megaphone":"<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/><path d=\"M8 6v8\"/>","LogIn":"<path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/>"};
const CREST="icon-192.png";
const SCHOOL_PROJECT={"url":"https://pzbqyhcmmilirwbqufry.supabase.co","key":"sb_publishable_eJIWnGuLf-w8iYY_riuLbQ_7_Po1SQX"};
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => crypto.randomUUID?.() || [...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
const numberFormat=new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
const num = n => numberFormat.format(Number(n||0));
const money = n => 'UGX '+num(n);
const ugDay = new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Kampala',year:'numeric',month:'2-digit',day:'2-digit'});const isoDay=d=>ugDay.format(d);
const today = () => isoDay(new Date());
const asDate = x=>new Date(String(x).slice(0,10)+'T12:00:00Z');
const dateOffset = (n,from=today()) => isoDay(new Date(asDate(from).getTime()+86400000*n));
const dateFormats=new Map();
function fmtDate(s,options={day:'numeric',month:'short',year:'numeric'}){
 const date=s&&asDate(s);
 if(!date||!Number.isFinite(+date))return '—';
 const key=JSON.stringify(options);
 if(!dateFormats.has(key))dateFormats.set(key,new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Kampala',...options}));
 return dateFormats.get(key).format(date);
}
const defaultSettings = () => ({id:'school',name:'Angeda Stars Nursery & Primary School',location:'Nakawuka, Lugombya Zone, Wakiso District, Uganda',motto:'Modelling Excellence',email:'',phone:'',term:'Term '+Math.ceil(Number(today().slice(5,7))/4),year:today().slice(0,4)});
const config = () => ({...defaultSettings(),...db.settings[0]});
const kinds='feeimports feeannotations termplans students teachers classes attendance marks lessons timetable invoices payments accounts entries budgets bursaries payroll fees settings events notices boarding medical meals transport assets stock procurement stafflogs admissions parents messages library conduct grading staffattendance rollcall dorms routes'.split(' ');
const blank=()=>Object.fromEntries(kinds.map(k=>[k,[]]));
// Saving, changing access or changing register filters replaces the affected arrays.
// Keys are weak so an old view cannot keep its records alive.
const registerIndexes=new WeakMap();
function byId(kind,id){
 const rows=db[kind];
 if(!rows||id==null)return;
 if(rows.length<32)return rows.find(row=>row.id===id);
 let index=registerIndexes.get(rows);
 if(!index){
  index=new Map();
  for(const row of rows)if(!index.has(row.id))index.set(row.id,row);
  registerIndexes.set(rows,index);
 }
 return index.get(id);
}
let seenNotices = [];
let db=blank(), user=null, mode='', rights=[], readable=[], busy=false, route='home', routeParams={}, lastInput=Date.now(), activityTimer, menuAction=null;
const can = k=> !!user&&mode==='cloud'&&rights.includes(k);
const canRegisterClass=id=>can('attendance')&&(user.role==='admin'||(user.role==='teacher'&&Array.isArray(user.registerClassIds)&&user.registerClassIds.includes(id)));
const sees = k=> !!user&&mode==='cloud'&&readable.includes(k);
const family = ()=>['parent','learner'].includes(user?.role);
ICONS.Fingerprint='<path d="M4 5.7a10.8 10.8 0 0 1 16 .1M1.8 13C2 8.1 6.5 5 12 5s10.1 3.8 10.2 9M5.2 16.7c.7-1.4.2-3.9 1.2-5.6a6.4 6.4 0 0 1 11.8 2.6c.2 1.8.6 3.3 1.5 4.6M7.6 20a14 14 0 0 0 1.5-5.6c0-3.8 5.7-3.8 5.7-.1 0 2 .5 4.2 1.8 6M12 14.9c0 2.4-.5 4.9-1.5 7.1"/>';
const icon = (name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||ICONS.Circle)+'</svg>';
const badge = (s,c='green')=>'<span class="badge '+esc(c)+'">'+esc(s)+'</span>';
const chip = (name,c='blue',size=20)=>'<span class="chip '+c+'">'+icon(name,size)+'</span>';
function avatar(r){
 const kind=r?._hasPhoto&&(byId('students',r.id)===r?'students':byId('teachers',r.id)===r?'teachers':'');
 const a=String(r?.name||'?'),i=a.trim().split(/\s+/).map(x=>x[0]||'?').slice(0,2).join('').toUpperCase(),c=['purple','blue','green','rose','amber','cyan'][a.charCodeAt(0)%6];
 if(r&&byId('teachers',r.id)===r&&!sampleRow(r)&&sees('teachers')&&!user.isSample)
   return '<span class="avatar '+c+'" data-portrait="'+esc(r.id)+'" data-initials="'+esc(i)+'">'+esc(i)+'</span>';
 return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(r?.photo||'')?'<img alt="" class="avatar" src="'+r.photo+'">':'<span class="avatar '+c+'" '+(kind?'data-kind="'+kind+'" data-face="'+esc(r.id)+'"':'')+'>'+esc(i)+'</span>';
}
const action=(key,label,ico='',cls='btn',attr='')=>'<button type="button" class="'+cls+'" data-act="'+esc(key)+'" '+attr+'>'+(ico?icon(ico):'')+esc(label)+'</button>';
const tool=(key,title,ic)=>action(key,'',ic,'iconbtn','title="'+esc(title)+'" aria-label="'+esc(title)+'"');
const pageHead=(title,desc,actions='')=>'<div class="pagehead"><div><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div><div class="bar">'+actions+'</div></div>';
const footer=(label='Save',ic='Check')=>'<div class="actions">'+action('close','Cancel')+'<button type="submit" class="btn primary">'+icon(ic)+esc(label)+'</button></div>';
function toast(text){
 const node=$('#toast');node.textContent=text;node.hidden=false;$('#dialog[open]')?.append(node);
 clearTimeout(activityTimer);activityTimer=setTimeout(()=>node.hidden=true,4600);
}
function setContents(target,...nodes){
 if(target.replaceChildren)return target.replaceChildren(...nodes);
 target.textContent='';
 if(nodes.length)target.append(...nodes)
}
function modal(title,html,wide=false){
 const el=$('#dialog');closeMenu();document.body.append($('#toast'));
 el.className=(wide?'wide ':'')+(/^(Add |Edit |Recent activity|School calendar|Student details|Staff member details|Event details)/.test(title)?'sheet':'');el.innerHTML='<div class="modalhead"><h2 id="modaltitle">'+esc(title)+'</h2>'+tool('close','Close','X')+'</div><div class="modalbody">'+html+'</div>';
 if(!el.open) el.showModal();el.scrollTop=0;
}
function closeModal(){if(removingSamples&&user)return;document.body.append($('#toast'));const d=$('#dialog');d.close();setContents(d)}
function confirmDo(title,desc,fn,label='Confirm',danger=false){
 modal(title,'<p class="explain">'+esc(desc)+'</p><div class="actions">'+action('close','Cancel')+'<button type="button" id="confirmed" class="btn '+(danger?'danger':'primary')+'">'+esc(label)+'</button></div>');
 $('#confirmed').onclick=fn;
}
function download(name,body,type='text/plain'){
 const a=document.createElement('a');a.href=URL.createObjectURL(body instanceof Blob?body:new Blob([body],{type}));a.download=name.replace(/[^a-zA-Z0-9_ .-]/g,'_');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
// Local spreadsheet export. Text is written as inline text, never as formulas or links.
function workbookBytes(rows) {
 const xml = x=>String(x??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const ns='http://schemas.openxmlformats.org/',schema=ns+'spreadsheetml/2006/main', rel=ns+'officeDocument/2006/relationships';
 const head='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const relate=arr=>'<Relationships xmlns="'+ns+'package/2006/relationships">'+arr.map(([t,p],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rel+'/'+t+'" Target="'+p+'"/>').join('')+'</Relationships>';
 const col=n=>n<26?String.fromCharCode(65+n):col(Math.floor(n/26)-1)+col(n%26);
 const widths=[];
 const body=rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>{
  const numeric=Number.isFinite(v)&&Math.abs(v)<1e15;
  const a=String(v??''); if(a.length>32767)throw Error('A cell exceeds the Excel text limit. Use CSV.');
  widths[j]=Math.min(62,Math.max(widths[j]||12,a.length+4));
  return '<c r="'+col(j)+(i+1)+'" s="'+(!i?1:0)+'" '+(numeric?'t="n"><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+xml(a)+'</t></is>')+'</c>'
 }).join('')+'</row>').join('');
 const parts={
 '[Content_Types].xml':'<Types xmlns="'+ns+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+[['workbook','sheet.main'],['styles','styles'],['worksheets/sheet1','worksheet']].map(([p,t])=>'<Override PartName="/xl/'+p+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.'+t+'+xml"/>').join('')+'</Types>',
 '_rels/.rels':relate([['officeDocument','xl/workbook.xml']]),
 'xl/workbook.xml':'<workbook xmlns="'+schema+'" xmlns:r="'+rel+'"><sheets><sheet name="Angeda Stars" sheetId="1" r:id="rId1"/></sheets></workbook>',
 'xl/_rels/workbook.xml.rels':relate([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]),
 'xl/styles.xml':'<styleSheet xmlns="'+schema+'"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF801A3B"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf xfId="0" numFmtId="0" fontId="0" fillId="0" borderId="0"><alignment wrapText="1" vertical="top"/></xf><xf xfId="0" numFmtId="0" fontId="1" fillId="2" borderId="0" applyFill="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
 'xl/worksheets/sheet1.xml':'<worksheet xmlns="'+schema+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+widths.map((w,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+body+'</sheetData>'+(rows.length>1&&widths.length?'<autoFilter ref="A1:'+col(widths.length-1)+rows.length+'"/>':'')+'</worksheet>'
 };
 const table=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n&1?0xedb88320:0)^(n>>>1);return n});
 const u=n=>[n&255,(n>>>8)&255],l=n=>[...u(n),...u(n>>>16)],enc=new TextEncoder();
 const files=[],index=[]; let offset=0;
 for(const [path,data] of Object.entries(parts)){
  const name=enc.encode(path), raw=enc.encode(head+data);let check=-1;
  for(const b of raw)check=(check>>>8)^table[(check^b)&255];
  const info=[20,0,0,0,0,0,0,0,33,0,...l(~check),...l(raw.length),...l(raw.length),...u(name.length),0,0];
  const start=new Uint8Array([80,75,3,4,...info,...name]);
  files.push(start,raw);
  index.push(80,75,1,2,20,0,...info,0,0,0,0,0,0,0,0,0,0,...l(offset),...name);
  offset+=start.length+raw.length;
 }
 const n=files.length/2;
 return [...files,new Uint8Array([...index,80,75,5,6,0,0,0,0,...u(n),...u(n),...l(index.length),...l(offset),0,0])]
}
function exportXlsx(filename,rows){
 if(!user||enforceIdle())return;
 try{
  download(filename.replace(/\.(csv|xlsx)$/i,'')+'.xlsx',new Blob(workbookBytes(rows),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}))
 }catch(err){toast(err.message)}
}
function canFile(k,r){
 return user&&['head','deputy','director','admin'].includes(user.role)&&['students','admissions'].includes(k)&&sees(k)&&r&&!sampleRow(r)
}
async function admissionFiles(k,id){
 const owner=user,r=byId(k,id);if(!canFile(k,r))return;
 const current=()=>user===owner&&$('#supportFiles')?.dataset.person===k+':'+id&&$('#dialog').open;
 const call=(action,data)=>Cloud.secure(action,{kind:k,id,rev:r._rev,...data});
 modal('Supporting documents','<section class="stack" id="supportFiles" data-person="'+esc(k+':'+id)+'">Loading files…</section>');
 const show=rows=>{
  if(!current())return;
  const box=$('#supportFiles');
  box.innerHTML='<h3>'+esc(r.name)+'</h3><p class="muted small">Private scans for authorised school leaders. Each upload and view is logged. Only add necessary pages. Saved scans are retained with this record.</p>'+
    rows.map((f,i)=>'<button class="btn" data-scan="'+i+'">'+icon('FileText')+esc(f.label)+' · '+esc(fmtDate(f.date))+'</button>').join('')+
    '<div id="scanPreview"></div>'+(can(k)&&rows.length<6?'<form class="stack" id="fileForm"><label>Description<input required name="caption" maxlength="90" placeholder="e.g. Previous school report"></label><label>Scan or photo<input type="file" name="scan" accept="image/jpeg,image/png,image/webp" required></label><button class="btn primary">Save private copy</button></form>':'')+'<div class="actions">'+action('close','Close')+'</div>';
  for(const btn of box.querySelectorAll('[data-scan]'))btn.onclick=async()=>{
   if(!current()||enforceIdle())return;
   btn.disabled=true;
   try{
    const row=await call('document-read',{file:rows[Number(btn.dataset.scan)].file});
    if(!current()||!/^[a-zA-Z0-9+/=]+$/.test(row.jpeg))return;
    const im=new Image();im.alt=row.label;im.style.width='100%';im.src='data:image/jpeg;base64,'+row.jpeg;setContents($('#scanPreview'),im)
   }catch(e){if(current())toast(e.message)}finally{btn.disabled=false}
  };
  const form=$('#fileForm');
  if(form)form.onsubmit=async e=>{
   e.preventDefault();if(!current()||enforceIdle())return;
   const btn=form.querySelector('button');if(btn.disabled)return;btn.disabled=true;
   try{
    const label=form.elements.caption.value.trim();if(!label)throw Error('Enter a description.');
    const jpeg=(await preparePortrait(form.elements.scan.files[0],true)).split(',')[1];if(!current())return;
    show(await call('document-store',{label,jpeg}));if(current())toast('Supporting document saved.')
   }catch(err){if(current())toast(err.message)}finally{btn.disabled=false}
  }
 };
 try{show(await call('document-list',{}))}catch(e){if(current())$('#supportFiles').textContent=e.message}
}
async function publicAdmission(){
 if(user)return;
 modal('Apply for admission','<div id="applyPanel" class="stack">Checking available classes…</div>',true);
 const box=$('#applyPanel'),still=()=>box.isConnected&&!user&&$('#dialog').open;
 try{
  const {classes,id,stamp,proof,closed}=await Cloud.publicIntake({action:'classes'});
  if(!still())return;
  if(closed||!Array.isArray(classes)||!classes.length){box.textContent='Online applications are currently closed. Please contact the school office.';return}
  box.innerHTML='<p class="small muted">Angeda Stars Nursery &amp; Primary School · Nakawuka</p>'+
   '<p>Complete one form per child. The school office will review it and contact the guardian. Submitting this form does not confirm a place.</p>'+
   '<form class="stack" id="intakeForm" autocomplete="off"><div class="formgrid">'+
   '<label>Child’s full name<input name="pupil" required minlength="2" maxlength="90"></label>'+
   '<label>Date of birth<input type="date" name="dob" required min="2000-01-01" max="'+dateOffset(-1)+'"></label>'+
   '<label>Gender<select required name="gender"><option value="">Choose</option><option>Female</option><option>Male</option></select></label>'+
   '<label>Class requested<select required name="room"><option value="">Choose class</option>'+classes.map(a=>'<option>'+esc(a)+'</option>').join('')+'</select></label>'+
   '<label>Section<select name="category"><option>Day</option><option>Boarding</option></select></label>'+
   '<label>Previous school (optional)<input name="previous" maxlength="100"></label>'+
   '<label>Parent or guardian<input name="guardian" required minlength="2" maxlength="90"></label>'+
   '<label>Guardian phone number<input type="tel" required maxlength="23" minlength="9" name="phone" placeholder="07… or +256…"></label></div>'+
   '<input type="text" name="website" tabindex="-1" hidden autocomplete="off"><p class="small muted">We use these details to review your application. They are stored with Supabase and can be read by authorised admissions staff. Contact the office for corrections or deletion requests. Please bring supporting documents for verification. The form expires in 30 minutes.</p>'+
   '<label class="agree14"><input name="permission" type="checkbox" required>I am authorised to apply for this child and agree to the school processing the details above.</label>'+
   '<p role="alert" id="applyError"></p><div class="actions">'+action('close','Cancel')+'<button type="submit" class="btn primary">Submit application</button></div></form>';
  const form=$('#intakeForm');
  form.onsubmit=async e=>{
   e.stopPropagation();e.preventDefault();
   const btn=form.querySelector('[type=submit]');if(btn.disabled||!still())return;
   const value=Object.fromEntries(new FormData(form));btn.disabled=true;$('#applyError').textContent='Submitting…';
   try{
    const reply=await Cloud.publicIntake({action:'apply',id,stamp,proof,consent:value.permission==='on',name:value.pupil,gender:value.gender,category:value.category,room:value.room,dob:value.dob,guardian:value.guardian,phone:value.phone,previous:value.previous,website:value.website});
    if(!reply.reference)throw Error('Could not confirm the application. Please contact the office.');
    if(still())box.innerHTML='<h3>Application received</h3><p>Keep this reference for the admissions office.</p><strong class="ref14">'+esc(reply.reference)+'</strong><p>The school will verify the information before deciding on admission.</p><div class="actions">'+action('close','Done','','btn primary')+'</div>';
   }catch(err){if(still()){$('#applyError').textContent=err.message;btn.disabled=false}}
  }
 }catch(err){if(still())box.textContent=err.message}
}
// Keep individual balances and names out of messages sent to entire groups.
function communications14(kind,id){
 const record=byId(kind,id);if(!record||!sees(kind)||family())return;
 if(kind==='events'&&can('notices')){
   const event=record;
   if(event.classId||!['Families','Everyone','Staff'].includes(event.audience))return toast('Use this event’s calendar audience. A general notice could reach additional people.');
   return editRecord('notices','',{title:event.title,date:today(),audience:event.audience,sampleNotice:sampleRow(record),details:[event.title,fmtDate(event.date),event.time,event.location,event.details].filter(Boolean).join(' · ')});
 }
 if(!['students','invoices'].includes(kind)||!can('messages')||!sees('students'))return;
 const p=kind==='students'?record:byId('students',record.studentId);if(!p)return;
 const phone=String(p.phone||'').replace(/[^+0-9]/g,'');
 const templates={
  'Fees':'Please sign in to the family portal and check the latest fee statement. Contact the bursar with any questions.',
  'Examination':'Please check the examination timetable in the family portal and confirm the dates with your child.',
  'Event':'Please check the school calendar for the next event and its location.',
  'Urgent':'Please contact the school office immediately using your usual verified number.'
 };
 modal('Contact guardian','<div class="stack"><p><b>'+esc(p.name)+'</b> · '+esc(p.guardian)+'</p><p>Check the guardian link and contact before sending. A family inbox message is visible to all linked parents for this child.</p><label>Purpose<select id="purpose14">'+Object.keys(templates).map(t=>'<option>'+t+'</option>').join('')+'</select></label><label>Message<textarea id="text14" rows="5" maxlength="1500"></textarea></label><div id="draft14" class="bar"></div><p class="small muted">SMS and email open drafts on this device. The portal cannot confirm their delivery.</p><div class="actions">'+action('close','Cancel')+'<button class="btn primary" id="post14">Review inbox message</button></div></div>');
 const owner=user,area=$('#text14'),select=$('#purpose14'),post=$('#post14');
 const drafts=()=>{
   const txt=encodeURIComponent(area.value), email=String(p.email||'');
   $('#draft14').innerHTML=(/^\+?\d{9,15}$/.test(phone)?'<a class="btn small" href="sms:'+phone+'?body='+txt+'">Draft SMS</a>':'')+
   (/^[\w.+-]+@[\w.-]+\.[a-zA-Z]+$/.test(email)?'<a class="btn small" href="mailto:'+encodeURIComponent(email)+'?subject=Angeda%20Stars&amp;body='+txt+'">Draft email</a>':'')
 };
 select.onchange=()=>{area.value=templates[select.value];drafts()};select.onchange();area.oninput=drafts;
 post.onclick=()=>{if(owner!==user||!post.isConnected||enforceIdle()||!area.value.trim())return;
   editRecord('messages','',{studentId:p.id,details:area.value.trim()})
 }
}

function csv(name,rows){
 const cell=s=>'"'+(Number.isFinite(s)?String(s):String(s??'').replace(/^(\s*[=+@-]|[\t\r\n])/,"'$1")).replace(/"/g,'""')+'"';
 download(name+(/\.csv$/i.test(name)?'':'.csv'),'\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
function printDoc(title,html){
 const s=config(),sheet=$('#print');
 // A normal image is printed even when the browser omits background graphics.
 sheet.innerHTML='<img class="printmark" src="icon-512.png" alt="" aria-hidden="true" decoding="sync">'+
   '<div class="printcontent"><div class="printheader"><img src="'+CREST+'" width="78" height="78" alt=""><div><h2>'+esc(s.name)+'</h2><p>'+esc(s.location)+'</p><p>'+esc([s.phone,s.email].filter(Boolean).join(' · '))+'</p></div></div><h1>'+esc(title)+'</h1>'+html+'<div class="printfoot">'+esc(s.motto)+' · '+fmtDate(today())+'</div></div>';
 if(sheet.querySelector('.rc-print'))sheet.querySelector('.printcontent').classList.add('rc-sheet');
 const mark=sheet.querySelector('.printmark');
 if(!mark||mark.complete&&mark.naturalWidth)return window.print();
 // Wait for the larger crest on first use. Fall back to the cached school icon on slow connections.
 const timer=setTimeout(fallback,3000);
 function ready(){
   clearTimeout(timer);
   mark.onload=mark.onerror=null;
   if(mark.isConnected)window.print();
 }
 function fallback(){
   clearTimeout(timer);
   if(!mark.isConnected)return;
   mark.onerror=()=>{
     if(!mark.isConnected)return;
     setContents(sheet);
     toast('Could not load the school logo. Reconnect and try printing again.');
   };
   mark.src=CREST;
 }
 mark.onload=ready;
 mark.onerror=fallback;
}
window.addEventListener('afterprint',()=>setContents($('#print')));
function assemble(data){
 const out=blank();for(const k of kinds)if(Array.isArray(data?.[k]))out[k]=data[k];return out
}
// All rows come from the authorised RPC. Scoping changes just the visible copy.
let loadedRows=null,includeSamples=true,scopeVersion=0,removingSamples=false;
const sampleRow=r=>r?._sample===true;
const recordName=r=>r?.name||'';
function scopeRows(all){
 loadedRows=all;
 db=canManageSamples()&&!includeSamples
    ?Object.fromEntries(kinds.map(k=>[k,all[k].filter(row=>!sampleRow(row))]))
    :all;
}
function toggleSamples(){
 if(!canManageSamples()||!loadedRows||busy||removingSamples)return;
 const tab=listView.page===route?listView.tab:'';
 includeSamples=!includeSamples;
 scopeRows(loadedRows);
 scopeVersion++;
 listView={};chartDay='';agendaDate='';seenNotices=[];
 setContents($('#print'));
 go(route,tab?{tab}:{});
}
function startCloud(pkg,page='home',params={}){
 if(!pkg?.user?.id||!pkg.user.role||!Array.isArray(pkg.writable)||!Array.isArray(pkg.readable)||!pkg.data||typeof pkg.data!=='object')throw Error('The school workspace could not be loaded. Sign in again.');
 if(user?.id!==pkg.user.id||user?.role!==pkg.user.role||!pkg.user.hasSamples)includeSamples=true;
 if(user?.id!==pkg.user.id||user?.role!==pkg.user.role)starChat.reset();
 mode='cloud';user=pkg.user;rights=pkg.writable;readable=pkg.readable;
 document.body.classList.add('school-open');
 lastBoardSync=Date.now();boardDay=today();scopeVersion++;scopeRows(assemble(pkg.data));lastInput=Date.now();go(page,params);
}
function commitError(message){toast(message);return false}
async function commit(changes,message='Saved',keepDialog=false){
 if(busy||!user||mode!=='cloud')return false;
 if(!changes.length){closeModal();return true}
 busy=true;document.body.classList.add('saving');
 try{
  const who=user, source=loadedRows||db, next={...source}, seen=new Set();
  const clean=changes.map(({kind,record,remove})=>{
   if(!kinds.includes(kind)||!can(kind))throw Error('You don’t have permission to change these records.');
   const id=record.id||uid(), old=byId(kind,id), key=kind+'/'+id;
   if(seen.has(key))throw Error('Duplicate change. Check the records and try again.');seen.add(key);
   if(old&&record._rev!=null&&old._rev!==record._rev)throw Error('This record has changed. Open it again to continue.');
   const row=remove?{id,_rev:old?._rev||0}:{...old,...record,id,_rev:old?._rev||0};
   if(old?._hasPhoto&&row.photo&&row.photo===old.photo)delete row.photo;
   delete row._hasPhoto;
   return {kind,record:row,remove:!!remove}
  });
  if(navigator.onLine===false)return commitError('Reconnect before saving school records.');
  const results=await Cloud.commit(clean);if(who!==user)return false;
  if(!Array.isArray(results)||results.length!==clean.length||results.some((r,i)=>r?.id!==clean[i].record.id||!(r._rev>clean[i].record._rev)))throw Error('Could not verify this save. Refresh before retrying.');
  clean.forEach(({kind,record,remove},i)=>{
   if(next[kind]===source[kind])next[kind]=[...source[kind]];
   const arr=next[kind], idx=arr.findIndex(r=>r.id===record.id);
   if(remove){if(idx>=0)arr.splice(idx,1)}else if(idx<0)arr.push(results[i]);else arr[idx]=results[i];
  });
  scopeRows(next);
  for(const change of clean)if(change.kind==='teachers'&&typeof StaffFaces!=='undefined')StaffFaces.changed(change.record.id);
  if(!keepDialog)closeModal();render();if(message)toast(message);return true
 }catch(e){return commitError(e.message)}finally{busy=false;document.body.classList.remove('saving')}
}
const save=(kind,record,message)=>commit([{kind,record}],message);
const removeRecord=(kind,id,message='Record removed')=>commit([{kind,record:{id},remove:true}],message);
const Cloud = (() => {
  'use strict';
  let active = null;
  const minimumPasswordLength = () => ['learner','teacher'].includes(active?.schoolRole) ? 6 : 12;
  function client(url, key) {
    url = String(url || '').trim().toLowerCase().replace(/\/+$/, '');
    key = String(key || '').trim();
    if (!/^https:\/\/[a-z0-9][a-z0-9-]{3,62}\.supabase\.co$/.test(url))
      throw new Error('Enter the HTTPS project URL from Supabase, ending in .supabase.co.');
    if (!/^sb_publishable_[A-Za-z0-9_-]{15,}$/.test(key))
      throw new Error('The school publishable key is unavailable.');
    return {url, key, session:null, refreshing:null};
  }
  function clear(c) {
    c.session = null; c.snapshot=null; c.loading=null; c.editVersion=(c.editVersion||0)+1;
    if (active === c) active = null;
  }
  function expire(c) {
    if (active !== c) return;
    clear(c);
    window.dispatchEvent(new Event('angeda-auth-expired'));
  }
  function remember(c, auth) {
    if (!auth || !auth.access_token || !auth.refresh_token) throw new Error('The sign-in response was incomplete. Sign in again.');
    c.session = {
      access_token: auth.access_token, refresh_token: auth.refresh_token,
      expires_at: Number(auth.expires_at) || Math.floor(Date.now()/1000) + Number(auth.expires_in || 3600)
    };
  }
  async function request(c, path, body, token, method = 'POST') {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), path.startsWith('/auth/v1/logout') ? 5000 : 35000);
    const headers = {apikey:c.key, 'Content-Type':'application/json', Accept:'application/json'};
    if (token) headers.Authorization = 'Bearer ' + token;
    let response, raw;
    try {
      response = await fetch(c.url + path, {
        method, headers, body: body == null ? undefined : JSON.stringify(body),
        cache:'no-store', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer',
        signal:controller.signal
      });
      raw = await response.text();
    } catch {
      throw new Error(body?.p_action === 'commit'
        ? 'Could not confirm the save. Reconnect and refresh before trying again.'
        : 'Unable to reach Supabase. Check your connection and project URL.');
    } finally { clearTimeout(timer); }
    let result = null;
    try { result = raw ? JSON.parse(raw) : null; } catch {
      throw new Error('Unexpected response from Supabase. Check the project URL.');
    }
    if (!response.ok) {
      const code = result?.error_code || result?.code || '';
      let msg = result?.msg || result?.message || result?.error_description || 'The request failed. Try again.';
      if (code === 'PGRST202' || response.status === 404 && path.includes('/rest/'))
        msg = 'The school data service is unavailable. Contact the school office.';
      else if(code==='invalid_credentials')msg='Check your sign-in details and password, then try again.';
      else if(code==='email_not_confirmed')msg='Ask the school administrator to confirm your email address before you sign in.';
      else if (code === '23505') msg = 'This entry already exists. Refresh and check for duplicates.';
      else if (response.status === 429) msg = 'Too many requests. Please wait before trying again.';
      else if (response.status === 401 && path.includes('/rest/')) msg = 'Your session has expired. Sign in again.';
      else if (response.status >= 500) msg = 'Supabase is temporarily unavailable. Refresh before trying again.';
      if (path === '/functions/v1/angeda-signin' && response.status !== 429 && response.status < 500)
        msg = 'Check your sign-in details and password, then try again.';
      const error = new Error(String(msg).slice(0,320));
      error.status = response.status;
      error.code = code;
      throw error;
    }
    return result;
  }
  const rpc = (c, action, changes=[]) => request(c, '/rest/v1/rpc/angeda_workspace',
    {p_action:action, p_changes:changes}, c.session.access_token);
  async function session() {
    const c = active;
    if (!c?.session) throw new Error('Please sign in to Supabase again.');
    if (Date.now()/1000 + 90 >= c.session.expires_at) {
      if (!c.refreshing) {
        c.refreshing = request(c, '/auth/v1/token?grant_type=refresh_token', {refresh_token:c.session.refresh_token})
          .then(auth => {
            if (active !== c) throw new Error('This session has ended.');
            remember(c, auth);
          }).catch(err => {
            if (active === c && [400,401,403].includes(err.status)) {
              expire(c);
              throw new Error('Your session has expired. Sign in again.');
            }
            throw err;
          }).finally(() => { c.refreshing = null; });
      }
      await c.refreshing;
    }
    return c;
  }
  // Private, in-memory baseline. Only the server decides which groups and
  // rows remain visible. Never persist a record or its fingerprint to disk.
  function decodeRow(kind,value,old) {
    if(Number.isSafeInteger(value)){
      if(value<0||!old?.[value])throw Error('The register has changed. Refresh once more.');
      return old[value];
    }
    if(Array.isArray(value)){
      if(value.length!==11||!['attendance','rollcall','staffattendance','marks'].includes(kind))
        throw Error('Unexpected register format.');
      const names=kind==='marks'
        ?['id','_rev','studentId','classId','year','term','subject','ca','exam','score']
        :['id','_rev','studentId','classId','year','term','date','status','reason','teacherId'];
      const row={...value[10]};
      names.forEach((key,i)=>{if(value[i]!==null)row[key]=value[i]});
      value=row;
    }
    if(!value||typeof value.id!=='string'||!Number.isSafeInteger(value._rev))
      throw Error('The register response was incomplete. Please refresh.');
    return value;
  }
  function unpack(cache) {
    const data=Object.create(null);
    for(const key of [...cache.groups.keys()].sort()){
      const kind=key.split(':')[0];
      if(!cache.meta.readable.includes(kind))throw Error('Access changed. Sign in again.');
      if(!data[kind])data[kind]=[];
      for(const row of cache.groups.get(key))data[kind].push(row);
    }
    return {...cache.meta,data};
  }
  async function requestWorkspace(c){
    const old=c.snapshot,stamp=c.editVersion||0, previous=old?.meta.user;
    const base=old?{v:7,refresh:true,uid:previous.id,role:previous.role,sample:previous.isSample===true,
      meta:old.fingerprint,tags:old.tags}:{v:7};
    const check=()=>{
      if(!c.session||(c.editVersion||0)!==stamp)throw Error('The school records changed during refresh. Refresh again.');
    };
    let ans=await rpc(c,'load',[base]);
    check();
    if(Array.isArray(ans?.need)&&old){
      const known=Object.create(null);
      let left=28000;
      for(const key of ans.need){
        const rows=old.groups.get(key);
        if(!rows||rows.length>left)continue;
        left-=rows.length;
        const ids=Object.create(null);
        rows.forEach((row,i)=>{ids[row.id]=[i,row._rev,row._sample===true]});
        known[key]=ids;
      }
      ans=await rpc(c,'load',[{...base,again:true,known}]);
      check();
    }
    // Earlier database deployments return the original authorised workspace.
    if(ans?.v!==7){
      if(!ans?.user?.id||!ans.data)throw Error('Could not verify the school records.');
      c.snapshot=null;
      return ans;
    }
    if(ans.same===true&&old)return old.workspace;
    const owner=ans.user;
    if(!owner?.id||!owner.role||!Array.isArray(ans.readable)||!Array.isArray(ans.writable)||!ans.groups)
      throw Error('The school data service returned an incomplete response.');
    const reuse=!!previous&&owner.id===previous.id&&owner.role===previous.role&&owner.isSample===previous.isSample;
    const tags=ans.tags??(reuse?old.tags:{});
    const groups=new Map();
    for(const [key,tag] of Object.entries(tags)){
      const items=ans.groups[key], prev=reuse?old.groups.get(key):null;
      const kind=key.split(':')[0];
      if(!/^[a-z]+(?::[0-9]{6})?$/.test(key)||!ans.readable.includes(kind)||typeof tag!=='string')throw Error('Invalid register metadata.');
      if(Array.isArray(items)){
        groups.set(key,items.map(item=>decodeRow(kind,item,prev)));
      }else if(prev&&tag===old.tags[key])groups.set(key,prev);
      else throw Error('Missing school records. Refresh again.');
    }
    const state={meta:{user:owner,readable:ans.readable,writable:ans.writable},groups,tags,fingerprint:ans.meta};
    state.workspace=unpack(state);
    c.snapshot=state;
    return state.workspace;
  }
  function workspace(c){
    if(!c.loading){
      const job=requestWorkspace(c).finally(()=>{if(c.loading===job)c.loading=null});
      c.loading=job;
    }
    return c.loading;
  }

  async function run(action, changes) {
    const c = await session();
    try {
      const value = await (action==='load'?workspace(c):rpc(c, action, changes));
      if(action==='commit'||action==='delete-person'){
        if(action==='delete-person')c.snapshot=null;
        c.editVersion=(c.editVersion||0)+1;
        c.loading=null;
      }
      if (active !== c) throw new Error('This session has ended.');
      if (action === 'load') c.schoolRole = value?.user?.role;
      return value;
    } catch (err) {
      if ([401,403,428].includes(err.status)) expire(c);
      throw err;
    }
  }
  // Keep leading zeroes. Accept grouped codes without ever taking a prefix of a longer value.
  function authenticatorCode(value) {
    const digits = value.replace(/[\s-]/g, '');
    return /^\d{6}$/.test(digits) ? digits : null;
  }
  function askCode(secret, retry='') {
    const hint = 'Enter the current six-digit code from your authenticator app for Angeda Stars.';
    const invalid = 'Use the six digits shown in your app. The long setup key goes in the authenticator app.';
    if (typeof document === 'undefined' || !document.createElement('dialog').showModal) {
      const intro = secret ? 'Add this setup key to your authenticator app.\n\n' + secret + '\n\n' : '';
      const value = window.prompt(intro + (retry || hint));
      if (value === null) return null;
      const code = authenticatorCode(value);
      if (!code) throw new Error(invalid);
      return code;
    }
    return new Promise(resolve => {
      const dialog = document.createElement('dialog');
      dialog.setAttribute('aria-labelledby','asMfaTitle');
      dialog.style.cssText = 'width:min(420px,94vw);border:0;border-radius:16px;padding:24px;background:var(--paper);color:var(--ink)';
      dialog.innerHTML = '<form class="stack" method="dialog"><h2 id="asMfaTitle">Two-step verification</h2>' +
        (secret ? '<p>In your authenticator app, add Angeda Stars as a time-based account. Enter this private setup key there and keep a safe copy.</p>' +
            '<code style="overflow-wrap:anywhere;user-select:all;background:var(--soft);padding:10px"></code>' : '') +
        '<p id="asMfaHint">'+hint+' You can paste the code with spaces or hyphens.</p>' +
        '<label>Authenticator code<input type="password" autocomplete="one-time-code" inputmode="numeric" ' +
        'aria-describedby="asMfaHint asMfaError" required autofocus></label>' +
        '<p id="asMfaError" class="loginMessage" role="alert" hidden></p>' +
        '<div class="actions"><button class="btn" type="button" value="cancel">Cancel</button>' +
        '<button class="btn primary" value="verify">Verify</button></div></form>';
      if (secret) dialog.querySelector('code').textContent = secret;
      const input = dialog.querySelector('input'), error = dialog.querySelector('#asMfaError');
      if (retry) { error.textContent = retry; error.hidden = false; }
      input.oninput = () => { error.hidden = true; input.removeAttribute('aria-invalid'); };
      dialog.querySelector('form').onsubmit = event => {
        event.preventDefault();
        event.stopPropagation();
        if (!authenticatorCode(input.value)) {
          error.textContent = invalid;
          error.hidden = false;
          input.setAttribute('aria-invalid','true');
          input.focus();
          input.select();
          return;
        }
        dialog.close('verify');
      };
      dialog.querySelector('button[value=cancel]').onclick = () => dialog.close('cancel');
      dialog.onclose = () => {
        const code = dialog.returnValue === 'verify' ? authenticatorCode(input.value) : null;
        setContents(dialog);
        dialog.remove();
        resolve(code);
      };
      document.body.append(dialog);
      dialog.showModal();
    });
  }
  async function verify(c, info, enroll) {
    const token = c.session.access_token;
    let factor = info?.factors?.find(f => f.status === 'verified' && f.factor_type === 'totp');
    const fresh = !factor;
    if (fresh && !enroll) throw new Error('No active authenticator found. Refresh and try again.');
    if (fresh && info?.factors?.some(f => f.status === 'verified'))
      throw new Error('Use an account with authenticator app verification. Ask the school administrator for help.');
    if (fresh) factor = await request(c, '/auth/v1/factors', {
      factor_type:'totp', issuer:'Angeda Stars', friendly_name:'Angeda Stars ' + Date.now()
    }, token);
    const route = '/auth/v1/factors/' + encodeURIComponent(factor.id);
    try {
      const retry = 'That code was invalid or expired. Enter the next six-digit code from your app.';
      for (let attempt=0; attempt<3; attempt++) {
        const code = await askCode(fresh ? factor.totp.secret : null, attempt ? retry : '');
        if (!code) throw new Error('Two-step verification cancelled.');
        if(!c.session || c.session.access_token!==token)throw Error('Your session changed. Please try again.');
        const challenge = await request(c, route + '/challenge', {}, token);
        try {
          const elevated = await request(c, route + '/verify', {challenge_id:challenge.id, code}, token);
          remember(c, elevated);
          return;
        } catch (err) {
          if (err.status===429 || !['mfa_verification_failed','mfa_challenge_expired'].includes(err.code)) throw err;
          if (attempt===2) throw new Error('Check your phone’s automatic time setting and try again with a fresh code.');
        }
      }
    } catch (err) {
      if (fresh) await request(c, route, null, token, 'DELETE').catch(() => {});
      throw err;
    }
  }
  async function logout() {
    const c = active;
    if (!c) return;
    const token = c.session?.access_token;
    clear(c);
    if (token) await request(c, '/auth/v1/logout?scope=local', null, token).catch(() => {});
  }
  // WebAuthn ceremonies never submit device unlock details to the portal.
  const binary=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),ch=>ch.charCodeAt(0));
  const encoded=buffer=>btoa(String.fromCharCode(...new Uint8Array(buffer))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  function credentialData(key){
    if(!key||key.type!=='public-key')throw Error('No passkey was selected.');
    const response={clientDataJSON:encoded(key.response.clientDataJSON)};
    const r=key.response;
    if(r.attestationObject){
      response.attestationObject=encoded(r.attestationObject);
      if(r.getTransports)response.transports=r.getTransports();
    }else{
      response.authenticatorData=encoded(r.authenticatorData);
      response.signature=encoded(r.signature);
      if(r.userHandle)response.userHandle=encoded(r.userHandle);
    }
    return {id:key.id,rawId:encoded(key.rawId),type:key.type,response,
      clientExtensionResults:key.getClientExtensionResults(),authenticatorAttachment:key.authenticatorAttachment||undefined};
  }
  async function useDevice(c,action,details={}){
    const live=()=>{if(action!=='login'&&active!==c)throw Error('Your session ended. Sign in again.');};
    const send=payload=>{live();return request(c,'/functions/v1/angeda-passkeys',{action,...payload},c.session?.access_token);};
    if(action==='list'||action==='remove')return send({id:details.id});
    if(!window.isSecureContext||!window.PublicKeyCredential||!navigator.credentials)
      throw Error('Open the school portal over HTTPS in a browser that supports passkeys.');
    const {options:params,ticket}=await send({stage:'begin',code:details.code});
    live();
    if(!params?.challenge||!ticket)throw Error('Please request a new passkey check.');
    const creating=action==='register';
    const publicKey={...params,challenge:binary(params.challenge)};
    if(creating){
      publicKey.user={...params.user,id:binary(params.user.id)};
      // The device selects the verification method. Never request or transmit biometric templates.
      publicKey.authenticatorSelection={...params.authenticatorSelection,residentKey:'required',
        requireResidentKey:true,userVerification:'required',...(details.platform?{authenticatorAttachment:'platform'}:{})};
    }else publicKey.userVerification='required';
    for(const key of ['excludeCredentials','allowCredentials']){
      if(params[key])publicKey[key]=params[key].map(k=>({...k,id:binary(k.id)}));
    }
    try{
      const key=creating?await navigator.credentials.create({publicKey}):await navigator.credentials.get({publicKey});
      return await send({stage:'finish',ticket,credential:credentialData(key),label:details.label});
    }catch(e){
      if(e.name==='NotAllowedError'||e.name==='AbortError')throw Error('Passkey verification was cancelled or timed out. Try again or use your password.');
      if(creating&&e.name==='NotSupportedError')throw Error('This device cannot save that passkey. Try another passkey option or continue using your password.');
      if(e.name==='InvalidStateError')throw Error('This device may already have a passkey for your account.');
      if(e.name==='SecurityError')throw Error('Open the school portal directly in your browser to use a passkey.');
      throw e;
    }
  }
  async function schoolReports(data){
    const state=await run('school-progress',[data]);
    if(!Array.isArray(state?.items))throw Error('The school report could not be read. Please try again.');
    return state;
  }
  async function reportNotes(ctx){
    const data=await schoolReports(ctx), notes=new Map();
    for(const item of data.items){
      if(!['classComment','headComment'].includes(item.field))continue;
      const record=notes.get(item.studentId)||{studentId:item.studentId,revision:{}};
      record[item.field]=item.text;
      record.revision[item.field]=item.revision;
      notes.set(item.studentId,record);
    }
    return {canClass:data.canClassComment,canHead:data.canHeadComment,notes:[...notes.values()]};
  }
  async function saveReportNote(data){
    const {classId,year,term,mode,studentId,revision}=data;
    const changes=['classComment','headComment'].filter(k=>typeof data[k]==='string').map(field=>({
      studentId,field,subject:'',text:data[field],revision:revision?.[field]??0
    }));
    return schoolReports({classId,year,term,mode,changes});
  }

  return Object.freeze({
    reportNotes,saveReportNote,schoolReports,
    async device(action,options){
      const c=await session();
      const result=await useDevice(c,action,options);
      if(active!==c)throw Error('This session ended. Sign in again.');
      return result;
    },
    async checkConnection(url,key){
      const info=await request(client(url,key),'/auth/v1/settings',null,null,'GET');
      if(!info||typeof info!=='object'||typeof info.external?.email!=='boolean')return 'The service responded, but email settings could not be confirmed.';
      if(!info.external.email)return 'Supabase is reachable. Password sign-in is disabled. Contact the project owner.';
      const health=await request(client(url,key),'/functions/v1/angeda-passkeys',{action:'status'}).catch(()=>null);
      return 'Connected to Supabase. Password sign-in is enabled. '+(health?.ready===true?'The passkey service is ready.':'Passkey service unavailable. You can still use your password.');
    },
    async connect(url, key, login, password, passkey=false) {
      const c = client(url, key);
      const identifier = String(login || '').trim();
      if (!passkey&&(!identifier || !password)) throw new Error('Enter your sign-in details and password.');
      const auth = passkey?await useDevice(c,'login'):await request(c, '/functions/v1/angeda-signin', {identifier,password});
      remember(c, auth);
      try {
        let workspace;
        try { workspace = await requestWorkspace(c); }
        catch (err) {
          if (err.code !== 'PT428') throw err;
          const info = Array.isArray(auth.user?.factors) ? auth.user :
            await request(c, '/auth/v1/user', null, c.session.access_token, 'GET');
          await verify(c, info, true);
          workspace = await requestWorkspace(c);
        }
        if (active) await logout();
        c.schoolRole = workspace?.user?.role;
        active = c;
        return workspace;
      } catch (err) {
        await request(c, '/auth/v1/logout?scope=local', null, c.session.access_token).catch(() => {});
        throw err;
      }
    },
    async authenticatorStatus(){
      const c=await session();
      const info=await request(c,'/auth/v1/user',null,c.session.access_token,'GET');
      if(active!==c)throw Error('This session has ended.');
      const verified=(info?.factors||[]).filter(f=>f.status==='verified');
      if(!verified.length)return {enabled:false};
      const available=verified.length===1&&verified[0].factor_type==='totp'&&verified[0].id;
      return {enabled:true,canRemove:!!available};
    },
    async turnOffAuthenticator(){
      const c=await session();
      const info=await request(c,'/auth/v1/user',null,c.session.access_token,'GET');
      if(active!==c)throw Error('This session has ended.');
      const list=(info?.factors||[]).filter(f=>f.status==='verified');
      if(list.length!==1||list[0].factor_type!=='totp'||!list[0].id)
        throw Error('The authenticator settings have changed. Contact the school office for help.');
      const factorId=list[0].id;
      await verify(c,info,false);
      if(active!==c)throw Error('This session has ended.');
      const current=await run('load');
      if(active!==c||current?.user?.mfaRequired!==false)
        throw Error('Two-step verification is required on this account. Contact the school office.');
      await request(c,'/auth/v1/factors/'+encodeURIComponent(factorId),null,c.session.access_token,'DELETE');
      if(active!==c)throw Error('This session has ended.');
    },
    async enroll(){
      const c=await session();
      const info=await request(c,'/auth/v1/user',null,c.session.access_token,'GET');
      if(active!==c)throw Error('This session has ended.');
      if(info?.factors?.some(f=>f.status==='verified'))return 'Two-step verification is already enabled.';
      await verify(c,info,true);
      if(active!==c)throw Error('This session has ended.');
      await run('load');
      return 'Two-step verification enabled. Keep your authenticator safe.';
    },
    async schoolService(action,data={}){
      const c=await session();
      try {
        const value=await request(c,'/functions/v1/angeda-office',{action,data},c.session.access_token);
        if(active!==c)throw Error('This session has ended.');
        return value;
      }catch(e){if([401,428].includes(e.status))expire(c);throw e}
    },
    async members(action,body={}){
      const c=await session();
      try {
        const result=await request(c,'/rest/v1/rpc/angeda_members',{p_action:action,p_body:body},c.session.access_token);
        if(active!==c)throw Error('This session has ended.');
        return result;
      }catch(e){if([401,403,428].includes(e.status))expire(c);throw e}
    },
    publicIntake: body=>request(client(SCHOOL_PROJECT.url,SCHOOL_PROJECT.key),'/functions/v1/angeda-admissions',body),
    secure: (key,req)=>run(key,[req]),
    load: () => run('load'),
    teacherCard: request => run('teacher-card',[request]),
    commit: changes => run('commit', changes.map(change=>({...change,v:7}))),
    photo: (kind,id,revision)=>run('photo',[{kind,id,revision}]),
    async exportSchool(){
      const c=await session();
      if(!c.snapshot)return null;
      const exp=await run('export-real');
      if(!exp?.data||exp.userId!==c.snapshot?.meta.user.id)throw Error('Could not verify this backup. Refresh first.');
      return exp.data;
    },
    audit: (before=null) => run('audit',[{v:7,before}]),
    assistantOptions: options=>run('assistant-options',[options]),
    samples: () => run('samples'),
    reviewPerson: record=>run('review-person',[record]),
    deletePerson: record=>run('delete-person',[record]),
    sampleAccess: ({id,revision,enabled}) => run('sample-access',[{id,revision,enabled}]),
    minimumPasswordLength,
    async password(newPassword) {
      const c = await session();
      const min = minimumPasswordLength();
      if (typeof newPassword !== 'string' || !newPassword.trim() || [...newPassword].length < min || newPassword.includes('\0') || new TextEncoder().encode(newPassword).length>72)
        throw new Error('Use at least '+min+' characters and at most 72 bytes.');
      await request(c, '/auth/v1/user', {password:newPassword}, c.session.access_token, 'PUT');
    },
    logout
  });
})();
const isAdmin=()=>['admin','director'].includes(user?.role);
const canManageSamples=()=>mode==='cloud' && isAdmin() && user.hasSamples===true && user.isSample!==true;

// An opt-in is attached to one verified account and this browser's subscription.
// Never retain user IDs, endpoint strings or tokens in web storage.
const PhoneAlerts = (() => {
 let state='checking', detail='', reg, key, job=0, dismissed=false, opening=false;
 let periodPending=typeof location!=='undefined'&&location.hash==='#timetable';
 let pending=typeof location!=='undefined'&&location.hash==='#noticeboard';
 const installed=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 const sameUser=who=>!!user&&user.id===who.id&&user.role===who.role&&mode==='cloud';
 const maySend=()=>mode==='cloud'&&user?.role==='admin'&&!user.isSample&&can('notices');
 const sampleNotice=r=>sampleRow(r)||r?.sampleNotice===true;
 const platform=()=>{
   if(typeof location==='undefined'||location.protocol!=='https:'||window.isSecureContext===false)return 'host';
   if(!installed()&&(/iPhone|iPod|iPad/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)))return 'ios';
   if(!navigator.serviceWorker||!window.PushManager||!window.Notification?.requestPermission)return 'unsupported';
   return '';
 };
 const notes={
   host:'Phone alerts need the hosted HTTPS version of Angeda Stars. Open it on your phone, install it and sign in.',
   ios:'In Safari, tap Share and choose Add to Home Screen. Open the installed app and sign in to enable alerts. Use iOS or iPadOS 16.4 or later.',
   unsupported:'This browser cannot receive Web Push. Try the installed app in a supported browser. On iPhone or iPad, open the app from the Home Screen.',
   checking:'Checking alerts on this device…',
   busy:'Updating this device…',
   blocked:'Notifications are blocked. Allow them in your browser and phone settings, then check again.',
   off:'Get school notices and, for teachers, reminders 15 minutes before lessons. Only enable this on a personal device.',
   on:'This phone or browser is linked to your account. Alerts continue after the app closes or your session times out. Signing out manually turns them off here.',
   error:'Could not check phone alerts. Reconnect and try again.'
 };
 function controls(){
   const on=state==='on', working=['checking','busy'].includes(state);
   let buttons='';
   if(on)buttons=action('push-off','Turn off alerts')+action('push-check','Check connection','RefreshCw');
   else if(state==='off')buttons=action('push-on','Enable phone alerts','Bell','btn primary');
   else if(['error','blocked'].includes(state))buttons=action('push-check','Check again','RefreshCw')+
     (state==='error'?action('push-off','Turn off on this device'):'');
   else if(state==='ios')buttons=action('install','How to install','Download');
   return `<div class="bar between"><div class="bar">${chip('Bell','purple')}<h2>Phone alerts</h2></div>${on?badge('On'):state==='off'?badge('Off','amber'):''}</div>
     <p class="explain" role="status" aria-live="polite" aria-busy="${working}">${esc(detail||notes[state])}</p>
     ${['on','off'].includes(state)?'<p class="muted small">The lock screen shows general notices and teacher period reminders. Open the app for details. Delivery depends on your network and phone settings.</p>':''}
     <div class="bar">${buttons}${action('tab:notices','Noticeboard','Mail','link')}</div>`
 }
 function prompt(){
   if(!user||!sees('notices'))return '';
   if(pending)return '<div class="phonePrompt"><span>'+icon('Bell')+'A school alert is waiting.</span>'+action('push-open','Open noticeboard','','btn primary')+'</div>';
   if(route!=='home'||dismissed||state!=='off'||!installed())return '';
   return `<div class="phonePrompt"><span>${icon('Bell')}Get school alerts on your personal device, even when the app is closed.</span>
    <div class="bar">${action('push-later','Not now','','link')}${action('push-on','Enable phone alerts','','btn primary')}</div></div>`
 }
 function periodControls(){
   const msg=state==='on'?'Phone reminders on · 15 minutes before each period.':state==='off'?'Enable phone alerts for reminders 15 minutes before lessons.':detail||notes[state];
   return '<span class="muted small">'+esc(msg)+'</span>'+(state==='off'?action('push-on','Enable phone alerts','Bell','btn small'):action('go:settings','Alert settings','','btn small'))
 }
 function update(next,info=''){
   state=next;detail=info;
   const period=$('#periodAlerts');
   if(period)period.innerHTML=periodControls();
   const box=$('#phoneSettings'),bar=$('#phoneNudge');
   if(box)box.innerHTML=controls();
   if(bar)bar.innerHTML=prompt()
 }
 function timeout(p,ms){
   let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Timeout')),ms)})]).finally(()=>clearTimeout(timer))
 }
 async function registration(){
   const result=await timeout(navigator.serviceWorker.ready,10000);
   if(!result?.pushManager||result.scope!==new URL('.',location.href).href)throw Error('Wrong app scope');
   return result
 }
 function publicBytes(text){
   if(typeof text!=='string'||!/^[A-Za-z0-9_=-]+$/.test(text))throw Error('Missing push key');
   const b64=text.replace(/-/g,'+').replace(/_/g,'/');
   const bytes=Uint8Array.from(atob(b64+'='.repeat((4-b64.length%4)%4)),s=>s.charCodeAt(0));
   if(bytes.length!==65||bytes[0]!==4)throw Error('Unrecognised push key');
   return bytes
 }
 async function clearDevice(sub,server=true){
   if(!sub)return;
   const endpoint=sub.endpoint;
   const gone=await Promise.allSettled([sub.unsubscribe(),server?Cloud.schoolService('unsubscribe',{endpoint}):Promise.resolve(null)]);
   if(gone[0].status!=='fulfilled'&&!(gone[1].status==='fulfilled'&&gone[1].value?.ok))throw Error('Could not disconnect');
   if(gone[0].status==='fulfilled'&&gone[0].value===false&&reg&&await reg.pushManager.getSubscription())throw Error('The subscription still exists')
 }
 async function inspect(){
   if(!user||!sees('notices')||state==='busy')return;
   const who=user, check=++job, current=()=>sameUser(who)&&check===job;
   key=null;
   const unavailable=platform();
   if(unavailable){update(unavailable);return}
   update('checking');
   try{
     const local=await registration();
     if(!current())return;
     reg=local;
     const sub=await reg.pushManager.getSubscription();
     if(!current())return;
     if(window.Notification.permission==='denied'){
       if(sub)await clearDevice(sub);
       if(current())update('blocked');
       return
     }
     // A new or opted-out device needs no server round trip until the member opts in.
     if(!sub){update('off');return}
     const cfg=await Cloud.schoolService('push-config',{endpoint:sub.endpoint});
     if(!current())return;
     key=publicBytes(cfg.publicKey);
     const currentKey=sub.options?.applicationServerKey;
     const sameKey=!currentKey||(currentKey.byteLength===key.length&&new Uint8Array(currentKey).every((v,i)=>v===key[i]));
     if(cfg.active===true&&sameKey&&window.Notification.permission==='granted'&&(!sub.expirationTime||sub.expirationTime>Date.now())){
       update('on');return
     }
     // A new login must opt in separately, even when OS permission is already granted.
     await clearDevice(sub,cfg.active===true);
     if(current())update('off')
   }catch{
     if(current())update('error')
   }
 }
 async function enable(){
   if(!user||state!=='off'||!reg||!sees('notices'))return;
   if(navigator.onLine===false){toast('Reconnect to turn on phone alerts.');return}
   const who=user, check=++job, current=()=>sameUser(who)&&check===job;
   let sub;
   update('busy');
   try{
     // Request permission directly inside the person's button action.
     const grant=window.Notification.permission==='granted'?'granted':await window.Notification.requestPermission();
     if(!current())return;
     if(grant!=='granted'){
       dismissed=true;
       update(grant==='denied'?'blocked':'off');
       toast(grant==='denied'?'Allow notifications in phone settings to continue.':'Phone alerts remain off.');
       return
     }
     if(!key){
       const config=await Cloud.schoolService('push-config',{});
       if(!current())return;
       key=publicBytes(config.publicKey)
     }
     sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
     if(!current()){await sub.unsubscribe();return}
     const reply=await Cloud.schoolService('subscribe',{subscription:sub.toJSON()});
     if(!reply?.ok)throw Error('Subscription not confirmed');
     if(current()){update('on');toast('Phone alerts enabled on this device.')}
   }catch(e){
     if(current()){
       const denied=window.Notification.permission==='denied';
       update(denied?'blocked':'error',denied?'':'Could not confirm the connection. Check the browser permission and connection, then try again.');
       toast('Check phone alerts in Settings.')
     }
   }
 }
 async function disable(){
   if(!user||state==='busy')return;
   const who=user, check=++job;
   update('busy');
   try{
     const local=reg||await registration();
     const sub=await local.pushManager.getSubscription();
     if(!sameUser(who)||check!==job)return;
     await clearDevice(sub);
     if(!sameUser(who)||check!==job)return;
     dismissed=true;toast('Phone alerts turned off on this device.');
     if(key&&reg)update('off');else{update('checking');await inspect()}
   }catch{
     if(sameUser(who)&&check===job)update('error','Could not confirm that alerts are off. Block notifications in your phone settings and retry.')
   }
 }
 function resumeNotice(){
   // Preserve only the generic destination when an alert wakes an idle session.
   try{history.replaceState(null,'',location.pathname+'#noticeboard')}catch{}
 }
 async function leave(explicit){
   if(!explicit&&pending)resumeNotice();
   ++job;pending=false;
   if(!explicit||platform())return;
   try{
     const local=reg||await registration();
     const sub=await local.pushManager.getSubscription();
     await clearDevice(sub)
   }catch{/* The school sign-out must still finish if a device is offline. */}
 }
 function signOut(explicit){
   return timeout(leave(explicit),2400).catch(()=>{})
 }
 function onLogin(){
   dismissed=false;state='checking';detail='';reg=null;
   if(periodPending&&user.role==='teacher'){periodPending=false;go('timetable')}
   else if(pending&&sees('notices')){pending=false;go('comms',{tab:'notices'})}
   void inspect()
 }
 async function openBoard(){
   if(!user||opening||busy||removingSamples||!sees('notices'))return;
   const who=user,page=route,version=scopeVersion;
   opening=true;
   const before=loadedRows;
   try{
     const pkg=await Cloud.load();
     if(user!==who||before!==loadedRows||page!==route||version!==scopeVersion||busy||removingSamples||$('#dialog').open)return;
     pending=false;listView={};startCloud(pkg,'comms',{tab:'notices'})
   }catch{if(user===who)toast('Reconnect and open the noticeboard to read the latest notice.')}
   finally{opening=false}
 }
 if(typeof navigator!=='undefined'&&navigator.serviceWorker?.addEventListener){
   navigator.serviceWorker.addEventListener('message',event=>{
     if(!event.source||event.source!==navigator.serviceWorker.controller)return;
     if(event.data?.type==='angeda-open-period'){
       if(!user||enforceIdle()){periodPending=true;return}
       if(user.role!=='teacher')return;
       if(!busy&&!$('#dialog').open&&['home','timetable'].includes(route))go('timetable');
       else toast('Your next period is coming up. Open Timetable for details.');
       return
     }
     if(event.data?.type==='angeda-notice-arrived'){
       if(user&&mode==='cloud'&&sees('notices')&&!enforceIdle()){
         pending=true;
         update(state,detail)
       }
       return
     }
     if(event.data?.type!=='angeda-open-notices')return;
     pending=true;
     if(!user){if(typeof ending!=='undefined'&&ending)resumeNotice();toast('Sign in to open the noticeboard.');return}
     if(enforceIdle())return;
     update(state,detail);
     if(!busy&&!$('#dialog').open&&route==='home')void openBoard();
     else toast('Open the noticeboard after you finish your work.')
   })
 }
 window.addEventListener('online',()=>{if(user&&state==='error')void inspect()});
 function scopeChoices(r){
   if(!can('notices'))return '';
   let field='';
   if(canManageSamples()&&includeSamples){
     field=r.id?'<p class="full explain">Recipients · '+(sampleNotice(r)?'Restricted register only':'School accounts')+'</p>':
       '<label class="full"><span>Recipients</span><select name="sampleNotice"><option value="school">School accounts</option><option value="sample">Restricted register only</option></select></label>'
   }
   return field+(maySend()?'<p class="full explain">Saving publishes the notice to the selected audience. You can send a phone alert separately after saving.</p>':'')
 }
 function noticeScope(r){
   const groups={Staff:'Staff',Families:'Parents and students',Everyone:'Everyone'};
   return (sampleNotice(r)?'Restricted register only':'School accounts')+' · '+(groups[r.audience]||'Unknown audience')
 }
 function sendButton(r){
   return maySend()&&r&&['Everyone','Staff','Families'].includes(r.audience)&&Number.isSafeInteger(r._rev)&&r._rev>0?
     action('push-send:'+r.id,'Send phone alert','Bell','btn primary'):''
 }
 let sending=false;
 function review(id){
   const r=byId('notices',id);
   if(sending||!sendButton(r))return;
   const who=user,revision=r._rev;
   function draw(out,checking=false){
     const summary=!out?'Only people in this group who enabled alerts are eligible. The lock screen shows a general alert.':
       out.duplicate?'An alert was already requested for this version of the notice.':
       !out.total?(checking?'No delivery records for this version of the notice.':'No devices in this group have alerts enabled. The notice is still available in the app.'):
       'The counts below show push service responses. They cannot confirm that someone read the notice.';
     const retry=out&&(out.failed||out.queued);
     modal(out?'Phone alerts':'Send phone alert?',`<div class="stack" id="phoneReview">
       <div class="phoneSummary">${chip('Bell','purple')}<div><strong>${esc(r.title)}</strong><p>${esc(noticeScope(r))}</p></div></div>
       <p>${esc(summary)}</p>
       ${out?.total?facts([['Eligible devices',num(out.total)],['Accepted by push services',num(out.sent)],['Queued',num(out.queued)],['Expired subscriptions',num(out.expired)],['Failed',num(out.failed)]]):''}
       ${!out?'<p class="explain">Phones that are offline can receive this alert when they reconnect within three days, subject to their notification settings.</p>':''}
       ${retry?'<p class="explain">Check delivery again in two minutes. A retry includes pending alerts and newly enabled devices in this group. It skips alerts already accepted for this version in the last 45 days.</p>':''}
       <p class="small muted" role="status"></p>
       <div class="actions">${action('close',out?'Done':'Cancel')}
       <button class="btn" type="button" id="checkPhoneAlert">${icon('RefreshCw')}Check delivery</button>
       ${!out||retry||checking&&!out.total?'<button class="btn primary" type="button" id="confirmPhoneAlert">'+icon('Bell')+(retry?'Retry alerts':'Send now')+'</button>':''}</div></div>`);
     const box=$('#phoneReview'),confirm=$('#confirmPhoneAlert'),refresh=$('#checkPhoneAlert'),status=box.querySelector('[role="status"]');
     const live=()=>who===user&&box.isConnected&&$('#dialog').open&&maySend();
     async function request(check){
       if(sending||!live())return;
       if(byId('notices',id)?._rev!==revision){status.textContent='Refresh the noticeboard and review the latest notice.';return}
       if(navigator.onLine===false){status.textContent='Reconnect and try again.';return}
       sending=true;refresh.disabled=true;if(confirm)confirm.disabled=true;
       status.textContent=check?'Checking delivery…':'Sending alerts…';
       try{
         const updated=await Cloud.schoolService(check?'notice-status':'send-notice',{id,revision});
         if(!live())return;
         const counts=['sent','failed','expired','queued','total'];
         if(!counts.every(k=>Number.isSafeInteger(updated?.[k])&&updated[k]>=0)||
            updated.total!==updated.sent+updated.failed+updated.expired+updated.queued)throw Error('Unable to verify delivery counts.');
         draw(updated,check)
       }catch(e){
         if(live()){
           status.textContent=e.message||'Could not verify delivery. Check delivery before trying again.';
           refresh.disabled=false;if(confirm)confirm.disabled=false
         }
       }finally{sending=false}
     }
     refresh.onclick=()=>request(true);
     if(confirm)confirm.onclick=()=>request(false)
   }
   draw()
 }
 return Object.freeze({controls,periodControls,prompt,onLogin,signOut,openBoard,enable,disable,inspect,review,sendButton,scopeChoices,
   scope:(fd,old)=>old?sampleNotice(old):canManageSamples()&&includeSamples&&fd.get('sampleNotice')==='sample',
   later:()=>{dismissed=true;update(state,detail);toast('You can turn on phone alerts in Settings.')},
   pending:()=>pending
 })
})();

function closeMenu(){$('#menu').hidden=true;setContents($('#menu'))}
// Passkey prompts stay in the browser. Only the verified school attendance result enters the register.
const DeviceUI=(()=>{
  const supported=()=>window.isSecureContext&&!!window.PublicKeyCredential&&
    typeof navigator.credentials?.get==='function'&&typeof navigator.credentials?.create==='function';
  const member=()=>mode==='cloud'&&!!user;
  const eligible=()=>member()&&!user.isSample&&user.role!=='parent';
  const home=(cls='btn')=>eligible()&&supported()?action('device-in','Check in','CalendarCheck',cls):'';
  const shortcut=()=>member()?[['devices','Fingerprint & face sign-in','Fingerprint']]:[];
  const settings=()=>member()?'<section class="quickAccess"><div class="quickTitle">'+icon('Fingerprint',26)+
    '<h3>Fingerprint &amp; face sign-in</h3></div><p>Use a passkey on your own device to sign in quickly. Your password still works.</p>'+
    action('devices','Set up or manage passkeys','KeyRound','btn small')+'</section>':'';
  const login=()=>supported()?'<button type="submit" class="btn" id="pass-login" formnovalidate>'+
    icon('Fingerprint',22)+'<span>Sign in with a passkey<small>Use your fingerprint, face or screen lock</small></span></button>':'';
  async function platformReady(){
    if(!supported())return false;
    // Optional browser capability probe. Absence of the probe is not evidence of missing hardware.
    try{return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable?.()!==false;}
    catch{return true;}
  }
  const available=(kind,cls,date)=>eligible()&&can(kind)&&date===today()&&
    (kind==='staffattendance'||(kind==='attendance'&&canRegisterClass(cls)&&!!byId('classes',cls)&&!sampleRow(byId('classes',cls))));
  const alertText='<p data-device-error role="alert" class="loginMessage pad" hidden></p>';
  function screen(title,body){
    const owner=user;
    modal(title,'<div id="devicePanel" class="stack">'+body+'</div>');
    const box=$('#devicePanel');
    const active=()=>owner===user&&box.isConnected&&$('#dialog').open;
    async function task(work){
      if(!active()||box.getAttribute('aria-busy')==='true'||enforceIdle())return;
      const inputs=Array.from(box.querySelectorAll('button,input,select')).filter(el=>!el.disabled);
      inputs.forEach(el=>el.disabled=true);
      box.setAttribute('aria-busy','true');
      try{await work();}
      catch(e){
        if(!active())return;
        const msg=e?.name==='NotAllowedError'?'Verification was cancelled or timed out. Try again.':e?.message||'Could not complete the request. Try again.';
        const error=box.querySelector('[data-device-error]');
        if(error){error.textContent=msg;error.hidden=false;}else toast(msg);
      }finally{
        inputs.forEach(el=>el.disabled=false);
        box.removeAttribute('aria-busy');
      }
    }
    return {box,active,task};
  }
  async function manage(){
    if(!member())return;
    const {box,active,task}=screen('Fingerprint & face sign-in','');
    $('#dialog').classList.add('quickDialog');
    const platform=platformReady();
    const load=async()=>{
      box.innerHTML='<p role="status">Loading your passkeys…</p>'+alertText;
      let list;
      try{list=await Cloud.device('list');if(!Array.isArray(list?.keys))throw Error('Unable to read your passkeys.');}
      catch(e){if(active())box.innerHTML='<p>Could not load passkeys.</p>'+alertText+action('devices','Retry','RefreshCw','btn small');throw e;}
      if(!active())return;
      const builtIn=await platform;
      if(!active())return;
      const keys=list.keys;
      const records=keys.map((k,i)=>'<div class="deviceRow"><div><strong>'+esc(k.label||'Passkey')+'</strong>'+
        '<div class="muted small">Added '+esc(fmtDate(isoDay(new Date(k.created))))+'</div></div>'+
        '<button type="button" class="btn small danger" data-remove-key="'+i+'" aria-label="Remove '+esc(k.label||'passkey')+'">Remove</button></div>').join('');
      const add=!supported()?'<p class="st-note">Open this portal over HTTPS in a browser that supports passkeys. You can still sign in with your password.</p>':
        '<form id="newDeviceKey" class="stack"><div><h3>Register a passkey</h3><p class="small muted">Use this option within 10 minutes of signing in with your password.</p></div>'+
        (builtIn?'':'<p class="st-note">No built-in screen lock is available to this browser. Set one up in device settings or use another passkey option.</p>')+
        '<label>Where to save your passkey<select name="authenticator">'+
          (builtIn?'<option value="platform">This device</option>':'')+
          '<option value="any">Other passkey options</option></select></label>'+
        '<label>Device name<input type="text" name="label" placeholder="My phone" maxlength="40" required autocomplete="off"></label>'+
        '<label class="deviceConsent"><input type="checkbox" required name="privateDevice"><span>Only I can unlock this device. I want to use it to sign in.</span></label>'+
        '<button type="submit" class="btn primary">'+icon('Fingerprint',20)+'Register passkey</button></form>';
      box.innerHTML='<div class="quickInfo">'+icon('Fingerprint',28)+'<p>Set up a fingerprint or face in your device settings first. Your device may also accept a PIN. Angeda never receives your fingerprint, face scan or PIN.</p></div>'+
        (records?'<div><h3>Registered passkeys</h3>'+records+'</div><p class="muted small">Next time, choose <strong>Sign in with a passkey</strong> on the welcome screen.</p>':'')+
        (keys.length?home():'')+alertText+add;
      const form=box.querySelector('form');
      if(form)form.onsubmit=e=>{
        e.preventDefault();
        const label=form.elements.label.value.trim();
        if(!label||!form.elements.privateDevice.checked)return toast('Name your passkey and confirm this is your personal device.');
        void task(async()=>{
          const result=await Cloud.device('register',{label,platform:form.elements.authenticator.value==='platform'});
          if(!result?.ok)throw Error('Could not confirm registration. Reopen this panel to check your passkeys.');
          if(!active())return;
          toast('Passkey registered. You can now use quick sign-in.');
          await load();
        });
      };
      for(const btn of box.querySelectorAll('[data-remove-key]'))btn.onclick=()=>{
        const key=keys[Number(btn.dataset.removeKey)];
        if(!key||!confirm('Remove “'+key.label+'” from your school account? You can still sign in with your password. You may also want to delete the saved passkey from your device.'))return;
        void task(async()=>{
          await Cloud.device('remove',{id:key.id});
          if(!active())return;
          toast('Passkey removed.');
          await load();
        });
      };
    };
    await task(load);
  }
  function checkIn(){
    if(!eligible()||!supported())return;
    const kind=user.role==='learner'?'attendance':'staffattendance';
    const {box,active,task}=screen('Check in','<form class="stack" id="deviceEntry">'+
      '<p>Use your own registered passkey. '+(kind==='attendance'?'Enter the code your teacher shows in class.':'Ask another authorised staff member to open check-in on the staff register and show you the code.')+'</p>'+
      '<label>8-character attendance code<input name="code" class="deviceCode" type="text" autocapitalize="characters" spellcheck="false" autocomplete="off" required></label>'+
      alertText+'<button class="btn primary" type="submit">'+icon('UserCheck',18)+'Check in with a passkey</button></form>'+
      '<div class="bar between"><span class="small muted">No passkey yet?</span>'+action('devices','Manage passkeys','KeyRound','btn small')+'</div>'+
      '<p class="small muted">If you cannot use a passkey, ask the person taking attendance to mark the register.</p>');
    const form=box.querySelector('form'), error=box.querySelector('[data-device-error]');
    form.elements.code.focus();
    form.onsubmit=e=>{
      e.preventDefault();
      const code=form.elements.code.value.toUpperCase().replace(/[\s-]/g,'');
      if(!/^[A-F0-9]{8}$/.test(code)){error.textContent='Use the eight characters shown on the register. Codes use A to F and 0 to 9.';error.hidden=false;return;}
      error.hidden=true;
      void task(async()=>{
        const saved=await Cloud.device('checkin',{code});
        if(!active())return;
        if(saved?.status!=='Present'||saved.kind!==kind||!saved.date)throw Error('Unable to confirm check-in. Ask the register holder to check your attendance.');
        box.innerHTML='<div class="bar">'+chip('Check','green')+'<div><h3>Marked present</h3><p>'+esc(fmtDate(saved.date))+' · '+(kind==='attendance'?'Class register':'Staff register')+'</p></div></div>'+
          '<p class="small muted">Refresh school records to see the latest attendance.</p><div class="bar">'+action('close','Done')+action('device-refresh','Refresh records','RefreshCw','btn primary')+'</div>';
      });
    };
  }
  async function share(kind,cls,date,refresh){
    if(!available(kind,cls,date))return toast('Select today’s school register to open check-in.');
    if($('#view [data-study-form][data-edited]'))return toast('Save your attendance changes before opening check-in.');
    const classId=kind==='attendance'?cls:'';
    const title=classId?byId('classes',classId).name:'Staff register';
    const {box,active,task}=screen('Open check-in','<p role="status">Opening check-in…</p>'+alertText);
    await task(async()=>{
      let opened;
      try{
        opened=await Cloud.secure('open-checkin',{kind,classId});
        if(!Number.isFinite(Date.parse(opened?.expires))||!/^[A-Z0-9]{8}$/i.test(opened?.code||''))throw Error('Unable to confirm the code. Close and try again.');
      }catch(e){if(active())box.querySelector('[role=status]').textContent='Check-in could not be opened.';throw e;}
      if(!active())return;
      const expires=Date.parse(opened.expires);
      box.innerHTML='<div class="deviceShare"><h3>'+esc(title)+'</h3><strong class="deviceToken">'+esc(opened.code)+'</strong><span role="timer"></span></div>'+
        '<p>Show this code only to people in the room. They can select <strong>Check in</strong> on Home and verify with a passkey. The code lasts five minutes.</p>'+
        '<p class="small muted">Refresh the register, confirm who is present and mark anyone without a personal device manually.</p>'+
        '<div class="bar">'+action('close','Close')+'<button class="btn primary" type="button" data-device-refresh>'+icon('RefreshCw',16)+'Refresh register</button></div>';
      const tick=()=>{
        if(!active())return;
        const seconds=Math.max(0,Math.ceil((expires-Date.now())/1000));
        box.querySelector('[role=timer]').textContent=seconds?'Expires in '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'):'Code expired';
        if(seconds)setTimeout(tick,1000);else box.querySelector('.deviceToken').hidden=true;
      };
      tick();
      box.querySelector('[data-device-refresh]').onclick=()=>{
        if(!active()||enforceIdle())return;
        closeModal();
        refresh().catch(e=>toast(e.message));
      };
    });
  }
  return {login,settings,shortcut,home,available,manage,checkIn,share};
})();

function policyLinks(){return '<span class="policyLinks">'+action('privacy','Privacy Policy','','gtext')+'<i></i>'+action('cookies','Cookie Policy','','gtext')+'</span>'}
function policy(which){
 const privacy=which==='privacy';
 const contact=`<h3>Contact the school</h3><p>Speak to the School Administrator at Angeda Stars Nursery &amp; Primary School, Nakawuka, Lugombya Zone, Wakiso District, Uganda.${config().email?' You may also write to '+esc(config().email)+'.':' You can also use the official contact details on your current school correspondence.'} Send only enough information for us to arrange a private follow-up. Never send a password, verification code or full medical record by email.</p>`;
 const body=privacy?`
 <p>Angeda Stars Nursery &amp; Primary School manages the information in this portal. This notice is for pupils, parents and guardians, staff and other authorised users.</p>
 <h3>What we collect and why</h3>
 <p>We use names, school numbers, dates of birth, photographs and family contacts for enrolment, identification and communication. Class lists, attendance, assignments, assessments, behaviour records and reports support teaching and pupil welfare.</p>
 <p>The school may record meals, boarding, transport and clinic visits for care and safety. Fees, payments, bursaries, staff records, salaries and accounts support school administration. Sign-in details, account roles and activity history help us control access, check changes and investigate problems.</p>
 <h3>Sign-in details and phone alerts</h3>
 <p>The school stores student IDs, staff and parent sign-in IDs and optional registered phone numbers for adults in Supabase. These identify your account when you enter your password. A contact number on a student record does not enable phone sign-in. Tell the school if your number changes. To limit repeated attempts, the sign-in service keeps temporary counters using hashed identifiers and network addresses.</p>
 <p>After checking a member’s identity, an administrator can issue a new password. The administrator sees it once for private handover. Existing passwords cannot be retrieved. You can change yours in Settings. An administrator reset ends prior school sessions and disconnects alerts on your devices. Two-step verification stays in place.</p>
 <p>If you turn on phone alerts, Supabase links your account to this browser’s delivery address and subscription keys. The phone or browser provider relays a general alert and may hold it for up to three days if you are offline. Open the app and sign in to read the notice. Teachers also receive a reminder 15 minutes before a period. The lock screen omits notice text, lesson details and pupil records.</p>
 <p>Use a personal device. To disconnect it, turn off alerts in Settings or sign out manually while online. Closing the app and automatic timeouts leave alerts on. A notice already sent may still arrive. Tell the school if you lose your device.</p>
 <h3>Optional passkeys and attendance</h3>
 <p>Use passkeys only on a personal device. Your device may check your face, fingerprint or PIN. The school receives a public credential and verification result. It stores the credential identifier, public key, name and registration details. The school does not receive your fingerprint, facial scan or PIN.</p>
 <p>For attendance, a registered passkey and a short-lived register code confirm a check-in. The school records your attendance and keeps the activity in its history. A check-in alone cannot prove physical presence. Staff can also mark attendance manually. You can remove a passkey under Settings and continue using your password.</p>
 <h3>Angeda StarBot</h3>
 <p>StarBot uses a public school guide and study tools. It cannot search your school records. Do not include personal details or secrets. The chat stays on this page until you clear it, leave or sign out. Closing the panel keeps it open for later in this session. Your questions and replies are processed on this device. You may use built-in browser AI or choose to download a language model. Downloads from jsDelivr and Hugging Face expose normal connection information, such as your IP address, to those file hosts. No chat text or school account details go to them. AI answers may contain mistakes.</p>
 <p>Account memory is off by default. If you turn it on, the school stores your reply preference and up to six recent topic labels for your account. It stores no chat transcript. Use Chat settings to clear the current chat or forget saved topics and switch memory off.</p>
 <p>Only program and model files are cached for downloaded AI. They can be used by others on this browser. Choose Chat settings → Remove downloads to delete them.</p>
 <h3>Admission enquiries</h3><p>Guardians can apply without a school account. We keep application details for review, log uploads and access to private scans, and use a temporary masked network identifier to limit repeated applications. Contact the school to correct an application, ask about retention or request deletion. No applicant receives a sign-in or pupil record automatically.</p>
 <h3>Children and sensitive information</h3>
 <p>We receive information from pupils, guardians and authorised school staff. Adults should explain this notice to children in age-appropriate language. The school must identify the lawful reason for each use, obtain parental or guardian permission where required and limit sensitive details to what is necessary. Contact us about optional information or withdrawal of consent. Missing essential details may prevent enrolment, safe care or access to a service.</p>
 <h3>Who can see information</h3>
 <p>Approved accounts have different permissions. Family access is limited to linked pupils and school information shared with them. Authorised administrators and the project owner have broader access. The school may disclose records to authorities when legally required. This portal does not sell information or use pupil data for advertising.</p>
 <h3>Where information is processed</h3>
 <p>Supabase handles authentication and hosts the school database in Ireland, outside Uganda. Service providers may handle logs and email delivery. The web host serves the sign-in screen, school photographs and public app code. Admission details and private scans are stored separately in Supabase. The host may record network details such as your IP address to operate and protect the site. Supabase checks your identity and school permissions before returning records. The school must confirm that the safeguards for processing outside Uganda are in place.</p>
 <h3>Retention and security</h3>
 <p>Records remain in the database until removed. Changes and previous versions, including deleted entries, may remain in the audit history and backups. There is no automatic expiry of school records in the app. The school is responsible for reviewing, archiving and securely deleting records under its retention schedule and applicable obligations.</p>
 <p>Use an individual account, turn on two-step verification and sign out on shared devices. Protect any files you print or export. Report lost devices, misdirected records or suspected unauthorised access to the school immediately.</p>
 <h3>Your choices and rights</h3>
 <p>Contact us to request access, correction or deletion where applicable, object to a use, withdraw consent or raise a concern. We may need to check identity and guardianship. You may also complain to Uganda’s <a href="https://pdpo.go.ug/" target="_blank" rel="noopener noreferrer">Personal Data Protection Office</a>.</p>`:
 `<p>This portal uses browser features to sign in, display the app, save changes and deliver optional phone alerts.</p>
 <h3>Cookies</h3>
 <p>The school app sets no cookies. It contains no advertising, social media tracking or analytics scripts. There are no optional cookies to turn on here. The web host and sign-in services may use their own cookies for access and security. Their controls apply separately.</p>
 <h3>During sign-in</h3>
 <p>Supabase returns temporary access and refresh tokens. The app keeps them and the records you open in the current page’s memory. Refresh uses temporary record versions so unchanged data can be reused. The app loads saved portraits on request or for a full school export. Signing out clears your workspace. Reloading or closing the page requires a new sign-in. The app signs you out after 20 minutes of inactivity. It does not save your password.</p>
 <h3>On this device</h3>
 <p>The browser may cache app files such as fonts, school photos and icons. The hosted version uses a service worker for updates and optional notifications. If you allow phone alerts, your browser keeps a push subscription on this device. Turn alerts off in Settings or withdraw permission in your browser or phone settings. It does not cache database or sign-in responses. A brief sign-out notice may be kept in tab storage until the next page load. Older versions may have left local data on this device.</p>
 <h3>Manage storage</h3>
 <p>Sign out, then use your browser’s site settings to clear cookies, cache and site data. This may remove access preferences and require a new sign-in. It leaves school records in Supabase. Downloaded files, browser autofill and saved passwords are managed separately on the device.</p>`;
 modal(privacy?'Privacy Policy':'Cookie Policy',`<article class="notice"><p class="noticeDate">Updated 30 December 2026</p>${body}${contact}<div class="bar between">${action(privacy?'cookies':'privacy',privacy?'Cookie Policy':'Privacy Policy','','gtext')}${action('close','Close','','btn primary')}</div></article>`,true);
}

let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event});
window.addEventListener('appinstalled',()=>{installPrompt=null;closeModal();toast('Angeda Stars installed')});
async function install(){
 if(installPrompt){await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;return}
 modal('Install Angeda Stars','<div class="stack"><p>'+(location.protocol==='file:'?'You are using the standalone file. For an app icon, open the hosted version over HTTPS.':'Open this site in your browser to add a shortcut or install it where supported.')+'</p><p>On Android or desktop, open the browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>. On iPhone or iPad, use Safari’s Share menu and choose <b>Add to Home Screen</b>.</p><p class="muted">Live records always need an internet connection.</p></div>')
}
function exitKey(){return 'angeda.exit.'+(location.pathname||'/').replace(/index\.html$/,'')}
let photoIndex=0,ending=false;
function loginScreen(message=''){
 starChat.reset();
 document.title='Sign in · Angeda Stars';
 $('#app').className='atgate';
 $('#app').innerHTML=`<main class="gate">
 <section class="campus" aria-label="Angeda Stars campus">
 <div id="campusSlide" role="img" class="campusImage${photoIndex?' second':''}" aria-label="${photoIndex?'Classroom block and garden':'School entrance and courtyard'}"></div>
 <div class="campusbrand"><img alt="Angeda Stars school crest" src="${CREST}" width="70" height="70">
 <div><h1>Angeda Stars</h1><p>Nursery &amp; Primary School</p></div></div>
 <div class="campusfoot"><div class="schoolplace"><span>Nakawuka, Wakiso</span><strong>Modelling Excellence</strong></div>
 <div class="slides" role="group" aria-label="Campus photos">${[0,1].map(i=>'<button type="button" aria-label="Show '+(i?'classroom block':'school entrance')+'" aria-pressed="'+(photoIndex===i)+'" data-act="photo:'+i+'"><i></i></button>').join('')}</div></div>
 </section>
 <div class="entry"><section class="signbox">
 <div class="kicker">${icon('GraduationCap',21)} School portal</div>
 <h2>Welcome back</h2>
 <p class="gintro">Students use their student ID. Staff and parents can use their school ID or registered phone number.</p>
 ${message?'<p class="response" role="status">'+esc(message)+'</p>':''}
 <form method="post" data-login="yes">
 <div class="gfield"><label for="account-email">School ID, phone or email</label><div>${icon('UserRound',18)}<input type="text" id="account-email" name="email" required autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Enter your ID, phone or email" maxlength="254"></div></div>
 <div class="gfield"><div class="glabels"><label for="account-password">Password</label>${action('loginhelp','Need help?','','gtext')}</div>
 <div>${icon('KeyRound',18)}<input type="password" id="account-password" name="password" required autocomplete="current-password" minlength="6" placeholder="Enter your password">${action('reveal','','Eye','expose','aria-label="Show password" aria-pressed="false"')}</div></div>
 <p class="loginMessage" role="alert" hidden></p>
 <button type="submit" class="enter">Sign in${icon('LogIn',19)}</button>
 ${DeviceUI.login()}
 </form>
 <div class="apply14">New family? ${action('apply14','Apply for admission','GraduationCap','gtext')}</div>
 </section>
 <footer class="gfoot">${policyLinks()}</footer>
 </div></main>`;
}
function logOut(message=''){
 if(ending)return;
 starChat.reset();
 if(typeof StaffFaces!=='undefined')StaffFaces.reset();
 ending=true;
 const wasCloud=mode==='cloud';mode='';db=blank();loadedRows=null;includeSamples=true;user=null;rights=[];readable=[];listView={};chartDay='';seenNotices=[];routeParams={};route='home';
 closeModal();closeMenu();for(const d of document.querySelectorAll('dialog[open]'))d.close('cancel');
 setContents($('#print'));$('#toast').hidden=true;$('#toast').textContent='';document.body.classList.remove('shown','collapsed','saving','school-open');
 $('#app').className='atgate';$('#app').innerHTML='<main class="empty">Signing out…</main>';document.title='Angeda Stars';
 if(wasCloud)PhoneAlerts.signOut(!message).then(()=>Cloud.logout()).finally(()=>{try{sessionStorage.setItem(exitKey(),message==='Signed out after 20 minutes of inactivity.'?'idle':message==='Two-step verification is off.'?'factor-off':'out')}catch{}location.reload()});
 else {ending=false;loginScreen(message)}
}
window.addEventListener('angeda-auth-expired',()=>{if(mode==='cloud')logOut('Your school session ended. Please sign in again.')});
function enforceIdle(){
 if(mode==='cloud'&&Date.now()-lastInput>=1200000){logOut('Signed out after 20 minutes of inactivity.');return true}
 return ending
}
for(const ev of ['pointerdown','keydown','touchstart'])document.addEventListener(ev,e=>{
 if(enforceIdle()){e.preventDefault();e.stopImmediatePropagation();return}
 if(e.isTrusted)lastInput=Date.now()
},{capture:true});
window.addEventListener('pagehide',()=>{if(user){document.documentElement.style.visibility='hidden';void Cloud.logout()}});
window.addEventListener('pageshow',e=>{if(e.persisted&&user)location.reload()});
setInterval(enforceIdle,15000);document.addEventListener('visibilitychange',enforceIdle);


window.addEventListener('offline',()=>{if(mode==='cloud')toast('Offline · reconnect to save changes');if(mode==='cloud')document.querySelectorAll('.mode span').forEach(el=>el.textContent='Offline')});
window.addEventListener('online',()=>{if(mode==='cloud'){toast('Back online · refresh to load any changes');document.querySelectorAll('.mode span').forEach(el=>el.textContent='Supabase')}});

// The optional public guide is downloaded only when opened. It receives a single
// account-scoped preference operation and never receives the signed-in workspace.
const starChat=(()=>{
 const button=$('#star-launch'),panel=$('#star-chat');
 let ready,controller,version=0;
 function prepare(){
   if(ready)return ready;
   const source=$('link[rel="school-assistant"]');
   const file=document.createElement('script');
   file.src=source.href;
   file.integrity=source.getAttribute('integrity');
   ready=new Promise((resolve,reject)=>{
     file.onerror=()=>{ready=null;file.remove();reject(Error())};
     file.onload=()=>resolve(AngedaAssistant);
   });
   document.head.appendChild(file);
   return ready;
 }
 function size(){
   const v=window.visualViewport;
   if(panel.hidden||!v)return;
   panel.style.setProperty('--vh-chat',v.height+'px');
   panel.style.setProperty('--keyboard',Math.max(0,innerHeight-v.height-v.offsetTop)+'px');
 }
 function close(focus=true){
   panel.hidden=true;
   button.setAttribute('aria-expanded','false');
   button.setAttribute('aria-label','Open Angeda StarBot');
   window.visualViewport?.removeEventListener('resize',size);
   window.visualViewport?.removeEventListener('scroll',size);
   if(focus)button.focus({preventScroll:true});
 }
 function reset(){
   version++;
   controller?.dispose();
   controller=null;
   close(false);
   button.disabled=false;
   button.removeAttribute('aria-busy');
 }
 button.addEventListener('click',async()=>{
   if(!panel.hidden){close();return}
   const at=version;
   button.disabled=true;button.setAttribute('aria-busy','true');
   try{
     const mod=await prepare();
     if(at!==version||ending)return;
     const signed=mode==='cloud'&&!!user;
     if(!controller)controller=mod.mount(panel,signed?options=>{
       if(at!==version||!user||mode!=='cloud')throw Error();
       return Cloud.assistantOptions(options);
     }:null,close,{assets:$('link[rel="star-assets"]').href,engine:$('link[rel="star-engine"]').href});
     button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Close Angeda StarBot');
     panel.hidden=false;
     window.visualViewport?.addEventListener('resize',size);
     window.visualViewport?.addEventListener('scroll',size);
     size();controller.open();
   }catch{
     if(at===version){reset();toast('Could not open StarBot. Check your connection and reload.')}
   }finally{if(at===version){button.disabled=false;button.removeAttribute('aria-busy')}}
 });
 window.addEventListener('pagehide',reset);
 return {reset};
})();

// Start loading the workspace as the member fills in the sign-in form.
// Public applications and help do not need registers, reports or finance.
let pendingModules;
function prepareSchool(){
 if(pendingModules)return pendingModules;
 const source=document.querySelector('link[rel="school-module"]');
 const file=document.createElement('script');
 file.src=source.href;
 file.integrity=source.getAttribute('integrity');
 pendingModules=new Promise(resolve=>{
   file.onload=()=>resolve(typeof schoolModulesReady!=='undefined'&&schoolModulesReady===true);
   file.onerror=()=>{file.remove();pendingModules=null;resolve(false)};
 });
 document.head.appendChild(file);
 return pendingModules;
}
document.addEventListener('focusin',e=>{
 if(!user&&e.target.closest('form[data-login="yes"]'))void prepareSchool();
});
document.addEventListener('submit',async e=>{
 const f=e.target;if(f.dataset.login!=='yes')return;e.preventDefault();
 const msg=f.querySelector('.loginMessage'),submit=e.submitter||f.querySelector('button[type=submit]'),{url,key}=SCHOOL_PROJECT;
 const err=m=>{msg.hidden=false;msg.textContent=m};
 if(submit.disabled||user)return;
 submit.disabled=true;msg.hidden=true;
 f.querySelectorAll('button').forEach(b=>b.disabled=true);submit.setAttribute('aria-busy','true');
 try{
  const ready=prepareSchool();
  const quick=submit.id==='pass-login';
  const pkg=await Cloud.connect(url,key,quick?'':f.email.value,quick?'':f.password.value,quick);
  if(!await ready){
    await Cloud.logout();
    throw Error('The school tools could not load. Check your connection and reload the page.');
  }
  if(!f.isConnected){await Cloud.logout();return}
  closeModal();listView={};startCloud(pkg);PhoneAlerts.onLogin()
 }catch(e){err(e.message)}finally{submit.removeAttribute('aria-busy');f.querySelectorAll('button').forEach(b=>b.disabled=false)}
});
async function dispatch(code){
 const [cmd,a,...parts]=code.split(':'),b=parts.join(':');
 if(!user&&!['apply14','close','loginhelp','privacy','cookies','probe','photo','reveal'].includes(cmd))return;
 if(user&&['loginhelp','photo','reveal'].includes(cmd))return;
 if(user&&(enforceIdle()||removingSamples))return;
 switch(cmd){
 case 'mycard':await Cards.edit();break;
 case 'cardcontacts':await Cards.contacts();break;
 case 'campus-op':CampusOps.open(a,b);break;
 case 'apply14':await publicAdmission();break;
 case 'files14':await admissionFiles(a,b);break;
 case 'contact14':communications14(a,b);break;
 case 'excel14':exportList(true);break;
 case 'push-open':await PhoneAlerts.openBoard();break;
 case 'push-later':PhoneAlerts.later();break;
 case 'push-on':await PhoneAlerts.enable();break;
 case 'push-off':await PhoneAlerts.disable();break;
 case 'push-check':await PhoneAlerts.inspect();break;
 case 'push-send':PhoneAlerts.review([a,b].filter(Boolean).join(':'));break;
 case 'calendar':calendarMenu();break;
 case 'day':if($('#dialog').open)closeModal();changeDay(a);break;
 case 'events-on':if(sees('events')&&db.events.some(e=>e.date===a))go('comms',{tab:'events',filters:{period:a}});break;
 case 'newday':editRecord('events','',{date:a});break;
 case 'sidebar':document.body.classList.toggle(matchMedia('(max-width:960px)').matches?'shown':'collapsed');break;
 case 'close':closeModal();break;
 case 'profile':case 'alerts':menu(cmd);break;
 case 'search':showSearch();break;
 case 'install':await install();break;
 case 'go':go(a);break;
 case 'registerday':go('attendance',{date:a});break;
 case 'tab':go(Object.keys(families).find(k=>families[k].includes(a)),{tab:a});break;
 case 'page':listView.idx+=Number(a);updateRows(true);break;
 case 'class':go('students',{filters:{classId:a},tab:'students'});break;
 case 'history':go('students',{filters:{studentId:a},tab:'conduct'});break;
 case 'view':viewRecord(a,b);break;
 case 'edit':editRecord(a,b);break;
 case 'delete':await deleteRecord(a,b);break;
 case 'template':csv('Angeda-Student-Template',[rosterHeader]);break;
 case 'roster':rosterImport();break;
 case 'exportlist':exportList();break;
 case 'pay':Finance.payment();break;
 case 'report':studyReport(a);break;
 case 'statement':Finance.statement(a);break;
 case 'record-account':await recordAccount(a,b);break;
 case 'guardian':editRecord('parents','',{studentId:a});break;
 case 'message':editRecord('messages','',{studentId:a});break;
 case 'admissionprint':printAdmission(a);break;
 case 'admit':{
  const r=byId('admissions',a);
  if(!can('admissions')||!canAdmitReviewed(r))return toast('Open the pending application and complete the document check first.');
  editRecord('students','',{name:r.name,category:r.category,dob:r.dob,gender:r.gender,guardian:r.guardian,phone:r.phone,classId:r.classId,previous:r.previous,documents:r.documents,verified:r.verified},r);break}
 case 'defaults':newClasses();break;
 case 'backup':if(isAdmin())confirmDo('Export school records?','This full download includes photos, private pupil, health and financial information. It may use more data. Save it only on a protected school device.',()=>{closeModal();backup()},'Export records');break;
 case 'audit':await auditView();break;
 case 'members':await memberPanel();break;
 case 'toggle-samples':toggleSamples();break;
 case 'logout':logOut();break;
 case 'photo':{
   photoIndex=a==='1'?1:0;
   const pic=$('#campusSlide');
   pic.classList.toggle('second',!!photoIndex);
   pic.setAttribute('aria-label',photoIndex?'Classroom block and garden':'School entrance and courtyard');
   document.querySelectorAll('.slides button').forEach((e,i)=>e.setAttribute('aria-pressed',String(i===photoIndex)));break
 }
 case 'reveal':{
   const input=$('#account-password'), show=input.type==='password', btn=$('.expose');
   input.type=show?'text':'password';btn.setAttribute('aria-label',show?'Hide password':'Show password');btn.setAttribute('aria-pressed',String(show));break
 }
 case 'loginhelp':modal('Sign-in help',`<div class="notice stack">
 <h3>Signing in</h3><p>For password sign-in, students enter the student ID on their school record and their password. Email and phone sign-in are unavailable for students.</p><p>Parents and staff use their school ID, registered phone number or existing email with their password. Ugandan mobile numbers can start with 07 or +2567. Ask the school office for your ID or to update a phone number.</p>
 <div>${action('probe','Check connection','Cloud')}<p id="connectionStatus" role="status"></p></div>
 <h3>How do I use my face or fingerprint?</h3><p>Sign in with your password on your own device. Within ten minutes, choose Fingerprint &amp; face sign-in from your account menu or Settings. Name your device, confirm it is private and choose Register passkey. Follow your device’s instructions. Next time choose Sign in with a passkey. Your device may also accept a screen lock. Never register on a shared school computer.</p>
 <h3>Do I need an authenticator?</h3><p>Two-step verification is optional unless you have enabled it or the school requires it for your individual account. To turn it on or off, choose Settings → Two-step verification. Turning it off requires a fresh code. Enter the long setup key in your authenticator app. Enter the six-digit code from that app here.</p>
 <h3>Forgot your password or lost your authenticator?</h3><p>After verifying your identity, the school administrator can reset a forgotten password. This leaves two-step verification in place. Contact the school office in Nakawuka for help with an authenticator. To change your own password, sign in and open Settings → Change password. Never share a password, setup key or verification code.</p>
 <h3>Missing a class or student?</h3><p>Ask the administrator to verify your role and any class or pupil links under Settings → Manage access.</p>
 ${action('close','Back to sign in','ChevronLeft','btn primary')}</div>`);break;
 case 'privacy':case 'cookies':policy(cmd);break;
 case 'secure':{
   const who=user;
   const loading=action('close','Cancel');
   modal('Two-step verification','<p id="factorStatus" role="status">Checking your account…</p>'+loading);
   const banner=$('#factorStatus');
   try{
     const status=await Cloud.authenticatorStatus();
     if(who!==user||!banner.isConnected||!$('#dialog').open)return;
     const off=status.enabled;
     if(off&&(!status.canRemove||who.mfaRequired!==false)){
       banner.textContent=who.mfaRequired?'Two-step verification is on and is required for your individual account. Contact the school office to review this setting.':'Two-step verification is on. Contact the school office for help changing your authenticator.';
       return;
     }
     const detail=off?'Two-step verification is on. To turn it off, enter a fresh code from your authenticator. Wait for the next code if you just signed in. You will be signed out. Your next sign-in will use only your password.':'Two-step verification is off. If you turn it on, add the long setup key to your authenticator app. Enter the six-digit code it generates here. Keep a private copy of your key.';
     confirmDo('Two-step verification',detail,async()=>{
       if(user!==who||enforceIdle())return;
       closeModal();
       try{
         if(off){
           await Cloud.turnOffAuthenticator();
           if(who===user)logOut('Two-step verification is off.');
         }else{
           const result=await Cloud.enroll();
           if(who===user){user.passwordOnly=false;$('#mfaReminder')?.remove();toast(result)}
         }
       }catch(e){if(who===user)toast(e.message)}
     },off?'Turn off':'Turn on',off);
   }catch(e){if(who===user&&banner.isConnected)banner.textContent=e.message}
   break
 }

 case 'probe':{
  const body=$('#connectionStatus'),btn=$('[data-act="probe"]');
  if(!body||!btn||btn.disabled)break;
  body.textContent='Checking the school connection…';btn.disabled=true;
  try{body.textContent=await Cloud.checkConnection(SCHOOL_PROJECT.url,SCHOOL_PROJECT.key)}
  catch(e){body.textContent='Connection check failed. '+e.message}
  finally{btn.disabled=false}break
 }
 case 'devices':await DeviceUI.manage();break;
 case 'device-in':DeviceUI.checkIn();break;
 case 'device-refresh':closeModal();await dispatch('sync');break;
 case 'password':changePassword();break;
 case 'sync':{if(busy||mode!=='cloud')break;const who=user,keep=route,before=loadedRows,version=scopeVersion;toast('Refreshing records…');const pkg=await Cloud.load();if(who!==user||busy||removingSamples||version!==scopeVersion||before!==loadedRows||keep!==route||$('#dialog').open)return;
  if(pkg.user===who&&keep==='home'&&boardDay===today()){
   lastBoardSync=Date.now();closeMenu();
  }else{
   listView={};startCloud(pkg,keep);
  }
  toast('School records refreshed');break}
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]');
 if(!e.target.closest('#menu'))closeMenu();
 if(!btn)return;
 if($('#view [data-study-form][data-edited]')&&['go','tab','class','logout','sync','registerday','toggle-samples','push-open'].includes(btn.dataset.act.split(':')[0])&&!confirm('Leave this sheet and discard unsaved changes?'))return;
 closeMenu();dispatch(btn.dataset.act).catch(e=>toast(e.message))
});
document.addEventListener('input',e=>{if(e.target.id==='findrow'){listView.q=e.target.value;updateRows()}});
document.addEventListener('change',e=>{if(e.target.dataset.filter){listView.filters[e.target.dataset.filter]=e.target.value;updateRows()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeMenu();document.body.classList.remove('shown')}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&user&&!$('#dialog').open){e.preventDefault();showSearch()}
});
$('#dialog').addEventListener('cancel',e=>{e.preventDefault();closeModal()});
// Check the static host, never Supabase, for new builds. Keep active work intact.
function watchPortalUpdates(){
 const worker=navigator.serviceWorker;
 let previous=worker.controller,registration,lastCheck=Date.now(),checking=false;
 const check=async()=>{
   if(!registration||checking||document.hidden||navigator.onLine===false||
      Date.now()-lastCheck<600000)return;
   checking=true;lastCheck=Date.now();
   try{await registration.update()}catch{/* Retry when the web host is reachable. */}
   finally{checking=false}
 };
 worker.addEventListener('controllerchange',async()=>{
   const prior=previous;
   previous=worker.controller;
   if(!prior||!previous||prior===previous||ending)return;
   // An install after a fresh page load already has the current script. Avoid a second navigation.
   const target=previous;
   const current=await new Promise(resolve=>{
     const channel=new MessageChannel();
     const finish=same=>{clearTimeout(timer);channel.port1.close();resolve(same)};
     const timer=setTimeout(()=>finish(false),1500);
     channel.port1.onmessage=e=>finish(e.data===true);
     try{target.postMessage({type:'check-assets',script:$('script[src*="app.js?"]').src,
       module:$('link[rel="school-module"]').href,style:$('link[rel="stylesheet"]').href},[channel.port2])}
     catch{finish(false)}
   });
   if(current||previous!==target||ending)return;
   const login=$('form[data-login="yes"]');
   if(!user&&!busy&&!mode&&login&&$('#star-chat').hidden&&!document.hidden&&navigator.onLine!==false&&
      !document.querySelector('dialog[open]')&&!login.contains(document.activeElement)&&
      !login.querySelector('button:disabled')&&
      !Array.from(login.querySelectorAll('input')).some(input=>input.value)){
     location.reload();
   }else{
     toast('An update is ready. Finish your work and reopen the portal to use it.');
   }
 });
 navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(result=>{
   registration=result;
   window.addEventListener('online',check);
   document.addEventListener('visibilitychange',check);
   setInterval(check,600000);
 }).catch(()=>{console.warn('App updates unavailable')});
}
// School-local dates, independent of the device's selected time zone.
function newYearWindow(now){
 const day=isoDay(now);
 if(!/^\d{4}-01-0[1-7]$/.test(day))return null;
 const year=day.slice(0,4);
 return {year,remaining:Date.parse(year+'-01-08T00:00:00+03:00')-now.getTime()}
}
function angedaFireworks(canvas){
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)return ()=>{};
 let width,height,scale,frame,begin=performance.now();
 const colors=['255,197,84','255,235,167','255,144,162','255,248,221'];
 const bursts=[
   [.17,.24,.10,0],[.83,.19,.46,2],[.76,.79,1.02,0],[.10,.69,1.46,3],
   [.59,.10,1.98,1],[.89,.51,2.52,2],[.23,.82,2.95,0],[.12,.31,3.42,2],[.82,.23,3.72,1]
 ].map(([x,y,at,hue],i)=>({
   x,y,at,hue,stars:Array.from({length:72},(_,j)=>{
    const angle=j*2.4+i, speed=.42+.62*Math.sqrt(Math.random());
    return {vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:.84+Math.random()*.83,
      shade:colors[j%5===0?3:hue],phase:Math.random()*6.28}
   })
 }));
 const dust=Array.from({length:75},()=>[Math.random(),Math.random(),Math.random()*6.28]);
 function size(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  const dpr=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2600000/Math.max(1,width*height)));
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  scale=Math.min(230,width*.245,height*.245)
 }
 function halo(x,y,r,c,alpha){
  const glow=ctx.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,'rgba('+c+','+alpha+')');glow.addColorStop(1,'rgba('+c+',0)');
  ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 function draw(time){
  const t=Math.max(0,(time-begin)/1000);
  ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';
  ctx.lineCap='round';
  for(const [x,y,p] of dust){
   ctx.fillStyle='rgba(255,216,151,'+(.34+.24*Math.sin(p+t*2))+')';
   ctx.fillRect(x*width,(y*height+height-t*6)%height,1.6,1.6)
  }
  for(const b of bursts){
   const age=t-b.at,x=b.x*width,y=b.y*height;
   if(age<-.56||age>1.7)continue;
   if(age<0){
    const py=y+scale*(.3*-age+4*age*age);
    halo(x,py,8,colors[b.hue],.7);
    ctx.fillStyle='#ffeab7';ctx.fillRect(x-1,py,2,9);continue
   }
   halo(x,y,scale*(.25+age*.6),colors[b.hue],.46*Math.exp(-5*age));
   const q=Math.max(0,age-.145),r=scale*(1-Math.exp(-2.55*age)),r0=scale*(1-Math.exp(-2.55*q));
   const fall=scale*.21*age*age,tail=scale*.21*q*q;
   for(const star of b.stars){
    if(age>=star.life)continue;
    const opacity=Math.min(1,(star.life-age)*1.65)*(.8+.2*Math.sin(age*12+star.phase));
    const px=x+star.vx*r,py=y+star.vy*r+fall;
    const tx=x+star.vx*r0,ty=y+star.vy*r0+tail;
    ctx.strokeStyle='rgba('+star.shade+','+opacity*.23+')';ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(x+star.vx*r0*.72,y+star.vy*r0*.72+tail*.7);ctx.lineTo(tx,ty);ctx.stroke();
    ctx.strokeStyle='rgba('+star.shade+','+opacity*.88+')';ctx.lineWidth=1.45;
    ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(px,py);ctx.stroke();
    if(star.phase<2.4)halo(px,py,5,star.shade,opacity*.46);
    ctx.fillStyle='rgba('+star.shade+','+opacity+')';ctx.fillRect(px-1,py-1,2,2)
   }
  }
  if(t<5.2)frame=requestAnimationFrame(draw)
 }
 size();window.addEventListener('resize',size);frame=requestAnimationFrame(draw);
 return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',size)}
}
function installNewYearWelcome(initial=true){
 let dismiss=null;
 function open(){
  const season=newYearWindow(new Date());
  if(!season||season.remaining<=0||document.hidden||dismiss||busy||document.querySelector('dialog[open], [data-study-form][data-edited]'))return;
  const welcome=document.createElement('dialog');
  if(typeof welcome.showModal!=='function')return;
  welcome.className='starWelcome';
  welcome.setAttribute('aria-labelledby','starGreeting');
  welcome.setAttribute('aria-describedby','starWish');
  welcome.innerHTML=`<canvas aria-hidden="true"></canvas>
   <div class="starMessage">
    <img src="${CREST}" width="78" height="78" alt="">
    <div class="starSchool">Angeda Stars <span>Nursery &amp; Primary School</span></div>
    <div class="yearRule" aria-hidden="true">✦</div>
    <h1 id="starGreeting">Happy New Year!<span>${season.year}</span></h1>
    <p id="starWish">To our Angeda Stars family, we wish you a year filled with joy, friendship and discovery.</p>
    <button type="button">Continue <span aria-hidden="true">→</span></button>
   </div>`;
  document.body.append(welcome);
  let stop=()=>{},timer,fade;
  function close(){
   if(!welcome.isConnected)return;
   clearTimeout(timer);clearTimeout(fade);stop();
   if(welcome.open)welcome.close();
   welcome.remove();dismiss=null
  }
  try{
   welcome.showModal();dismiss=close;
   welcome.addEventListener('click',close);
   welcome.addEventListener('close',close,{once:true});
   welcome.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close()}});
   const duration=Math.min(5200,season.remaining);
   timer=setTimeout(close,duration);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    fade=setTimeout(()=>welcome.classList.add('leaving'),Math.max(0,duration-400));
    stop=angedaFireworks(welcome.querySelector('canvas'))
   }
  }catch{close()}
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)dismiss?.();
  else if(!document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))open()
 });
 window.addEventListener('pagehide',()=>dismiss?.());
 if(initial)open()
}

async function init(){
 let framed=false;
 try{framed=window.top!==window.self}catch{framed=true}
 if(framed){
   $('#app').innerHTML='<main class="empty">For account safety, open the school portal in its own window. <a class="btn primary" href="./" target="_blank" rel="noopener noreferrer">Open Angeda Stars</a></main>';return
 }
 if('serviceWorker' in navigator&&location.protocol==='https:'){
   watchPortalUpdates();
 }
 if(!['file:','https:'].includes(location.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
   $('#app').innerHTML='<main class="empty">Open Angeda Stars over HTTPS to sign in.</main>';return;
 }

 if(location.search||location.hash){try{history.replaceState(null,'',location.pathname)}catch{}}
 let exit='';
 try{const state=sessionStorage.getItem(exitKey());sessionStorage.removeItem(exitKey());exit=state==='idle'?'Signed out after 20 minutes of inactivity.':state==='out'?'You have signed out.':state==='factor-off'?'Two-step verification is off. Sign in with your usual password.':''}catch{}
 loginScreen(PhoneAlerts.pending()?'Sign in to open the school noticeboard.':exit);
 installNewYearWelcome(!exit);
}
init().catch(()=>{loginScreen('Please reload to open the school portal.')});
