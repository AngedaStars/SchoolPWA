"use strict";
const ICONS={"Circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","Save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","Library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","Club":"<path d=\"M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z\"/><path d=\"M12 17.66L12 22\"/>","Sunrise":"<path d=\"M12 2v8\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m8 6 4-4 4 4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>","Sunset":"<path d=\"M12 10V2\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m16 6-4 4-4-4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>","Download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","Contact":"<path d=\"M16 2v2\"/><path d=\"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"11\" r=\"3\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/>","MessageCircle":"<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>","Copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","SlidersHorizontal":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>","Upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>","Edit":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"/><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"/>","Pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","Delete":"<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\"/><path d=\"m12 9 6 6\"/><path d=\"m18 9-6 6\"/>","Type":"<path d=\"M12 4v16\"/><path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\"/><path d=\"M9 20h6\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","FileText":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","Clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>","CalendarClock":"<path d=\"M16 14v2.2l1.6 1\"/><path d=\"M16 2v4\"/><path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"/><path d=\"M3 10h5\"/><path d=\"M8 2v4\"/><circle cx=\"16\" cy=\"16\" r=\"6\"/>","View":"<path d=\"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2\"/><path d=\"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><path d=\"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0\"/>","Receipt":"<path d=\"M12 17V7\"/><path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\"/><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>","Landmark":"<path d=\"M10 18v-7\"/><path d=\"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>","ChartColumn":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","Code":"<path d=\"m16 18 6-6-6-6\"/><path d=\"m8 6-6 6 6 6\"/>","Briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","Component":"<path d=\"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/><path d=\"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z\"/><path d=\"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z\"/>","Section":"<path d=\"M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0\"/><path d=\"M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","Bed":"<path d=\"M2 4v16\"/><path d=\"M2 8h18a2 2 0 0 1 2 2v10\"/><path d=\"M2 17h20\"/><path d=\"M6 8v9\"/>","LayoutDashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","GraduationCap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","UsersRound":"<path d=\"M18 21a8 8 0 0 0-16 0\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>","School":"<path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M18 4.933V21\"/><path d=\"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6\"/><path d=\"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11\"/><path d=\"M6 4.933V21\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>","CalendarCheck":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","Banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>","Building2":"<path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>","MessagesSquare":"<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\"/><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\"/>","ChartNoAxesCombined":"<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>","Settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","LogOut":"<path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>","PanelLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/>","Search":"<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>","Database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","Cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>","Bell":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","Clock3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>","UserRoundPlus":"<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M19 16v6\"/><path d=\"M22 19h-6\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","UserPlus":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\"/><line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\"/>","CalendarPlus":"<path d=\"M16 19h6\"/><path d=\"M16 2v4\"/><path d=\"M19 16v6\"/><path d=\"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5\"/><path d=\"M3 10h18\"/><path d=\"M8 2v4\"/>","Import":"<path d=\"M12 3v12\"/><path d=\"m8 11 4 4 4-4\"/><path d=\"M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","Users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","BedDouble":"<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/><path d=\"M12 4v6\"/><path d=\"M2 18h20\"/>","UserCheck":"<path d=\"m16 11 2 2 4-4\"/><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>","Armchair":"<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","Trash2":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","ChevronLeft":"<path d=\"m15 18-6-6 6-6\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","Mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","Reply":"<path d=\"M20 18v-2a4 4 0 0 0-4-4H4\"/><path d=\"m9 17-5-5 5-5\"/>","Phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>","RefreshCw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","KeyRound":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","DatabaseBackup":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 12a9 3 0 0 0 5 2.69\"/><path d=\"M21 9.3V5\"/><path d=\"M3 5v14a9 3 0 0 0 6.47 2.88\"/><path d=\"M12 12v4h4\"/><path d=\"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16\"/>","MonitorSmartphone":"<path d=\"M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8\"/><path d=\"M10 19v-3.96 3.15\"/><path d=\"M7 19h5\"/><rect width=\"6\" height=\"10\" x=\"16\" y=\"12\" rx=\"2\"/>","UserRound":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","Megaphone":"<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/><path d=\"M8 6v8\"/>","LogIn":"<path d=\"m10 17 5-5-5-5\"/><path d=\"M15 12H3\"/><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/>"};
const CREST="icon-192.png";
const SCHOOL_PROJECT={"url":"https://pzbqyhcmmilirwbqufry.supabase.co","key":"sb_publishable_eJIWnGuLf-w8iYY_riuLbQ_7_Po1SQX"};
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => crypto.randomUUID?.() || [...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
const num = n => Number(n||0).toLocaleString('en-US',{maximumFractionDigits:1});
const money = n => 'UGX '+num(n);
const ugDay = new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Kampala',year:'numeric',month:'2-digit',day:'2-digit'});const isoDay=d=>ugDay.format(d);
const today = () => isoDay(new Date());
const asDate = x=>new Date(String(x).slice(0,10)+'T12:00:00Z');
const dateOffset = (n,from=today()) => isoDay(new Date(asDate(from).getTime()+86400000*n));
const fmtDate = (s,options={day:'numeric',month:'short',year:'numeric'}) => s&&Number.isFinite(+asDate(s))?asDate(s).toLocaleDateString('en-GB',{timeZone:'Africa/Kampala',...options}):'—';
const defaultSettings = () => ({id:'school',name:'Angeda Stars Nursery & Primary School',location:'Nakawuka, Lugombya Zone, Wakiso District, Uganda',motto:'Modelling Excellence',email:'',phone:'',term:'Term '+Math.ceil(Number(today().slice(5,7))/4),year:today().slice(0,4)});
const config = () => ({...defaultSettings(),...db.settings[0]});
const kinds='students teachers classes attendance marks lessons timetable invoices payments accounts entries budgets bursaries payroll fees settings events notices boarding medical meals transport assets stock procurement stafflogs admissions parents messages library conduct grading staffattendance rollcall dorms routes'.split(' ');
const blank=()=>Object.fromEntries(kinds.map(k=>[k,[]]));
const byId=(kind,id)=>db[kind]?.find(r=>r.id===id);
let seenNotices = [];
let db=blank(), user=null, mode='', rights=[], readable=[], busy=false, route='home', routeParams={}, lastInput=Date.now(), activityTimer, menuAction=null;
const can = k=> !!user&&mode==='cloud'&&rights.includes(k);
const sees = k=> !!user&&mode==='cloud'&&readable.includes(k);
const family = ()=>['parent','learner'].includes(user?.role);
const icon = (name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||ICONS.Circle)+'</svg>';
const badge = (s,c='green')=>'<span class="badge '+esc(c)+'">'+esc(s)+'</span>';
const chip = (name,c='blue',size=20)=>'<span class="chip '+c+'">'+icon(name,size)+'</span>';
function avatar(r){
 const a=String(r?.name||'?'),i=a.trim().split(/\s+/).map(x=>x[0]||'?').slice(0,2).join('').toUpperCase(),c=['purple','blue','green','rose','amber','cyan'][a.charCodeAt(0)%6];
 return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(r?.photo||'')?'<img alt="" class="avatar" src="'+r.photo+'">':'<span class="avatar '+c+'">'+esc(i)+'</span>';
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
  const prefix=canManageSamples()&&includeSamples&&!['finance','accounts','payroll','leadership'].includes(route)?'Samples-visible-':'';
  download(prefix+filename.replace(/\.(csv|xlsx)$/i,'')+'.xlsx',new Blob(workbookBytes(rows),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}))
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
 if(canManageSamples()&&includeSamples&&['attendance','academics','timetable','reports'].includes(route))
    name='Samples-visible-'+name;
 const cell=s=>'"'+(Number.isFinite(s)?String(s):String(s??'').replace(/^(\s*[=+@-]|[\t\r\n])/,"'$1")).replace(/"/g,'""')+'"';
 download(name+(/\.csv$/i.test(name)?'':'.csv'),'\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
function printDoc(title,html){
 if(canManageSamples()&&includeSamples&&['attendance','academics','timetable','reports'].includes(route))
    html='<p><strong>Sample records are visible. Hide samples before printing official reports.</strong></p>'+html;
 const s=config(),sheet=$('#print');
 // A normal image is printed even when the browser omits background graphics.
 sheet.innerHTML='<img class="printmark" src="icon-512.png" alt="" aria-hidden="true" decoding="sync">'+
   '<div class="printcontent"><div class="printheader"><img src="'+CREST+'" width="78" height="78" alt=""><div><h2>'+esc(s.name)+'</h2><p>'+esc(s.location)+'</p><p>'+esc([s.phone,s.email].filter(Boolean).join(' · '))+'</p></div></div><h1>'+esc(title)+'</h1>'+html+'<div class="printfoot">'+esc(s.motto)+' · '+fmtDate(today())+'</div></div>';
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
const sampleLabel=r=>sampleRow(r)&&canManageSamples()&&!String(r?.name||'').endsWith('(Sample)')?'<span class="sampleTag">Sample</span>':'';
const recordName=r=>(r?.name||'')+(sampleRow(r)&&canManageSamples()&&!String(r?.name||'').endsWith('(Sample)')?' · Sample':'');
function scopeRows(all){
 loadedRows=all;
 db=canManageSamples()&&!includeSamples
    ?Object.fromEntries(kinds.map(k=>[k,all[k].filter(row=>!sampleRow(row))]))
    :all;
}
function sampleScopeBar(){
 if(!canManageSamples())return '';
 const moneyPage=['finance','accounts','payroll','leadership'].includes(route);
 const label=route==='leadership'?'The overview uses school records only.':moneyPage?'Finance always excludes sample records.':includeSamples?'Counts include sample records.':'Sample records are hidden.';
 return '<aside class="sampleScopeBar" aria-label="Sample record visibility">'+
   '<span>'+icon('UsersRound',16)+esc(label)+'</span>'+
   (moneyPage?'':action('toggle-samples',includeSamples?'Hide samples':'Show samples','','sampleToggle'))+'</aside>';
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
function startCloud(pkg){
 if(!pkg?.user?.id||!pkg.user.role||!Array.isArray(pkg.writable)||!Array.isArray(pkg.readable)||!pkg.data||typeof pkg.data!=='object')throw Error('The school workspace could not be loaded. Sign in again.');
 if(user?.id!==pkg.user.id||user?.role!==pkg.user.role||!pkg.user.hasSamples)includeSamples=true;
 mode='cloud';user=pkg.user;rights=pkg.writable;readable=pkg.readable;
 document.body.classList.add('school-open');
 lastBoardSync=Date.now();boardDay=today();scopeVersion++;scopeRows(assemble(pkg.data));lastInput=Date.now();go('home');
}
function commitError(message){toast(message);return false}
async function commit(changes,message='Saved'){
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
  scopeRows(next);closeModal();render();if(message)toast(message);return true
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
    if(ans.same===true&&old)return unpack(old);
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
    const pkg=unpack(state);
    c.snapshot=state;
    return pkg;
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
      if(action==='commit'||action==='remove-samples'){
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
    if(creating)publicKey.user={...params.user,id:binary(params.user.id)};
    for(const key of ['excludeCredentials','allowCredentials']){
      if(params[key])publicKey[key]=params[key].map(k=>({...k,id:binary(k.id)}));
    }
    try{
      const key=creating?await navigator.credentials.create({publicKey}):await navigator.credentials.get({publicKey});
      return await send({stage:'finish',ticket,credential:credentialData(key),label:details.label});
    }catch(e){
      if(e.name==='NotAllowedError'||e.name==='AbortError')throw Error('Passkey verification was cancelled or timed out. Try again or use your password.');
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
    samples: () => run('samples'),
    removeSamples: () => run('remove-samples',[{confirm:'REMOVE SAMPLES'}]),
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
// Class registers, marks, learning records and the weekly timetable
const study = (() => {
  const gradeNames = ['D1','D2','C3','C4','C5','C6','P7','P8','F9'];
  const thresholdDefaults = [80,70,65,60,55,50,45,40,0];
  const weekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const statuses = ['Present','Late','Absent','Excused'];
  const round = n => Math.round(n * 10) / 10;
  const total = arr => arr.reduce((a, b) => a + b, 0);
  const mean = arr => arr.length ? Math.round(total(arr.map(n=>Math.round(n*10)))/arr.length)/10 : null;
  const pct = (n,d) => d ? round(100*n/d)+'%' : '—';
  function result(mark, rules) {
    const w = rules.weight;
    if (!mark || (w && mark.ca == null) || (w !== 100 && mark.exam == null)) return null;
    const ca=mark.ca||0,exam=mark.exam||0;
    const score = Number.isInteger(w)&&Number.isInteger(ca*10)&&Number.isInteger(exam*10)
      ?Math.round(((ca*10)*w+(exam*10)*(100-w))/100)/10
      :round((ca*w+exam*(100-w))/100);
    const idx = rules.thresholds.findIndex(v => score >= v);
    return { score, grade:gradeNames[idx], points:idx + 1 };
  }
  function attendanceStats(entries) {
    const [present,late,absent,excused] = statuses.map(s => entries.filter(x=>x.status===s).length);
    return {present,late,absent,excused,rate:pct(present+late,entries.length),count:entries.length};
  }
  function overlaps(a,b) {
    return a.id !== b.id && a.year === b.year && a.term === b.term && a.day === b.day &&
      (!a.date || !b.date || a.date === b.date) && a.start < b.end && b.start < a.end &&
      (a.teacherId === b.teacherId || a.classId === b.classId ||
       a.room.trim().toLowerCase() === b.room.trim().toLowerCase());
  }
  const options = (items, value) => items.map(i=>{
    const [v, text] = typeof i === 'string' ? [i, i] : Array.isArray(i) ? i : [i.id, recordName(i)];
    return '<option value="'+esc(v)+'"'+(value === v?' selected':'')+'>'+esc(text)+'</option>';
  }).join('');
  const field = (label, body) => '<label>'+esc(label)+body+'</label>';
  const select = (name,label,items,val) => field(label,`<select name="${name}" required>${options(items,val)}</select>`);
  const input = (name,label,type,val,extra='required') => field(label,`<input type="${type}" name="${name}" value="${esc(val??'')}" ${extra}>`);
  const filter = (key,label,items) => field(label,`<select data-study-filter="${key}">${options(items,s[key])}</select>`);
  const action = (key,label,ico,cls='',id='')=>`<button type="button" class="btn ${cls}" data-study="${key}" data-item="${esc(id)}">${ico?icon(ico,16):''}${esc(label)}</button>`;
  const submit = label=>`<button type="submit" class="btn primary">${icon('Check',17)}${esc(label)}</button>`;
  const exports = () => action('export','Export CSV','Download') + action('workbook','Excel','Download') + action('print','Print','Printer');
  const tabs = (key,items) => `<div class="tabs">${items.map(([v,l])=>`<button class="${s[key]===v?'active':''}" type="button" data-study="tab" data-tab="${key}" data-item="${v}">${l}</button>`).join('')}</div>`;
  const empty = text=>`<div class="empty">${esc(text)}</div>`;
  const table = (head,rows) => `<div class="tablewrap"><table><thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  const row = (cols,labels=[]) => '<tr>'+cols.map((c,i)=>'<td'+(labels[i]?' data-heading="'+esc(labels[i])+'"':'')+'>'+c+'</td>').join('')+'</tr>';
  const plainTable = data => table(data[0], data.slice(1).map(r=>row(r.map(x=>esc(x??'—')))));
  const person = x=>`<div class="bar st-person">${avatar(x)}<div><strong>${esc(x.name)}</strong>${sampleLabel(x)}<div class="muted small">${esc(x.code||'')}</div></div></div>`;
  const section = (title,body,buttons='') => `<section class="panel"><div class="pad bar between"><h2>${esc(title)}</h2><div class="bar">${buttons}</div></div>${body}</section>`;
  const toolbar = content=>`<div class="st-controls panel pad">${content}</div>`;
  const head = (title,subtitle,buttons='')=>`<div class="pagehead"><div><h1>${esc(title)}</h1><p class="muted">${esc(subtitle)}</p></div><div class="bar">${buttons}</div></div>`;
  const countTiles = entries=>`<div class="st-tiles">${entries.map(([l,n,color])=>`<div class="panel"><span class="muted small">${esc(l)}</span><b style="color:var(--${color||'ink'})">${esc(n)}</b></div>`).join('')}</div>`;
  const submitForm = (name,title,fields,label,wide=false)=>modal(title,`<form class="stack" data-study-form="${name}">${fields}<div class="actions">${submit(label)}</div></form>`,wide);
  const current = () => ({term:config().term,year:String(config().year)});
  const sameTerm = (x,period=current())=>x.term===period.term && String(x.year)===String(period.year);
  const periodLabel = (p=current()) => p.term+' · '+p.year;
  const availableClasses = ()=>db.classes.filter(c=>user.role!=='teacher'||user.classIds?.includes(c.id));
  const subjectsFor = c=>[...new Set((c?.subjects||'').split(',').map(t=>t.trim()).filter(Boolean))];
  const allowedSubject = (subject,classId=s.classId)=>user.role!=='teacher'||(subject!=='*'&&user.classIds?.includes(classId)&&
    user.subjects?.some(a=>a==='@'+classId+'/'+subject||
      (user.classIds.length===1&&!a.startsWith('@')&&a.trim().toLowerCase()===subject.toLowerCase())));
  const className = id=>byId('classes',id)?.name||'—';
  const teacherName = id=>byId('teachers',id)?.name||'—';
  const ruleSet = (p=current()) => (db.grading||[]).find(x=>sameTerm(x,p))||{thresholds:thresholdDefaults,weight:30};
  const gradePill = val=>val?badge(val.grade, val.points<=2?'green':val.points<=6?'blue':val.points<=8?'amber':'red'):'—';
  const classFilter = ()=>filter('classId','Class',availableClasses());
  const subjectFilter = ()=>filter('subject','Subject',s.subjects);
  const activeRoster = () => db.students.filter(x=>x.classId===s.classId&&x.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
  const shiftedDate = (base,n)=>{const dt=new Date(base+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()+n);return dt.toISOString().slice(0,10)};
  let s={}, output=null;
  function page(route,params={}) {
    const key=user.id+'/'+user.role+'/'+periodLabel()+'/'+scopeVersion;
    if (s.key!==key) s={key, date:today(), roll:'attendance', attendance:'daily', range:'7', academic:'marks', timetable:'class',teacher:'',kind:'',term:''};
    s.route=route;
    output=null;
    const classes=availableClasses();
    const student=byId('students',params?.studentId);
    if (student) {s.studentId=student.id; s.academic='reports'; s.classId=student.classId; s.term=periodId(current()); s.allStreams='';}
    if (params?.classId) s.classId=params.classId;
    if (params?.date && route==='attendance') s.date=params.date;
    if (!classes.some(c=>c.id===s.classId)) s.classId=classes[0]?.id||'';
    s.subjects=subjectsFor(byId('classes',s.classId)).filter(name=>allowedSubject(name));
    if (!s.subjects.includes(s.subject)) s.subject=s.subjects[0]||'';
    const body = route==='attendance'?attendancePage():route==='academics'?academicsPage():timetablePage();
    return '<div class="st-page">'+body+'</div>';
  }
  function outputData(title,rows,subtitle='') {
    output={title,rows,subtitle};
  }
  function rollRoster(){
    if(s.roll==='staffattendance') return db.teachers.filter(x=>!sampleRow(x)&&x.status==='Active'&&(!x.date||x.date<=s.date)).sort((a,b)=>a.name.localeCompare(b.name));
    if(s.roll==='rollcall') return db.students.filter(x=>!sampleRow(x)&&x.status==='Active'&&x.category==='Boarding'&&(!x.date||x.date<=s.date)).sort((a,b)=>a.name.localeCompare(b.name));
    return activeRoster().filter(p=>!p.date||p.date<=s.date);
  }
  const rollId = x=>s.roll==='staffattendance'?x.teacherId:x.studentId;
  const dayIndex = ()=>new Map((db[s.roll]||[]).filter(x=>x.date===s.date).map(x=>[rollId(x),x]));
  function attendancePage() {
    const rolls=[['attendance','Class register'],['rollcall','Boarding roll call'],['staffattendance','Staff attendance']].filter(([k])=>can(k));
    if(!rolls.length) rolls.push(['attendance','Class register']);
    if(!rolls.some(([k])=>s.roll===k))s.roll=rolls[0][0];
    const daily=s.attendance==='daily';
    const range= s.range==='term'?periodLabel():fmtDate(shiftedDate(s.date,1-Number(s.range)))+' – '+fmtDate(s.date);
    const filters=toolbar((rolls.length>1?filter('roll','Register',rolls):'')+
      (s.roll==='attendance'?classFilter():'')+
      (daily?'':filter('range','Period',[['7','Last 7 days'],['30','Last 30 days'],['term','Current term']]))+
      (daily||s.range!=='term'?field(daily?'Date':'Ending on',`<input type="date" data-study-filter="date" max="${today()}" value="${esc(s.date)}" required>`):''));
    const title=rolls.find(([k])=>s.roll===k)[1]+(s.roll==='attendance'?' · '+className(s.classId):'');
    const people=rollRoster();
    let content;
    if(!s.classId&&s.roll==='attendance')content=empty('No classes are available for this account.');
    else if(daily) content=people.length?dailyRegister(people,title):empty('No active names on this register.');
    else content=attendanceReport(title,range);
    return head('Attendance',periodLabel(),output?exports():'')+'<div class="stack">'+tabs('attendance',[['daily','Daily register'],['report','Attendance report']])+filters+content+'</div>';
  }
  function attendanceTiles(records,count) {
    const st=attendanceStats(records);
    return countTiles([['Attendance',st.rate,'blue'],['Present',st.present,'green'],['Late',st.late],['Absent',st.absent,'red'],['Excused',st.excused],...(count!=null?[['Unmarked',count-st.count]]:[])]);
  }
  function dailyRegister(people,title) {
    const map=dayIndex(), writable=can(s.roll);
    const records=people.map(p=>map.get(p.id)).filter(Boolean);
    outputData(title,[['Name','ID','Date','Status','Reason'],...people.map(x=>[x.name,x.code,s.date,map.get(x.id)?.status||'Unmarked',map.get(x.id)?.reason||''])],fmtDate(s.date));
    const lines=people.map((x,i)=>{
      const r=map.get(x.id);
      const status= r?.status||'';
      if (!writable) return row([person(x),esc(status||'Unmarked'),esc(r?.reason||'—')]);
      return row([person(x),`<select class="st-status" aria-label="Attendance for ${esc(x.name)}" name="status${i}" data-value="${esc(status)}" required>${options([['','Unmarked'],...statuses],status)}</select>`,
      `<input aria-label="Reason for ${esc(x.name)}" class="st-reason" name="reason${i}" value="${esc(r?.reason||'')}" maxlength="140" ${status==='Excused'?'required':''} placeholder="${status==='Excused'?'Required':'Optional'}">`]);
    });
    const saveBtn=writable?submit('Save attendance'):'';
    const open=DeviceUI.available(s.roll,s.classId,s.date)?action('open-checkin','Open check-in','CalendarCheck'):'';
    const buttons=writable?open+(people.length>records.length?action('mark','Mark remaining present','CheckCheck'):'')+saveBtn:'';
    return `<form data-study-form="daily" class="stack"><div id="st-counts">${attendanceTiles(records,people.length)}</div>
     ${section(title,table(['Name','Status','Reason or note'],lines)+(writable?'<div class="pad bar between"><span class="muted small">Late arrivals count towards attendance. Excused absences need a reason.</span>'+saveBtn+'</div>':''),buttons)}</form>`;
  }
  function updateRegister(form) {
    const fields=Array.from(form.querySelectorAll('.st-status'));
    fields.forEach(f=>{
      f.dataset.value=f.value;
      const note=form.elements.namedItem(f.name.replace('status','reason'));
      note.required=f.value==='Excused';
      note.placeholder=note.required?'Required':'Optional';
    });
    $('#st-counts').innerHTML=attendanceTiles(fields.filter(f=>f.value).map(f=>({status:f.value})),fields.length);
  }
  async function saveRegister(values) {
    if (s.date>today()) return toast('Attendance dates cannot be in the future.');
    const map=dayIndex(), changes=[];
    for (const [i,p] of rollRoster().entries()){
      const prior=map.get(p.id), status=values['status'+i], reason=values['reason'+i]?.trim()||'';
      if (!statuses.includes(status)||(!reason&&status==='Excused')) return toast('Mark everyone and include reasons for excused absences.');
      if (status===prior?.status && reason===(prior.reason||''))continue;
      changes.push({kind:s.roll,record:{...current(),id:uid(),...prior,status,reason,date:s.date,...(s.roll==='staffattendance'?{teacherId:p.id}:{studentId:p.id,classId:p.classId})}});
    }
    return changes.length?commit(changes,'Attendance saved'):toast('This register is already up to date.');
  }
  function attendanceReport(title,range) {
    const start = shiftedDate(s.date,1-Number(s.range==='term'?1:s.range));
    const p=current();
    const entries=(db[s.roll]||[]).filter(x=>(s.range==='term'?sameTerm(x,p):x.date>=start&&x.date<=s.date)&&(s.roll!=='attendance'||x.classId===s.classId));
    if(!entries.length)return empty('No saved entries for this period.');
    const byPerson=new Map();
    for(const r of entries){
      if(!byPerson.has(rollId(r)))byPerson.set(rollId(r),[]);
      byPerson.get(rollId(r)).push(r);
    }
    const lookup=id=>byId(s.roll==='staffattendance'?'teachers':'students',id);
    const data=[['Name','Present','Late','Absent','Excused','Attendance'],...[...byPerson].map(([id,items])=>{
      const st=attendanceStats(items);
      return [lookup(id)?.name||id,st.present,st.late,st.absent,st.excused,st.rate];
    }).sort((a,b)=>a[0].localeCompare(b[0]))];
    const missing=entries.filter(r=>r.status==='Absent'&&!r.reason).sort((a,b)=>b.date.localeCompare(a.date));
    outputData(title,data,range);
    return attendanceTiles(entries)+ (missing.length?section('Unexplained absences',table(['Name','Date','Contact',''],missing.map(r=>{
      const p=lookup(rollId(r));
      return row([esc(p?.name||'—'),esc(fmtDate(r.date)),esc(p?.phone||'—'),s.roll!=='staffattendance'&&p?action('alert','Prepare alert','MessageCircle','small',r.id):'']);
    }))):'')+section(range,plainTable(data));
  }
  function canPostAbsence(r) {
    return r && can('messages') && !family() && ['attendance','rollcall'].includes(s.roll) &&
      r.status==='Absent' && !r.reason && !db.messages.some(x=>x.absenceRef===r.id&&x.absenceKind===s.roll);
  }
  async function postAbsence(id){
    const r=byId(s.roll,id), draft=$('#dialog .st-note');
    if(!canPostAbsence(r)||!draft||!byId('students',r.studentId))return toast('Check this absence or open the family inbox for earlier alerts.');
    if(!confirm('Post this alert to the family inbox for this pupil? All linked parent accounts can read it.'))return;
    return save('messages',{id:uid(),studentId:r.studentId,absenceRef:id,absenceKind:s.roll,absenceRevision:String(r._rev),from:'School',date:today(),details:draft.textContent},'Posted to the linked family inbox.');
  }
  function alertDraft(id) {
    const r=byId(s.roll,id), p=byId('students',r?.studentId);
    if (!p)return;
    const msg='Dear '+(p.guardian||'parent or guardian')+', '+p.name+' was marked absent at '+(s.roll==='rollcall'?'boarding roll call':'school')+' on '+fmtDate(r.date)+'. Please contact '+config().name+' to confirm the reason. Thank you.';
    const phone=String(p.phone||'').replace(/[^0-9+]/g,'');
    modal('Absence alert',`<div class="stack"><p>${esc(p.guardian||'Parent or guardian')} · ${esc(p.phone||'No phone recorded')}</p><p class="st-note">${esc(msg)}</p><p class="muted small">Review the text before sending it in your messaging app.</p>
      ${canPostAbsence(r)?'<p>The family inbox is available to linked parent accounts only. Confirm the guardian link before posting. This does not send an SMS.</p>':db.messages.some(x=>x.absenceRef===r.id&&x.absenceKind===s.roll)?'<p>This absence already has an inbox alert.</p>':''}
      <div class="actions">${canPostAbsence(r)?action('post-absence','Post to family inbox','Mail','primary',r.id):''}${action('copy','Copy text','Copy')}${phone?'<a class="btn primary" href="sms:'+phone+'?body='+esc(encodeURIComponent(msg))+'">Open SMS</a>':''}</div></div>`);
  }
  // Marks are percentages. Rounding occurs once, after weighting.
  const periodId = p=>p.year+'-'+p.term;
  // Keep the original mark inputs and names when a teacher changes the visible set,
  // learner or row order. A blank field and an actual zero have different meanings.
  function examFilters(){
    if(s.academic==='marks'){
      const parts=assessments().map((t,i)=>[String(i+1),'CA · '+t]);
      const cols=[['','All sets'],...(parts.length?parts:[['1','Continuous assessment']]),[String(parts.length+2),'Exam']];
      return field('Exam set','<select data-exam-column>'+options(cols,'')+'</select>')+
        field('Find learner','<input type="search" data-exam-query autocomplete="off" placeholder="Name or student ID">')+
        field('Order by','<select data-exam-order>'+options([['name','Name A–Z'],['code','Student ID'],['pending','Incomplete first']],'name')+'</select>');
    }
    const sets=examSets();
    if(!sets.some(([key])=>s.examSet===key))s.examSet='final';
    let html=filter('examSet','Exam set',sets);
    if(['missing','subject'].includes(s.academic)){
      const subjects=examSubjects(), single=s.academic==='subject', key=single?'examSubject':'gapSubject';
      if(!subjects.includes(s[key]))s[key]=single?subjects[0]||'':'';
      html+=filter(key,'Subject',single?subjects:[['','All subjects'],...subjects]);
    }
    return html;
  }
  function examAdjustEntry(reset=false){
    const form=$('[data-study-form="marks"]'), picker=$('[data-exam-column]'), search=$('[data-exam-query]'), order=$('[data-exam-order]');
    if(!form||!picker||!search||!order)return;
    if(reset){picker.value='';search.value='';order.value='name';}
    const table=form.querySelector('table'), body=table.tBodies[0], rows=Array.from(body.rows);
    const query=search.value.trim().toLowerCase(), column=Number(picker.value), last=assessments().length+2;
    // Full sheet retains the CA mean, weighted total, grade and teacher's comment.
    for(const tr of table.rows)for(let i=1;i<=last;i++)tr.cells[i].hidden=!!column&&i!==column;
    const read=(tr,selector)=>tr.cells[0].querySelector(selector)?.textContent||'';
    const keys=rows.map(tr=>{
      const name=read(tr,'strong'), code=read(tr,'.small');
      tr.hidden=!(name+' '+code).toLowerCase().includes(query);
      const target=column&&tr.cells[column].querySelector('input');
      const pending=target?target.value==='':tr.querySelector('.st-score').textContent==='—';
      return {tr,name,code,pending};
    });
    keys.sort((a,b)=>(order.value==='pending'?Number(b.pending)-Number(a.pending):order.value==='code'?a.code.localeCompare(b.code,'en',{numeric:true}):0)||a.name.localeCompare(b.name));
    keys.forEach(({tr},i)=>{if(tr!==body.rows[i])body.insertBefore(tr,body.rows[i]);});
    const shown=rows.filter(tr=>!tr.hidden).length;
    form.querySelector('[data-exam-count]').textContent=(shown?shown+' of '+rows.length+' learners shown.':'No matching learners.')+' Save applies to all edited rows and sets. Exports use saved marks.';
  }
  document.addEventListener('input',e=>{if(e.target.matches('[data-exam-query]'))examAdjustEntry();});
  document.addEventListener('change',e=>{if(e.target.matches('[data-exam-column],[data-exam-order]'))examAdjustEntry();});
  document.addEventListener('invalid',e=>{
    if(e.target.closest('[data-study-form="marks"]')&&e.target.closest('[hidden]'))examAdjustEntry(true);
  },true);

  const examSets=()=>[['final','End of term · weighted'],['mid','Midterm report'],['ca','Continuous assessment'],...assessments(ruleSet(period())).map((t,i)=>['part'+i,'CA · '+t]),['exam','Exam']];
  function examGrade(mark,rules,per,cls){
    if(s.examSet==='final')return result(mark,rules);
    if(s.examSet==='mid'){
      const score=mark?consideredScore(mark,per,cls,'mid'):null;
      return Number.isFinite(score)?result({ca:score,exam:score},rules):null;
    }
    const score=s.examSet.startsWith('part')?mark?.caParts?.[Number(s.examSet.slice(4))]:mark?.[s.examSet];
    if(!Number.isFinite(score))return null;
    const idx=rules.thresholds.findIndex(n=>score>=n);
    return {score,grade:gradeNames[idx],points:idx+1};
  }
  function examMissing(m,rules,per,cls){
    if(s.examSet==='exam')return 'Exam';
    if(s.examSet==='mid'){
      const sets=consideredSets(per,cls,'mid');
      return sets.filter(t=>!m||!Number.isFinite(t.read(m))).map(t=>t.label).join(', ')||'Check considered sets';
    }
    const types=assessments(rules);
    if(s.examSet.startsWith('part'))return types[Number(s.examSet.slice(4))];
    const labels=[];
    if((s.examSet==='ca'||rules.weight>0)&&m?.ca==null){
      if(!types.length)labels.push('CA');
      else labels.push(...types.filter((_,i)=>m?.caParts?.[i]==null));
    }
    if(s.examSet==='final'&&rules.weight!==100&&m?.exam==null)labels.push('Exam');
    return labels.join(', ')||'Check mark';
  }
  function examClassSubjects(cls,per){
    const names=subjectsFor(cls);
    if(!sameTerm(per))for(const m of db.marks)if(m.classId===cls.id&&sameTerm(m,per)&&!names.includes(m.subject))names.push(m.subject);
    return names.filter(name=>allowedSubject(name,cls.id));
  }
  function examSubjects(){
    return [...new Set(streamClasses().flatMap(c=>examClassSubjects(c,period())))];
  }
  // Only include active pupils in the current register. Older classes use saved marks
  // for that period, so pupils who moved class aren't assigned to their new stream.
  function examCohort(){
    const per=period(), rules=ruleSet(per), classes=streamClasses(), people=new Map(db.students.map(p=>[p.id,p]));
    const visible=examSubjects(), list=[];
    for(const cls of classes){
      const subjects=examClassSubjects(cls,per);
      if(!subjects.length)continue;
      const restricted=subjectsFor(cls).some(name=>!subjects.includes(name));
      const entries=new Map();
      for(const m of db.marks){
        if(m.classId!==cls.id||!sameTerm(m,per)||!subjects.includes(m.subject))continue;
        if(!entries.has(m.studentId))entries.set(m.studentId,new Map());
        entries.get(m.studentId).set(m.subject,m);
      }
      const roster=sameTerm(per)?db.students.filter(p=>p.classId===cls.id&&p.status==='Active'):
        Array.from(entries.keys(),id=>people.get(id)).filter(Boolean);
      for(const pupil of roster.sort((a,b)=>a.name.localeCompare(b.name))){
        const a=subjects.map(name=>{
          const m=entries.get(pupil.id)?.get(name), grade=examGrade(m,rules,per,cls);
          return {name,m,grade,missing:grade?'':examMissing(m,rules,per,cls)};
        });
        const good=a.filter(r=>r.grade), sum=round(total(good.map(r=>r.grade.score)));
        const complete=good.length===subjects.length, aggregate=complete&&!restricted?total(good.map(r=>r.grade.points)):null;
        const division=restricted?'Limited access':!complete?'Pending':divisionFor(aggregate,subjects.length,per);
        list.push({pupil,cls,items:new Map(a.map(r=>[r.name,r])),complete,aggregate,division,sum:good.length?sum:null,
          average:mean(good.map(r=>r.grade.score)),attempted:good.length,restricted});
      }
    }
    const name=classes.length===1?className(classes[0].id):classes.map(c=>className(c.id)).join(', ');
    const set=examSets().find(([key])=>key===s.examSet)?.[1]||'';
    const scope=[name,periodLabel(per),set].join(' · ');
    const note=[sameTerm(per)?'Active learners.':'Only learners with saved marks in this period are shown. Subject lists include current class subjects.',
      user.role==='teacher'?'Figures cover your assigned subjects only.':''].filter(Boolean).join(' ');
    return {list,rules,visible,scope,note,classes};
  }
  const examPercent=n=>n==null?'—':n+'%';
  const examInfo=text=>'<p class="st-help small muted">'+esc(text)+'</p>';
  function examOutput(title,c,blocks,extra=''){
    const sections=blocks.filter(b=>b&&b[1]?.length>1);
    if(!sections.length)return;
    const rows=sections.flatMap(([label,data],i)=>i?[[],[label],...data]:data);
    outputData(title+' · '+c.scope,rows,c.note);
    output.printBody='<div class="examPrint"><p>'+esc(c.note)+' '+esc(extra)+'</p>'+
      sections.map(([label,data])=>'<h2>'+esc(label)+'</h2>'+plainTable(data)).join('')+'</div>';
  }
  function examMatrix(c){
    const headers=['Learner','Student ID','Class',...c.visible,'Entered','Total','Mean %','Aggregate','Division'];
    const data=[headers,...c.list.map(r=>[r.pupil.name,r.pupil.code,r.cls.name,
      ...c.visible.map(subject=>{
        const entry=r.items.get(subject);
        return !entry?'N/A':entry.grade?entry.grade.score+' · '+entry.grade.grade:'—';
      }),r.attempted+' / '+r.items.size,r.sum,r.average,r.aggregate,r.division])];
    const details='Total and mean use entered marks. A dash means a mark is missing. N/A means the subject does not apply. Aggregates require all subjects.';
    examOutput('Class marksheet',c,[['Marks and grades',data]],details);
    const ready=c.list.filter(r=>r.complete).length;
    return countTiles([['Learners',c.list.length],['Complete',ready,'green'],['Incomplete',c.list.length-ready,'red'],['Subjects',c.visible.length]])+
      section('Class marksheet · '+c.scope,examInfo(c.note+' '+details)+plainTable(data));
  }
  function examGaps(c){
    const data=[['Learner','Student ID','Class','Subject','Missing marks']];
    let expected=0,affected=0;
    for(const r of c.list){
      let missing=false;
      for(const entry of r.items.values()){
        if(s.gapSubject&&entry.name!==s.gapSubject)continue;
        expected++;
        if(!entry.grade){
          data.push([r.pupil.name,r.pupil.code,r.cls.name,entry.name,entry.missing]);
          missing=true;
        }
      }
      if(missing)affected++;
    }
    const n=data.length-1;
    examOutput('Missing marks',c,[['Missing marks',data]]);
    return countTiles([['Expected marks',expected],['Entered',expected-n,'green'],['Missing',n,'red'],['Affected learners',affected]])+
      section('Missing marks · '+c.scope,examInfo(c.note+' A zero is a recorded mark. Blank scores still need attention.')+
        (n?plainTable(data):empty(expected?'All expected marks have been entered.':'No matching learners in this subject.')));
  }
  function examStats(records){
    const graded=records.filter(r=>r.grade), scores=graded.map(r=>r.grade.score);
    const counts=gradeNames.map(g=>graded.filter(r=>r.grade.grade===g).length);
    return {counts,scores,total:round(total(scores)),low:scores.length?Math.min(...scores):null,high:scores.length?Math.max(...scores):null,
      avg:mean(scores),missing:records.length-scores.length};
  }
  function examBars(items){
    return '<div class="examBars">'+items.map(([label,value])=>'<div><span>'+esc(label)+'</span><div aria-hidden="true"><i style="width:'+
      (value??0)+'%"></i></div><b>'+esc(examPercent(value))+'</b></div>').join('')+'</div>';
  }
  function examRing(entries,unit){
    const colours=['#832043','#247365','#cb8437','#8663a0','#d05e69','#536a82','#8299ac','#ac835f','#d08ca7'];
    const sum=total(entries.map(x=>x[1]));
    if(!sum)return empty('No recorded results yet.');
    let cursor=0;
    const arcs=entries.map(([,n],i)=>{
      if(!n)return '';
      const start=cursor, width=100*n/sum;cursor+=width;
      return '<circle cx="60" cy="60" r="48" fill="none" stroke="'+colours[i]+'" stroke-width="18" pathLength="100" stroke-dasharray="'+width+' 100" stroke-dashoffset="-'+start+'"/>';
    }).join('');
    return '<div class="examRing"><div class="donut"><svg viewBox="0 0 120 120" aria-hidden="true">'+arcs+'</svg><span><b>'+sum+'</b>'+esc(unit)+'</span></div><div class="examLegend">'+
      entries.map(([key,n],i)=>'<div><i style="background:'+colours[i]+'"></i>'+esc(key)+'<b>'+n+'</b><span>'+pct(n,sum)+'</span></div>').join('')+'</div></div>';
  }
  const examGradeChart=stats=>examRing([['Distinctions',total(stats.counts.slice(0,2))],['Credits',total(stats.counts.slice(2,6))],['Passes',total(stats.counts.slice(6,8))],['F9',stats.counts[8]]],'results');
  function examSubjectSheet(c){
    const list=c.list.filter(r=>r.items.has(s.examSubject));
    if(!list.length)return empty('No learners in this subject for the chosen period.');
    const parts=assessments(c.rules), entries=list.map(r=>r.items.get(s.examSubject)), stats=examStats(entries);
    const data=[['Learner','Student ID','Class',...parts.map(x=>'CA · '+x),'CA','Exam','Selected %','Grade','Missing marks','Comment'],
      ...list.map((r,i)=>{const {m,grade,missing}=entries[i]; return [r.pupil.name,r.pupil.code,r.cls.name,...parts.map((_,j)=>m?.caParts?.[j]??''),m?.ca,m?.exam,grade?.score,grade?.grade,missing,m?.comment||''];})];
    const grades=[['Grade','Count'],...gradeNames.map((g,i)=>[g,stats.counts[i]])];
    const title=s.examSubject+' marksheet';
    examOutput(title,c,[[title,data],['Grade counts',grades]]);
    return countTiles([['Attempted',stats.scores.length],['Missing',stats.missing,'red'],['Mean',examPercent(stats.avg)],['Highest',examPercent(stats.high),'green'],['Lowest',examPercent(stats.low)]])+
      section(title+' · '+c.scope,examInfo(c.note+' The selected percentage and grade reflect the exam set filter.')+plainTable(data))+
      '<div class="grid2">'+section('Grade distribution',examGradeChart(stats))+section('Grade counts',plainTable([gradeNames,stats.counts]))+'</div>';
  }
  function examPerformance(c){
    const records=c.list.flatMap(r=>[...r.items.values()]), all=examStats(records);
    const stats=c.visible.map(name=>[name,examStats(c.list.map(r=>r.items.get(name)).filter(Boolean))]);
    const data=[['Subject',...gradeNames,'Missed','Attempted','Total','Mean %','Highest','Lowest'],
      ...stats.map(([name,a])=>[name,...a.counts,a.missing,a.scores.length,a.scores.length?a.total:null,a.avg,a.high,a.low])];
    const streams=[['Class','Learners','Entered','Missing','Mean %'],...c.classes.map(cls=>{
      const group=c.list.filter(r=>r.cls===cls), x=examStats(group.flatMap(r=>[...r.items.values()]));
      return [cls.name,group.length,x.scores.length,x.missing,x.avg];
    })];
    const details='Means use entered scores only. Missed counts blank marks for this set.';
    examOutput('Class performance',c,[['Subject analysis',data],['Class comparison',streams]],details);
    return countTiles([['Learners',c.list.length],['Entered',all.scores.length],['Missing',all.missing,'red'],['Mean',examPercent(all.avg)]])+
      '<div class="grid2">'+section('Subject means',examBars(stats.map(([name,a])=>[name,a.avg])))+
      section('Grade distribution',examGradeChart(all))+'</div>'+
      section('Subject analysis · '+c.scope,examInfo(c.note+' '+details)+plainTable(data))+
      (c.classes.length>1?section('Class comparison',examBars(streams.slice(1).map(r=>[r[0],r[4]]))+plainTable(streams)):'');
  }
  function examDivisions(c){
    const values=['I','II','III','IV','U','Pending','Unconfigured','Limited access'];
    const count=list=>values.map(v=>list.filter(r=>r.division===v).length);
    const counts=count(c.list), classified=total(counts.slice(0,5));
    const data=[['Class',...values,'Learners'],...c.classes.map(cls=>{
      const group=c.list.filter(r=>r.cls===cls);
      return [cls.name,...count(group),group.length];
    })];
    if(c.classes.length>1)data.push(['All selected',...counts,c.list.length]);
    const roster=[['Learner','Student ID','Class','Aggregate','Division'],...c.list.map(r=>[r.pupil.name,r.pupil.code,r.cls.name,r.aggregate,r.division])];
    const help='Pending means marks are missing. Unconfigured means this subject count or grading policy has no division bands. Limited access means some subjects are outside your assignment.';
    examOutput('Division analysis',c,[['By class',data],['By learner',roster]],help);
    return countTiles([['Learners',c.list.length],['Classified',classified,'green'],['Pending',counts[5]],['Outside scope',counts[6]+counts[7]]])+
      section('Division distribution · '+c.scope,examInfo(c.note+' '+help)+examRing(values.map((v,i)=>[v,counts[i]]).filter(e=>e[1]),'learners')+plainTable(data))+
      section('Learner results',plainTable(roster));
  }
  function examPage(){
    const cohort=examCohort();
    if(!cohort.visible.length)return empty('No subjects are available for this class and assignment.');
    if(!cohort.list.length)return empty(sameTerm(period())?'No active learners in this class.':'No saved results for this class and period.');
    const renderView={matrix:examMatrix,missing:examGaps,subject:examSubjectSheet,performance:examPerformance,divisions:examDivisions}[s.academic];
    return '<div class="stack examResults">'+renderView(cohort)+'</div>';
  }

  // Academic records use the school year, not the calendar year on the device.
  const reportViews=['reports','mini','comments'];
  const nurseryViews=['nursery','evaluation','nurseryReports'];
  const analysisViews=['matrix','missing','subject','performance','divisions'];
  const studyGroups=[
    ['Marks',[['marks','Enter marks'],['matrix','View marks'],['missing','Missing marks'],['subject','Subject marksheet'],['sets','Considered sets']]],
    ['Report cards',[['reports','End of term'],['mini','Midterm'],['comments','Report comments']]],
    ['Performance',[['performance','Class performance'],['divisions','Division analysis'],['trends','Trends & support']]],
    ['Nursery',[['nursery','Assessment'],['evaluation','Evaluation'],['nurseryReports','Nursery reports']]],
    ['Teaching',[['plans','Teaching & learning'],['syllabus','Syllabus'],['classTeachers','Class teachers']]]
  ];
  function academicNav(){
    const currentGroup=studyGroups.find(([,items])=>items.some(([key])=>key===s.academic))||studyGroups[0];
    const button=(key,label,chosen)=>'<button type="button" class="'+(chosen?'active':'')+'" aria-pressed="'+chosen+'" data-study="tab" data-tab="academic" data-item="'+key+'">'+esc(label)+'</button>';
    return '<div class="academicNav"><div class="tabs" role="group" aria-label="Academic areas">'+
      studyGroups.map(group=>button(group===currentGroup?s.academic:group[1][0][0],group[0],group===currentGroup)).join('')+
      '</div><div class="academicTools" role="group" aria-label="'+esc(currentGroup[0])+'">'+
      currentGroup[1].map(([key,label])=>button(key,label,s.academic===key)).join('')+'</div></div>';
  }
  function academicPeriods(){
    const extra=user.role==='teacher'&&reportViews.includes(s.academic)&&s.reportOwner===s.studentId&&s.reportClass===s.classId?s.reportPeriods||[]:[];
    const year=Number(current().year),years=new Set([year,year-1,year-2]);
    for(const list of [db.marks,db.grading||[],extra])for(const p of list){
      if(/^\d{4}$/.test(p?.year))years.add(Number(p.year));
    }
    return [...years].sort((a,b)=>b-a).flatMap(y=>[3,2,1].map(i=>({year:String(y),term:'Term '+i})));
  }
  const period=()=>academicPeriods().find(p=>periodId(p)===s.term)||current();
  const yearOptions=()=>[...new Set(academicPeriods().map(x=>x.year))];
  const termOptions=()=>academicPeriods().filter(p=>p.year===s.studyYear).map(p=>[periodId(p),p.term]);
  function studyPeriodFilters(){
    s.studyYear=period().year;
    return filter('studyYear','Year',yearOptions())+filter('term','Term',termOptions());
  }
  // Each stream is a separate class. Only explicitly linked levels can be combined.
  const levelKey=c=>c?.levelName?.trim()?JSON.stringify([sampleRow(c),c.levelName.trim().toLowerCase()]):'single/'+c?.id;
  const streamMembers=cls=>availableClasses().filter(c=>levelKey(c)===levelKey(cls));
  function streamClasses(){
    const cls=availableClasses().find(c=>c.id===s.classId);
    if(!cls)return [];
    return s.allStreams===levelKey(cls)&&analysisViews.includes(s.academic)?streamMembers(cls):[cls];
  }
  function streamFilter(combine=false){
    const classes=availableClasses(), currentClass=classes.find(c=>c.id===s.classId), groups=new Map();
    if(!currentClass)return classFilter();
    for(const cls of classes)if(!groups.has(levelKey(cls)))groups.set(levelKey(cls),cls);
    const key=levelKey(currentClass), members=streamMembers(currentClass);
    s.studyClass=groups.get(key).id;
    s.studyStream=combine&&s.allStreams===key?'':s.classId;
    const choices=[...groups.values()].map(c=>[c.id,c.levelName?c.levelName+(sampleRow(c)?' · Sample':''):recordName(c)]);
    const streams=members.map(c=>[c.id,c.stream||recordName(c)]);
    if(combine&&members.length>1)streams.unshift(['','All streams']);
    return filter('studyClass','Class',choices)+(members.length>1||currentClass.stream?filter('studyStream','Stream',streams):'');
  }
  function studyFilterChanged(key,value){
    if(key==='studyClass'&&availableClasses().some(c=>c.id===value)){
      s.classId=value;s.allStreams='';
    }else if(key==='studyStream'){
      const cls=byId('classes',s.classId), members=streamMembers(cls);
      if(value===''&&members.length>1&&analysisViews.includes(s.academic))s.allStreams=levelKey(cls);
      else if(members.some(c=>c.id===value)){s.classId=value;s.allStreams='';}
    }else if(key==='studyYear'){
      if(yearOptions().includes(value))s.term=periodId({term:period().term,year:value});
    }else s[key]=value;
    if((key==='term'||key==='studyYear')&&s.examSet?.startsWith('part'))s.examSet='final';
  }
  function divisionFor(points,subjectCount,per=period()){
    if(!Number.isFinite(points))return 'Pending';
    const limits=ruleSet(per).divisionBands;
    if(subjectCount!==4||!Array.isArray(limits)||limits.length!==4||
      limits.some((n,i)=>!Number.isInteger(n)||n<4||n>36||(i>0&&n<=limits[i-1])))return 'Unconfigured';
    const i=limits.findIndex(n=>points<=n);
    return i<0?'U':['I','II','III','IV'][i];
  }
  function assessmentSets(rules,cls){
    const parts=!sampleRow(cls)&&Array.isArray(rules.caTypes)?rules.caTypes:[];
    const sets=parts.length?parts.map((label,i)=>({key:'part'+i,label,read:m=>m?.caParts?.[i]??null})):
      [{key:'ca',label:'CA',read:m=>m?.ca??null}];
    return [...sets,{key:'exam',label:'Exam',read:m=>m?.exam??null}];
  }
  function consideredSets(per,cls,mode){
    const rules=ruleSet(per),sets=assessmentSets(rules,cls);
    if(mode==='end')return sets.filter(t=>t.key==='exam'?rules.weight!==100:rules.weight>0);
    const ca=sets.slice(0,-1), keys=rules.midSets;
    if(!Array.isArray(keys)||!keys.length)return ca;
    return sets.filter(t=>keys.includes(t.key)||(t.key==='ca'&&sampleRow(cls)&&keys.some(k=>k.startsWith('part'))));
  }
  function consideredScore(m,per,cls,mode){
    if(mode==='end')return result(m,ruleSet(per))?.score??null;
    return caAverage(consideredSets(per,cls,mode).map(t=>t.read(m)));
  }
  function consideredPage(){
    const cls=byId('classes',s.classId),rules=ruleSet(),mid=consideredSets(current(),cls,'mid');
    const sets=assessmentSets(rules,cls), editable=can('grading')&&!sampleRow(cls);
    const checkboxes=sets.map(t=>'<label><input type="checkbox" name="'+t.key+'" value="include" '+
      (mid.some(x=>x.key===t.key)?'checked ':'')+(editable?'':'disabled')+'>'+esc(t.label)+'</label>').join('');
    const explanation='Each selected set counts equally. A learner needs every selected mark for a midterm score.';
    const choice=sampleRow(cls)?'Sample classes use a single CA mark. Choose a school class to change the school settings.':
      'This selection applies to every school class for '+periodLabel()+'.';
    const form='<form class="stack acChecks" data-study-form="midterm"><p>'+esc(explanation)+'</p><fieldset><legend>Include on the midterm report</legend><div class="bar">'+
      checkboxes+'</div></fieldset><div class="bar between"><p class="muted small">'+esc(choice)+'</p>'+
      (editable?submit('Save considered sets'):badge('View only','gray'))+'</div></form>';
    const bands=rules.divisionBands;
    const bandNote=Array.isArray(bands)&&bands.length===4?'Upper limits for four subjects · '+bands.map((n,i)=>['I','II','III','IV'][i]+' up to '+n).join(' · ')+'. Higher aggregates are U.':
      'Division bands are unset. An administrator or director can enter approved limits in Grading rules.';
    return section('Midterm report',form)+section('End of term report',
      examInfo('The mean of the CA sets counts for '+rules.weight+'% and the exam counts for '+(100-rules.weight)+'%. Only components with a positive weight affect the final mark.')+
      plainTable([['Set','Share of the result'],...sets.map(t=>[t.label,t.key==='exam'?(100-rules.weight)+'%':rules.weight+'% across '+(sets.length-1)+' CA set(s)'])]))+
      section('Grading scale',examInfo(bandNote)+plainTable([['Grade',...gradeNames],['Minimum %',...rules.thresholds]]));
  }
  async function saveMidterm(values){
    const cls=byId('classes',s.classId), rules=ruleSet();
    if(!cls||s.academic!=='sets'||!can('grading')||sampleRow(cls))return toast('Choose a school class with grading permission.');
    const midSets=assessmentSets(rules,cls).map(t=>t.key).filter(k=>values[k]==='include');
    if(!midSets.length)return toast('Choose at least one assessment for the midterm report.');
    const old=consideredSets(current(),cls,'mid').map(t=>t.key);
    if(JSON.stringify(midSets)===JSON.stringify(old)){
      const form=$('[data-study-form="midterm"]');if(form)delete form.dataset.edited;
      return toast('No changes to save.');
    }
    if(!confirm('Update midterm reports for all school classes in '+periodLabel()+'?'))return;
    return commit([{kind:'grading',record:{id:uid(),...rules,...current(),midSets}}],'Midterm sets saved');
  }
  function classTeachersPage(){
    const classes=availableClasses().sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
    const edit=leaders()&&can('classes');
    const headers=['Class','Level','Stream','Class teacher','Active learners'];
    const rows=classes.map(c=>[recordName(c),c.levelName||'—',c.stream||'—',
      c.teacherId?teacherName(c.teacherId):'Unassigned',db.students.filter(p=>p.classId===c.id&&p.status==='Active').length]);
    outputData('Class teachers',[headers,...rows],periodLabel());
    return section('Class teachers',examInfo('The assigned class teacher can print class reports. Subject permissions are managed separately under Settings.')+
      table([...headers,...(edit?['Assignment']:[])],rows.map((fields,i)=>row([...fields.map(esc),...(edit?[action('study-class','Edit class','Pencil','small',classes[i].id)]:[])]))));
  }
  function academicsPage(){
    const key=s.academic, report=reportViews.includes(key), analysis=analysisViews.includes(key), nursery=nurseryViews.includes(key);
    const timed=report||analysis||nursery||key==='trends', entry=key==='marks';
    if(!academicPeriods().some(p=>periodId(p)===s.term))s.term=periodId(current());
    const controls=key==='classTeachers'?'':toolbar(streamFilter(analysis)+
      (entry||key==='syllabus'?subjectFilter():'')+(timed?studyPeriodFilters():'')+
      (entry||analysis?examFilters():'')+(key==='plans'?filter('kind','Record type',[['','All types'],...planTypes]):''));
    let content;
    if(!s.classId)content=empty('No classes are available for this account.');
    else if(['marks','plans','syllabus'].includes(key)&&!s.subject)content=empty('No subjects available. Check the class subjects and teaching permissions.');
    else if(entry)content=markSheet();
    else if(report)content=reportPage();
    else if(nursery)content=nurseryPage();
    else if(analysis)content=examPage();
    else if(key==='trends')content=performancePage();
    else if(key==='sets')content=consideredPage();
    else if(key==='classTeachers')content=classTeachersPage();
    else if(key==='syllabus')content=syllabusPage();
    else content=planPage();
    const rulesButton=(entry||key==='sets')&&can('grading')?action('rules','Grading rules','SlidersHorizontal'):'';
    return head('Academics',periodLabel(timed?period():current()),rulesButton+(output?exports():''))+
      '<div class="stack">'+academicNav()+controls+content+'</div>';
  }
  const markEntries = (p=current())=>new Map(db.marks.filter(x=>x.classId===s.classId&&x.subject===s.subject&&sameTerm(x,p)).map(x=>[x.studentId,x]));
  function assessments(rules=ruleSet()){
    return sampleRow(byId('classes',s.classId))||!Array.isArray(rules.caTypes)?[]:rules.caTypes;
  }
  const caKeys=()=>assessments().length?assessments().map((_,i)=>'part'+i+'_'):['ca'];
  function caAverage(parts){
    if(!parts.length||parts.some(n=>n==null||!Number.isFinite(n)))return null;
    // Work in tenths to match the server when means end in 0.05.
    return Math.round(total(parts.map(n=>Math.round(n*10)))/parts.length)/10;
  }
  function markSheet(){
    const roster=activeRoster();
    if(!roster.length)return empty('No active learners in this class.');
    const map=markEntries(), rules=ruleSet(), write=can('marks')&&allowedSubject(s.subject);
    const list=roster.map(x=>map.get(x.id));
    const scores=list.map(x=>result(x,rules)).filter(Boolean).map(t=>t.score);
    const title=s.subject+' · '+className(s.classId);
    const types=assessments(rules);
    const headings=['Learner',...types.map(t=>'CA · '+t),'CA ('+rules.weight+'%)','Exam ('+(100-rules.weight)+'%)','Final %','Grade','Comment'];
    const out=[headings];
    const rows=roster.map((p,i)=>{
      const m=list[i], r=result(m,rules);
      const markCell=(key,label,value=m?.[key])=>write?`<input name="${key}${i}" type="number" step="0.1" min="0" max="100" class="st-mark" aria-label="${esc(p.name+' '+label)}" value="${esc(value??'')}" placeholder="–">`:esc(value??'—');
      out.push([p.name,...types.map((_,j)=>m?.caParts?.[j]??''),m?.ca??'',m?.exam??'',r?.score??'',r?.grade??'',m?.comment||'']);
      return row([person(p),...types.map((t,j)=>markCell('part'+j+'_',t,m?.caParts?.[j])),
        types.length?'<span class="caTotal">'+esc(m?.ca??'—')+'</span>':markCell('ca','continuous assessment'),markCell('exam','exam'),
        `<b class="st-score">${esc(r?.score??'—')}</b>`,`<span class="st-grade">${gradePill(r)}</span>`,write?`<input type="text" class="st-reason" name="comment${i}" aria-label="Comment for ${esc(p.name)}" value="${esc(m?.comment||'')}" placeholder="Optional" maxlength="160">`:esc(m?.comment||'—')],headings);
    });
    outputData(title,out,periodLabel());
    const btn=write?submit('Save marks'):'';
    return countTiles([['Learners',roster.length],['Graded',scores.length,'green'],['Mean score',scores.length?mean(scores)+'%':'—','blue'],['Below '+rules.thresholds[5]+'%',scores.filter(n=>n<rules.thresholds[5]).length,'red']])+
      `<form data-study-form="marks">${section(title,'<p class="st-help muted small">Continuous assessment (CA) and exam marks are each out of 100. '+(types.length?'The CA score is the mean of all '+types.length+' components. Save each set as it is marked. The CA mean appears when all components are filled.':'Leave missing marks blank.')+'</p><p class="st-help muted small" aria-live="polite" data-exam-count>Showing all learners. Save applies to all edited rows and sets. Exports use saved marks.</p>'+table(headings,rows)+(write?'<div class="pad bar between"><span class="muted small">Summaries and exports use saved marks.</span>'+btn+'</div>':''),(write?action('sheet','Import marks','Upload'):'')+btn)}</form>`;
  }
  const templateHeaders=()=>['Student ID','Learner','Class','Subject','Term',...(assessments().length?assessments().map(t=>'CA · '+t):['CA']),'Exam','Comment'];
  const contextCols=()=>[className(s.classId),s.subject,current().term+' '+current().year];
  function uploadSheet(){
    submitForm('import','Import marks',
      '<strong>'+esc(contextCols().join(' · '))+'</strong>'+
      '<p>Download the class list and fill in CA and Exam marks out of 100. Comments are optional. Save as a comma-separated CSV file.</p>'+
      action('template','Download blank template','Download')+
      field('Completed template','<input type="file" name="file" accept=".csv,text/csv" required>')+
      '<p class="muted small">Only filled cells replace existing values. Review the updated sheet before selecting Save marks.</p>','Load into sheet');
  }
  function parseTemplate(text){
    // CSV with UTF-8 BOM, quoted commas, escaped quotes and embedded line breaks.
    const list=[], header=templateHeaders();
    let quoted=false,closed=false,cells=[],value='';
    text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
    for(let i=0;i<text.length;i++){
      const ch=text[i];
      if(quoted){
        if(ch!=='"')value+=ch;
        else if(text[i+1]==='"'){value+='"';i++;}
        else{quoted=false;closed=true;}
      } else if(ch===','||ch==='\n'){
        cells.push(value.trim());value='';closed=false;
        if(cells.length>header.length)throw Error('Keep the original columns in the downloaded template.');
        if(ch==='\n'){if(cells.some(Boolean))list.push(cells);cells=[];}
      } else if(!closed&&ch==='"'&&!value)quoted=true;
      else if(closed||ch==='"')throw Error('Check quotation marks in the CSV file.');
      else value+=ch;
    }
    if(quoted||!list.length||list[0].length!==header.length||header.some((h,i)=>list[0][i]!==h))throw Error('Download the current template and keep its column headings.');
    const p=activeRoster(), indices=new Map(p.map((x,i)=>[x.code,i])),seen=new Set(),changes=[];
    const ctx=contextCols();
    const normalized=v=>v.replace(/^'(?=[=+@-])/,'');
    for(const [n,fields] of list.slice(1).entries()){
      const err='Row '+(n+2)+' · ';
      if(fields.length!==header.length||ctx.some((v,i)=>v!==normalized(fields[i+2])))throw Error(err+'Check the class, subject and term.');
      const i=indices.get(normalized(fields[0]));
      if(i==null||p[i].name!==normalized(fields[1]))throw Error(err+'Student ID and name must match a learner on the class list.');
      if(seen.has(i))throw Error(err+'Duplicate student ID.');
      seen.add(i);
      const ca=fields.slice(5,-2), [exam,comment]=fields.slice(-2);
      if([...ca,exam].some(v=>v&&(!/^\d+(?:\.\d)?$/.test(v)||Number(v)>100)))throw Error(err+'Use 0 to 100 with at most one decimal place.');
      if(comment.length>160)throw Error(err+'Keep comments to 160 characters.');
      if(ca.some(Boolean)||exam||comment)changes.push({i,ca,exam,comment:normalized(comment).replace(/\n/g,' ')});
    }
    if(!changes.length)throw Error('Fill in some marks before importing the template.');
    return changes;
  }
  async function importMarks({file}){
    const form=$('[data-study-form="marks"]');
    if(!form||!can('marks')||!allowedSubject(s.subject))return;
    if(!file?.size||file.size>1000000)return toast('Choose a filled CSV template up to 1 MB.');
    try{
      const text=await file.text();
      if(!form.isConnected||!$('#dialog [data-study-form="import"]'))return;
      const changes=parseTemplate(text);
      for(const {i,ca,exam,comment} of changes){
        ca.forEach((v,j)=>{if(v)form.elements.namedItem(caKeys()[j]+i).value=v});
        if(exam)form.elements.namedItem('exam'+i).value=exam;
        if(comment)form.elements.namedItem('comment'+i).value=comment;
        liveMark(form.elements.namedItem('exam'+i));
      }
      form.dataset.edited='1';
      closeModal();
      examAdjustEntry(true);
      toast('Loaded '+changes.length+' row(s). Review and save to confirm.');
    }catch(e){toast(e.message);}
  }
  function liveMark(input){
    const tr=input.closest('tr'), parts=Array.from(tr.querySelectorAll('input.st-mark'),n=>n.value!==''&&n.validity.valid?n.valueAsNumber:null);
    const exam=parts.pop(),ca=caAverage(parts);
    const aggregate=tr.querySelector('.caTotal');
    if(aggregate)aggregate.textContent=ca??'—';
    const r=result({ca,exam},ruleSet());
    tr.querySelector('.st-score').textContent=r?.score??'—';
    tr.querySelector('.st-grade').innerHTML=gradePill(r);
  }
  async function saveMarks(values){
    const map=markEntries(), rules=ruleSet(), changes=[];
    if(!can('marks') || !allowedSubject(s.subject) || !s.subjects.includes(s.subject))return toast('You cannot mark this subject.');
    for(const [i,p] of activeRoster().entries()){
      const prior=map.get(p.id),parts=caKeys().map(key=>values[key+i]===''?null:Number(values[key+i])),
        exam=values['exam'+i]===''?null:Number(values['exam'+i]), comment=values['comment'+i].trim();
      if ([...parts,exam].some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>100||Math.abs(10*v-Math.round(10*v))>1e-7)))return toast('Use marks from 0 to 100 with one decimal place.');
      const ca=caAverage(parts);
      const caParts=assessments(rules).length&&parts.some(x=>x!==null)?parts:null;
      if(ca===null&&exam===null&&!caParts){
        if(comment)return toast('Enter a mark for '+p.name+' before adding a comment.');
        if(prior) changes.push({kind:'marks',record:prior,remove:true});
        continue;
      }
      if(ca===prior?.ca&&exam===prior?.exam&&comment===(prior.comment||'')&&JSON.stringify(caParts)===JSON.stringify(prior.caParts||null))continue;
      const score=result({ca,exam},rules)?.score??null;
      const initials=user.role==='teacher'?String(user.name||'').trim().split(/\s+/).slice(0,4).map(n=>[...n][0]||'').join('').toUpperCase():'';
      changes.push({kind:'marks',record:{id:uid(),...prior,...current(),studentId:p.id,classId:p.classId,subject:s.subject,ca,exam,score,comment,initials,...(assessments(rules).length?{caParts}:{})}});
    }
    const deletions=changes.filter(x=>x.remove).length;
    if(deletions&&!confirm('Clearing all marks removes '+deletions+' saved result(s). Continue?'))return;
    return changes.length?commit(changes,'Marks saved'):toast('No marks have changed.');
  }
  function editRules() {
    if(!can('grading'))return;
    const rules=ruleSet();
    const locked=db.marks.some(m=>!sampleRow(m)&&sameTerm(m)&&(m.ca!=null||m.caParts?.some(v=>v!=null))), manager=['admin','director'].includes(user.role);
    submitForm('rules','Grading rules',
      `<p class="muted">Changes apply across the school for ${esc(periodLabel())}. The exam carries the remaining weight.</p>`+
      input('weight','Continuous assessment weight (%)','number',rules.weight,'required min="0" max="100"')+
      input('caTypes','CA assessment types, separated by commas','text',(rules.caTypes||[]).join(', '),'maxlength="280" placeholder="Quiz, Project, Midterm" '+(locked?'readonly':''))+
      '<p class="muted small">'+(locked?'Types are locked because this term already contains real CA marks.':'Optional. Choose up to six assessment types before the first real CA mark. All types count equally towards CA. Leave blank for a single score. Sample classes retain a single CA score.')+'</p>'+
      (manager?field('Grading approval reference (internal)', '<input type="text" name="gradePolicy" maxlength="120" placeholder="e.g. Academic committee minute 12" value="'+esc(rules.gradePolicy||'')+'">')+
      select('showRank','Class ranking for academic leaders',[['off','Off'],['on','Permitted by approved policy']],rules.showRank===true?'on':'off'):'<p>Class ranking is '+(rules.showRank===true?'on':'off')+'. Only the administrator or director can change the ranking policy.</p>')+
      '<p class="muted small">Ranking requires approval and appears under Trends &amp; support for leaders. Only complete results for the current class roster count.</p>'+
      (manager?'<fieldset class="acDivision"><legend>Division limits</legend><p class="muted small">For classes with four subjects, enter the highest aggregate for each division. Above IV is U. Leave all four empty to turn off divisions.</p>'+
        '<div class="grid2">'+['I','II','III','IV'].map((v,i)=>input('band'+i,'Division '+v,'number',rules.divisionBands?.[i]??'','min="4" max="36" step="1"')).join('')+'</div></fieldset>':'')+
      '<h3>Minimum percentage by grade</h3><div class="grid3">'+gradeNames.map((g,i)=>input(g,g,'number',rules.thresholds[i],i===8?'readonly':'required min="1" max="100"')).join('')+'</div>','Apply rules');
  }
  async function saveRules(values) {
    const thresholds=gradeNames.map(g=>Number(values[g]));
    if(thresholds.some((v,i)=>i&&v>=thresholds[i-1]))return toast('Minimum scores must decrease from D1 to F9.');
    if(!can('grading'))return;
    const caTypes=(values.caTypes||'').split(',').map(x=>x.trim()).filter(Boolean);
    if(caTypes.length>6||caTypes.some(x=>x.length>40)||new Set(caTypes.map(x=>x.toLowerCase())).size!==caTypes.length)return toast('Use up to six different assessment names of 40 characters each.');
    const manager=['admin','director'].includes(user.role);
    const gradePolicy=manager?(values.gradePolicy||'').trim():(ruleSet().gradePolicy||''),showRank=manager?values.showRank==='on':ruleSet().showRank===true;
    if(showRank&&!gradePolicy)return toast('Enter the approving school policy or keep ranking off.');
    const previous=ruleSet(), newTypes=JSON.stringify(previous.caTypes||[])!==JSON.stringify(caTypes);
    const rules={id:uid(),...previous,...current(),thresholds,weight:Number(values.weight),caTypes,gradePolicy,showRank};
    if(manager){
      const raw=[0,1,2,3].map(i=>values['band'+i]??'');
      const bands=raw.every(n=>n==='')?[]:raw.map(Number);
      if(bands.some((v,i)=>!Number.isInteger(v)||v<4||v>36||(i>0&&v<=bands[i-1])))return toast('Enter four increasing division limits from 4 to 36, or clear all four.');
      if(bands.length&&!gradePolicy)return toast('Enter the school approval reference for these division limits.');
      rules.divisionBands=bands;
    }
    if(newTypes){
      if(db.marks.some(m=>!sampleRow(m)&&sameTerm(m)&&(m.ca!=null||m.caParts?.some(v=>v!=null))))return toast('Assessment types are locked after CA entry starts.');
      if(previous.midSets?.length&&!confirm('Changing assessment types resets midterm reports to all CA sets. Continue?'))return;
      rules.midSets=[];
    }
    const changes=[{kind:'grading',record:rules}];
    for (const m of db.marks.filter(x=>sameTerm(x,rules))) {
      const score=result(m,rules)?.score??null;
      if(m.score!==score)changes.push({kind:'marks',record:{...m,score}});
    }
    if(changes.length>1&&!confirm('Recalculate '+(changes.length-1)+' affected marks for '+periodLabel()+'?'))return;
    return commit(changes,'Grading rules updated');
  }
  // A report belongs to one learner, class, term and reporting period.
  const reportMode=()=>s.academic==='mini'||(s.academic==='comments'&&s.noteMode==='mid')?'mid':'end';
  const reportTitle=mode=>mode==='mid'?'Midterm report card':'End of term report card';
  const reportContext=(per,classId,mode)=>({classId,term:per.term,year:String(per.year),mode});
  const reportDateKey=c=>JSON.stringify([c.classId,c.term,c.year]);
  function reportRoster(per){
    const teacher=user.role==='teacher',enrolled=new Set(db.marks.filter(m=>sameTerm(m,per)&&m.classId===s.classId).map(m=>m.studentId));
    return db.students.filter(p=>teacher?p.classId===s.classId:
      enrolled.has(p.id)||p.classId===s.classId&&p.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
  }
  function learnerCard(p,ctx,card,notes,dates={}){
    const cls=byId('classes',ctx.classId),mode=ctx.mode;
    const entries=card?card.marks:db.marks.filter(m=>m.studentId===p.id&&m.classId===ctx.classId&&sameTerm(m,ctx));
    if(user.role==='teacher'&&!card)throw Error('Choose a learner in your assigned class.');
    const subjects=[...new Set([...subjectsFor(cls),...entries.map(m=>m.subject)])];
    const rules=ruleSet(ctx),sets=consideredSets(ctx,cls,mode);
    const stats=attendanceStats(db.attendance.filter(a=>a.studentId===p.id&&sameTerm(a,ctx)&&(!a.classId||a.classId===ctx.classId)));
    const note=notes.notes.find(n=>n.studentId===p.id)||{};
    const completed=[],totals=sets.map(()=>[]),school=config();
    const rows=subjects.map(subject=>{
      const m=entries.find(x=>x.subject===subject);
      const columns=sets.map((set,i)=>{
        const score=m?set.read(m):null;
        if(!Number.isFinite(score))return '—';
        totals[i].push(score);
        return esc(score);
      });
      const score=m?consideredScore(m,ctx,cls,mode):null;
      const grade=Number.isFinite(score)?result({ca:score,exam:score},rules):null;
      if(grade)completed.push(grade);
      return row(['<b>'+esc(subject)+'</b>',...columns,grade?'<strong>'+esc(grade.score)+'</strong>':'—',gradePill(grade),
        '<div class="rc-comment">'+esc(m?.comment||'—')+'</div>',esc(m?.initials||'')]);
    });
    const ready=completed.length>0&&completed.length===subjects.length;
    const points=ready?total(completed.map(g=>g.points)):null;
    const division=ready?divisionFor(points,subjects.length,ctx):'Pending';
    const sum=values=>values.length===subjects.length&&values.length?esc(round(total(values))):'—';
    rows.push('<tr class="rc-total"><th scope="row">Total</th>'+[...totals.map(sum),sum(completed.map(c=>c.score))].map(x=>'<td>'+x+'</td>').join('')+'<td colspan="3">'+esc(completed.length+' of '+subjects.length+' graded')+'</td></tr>');
    const details=[['Mean score',ready?mean(completed.map(g=>g.score))+'%':'Pending'],['Aggregate',points??'Pending'],
      ['Division',division==='Unconfigured'?'—':division],['Attendance',stats.count?(stats.present+stats.late)+' / '+stats.count:'—']];
    const list=sets.map(t=>t.label).join(', ');
    const scale=gradeNames.map((name,i)=>'<div><b>'+esc(name)+'</b><span>'+esc(rules.thresholds[i])+'%</span></div>').join('');
    const comments=[['Class teacher',note.classComment],['Headteacher',note.headComment]].map(([title,content])=>
      '<div><dt>'+title+'</dt><dd>'+esc(content||'')+'</dd></div>').join('');
    const termDates=[['Term ends',dates.end],['Next term starts',dates.next]].filter(([,v])=>v)
      .map(([title,v])=>'<span>'+esc(title)+' <b>'+esc(fmtDate(v))+'</b></span>').join('');
    return '<article class="st-card rc-card">'+
      '<div class="printheader rc-school"><img src="'+CREST+'" width="68" height="68" alt=""><div><h2>'+esc(school.name)+'</h2><p>'+esc(school.location)+'</p><p>'+esc([school.phone,school.email].filter(Boolean).join(' · '))+'</p></div></div>'+
      '<h1 class="rc-title">'+reportTitle(mode)+'</h1>'+
      '<div class="bar between rc-learner"><div><h2>'+esc(p.name)+(sampleRow(p)?' · Sample':'')+'</h2><p class="muted">'+esc([p.code,cls?.name,p.category].filter(Boolean).join(' · '))+'</p></div><strong>'+esc(periodLabel(ctx))+'</strong></div>'+
      (entries.length?table(['Subject',...sets.map(t=>t.label),'Score %','Grade','Comment','Initials'],rows):empty('No marks have been recorded for this term.'))+
      '<div class="st-facts">'+details.map(([k,v])=>'<div>'+esc(k)+'<strong>'+esc(v)+'</strong></div>').join('')+'</div>'+
      '<p class="muted small rc-sets">'+esc(list?'Included assessments · '+list:'No assessments selected.')+
      (!ready?' · Incomplete results are pending.':'')+'</p>'+
      '<div class="rc-grade"><strong>Minimum mark by grade</strong><div class="rc-scale">'+scale+'</div></div>'+
      '<dl class="rc-comments">'+comments+'</dl>'+
      (termDates?'<div class="bar rc-dates">'+termDates+'</div>':'')+
      '<div class="st-signatures"><div>Class teacher</div><div>Director of studies</div><div>Headteacher and stamp</div></div>'+
      '<div class="rc-footer">'+esc([school.motto,fmtDate(today())].filter(Boolean).join(' · '))+'</div></article>';
  }
  async function readReportNotes(ctx){
    const notes=await Cloud.reportNotes(ctx);
    if(!Array.isArray(notes?.notes))throw Error('The report comments could not be verified. Reload this report.');
    return notes;
  }
  async function readStaffCard(person,ctx,print){
    if(user.role!=='teacher')return null;
    if(person.classId!==ctx.classId||!user.classIds?.includes(ctx.classId))throw Error('Select a learner in your assigned class.');
    const {classId,term,year}=ctx;
    const card=await Cloud.teacherCard({studentId:person.id,classId,term,year,print});
    if(!card||card.studentId!==person.id||card.classId!==classId||!sameTerm(card,ctx)||
      !Array.isArray(card.marks)||typeof card.canPrint!=='boolean')throw Error('Unable to verify the report card. Refresh and try again.');
    if(print&&!card.canPrint)throw Error('Only the assigned class teacher can print these reports.');
    return card;
  }
  // Profile and family shortcuts always open the current end of term card.
  async function printReport(studentId,per=current()){
    const p=byId('students',studentId);
    if(!p||!sees('marks'))return toast('Learner not available.');
    if(route==='academics'&&['reports','mini'].includes(s.academic)&&studentId===s.studentId&&$('#teacherCard'))return fetchTeacherCard(true);
    if(user.role==='teacher')return go('academics',{studentId});
    const owner=user,place=route,ctx=reportContext(per,p.classId,'end');
    try{
      const notes=await readReportNotes(ctx);
      if(owner===user&&place===route&&byId('students',studentId)===p&&!enforceIdle()){
        printDoc(reportTitle('end'),'<div class="rc-print">'+learnerCard(p,ctx,null,notes)+'</div>');
      }
    }catch(e){if(owner===user)toast(e.message);}
  }
  function reportPage(){
    const people=reportRoster(period());
    if(!people.length)return empty('No learners for this term.');
    const commenting=s.academic==='comments';
    if(!people.some(x=>x.id===s.studentId))s.studentId=people[0].id;
    if(!s.noteMode)s.noteMode='end';
    const chooser=commenting?filter('noteMode','Report',[['end','End of term'],['mid','Midterm']]):
      filter('studentId','Learner',people.map(x=>[x.id,recordName(x)+' · '+x.code+(x.status&&x.status!=='Active'?' · '+x.status:'')]));
    return '<section class="panel"><div class="bar between pad rc-actions">'+chooser+
      '<div id="teacherPrint" class="bar"></div></div><div id="teacherCard" aria-live="polite">'+
      empty(commenting?'Loading comments…':'Loading report card…')+'</div></section>';
  }
  function reportCommentList(people,notes){
    const indexed=new Map(notes.notes.map(n=>[n.studentId,n]));
    const rows=people.map(p=>{
      const n=indexed.get(p.id)||{},editable=p.classId===s.classId&&(notes.canClass||notes.canHead);
      const text=v=>'<div class="rc-preview">'+(v?esc(v):'<span class="muted">Pending</span>')+'</div>';
      return row([person(p),text(n.classComment),text(n.headComment),'<div class="bar st-buttons">'+
        (editable?action('rc-edit',n.classComment||n.headComment?'Edit':'Add','Pencil','small',p.id):'')+
        action('rc-view','View card','BookOpen','small',p.id)+'</div>']);
    });
    const count=k=>people.filter(p=>indexed.get(p.id)?.[k]).length;
    return '<p class="st-help muted small">'+esc(people.length+' learners · '+count('classComment')+' class teacher comments · '+count('headComment')+' headteacher comments')+'</p>'+
      table(['Learner','Class teacher','Headteacher','Report'],rows);
  }
  function editReportComment(ctx,p,notes,active){
    if(!active()||p.classId!==ctx.classId||!(notes.canClass||notes.canHead))return;
    const n=notes.notes.find(x=>x.studentId===p.id)||{};
    const editor=(label,key,allowed)=>field(label,'<textarea name="'+key+'" rows="3" maxlength="600" '+(allowed?'':'readonly')+'>'+esc(n[key])+'</textarea>');
    modal('Report comments','<form id="rc-comments" class="stack"><div><h3>'+esc(p.name)+'</h3><p class="muted small">'+
      esc([className(ctx.classId),reportTitle(ctx.mode),periodLabel(ctx)].join(' · '))+'</p></div>'+
      editor('Class teacher','classComment',notes.canClass)+editor('Headteacher','headComment',notes.canHead)+footer('Save comments')+'</form>');
    const form=$('#rc-comments');
    form.onsubmit=async e=>{
      e.preventDefault();
      if(!active()||form.dataset.saving||enforceIdle())return;
      const update={...ctx,studentId:p.id,revision:n.revision??0};
      for(const [key,allowed] of [['classComment',notes.canClass],['headComment',notes.canHead]]){
        const text=form.elements[key].value.trim();
        if(allowed&&text!==(n[key]||''))update[key]=text;
      }
      if(update.classComment===undefined&&update.headComment===undefined)return closeModal();
      form.dataset.saving='1';
      const button=form.querySelector('[type="submit"]');
      button.disabled=true;
      try{
        await Cloud.saveReportNote(update);
        if(!active())return;
        if(form.isConnected)closeModal();
        toast('Report comments saved.');
        await fetchTeacherCard();
      }catch(e){if(active())toast(e.message||'Unable to save comments. Reload the report and try again.');}
      finally{delete form.dataset.saving;button.disabled=false;}
    };
  }
  function editReportDates(ctx,active){
    const key=reportDateKey(ctx),dates=s.reportDates?.[key]||{};
    modal('Report dates','<form id="rc-dates" class="stack"><p>'+esc(className(ctx.classId)+' · '+periodLabel(ctx))+'</p>'+
      input('end','Term ends','date',dates.end,'min="1901-01-01" max="9998-12-31"')+
      input('next','Next term starts','date',dates.next,'min="1901-01-01" max="9998-12-31"')+
      '<p class="muted small">Optional. Dates apply to this class and term for this session only. Clear them to leave them off the printed cards.</p>'+footer('Apply dates')+'</form>');
    $('#rc-dates').onsubmit=e=>{
      e.preventDefault();
      if(!active())return;
      const {end,next}=Object.fromEntries(new FormData(e.currentTarget));
      if(end&&next&&next<=end)return toast('Next term must start after the end of this term.');
      if(!s.reportDates)s.reportDates={};
      s.reportDates[key]={end,next};
      closeModal();
      render();
    };
  }
  // Every teacher print, including each individual in a batch, is authorised again.
  async function fetchTeacherCard(print=false){
    if(!user||route!=='academics'||!['reports','mini','comments'].includes(s.academic))return;
    const panel=$('#teacherCard'),tools=$('#teacherPrint');
    if(!panel?.isConnected||!tools||panel.dataset.loading)return;
    const owner=user,view=s.academic,ctx=reportContext(period(),s.classId,reportMode()),people=reportRoster(ctx);
    const student=people.find(p=>p.id===s.studentId);
    if(!student)return;
    const active=()=>owner===user&&panel.isConnected&&route==='academics'&&s.academic===view&&
      student.id===s.studentId&&ctx.classId===s.classId&&periodId(ctx)===s.term&&ctx.mode===reportMode();
    const list=view==='comments',batch=print==='class';
    if(print&&(list||!tools.querySelector(batch?'[data-study="rc-batch"]':'[data-study="card"]')))return;
    const targets=batch?people.filter(p=>p.status==='Active'&&sampleRow(p)===sampleRow(student)):[student];
    if(batch&&(!targets.length||!confirm('Print '+targets.length+(sampleRow(student)?' sample':'')+' report cards for active learners in '+className(ctx.classId)+'?')))return;
    panel.dataset.loading='1';
    tools.textContent=print?'Checking print access…':'';
    try{
      const notes=await readReportNotes(ctx);
      if(!active())return;
      const dates=s.reportDates?.[reportDateKey(ctx)];
      const bindActions=(canPrint=false)=>{
        tools.innerHTML=list?action('reload-card','Refresh','RefreshCw'):
          ((student.classId===ctx.classId&&(notes.canClass||notes.canHead)?action('rc-edit','Comments','Pencil','',student.id):'')+
          (canPrint?action('rc-dates','Dates','CalendarDays')+action('rc-batch','Print class','Printer')+
            action('card','Print report card','Printer','primary'):'<span class="muted small">View only · Class teacher prints</span>'));
        const interact=e=>{
          const btn=e.target.closest('[data-study]');
          if(!btn||!active()||panel.dataset.loading)return;
          const key=btn.dataset.study,p=people.find(x=>x.id===btn.dataset.item);
          if(key==='rc-edit'&&p)editReportComment(ctx,p,notes,active);
          if(key==='rc-dates'&&canPrint)editReportDates(ctx,active);
          if(key==='rc-batch'&&canPrint)void fetchTeacherCard('class');
          if(key==='rc-view'&&p){s.studentId=p.id;s.academic=ctx.mode==='mid'?'mini':'reports';render();}
        };
        panel.onclick=tools.onclick=interact;
      };
      if(list){
        panel.innerHTML=reportCommentList(people,notes);
        bindActions();
        return;
      }
      const cards=[];
      for(const p of targets){
        if(!active()||enforceIdle())return;
        if(batch)tools.textContent='Checking report '+(cards.length+1)+' of '+targets.length+'…';
        const card=await readStaffCard(p,ctx,!!print);
        if(!active())return;
        if(!batch&&card){
          s.reportPeriods=Array.isArray(card.periods)?card.periods:[];
          s.reportOwner=p.id;s.reportClass=ctx.classId;
          const menu=$('[data-study-filter="term"]');
          const years=$('[data-study-filter="studyYear"]');
          if(years)years.innerHTML=options(yearOptions(),s.studyYear);
          if(menu)menu.innerHTML=options(termOptions(),s.term);
        }
        const canPrint=card?card.canPrint:leaders()&&sees('marks');
        if(print&&!canPrint)throw Error('This account cannot print class reports.');
        const html=learnerCard(p,ctx,card,notes,dates);
        cards.push(html);
        if(!batch){
          panel.innerHTML=html;
          bindActions(canPrint);
        }
      }
      if(batch)bindActions(true);
      if(print&&active()&&!enforceIdle())printDoc(reportTitle(ctx.mode),'<div class="rc-print">'+cards.join('')+'</div>');
    }catch(e){
      if(!active())return;
      tools.innerHTML=action('reload-card','Reload report','RefreshCw');
      panel.innerHTML=empty(e.message||'Could not load the report. Please try again.');
    }finally{delete panel.dataset.loading;}
  }
  // Nursery progress is descriptive. It does not feed scores, aggregates or ranks.
  function nurseryPage(){
    const owner=user, tab=s.academic, classId=s.classId, per=period(), now=sameTerm(per);
    const areas=subjectsFor(byId('classes',classId)), selected=tab==='nursery';
    const request={classId,mode:'nursery',term:per.term,year:String(per.year)};
    const levels=['Emerging','Developing','Secure','Extending'];
    const colours=['amber','blue','green','purple'];
    const stages=[['','Not assessed'],...levels];
    const notes=[['evaluation','Overall evaluation','Describe progress, strengths and the next step.'],
      ['classComment','Class teacher’s comment','Suggest an activity to practise at home.'],
      ['headComment','Headteacher’s comment','Add the headteacher’s feedback.']];
    const title='Nursery progress report', id='nursery-'+uid();
    let panel, data, students, subjects, rows, pupil, area, locked=false;
    const currentView=()=>panel?.isConnected&&route==='academics'&&owner===user&&tab===s.academic&&classId===s.classId&&sameTerm(per,period());
    const itemKey=(studentId,field='nursery',subject='')=>JSON.stringify([studentId,field,subject]);
    const get=(...args)=>rows.get(itemKey(...args))||{};
    const hasReport=p=>notes.some(([key])=>get(p.id,key).text)||subjects.some(a=>get(p.id,'nursery',a).level);
    const canAssess=subject=>now&&areas.includes(subject)&&allowedSubject(subject)&&(data.canEdit===true||can('marks'));
    const canNote=field=>now&&(field==='headComment'?data.canHeadComment:data.canClassComment)===true;
    const trigger=(key,label,name,cls='')=>'<button type="button" class="btn '+cls+'" data-nursery="'+key+'">'+icon(name,16)+esc(label)+'</button>';
    const refresh=()=>trigger('reload','Refresh','RefreshCw','small');
    const browse=(label,items,value)=>field(label,'<select data-nursery-choice>'+options(items,value)+'</select>');
    function read(response){
      if(!Array.isArray(response?.items))throw Error('The nursery register could not be read. Try refreshing it.');
      data=response;
      rows=new Map(data.items.map(r=>[itemKey(r.studentId,r.field,r.subject||''),r]));
      const recorded=new Set(data.items.filter(r=>r.text||r.level).map(r=>r.studentId));
      students=now?activeRoster():db.students.filter(p=>recorded.has(p.id)).sort((a,b)=>a.name.localeCompare(b.name));
      subjects=[...new Set([...areas,...data.items.filter(r=>r.field==='nursery'&&r.level).map(r=>r.subject)])];
      pupil=students.find(p=>p.id===s.nurseryId)||students[0];
      area=subjects.includes(s.nurseryArea)?s.nurseryArea:subjects.find(canAssess)||subjects[0];
    }
    function summary(){
      const counts=[...levels,''].map(level=>students.filter(p=>(get(p.id,'nursery',area).level||'')===level).length);
      const key=counts.map((n,i)=>'<span><i aria-hidden="true"></i>'+esc(levels[i]||'Not assessed')+' <b>'+n+'</b></span>').join('');
      return '<div class="nr-scale"><div class="nr-track" aria-hidden="true">'+counts.map(n=>'<i style="flex:'+n+'"></i>').join('')+
        '</div><div class="nr-legend">'+key+'</div><details><summary>What the levels mean</summary>'+
        '<p class="muted small">Emerging — needs help. Developing — works with prompts. Secure — works independently. Extending — applies the skill in new situations.</p></details></div>';
    }
    function assessment(){
      if(!area)return empty('Add the nursery learning areas as subjects in Classes first.');
      const edit=canAssess(area), labels=['Learner','Progress','Observation'];
      const lines=students.map((p,i)=>{
        const r=get(p.id,'nursery',area);
        const rating=edit?'<select name="level'+i+'" aria-label="Progress for '+esc(p.name)+'">'+options(stages,r.level||'')+'</select>':esc(r.level||'Not assessed');
        const note=edit?'<textarea name="note'+i+'" maxlength="600" rows="2" aria-label="Observation for '+esc(p.name)+'" placeholder="A skill you observed">'+esc(r.text)+'</textarea>':esc(r.text||'—');
        return row([person(p),rating,note],labels);
      });
      return '<form data-study-form="nursery">'+section('Nursery assessment',summary()+table(labels,lines)+
        (edit?'<div class="pad bar between"><small class="muted">The chart shows saved assessments.</small>'+submit('Save assessments')+'</div>':''),
        browse('Learning area',subjects,area)+refresh()+(edit?submit('Save assessments'):badge('View only','gray')))+'</form>';
    }
    function observations(p){
      return table(['Learning area','Progress','Observation'],subjects.map(a=>{
        const r=get(p.id,'nursery',a), i=levels.indexOf(r.level);
        return row([esc(a),i<0?'Not assessed':badge(r.level,colours[i]),esc(r.text)]);
      }));
    }
    function evaluation(){
      const editable=notes.some(([key])=>canNote(key));
      const inputs=notes.map(([key,label,hint])=>{
        const value=get(pupil.id,key).text;
        return canNote(key)?field(label,'<textarea maxlength="600" name="'+key+'" placeholder="'+esc(hint)+'">'+esc(value)+'</textarea>'):
          '<div><h3>'+esc(label)+'</h3><p class="nr-note">'+esc(value||'Awaiting feedback')+'</p></div>';
      });
      return '<div class="nr-notes">'+observations(pupil)+'<form data-study-form="nursery" class="stack pad">'+inputs.join('')+
        (editable?'<div class="bar">'+submit('Save evaluation')+'</div>':badge('View only','gray'))+'</form></div>';
    }
    function report(p){
      const attendance=attendanceStats(db.attendance.filter(r=>r.studentId===p.id&&sameTerm(r,per)));
      const summary=subjects.filter(a=>get(p.id,'nursery',a).level).length+' of '+subjects.length+' areas assessed';
      return '<article class="st-card nr-report"><div class="bar between"><div><h2>'+esc(recordName(p))+'</h2><p>'+esc(p.code)+' · '+esc(className(classId))+
        '</p></div><strong>'+esc(periodLabel(per))+'</strong></div><p class="small muted">'+summary+(attendance.count?' · Attended '+(attendance.present+attendance.late)+' of '+attendance.count+' recorded days':'')+'</p>'+
        observations(p)+notes.map(([key,label])=>'<div class="nr-note"><strong>'+esc(label)+'</strong><p>'+esc(get(p.id,key).text||'—')+'</p></div>').join('')+
        '<div class="st-signatures"><div>Class teacher</div><div>Headteacher</div><div>School stamp</div></div></article>';
    }
    function draw(){
      if(!students.length){panel.innerHTML=empty(now?'No active learners in this class.':'No saved nursery records for this term.');return;}
      if(selected){panel.innerHTML=assessment();return;}
      const chooser=browse('Learner',students.map(p=>[p.id,recordName(p)+' · '+p.code+(hasReport(p)?'':' · No entry')]),pupil.id);
      if(tab==='evaluation'){panel.innerHTML=section('Nursery evaluation',evaluation(),chooser+refresh());return;}
      const ready=students.filter(hasReport);
      const buttons=data.canPrint===true?(hasReport(pupil)?trigger('print','Print report','Printer','primary'):'')+
        (ready.length?trigger('class','Print class ('+ready.length+')','Printer'):''):badge('View only','gray');
      panel.innerHTML=section(title,'<p class="st-help muted small">'+ready.length+' of '+students.length+
        ' learners have saved entries. Class printing skips blank reports.</p>'+
        (hasReport(pupil)?report(pupil):empty('No nursery records for this learner yet.')),chooser+refresh()+buttons);
    }
    function collect(form){
      const changes=[];
      function add(studentId,field,text,subject='',level=''){
        const prior=get(studentId,field,subject);
        text=text.trim();
        if((prior.text||'')!==text||(prior.level||'')!==level)
          changes.push({studentId,field,subject,text,level,revision:prior.revision||0});
      }
      if(selected&&canAssess(area)){
        for(const [i,p] of students.entries()){
          const level=form.elements['level'+i], note=form.elements['note'+i].value;
          if(!level.value&&note.trim()){level.focus();return toast('Choose a progress level for '+p.name+' or clear the observation.');}
          add(p.id,'nursery',note,area,level.value);
        }
      }else if(tab==='evaluation'){
        for(const [key] of notes)if(canNote(key))add(pupil.id,key,form.elements[key].value);
      }
      if(!changes.length){delete form.dataset.edited;return toast('No changes to save.');}
      const clears=changes.filter(c=>!c.text&&!c.level).length;
      if(clears&&!confirm('Clear '+clears+' saved nursery entries?'))return;
      return changes;
    }
    function printCards(whole){
      if(data.canPrint!==true){draw();return toast('Print access is unavailable. Check the class teacher assignment.');}
      const chosen=(whole?students:[pupil]).filter(hasReport);
      if(!chosen.length)return toast('There are no saved nursery reports to print.');
      const school=config();
      const separator='<div class="printfoot">'+esc(school.motto)+' · '+fmtDate(today())+'</div>'+
        '<div class="printheader nr-page"><img src="'+CREST+'" width="78" height="78" alt=""><div><h2>'+esc(school.name)+'</h2><p>'+esc(school.location)+'</p>'+
        '<p>'+esc([school.phone,school.email].filter(Boolean).join(' · '))+'</p></div></div><h1>'+title+'</h1>';
      printDoc(title,chosen.map(report).join(separator));
    }
    async function sync(changes,print){
      if(locked||!currentView()||enforceIdle())return;
      const lockedInputs=Array.from(panel.querySelectorAll('select,textarea,button')).filter(el=>!el.disabled);
      locked=true;
      panel.setAttribute('aria-busy','true');
      lockedInputs.forEach(el=>el.disabled=true);
      const learner=pupil?.id;
      try{
        const response=await Cloud.schoolReports({...request,...(changes?{changes}:{}),...(print?{print:true}:{})});
        if(!currentView())return;
        read(response);
        draw();
        if(changes)toast(selected?'Nursery assessments saved.':'Nursery evaluation saved.');
        if(print&&(print==='class'||learner===pupil?.id))printCards(print==='class');
      }catch(error){
        if(!currentView())return;
        const msg=error.message||'Could not reach the school register.';
        if(data)toast(msg);
        else panel.innerHTML=section('Nursery records','<p class="pad" role="alert">'+esc(msg)+'</p>',refresh());
      }finally{
        locked=false;panel.removeAttribute('aria-busy');
        lockedInputs.forEach(el=>el.disabled=false);
      }
    }
    queueMicrotask(()=>{
      panel=document.getElementById(id);
      if(!currentView())return;
      panel.oninput=e=>{if(e.target.form&&e.target.name)e.target.form.dataset.edited='1';};
      panel.onchange=e=>{
        if(!e.target.matches('[data-nursery-choice]'))return;
        if(locked||!mayLeave()){e.target.value=selected?area:pupil.id;return;}
        if(selected)s.nurseryArea=area=e.target.value;
        else{s.nurseryId=e.target.value;pupil=students.find(p=>p.id===s.nurseryId);}
        draw();
      };
      panel.onsubmit=e=>{
        e.preventDefault();
        if(!currentView()||locked)return;
        const changes=collect(e.target);
        if(changes)void sync(changes);
      };
      panel.onclick=e=>{
        const key=e.target.closest('[data-nursery]')?.dataset.nursery;
        if(key==='reload'&&mayLeave())void sync();
        if(['print','class'].includes(key)&&data?.canPrint===true)void sync(null,key);
      };
      void sync();
    });
    return '<div id="'+id+'" class="nr-panel"><p class="panel pad" role="status">Loading nursery records…</p></div>';
  }
  function performancePage(){
    const per=period(), rules=ruleSet(per);
    const all=db.marks.filter(m=>m.classId===s.classId&&sameTerm(m,per)).map(m=>({...m,final:result(m,rules)})).filter(m=>m.final);
    if(!all.length)return empty('Save completed marks to see class performance.');
    const subjects=[...new Set(all.map(m=>m.subject))];
    const rows=subjects.map(subject=>{
      const scores=all.filter(m=>m.subject===subject).map(m=>m.final.score);
      return [subject,scores.length,mean(scores)+'%',Math.max(...scores)+'%',scores.filter(n=>n<rules.thresholds[5]).length];
    });
    const data=[['Subject','Graded','Mean','Highest','Below '+rules.thresholds[5]+'%'],...rows];
    let rankings='';
    if(rules.showRank===true&&rules.gradePolicy&&leaders()){
      const subjects=subjectsFor(byId('classes',s.classId));
      const roster=activeRoster(),eligible=[];
      for(const p of roster){
        const values=subjects.map(subject=>all.find(m=>m.studentId===p.id&&m.subject===subject)?.final.score);
        if(values.length&&values.every(Number.isFinite))eligible.push({p,average:mean(values)});
      }
      eligible.sort((a,b)=>b.average-a.average||a.p.name.localeCompare(b.p.name));
      let rank=0;
      const ordered=[['Rank','Student ID','Learner','Mean score'],...eligible.map(({p,average},i)=>{
        if(!i||eligible[i-1].average!==average)rank=i+1;
        return [rank,p.code,p.name,average+'%'];
      })];
      const explanatory='Current roster · '+eligible.length+' of '+roster.length+' pupils have all class subjects graded. Tied means share a rank.';
      rankings=section('Class ranking','<p class="pad small">'+esc(explanatory)+'</p>'+plainTable(ordered));
      data.push(['Class ranking'],[explanatory],...ordered);
    }
    outputData('Class performance · '+className(s.classId),data,periodLabel(per));
    const support=all.filter(m=>m.final.points>6).sort((a,b)=>a.final.score-b.final.score).map(m=>[byId('students',m.studentId)?.name||'—',m.subject,m.final.score+'%',m.final.grade]);
    const trends=academicPeriods().map(p=>{
      const set=ruleSet(p), scores=db.marks.filter(x=>sameTerm(x,p)&&x.classId===s.classId).map(x=>result(x,set)?.score).filter(n=>n!=null);
      return scores.length?[periodLabel(p),scores.length,mean(scores)+'%']:null;
    }).filter(Boolean);
    return section('Subject performance',plainTable(data.slice(0,rows.length+1)))+rankings+section('Class trend',plainTable([['Term','Graded results','Mean score'],...trends]))+
      section('Learners to support',support.length?plainTable([['Learner','Subject','Mark','Grade'],...support]):empty('No results below the credit threshold.'));
  }
  const planTypes=['Assignment','Scheme of work','Lesson plan'];
  const editBtns=(key,id)=>`<div class="bar st-buttons">${action(key,'Edit','Pencil','small',id)}${action('remove-'+key,'Delete','','small danger',id)}</div>`;
  const topicKind='Syllabus topic';
  const leaders=()=>['admin','director','head','deputy','studies'].includes(user?.role);
  const syllabus=(sub)=>db.lessons.filter(x=>sameTerm(x)&&x.classId===s.classId&&x.type===topicKind&&(!sub||x.subject===sub)).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  function syllabusPage(){
    const topics=syllabus(s.subject);
    const plans=db.lessons.filter(x=>x.classId===s.classId&&sameTerm(x)&&x.subject===s.subject&&x.type==='Lesson plan');
    const data=[['Topic','Due','Lesson plans','Completed','Coverage']];
    let done=0;
    const rows=topics.map(t=>{
      const list=plans.filter(x=>x.targetId===t.id);
      const count=list.filter(x=>x.status==='Complete').length;
      const covered=count>0;
      if(covered)done++;
      const status=covered?'Covered':t.date<today()?'Overdue':list.length?'Planned':'Unplanned';
      data.push([t.topic,t.date,list.length,count,status]);
      const buttons=(can('lessons')?action('teach','Link new lesson','Plus','small',t.id):'')+
         (can('lessons')&&leaders()?action('topic','Edit','Pencil','small',t.id)+(!list.length?action('remove-topic','Delete','','small danger',t.id):''):'');
      return row(['<div class="st-wide">'+esc(t.topic)+'</div>',esc(fmtDate(t.date)),String(list.length),String(count),badge(status,covered?'green':status==='Overdue'?'red':'amber'),'<div class="bar">'+buttons+'</div>']);
    });
    const name='Syllabus · '+className(s.classId)+' · '+s.subject;
    if(topics.length)outputData(name,data,periodLabel());
    return countTiles([['Targets',topics.length],['Covered',done,'green'],['Remaining',topics.length-done],['Coverage',pct(done,topics.length)]])+
      section(name,'<p class="pad small muted">Coverage counts each target once when a linked lesson plan is complete. Assignments and duplicate lessons do not increase the percentage.</p>'+
       (rows.length?table([...data[0],''],rows):empty('Academic leaders can add the approved syllabus for this class, subject and term.')),
       can('lessons')&&leaders()?action('topic','Add topics','Plus','primary'):'')
  }
  function topicEditor(id){
    if(!leaders()||!can('lessons'))return;
    const old=syllabus(s.subject).find(t=>t.id===id);
    if(id&&!old)return;
    submitForm('target',old?'Edit topic':'Add syllabus topics','<p>'+esc(contextCols().join(' · '))+'</p>'+
      '<input type="hidden" name="id" value="'+esc(id)+'">'+input('date','Target date','date',old?.date||today())+
      field(old?'Topic':'Topics, one per line (up to 60)','<textarea rows="6" name="topics" required maxlength="8500">'+esc(old?.topic||'')+'</textarea>'),'Save syllabus')
  }
  function saveTargets({id,date,topics}){
    const old=syllabus(s.subject).find(t=>t.id===id);
    if(!leaders()||!can('lessons')||!s.subjects.includes(s.subject)||(id&&!old))return;
    const names=topics.split(/\r?\n/).map(t=>t.trim()).filter(Boolean);
    if(namedInvalid())return toast('Use a separate line per topic, up to 140 characters each, without duplicates.');
    function namedInvalid(){
      const normalized=names.map(t=>t.toLowerCase());
      return !names.length||names.length>(old?1:60)||names.some(n=>n.length>140)||new Set(normalized).size!==names.length||syllabus(s.subject).some(x=>x.id!==id&&normalized.includes(x.topic.toLowerCase()));
    }
    return commit(names.map(topic=>({kind:'lessons',record:{...old,id:old?.id||uid(),...current(),classId:s.classId,subject:s.subject,type:topicKind,topic,date,status:'Planned',details:''}})),'Syllabus saved');
  }
  function targetSelect(sub,id){
    return options([['','No syllabus link'],...syllabus(sub).map(t=>[t.id,t.topic])],id)
  }
  function planPage(){
    const p=current();
    const list=db.lessons.filter(x=>x.type!==topicKind&&sameTerm(x,p)&&x.classId===s.classId&&(!s.kind||x.type===s.kind)).sort((a,b)=>a.date.localeCompare(b.date));
    const done=list.filter(x=>x.status==='Complete').length;
    const writable=can('lessons');
    if(list.length)outputData('Teaching & learning · '+className(s.classId),[['Date','Type','Subject','Topic','Details','Status'],...list.map(x=>[x.date,x.type,x.subject,x.topic,x.details,x.status])],periodLabel());
    const bySubject=s.subjects.map(sub=>{
      const items=list.filter(x=>x.subject===sub);
      const count=items.filter(x=>x.status==='Complete').length;
      return items.length?`<div class="st-progress"><div class="bar between"><strong>${esc(sub)}</strong><span>${count} / ${items.length}</span></div><progress max="${items.length}" value="${count}"></progress></div>`:'';
    }).join('');
    const rows=list.map(x=>row([
      esc(fmtDate(x.date)),`<strong>${esc(x.subject)}</strong><div class="muted small">${esc(x.type)}</div>`,
      `<div class="st-wide"><b>${esc(x.topic)}</b><div class="muted small">${esc(x.details)}</div></div>`,
      badge(x.status,x.status==='Complete'?'green':x.status==='In progress'?'blue':'gray'),
      writable&&allowedSubject(x.subject)?editBtns('plan',x.id):''
    ]));
    return (list.length?section('Learning records · '+pct(done,list.length)+' complete','<div class="st-coverage">'+bySubject+'</div>'):'')+
      section('Learning records',rows.length?table(['Target date','Subject','Topic and work','Progress',''],rows):empty('No learning records for this selection.'),writable?action('plan','Add record','Plus','primary'):'');
  }
  function editPlan(id,target=''){
    const x=byId('lessons',id);
    const goal=syllabus(s.subject).find(t=>t.id===target);
    if((target&&!goal)||x?.type===topicKind)return;
    submitForm('plan',x?'Edit learning record':'New learning record',
      `<input type="hidden" name="id" value="${esc(id)}"><p class="muted">${esc(className(s.classId))} · ${esc(periodLabel())}</p><div class="grid2">`+
      select('type','Record type',planTypes,goal?'Lesson plan':x?.type||s.kind)+select('subject','Subject',s.subjects,x?.subject||s.subject)+
      input('date','Target date','date',x?.date||today())+select('status','Progress',['Planned','In progress','Complete'],x?.status)+'</div>'+
      '<label class="syllabusLink" '+((goal?'Lesson plan':x?.type||s.kind)==='Lesson plan'?'':'hidden')+'>Syllabus target<select name="targetId">'+targetSelect(x?.subject||s.subject,goal?.id||x?.targetId)+'</select></label>'+
      input('topic','Topic','text',x?.topic||goal?.topic||'','required maxlength="140"')+
      field('Details or instructions',`<textarea rows="5" required name="details" maxlength="3000">${esc(x?.details||'')}</textarea>`)+
      '<p class="muted small">Assignments are visible to families in this class.</p>','Save record');
  }
  function savePlan(values){
    const {id,topic,details,...rest}=values;
    if(!planTypes.includes(rest.type))return;
    if(rest.type!=='Lesson plan')rest.targetId='';
    if(rest.targetId&&!syllabus(rest.subject).some(t=>t.id===rest.targetId))return toast('Choose a matching syllabus topic.');
    if (!topic.trim()||!details.trim())return toast('Enter a topic and instructions.');
    if(!s.subjects.includes(rest.subject)||!can('lessons'))return toast('You cannot edit this subject.');
    return save('lessons',{...byId('lessons',id),id:id||uid(),...rest,...current(),classId:s.classId,topic:topic.trim(),details:details.trim()},'Learning record saved');
  }
  const teachers=()=>db.teachers.filter(x=>x.role==='Teacher'&&x.status==='Active');
  function timetablePage(){
    const staff=teachers();
    if(!staff.some(x=>x.id===s.teacher))s.teacher=staff[0]?.id||'';
    const withStaff=sees('teachers'), byTeacher=withStaff&&s.timetable==='teacher';
    const p=current();
    const list=db.timetable.filter(x=>sameTerm(x,p)&&(byTeacher?x.teacherId===s.teacher:x.classId===s.classId))
      .sort((a,b)=>weekdays.indexOf(a.day)-weekdays.indexOf(b.day)||a.start.localeCompare(b.start));
    const title=byTeacher?teacherName(s.teacher):className(s.classId);
    const filters=toolbar((byTeacher?filter('teacher','Teacher',staff):classFilter()) + filter('day','Day',[['','All days'],...weekdays]));
    const entries=list.filter(x=>!s.day||x.day===s.day),write=can('timetable');
    if (entries.length)outputData('Timetable · '+title,[['Day','Exam date','Start','End','Subject','Class',...(withStaff?['Teacher']:[]),'Room'],...entries.map(x=>[x.day,x.date||'',x.start,x.end,x.subject,className(x.classId),...(withStaff?[teacherName(x.teacherId)]:[]),x.room])],periodLabel());
    const rows=entries.map(x=>row([
      '<b>'+esc(x.day)+'</b>'+(x.date?'<div class="muted small">'+esc(fmtDate(x.date))+'</div>':''),
      esc(x.start+' – '+x.end),`<div class="bar">${badge(x.subject,x.date?'amber':'blue')}${x.date?'Exam':''}</div>`,
      esc(className(x.classId)),...(withStaff?[esc(teacherName(x.teacherId))]:[]),esc(x.room),write?editBtns('slot',x.id):''
    ]));
    const buttons=(output?exports():'')+(write?action('slot','Add period','Plus','primary'):'');
    const message=!write?'No periods for this selection.':!availableClasses().length?'Add a class to create a schedule.':!staff.length?'Add an active teacher to create a schedule.':'No periods for this selection.';
    return head('Timetable',periodLabel(),buttons)+'<div class="stack">'+(withStaff?tabs('timetable',[['class','By class'],['teacher','By teacher']]):'')+filters+
      section(title,rows.length?table(['Day','Time','Subject','Class',...(withStaff?['Teacher']:[]),'Room',''],rows):empty(message))+'</div>';
  }
  function editSlot(id){
    const x=byId('timetable',id), cls=byId('classes',x?.classId||s.classId);
    if(!cls||!teachers().length)return toast('Add classes and teachers first.');
    submitForm('slot',x?'Edit period':'Add period',
      `<input type="hidden" name="id" value="${esc(id)}"><div class="grid2">`+
      select('classId','Class',availableClasses(),cls.id)+select('subject','Subject',subjectsFor(cls),x?.subject)+
      select('teacherId','Teacher',teachers(),x?.teacherId||(s.timetable==='teacher'?s.teacher:cls.teacherId))+
      input('room','Room','text',x?.room||cls.name,'required maxlength="80"')+
      select('type','Repeats',['Weekly lesson','One-time exam'],x?.date?'One-time exam':'Weekly lesson')+
      '<div><div data-st-week '+(x?.date?'hidden':'')+'>'+select('day','Day',weekdays,x?.day||s.day)+'</div>'+
      '<div data-st-date '+(x?.date?'':'hidden')+'>'+input('date','Exam date','date',x?.date||today(),x?.date?'required':'')+'</div></div>'+
      input('start','Start time','time',x?.start||'08:00')+input('end','End time','time',x?.end||'08:40')+'</div>'+
      '<p class="muted small">Class, teacher and room must all be available for the entire period.</p>','Save period');
  }
  function saveSlot(values){
    const {id,type,...rest}=values;
    const record={...byId('timetable',id),...rest,...current(),id:id||uid(),room:values.room.trim()};
    if(!record.room)return toast('Enter the room name.');
    const cls=byId('classes',record.classId),teacher=byId('teachers',record.teacherId);
    if(!cls||!teacher||sampleRow(cls)!==sampleRow(teacher))return toast('Select a class and teacher from the same calendar.');
    if(!subjectsFor(cls).includes(record.subject))return toast('Add subjects to this class before scheduling.');
    if(record.start>=record.end)return toast('Choose an end time after the start time.');
    if(type==='One-time exam')record.day=weekdays[(new Date(record.date+'T12:00:00Z').getUTCDay()+6)%7];
    else record.date='';
    const other=db.timetable.find(x=>sampleRow(x)===sampleRow(cls)&&overlaps(record,x));
    if(other){
      const who=record.classId===other.classId?className(record.classId):record.teacherId===other.teacherId?teacherName(record.teacherId):record.room;
      return toast(who+' is already booked for '+other.subject+' on '+other.day+' from '+other.start+' to '+other.end+'.');
    }
    s.teacher=record.teacherId;
    s.classId=record.classId;
    if(s.day)s.day=record.day;
    return save('timetable',record,'Period saved');
  }
  function mayLeave(){
    return !document.querySelector('[data-study-form][data-edited]')||confirm('Leave this sheet and discard unsaved changes?');
  }
  const formHandlers={midterm:saveMidterm,target:saveTargets,daily:saveRegister,marks:saveMarks,plan:savePlan,slot:saveSlot,rules:saveRules,import:importMarks};
  document.addEventListener('submit',async e=>{
    const f=e.target, method=f.dataset.studyForm;
    if(!Object.prototype.hasOwnProperty.call(formHandlers,method))return;
    e.preventDefault();
    if(f.dataset.saving)return;
    f.dataset.saving='1';
    try{await formHandlers[method](Object.fromEntries(new FormData(f)));}
    finally{delete f.dataset.saving;}
  });
  document.addEventListener('input',e=>{
    const el=e.target;
    if(el.matches('input.st-mark'))liveMark(el);
    const f=el.closest('[data-study-form="daily"],[data-study-form="marks"],[data-study-form="midterm"]');
    if(f)f.dataset.edited='1';
  });
  document.addEventListener('change',e=>{
    const el=e.target, key=el.dataset.studyFilter;
    if (key){
      if((key==='date'&&(!el.value||!el.validity.valid))||!mayLeave()){el.value=s[key]; return;}
      studyFilterChanged(key,el.value);
      return render();
    }
    if(el.matches('.st-status'))updateRegister(el.form);
    const plan=el.closest('[data-study-form="plan"]');
    if(plan){
      if(el.name==='subject')plan.elements.targetId.innerHTML=targetSelect(el.value);
      if(el.name==='type')plan.querySelector('.syllabusLink').hidden=el.value!=='Lesson plan';
    }
    const slot=el.closest('[data-study-form="slot"]');
    if(!slot)return;
    if(el.name==='classId'){
      const cls=byId('classes',el.value);
      slot.elements.subject.innerHTML=options(subjectsFor(cls));
      if(teachers().some(x=>x.id===cls?.teacherId))slot.elements.teacherId.value=cls.teacherId;
      slot.elements.room.value=cls?.name||'';
    }
    if(el.name==='type'){
      const exam=el.value==='One-time exam';
      slot.querySelector('[data-st-week]').hidden=exam;
      slot.querySelector('[data-st-date]').hidden=!exam;
      slot.elements.date.required=exam;
    }
  });
  document.addEventListener('click',async e=>{
    const el=e.target.closest('[data-study]');
    if(!el)return;
    const {study:key,item:id,tab}=el.dataset;
    if(key==='tab'&&s[tab]===id)return;
    if(key==='tab'&&mayLeave()){
      s[tab]=id;
      if(tab==='academic'&&!analysisViews.includes(id))s.allStreams='';
      render();
      if(tab==='academic')$('.academicTools .active')?.focus({preventScroll:true});
      return;
    }
    if(key==='study-class'&&s.academic==='classTeachers'&&leaders()&&availableClasses().some(c=>c.id===id)&&can('classes'))return editRecord('classes',id);
    if(key==='open-checkin'&&route==='attendance'&&s.attendance==='daily'){
      const {roll,classId,date}=s, account=user.id, version=scopeVersion;
      return DeviceUI.share(roll,classId,date,async()=>{
        await dispatch('sync');
        if(route!=='attendance'||user?.id!==account||version===scopeVersion)return;
        Object.assign(s,{roll,classId,date,attendance:'daily'});render();
      });
    }
    if(key==='mark'){
      const f=el.form;
      f.querySelectorAll('.st-status').forEach(n=>{if(!n.value)n.value='Present'});
      f.dataset.edited='1';
      el.hidden=true;
      return updateRegister(f);
    }
    if(key==='alert')return alertDraft(id);
    if(key==='post-absence')return postAbsence(id);
    if(key==='copy'){
      const p=$('#dialog .st-note');
      try{await navigator.clipboard.writeText(p.textContent);toast('Alert copied');}
      catch {const range=document.createRange(); range.selectNodeContents(p); const sel=window.getSelection(); sel.removeAllRanges(); sel.addRange(range);toast('Text selected. Use Copy on your device.');}
      return;
    }
    if(key==='plan')return editPlan(id);
    if(key==='topic')return topicEditor(id);
    if(key==='teach')return editPlan('',id);
    if(key==='remove-topic'&&(!leaders()||!can('lessons')||!syllabus(s.subject).some(t=>t.id===id)))return;
    if(key==='sheet')return uploadSheet();
    if(key==='template')return csv('Angeda-marks-'+className(s.classId)+'-'+s.subject+'.csv',[templateHeaders(),...activeRoster().map(p=>[p.code,p.name,...contextCols(),...caKeys().map(()=>''),'',''])]);
    if(key==='slot')return editSlot(id);
    if(key.startsWith('remove-')){
      const kind=key==='remove-slot'?'timetable':'lessons';
      if(confirm(kind==='timetable'?'Delete this period?':'Delete this learning record?'))return removeRecord(kind,id,'Record removed');
    }
    if(key==='rules'&&mayLeave())return editRules();
    if(key==='reload-card')return fetchTeacherCard();
    if(key==='card')return printReport(s.studentId,period());
    if(!output)return;
    if(['print','export','workbook'].includes(key)&&document.querySelector('[data-study-form][data-edited]')&&!confirm('This includes saved entries only. Continue?'))return;
    if(key==='workbook')return exportXlsx('Angeda-'+s.route+'-'+today(),output.rows);
    if(key==='export')return csv('Angeda-'+s.route+'-'+today()+'.csv',output.rows);
    if(key==='print')return printDoc(output.title,output.printBody||`<h3>${esc(output.subtitle)}</h3>`+plainTable(output.rows));
  });
  return {page,printReport,fetchTeacherCard,score:m=>result(m,ruleSet(m))?.score??null};
})();
function studyPage(page,params){return study.page(page,params);}
function studyReport(studentId){
 if(user?.role==='teacher'){
   const p=byId('students',studentId);
   if(!p||!user.classIds?.includes(p.classId)||!byId('classes',p.classId))return toast('Student not available in your assigned classes.');
   return go('academics',{studentId});
 }
 return study.printReport(studentId);
}
/* Angeda Stars • financial records
   All monetary values are whole UGX. Receipts, adjustments and payroll keep
   separate records. Balances are derived from posted entries at read time. */
const Finance = (() => {
  const methods = ['Cash','Bank','Mobile money'];
  const departments = ['Nursery','Primary','Boarding','Transport','Administration','Catering'];
  const categories = ['Tuition','Boarding','Transport','Scholastic materials','Uniform','Admission','Registration','Meals','Other'];
  const types = ['Bursary','Discount','Waiver','Write-off'];
  const money = n => Number(n || 0).toLocaleString('en-US');
  const sum = (arr,key='amount') => arr.reduce((n,r) => n + Number(r[key] || 0), 0);
  const byDate = (a,b) => String(b.date || '').localeCompare(String(a.date || ''));
  const clean = s => String(s || '').trim().toLowerCase();

  const positive = (n,zero=false) => {
    const v = Number(n);
    if (!Number.isSafeInteger(v) || v < (zero?0:1) || v>999999999999)
      throw Error('Enter a valid amount in whole shillings.');
    return v;
  };
  const s = { page:'finance', tab:'invoices', term:'', year:'', classId:'', method:'', status:'', month:'', q:'', studentId:'', pageNo:0 };
  const feeTabs = {invoices:'Invoices',payments:'Payments',instalments:'Instalments',arrears:'Arrears',bursaries:'Bursaries & adjustments',awards:'Sponsor report',fees:'Fee structure'};
  const accountTabs = {entries:'General ledger',cash:'Cashbook',trial:'Trial balance',reports:'Statements',budgets:'Budgets',accounts:'Accounts'};
  const schoolTerms = ['Term 1','Term 2','Term 3'];
  const get = (kind,id) => byId(kind,id) || {};
  const learner = id => get('students',id);
  const label = id => [learner(id).name,learner(id).code].filter(Boolean).join(' · ') || 'Archived learner';
  const classLabel = id => get('classes',id).name || 'Unassigned';
  const termOf = r => [r.term,r.year].join(' ');
  const current = () => ({year:String(config().year),term:config().term});
  const inPeriod = (r,t) => (!t.term || r.term===t.term) && (!t.year || r.year===t.year);
  const ok = r => r.status==='Approved';
  const clearFilters = () => Object.assign(s,current(),{q:'',classId:'',month:'',status:'',method:'',studentId:'',pageNo:0});
  const txt = value => esc(value ?? '');
  const dateText = d => d ? txt(fmtDate(d)) : '—';
  const schoolUser = () => !['parent','learner'].includes(user.role);
  const canPost = kind => schoolUser() && can(kind);
  const canReview = item => user.role==='director' && item.status==='Pending' && (user.id!==item.creator);
  const numId = (prefix,id) => prefix + '-' + id.replace(/-/g,'').slice(0,10).toUpperCase();
  const hasReversal = id => db.bursaries.some(b=>b.paymentId===id && b.type==='Reversal' && ok(b));
  const dash = v => v ? money(v) : '—';
  // A posted invoice has immutable dates. Relief and money received clear the earliest dues first.
  const planFields=()=>'<details><summary>Split into instalments</summary>'+note('Use the due date above for the first instalment. Payments and approved relief cover the oldest dues first.')+
    split(input('portions','Number of instalments',1,'number','min="1" max="12" step="1" required'),input('spacing','Days between payments',30,'number','min="1" max="365" step="1" required'))+'</details>';
  function plan(v,total) {
    const portions=positive(v.portions),spacing=positive(v.spacing);
    if(portions>Math.min(12,total)||spacing>365)throw Error('Choose 1–12 payments and 1–365 days. Each payment must be at least one shilling.');
    return portions===1?{}:{portions,spacing};
  }
  function schedule(r){
    const count=Number.isInteger(r.portions)&&r.portions>1&&r.portions<=12?r.portions:1;
    const amount=Math.floor(r.amount/count), extra=r.amount%count;
    let credit=r.adjusted+r.paid;
    const list=[];
    for(let j=0;j<count;j++){
      const charge=amount+(j<extra?1:0),applied=Math.min(charge,credit);
      const due=j===0?r.due:dateOffset(j*r.spacing,r.due);
      list.push({charge,due,applied,out:charge-applied});
      credit-=applied;
    }
    return list;
  }
  function balanceRows(scope=db) {
    const rows = new Map(scope.invoices.map(i=>[i.id,{...i,paid:0,adjusted:0}]));
    for (const p of scope.payments) {
      const r=rows.get(p.invoiceId);
      if (r) r.paid+=p.amount;
    }
    for (const b of scope.bursaries) {
      const r=rows.get(b.invoiceId);
      if (!r || !ok(b)) continue;
      if (b.type==='Reversal') r.paid-=b.amount;
      else r.adjusted+=b.amount;
    }
    const now=today();
    return [...rows.values()].map(r=>{
      const net=r.amount-r.adjusted, balance=net-r.paid;
      const portions=schedule(r);
      const late=sum(portions.filter(x=>x.due&&x.due<now),'out');
      return {...r,net,balance,late,nextDue:portions.find(x=>x.out>0)?.due||r.due,status:balance===0?'Settled':balance<0?'Credit':late?'Overdue':r.paid?'Part paid':'Unpaid'};
    });
  }
  function totals(rows) {
    const billed=sum(rows,'net'), collected=sum(rows,'paid');
    return {billed,collected,outstanding:billed-collected,adjusted:sum(rows,'adjusted'),gross:sum(rows),arrears:sum(rows,'late')};
  }
  function stats(term=current()) { return totals(balanceRows().filter(i=>inPeriod(i,term))); }
  const btn = (act,title,ic='',id='',cls='btn') => '<button type="button" class="'+cls+'" data-fin="'+act+'" data-fi-id="'+txt(id)+'">'+(ic?icon(ic,16):'')+txt(title)+'</button>';
  const link = (act,title,id) => btn(act,title,'',id,'fin-link');
  const cta = (act,title,ic,id) => btn(act,title,ic,id,'btn primary');
  const small = txtVal => '<small>'+txt(txtVal)+'</small>';
  const note = v => '<p class="fin-muted">'+txt(v)+'</p>';
  const nameCell = r => link('statement',learner(r.studentId).name || 'Archived learner',r.studentId)+small([learner(r.studentId).code,classLabel(r.classId || learner(r.studentId).classId)].filter(Boolean).join(' · '));
  const color = v => ['Settled','Paid','Approved','Received'].includes(v)?'green':['Overdue','Reversed','Rejected'].includes(v)?'red':v==='Part paid'?'blue':'amber';
  const status = v => badge(v,color(v));
  const metric = (ic,title,value,meta='UGX') => '<div class="panel fin-kpi"><div>'+icon(ic,18)+txt(title)+'</div><strong>'+money(value)+'</strong><span>'+txt(meta)+'</span></div>';
  const kpis = (...values) => '<div class="fin-kpis">'+values.map(x=>metric(...x)).join('')+'</div>';
  const options = (values,selected) => values.map(x=>{const [k,v]=Array.isArray(x)?x:[x,x];return '<option value="'+txt(k)+'"'+(k===selected?' selected':'')+'>'+txt(v)+'</option>'}).join('');
  const dropdown = (key,title,opts) => '<select aria-label="'+txt(title)+'" data-fi-filter="'+key+'">'+options([['',title],...opts],s[key])+'</select>';
  const switcher = obj => '<div class="fin-nav" aria-label="Finance views">'+Object.entries(obj).map(([k,v])=>'<button type="button" data-fin="tab" data-fi-id="'+k+'" aria-pressed="'+(s.tab===k)+'">'+txt(v)+'</button>').join('')+'</div>';
  const input = (key,title,value='',type='text',atts='required') => '<label>'+txt(title)+'<input name="'+key+'" type="'+type+'" value="'+txt(value)+'" '+atts+'></label>';
  const chooser = (key,title,opts,val='',req=true) => '<label>'+txt(title)+'<select name="'+key+'"'+(req?' required':'')+'>'+options(opts,val)+'</select></label>';
  const cost = (key='amount',title='Amount (UGX)',val='',min=1) => input(key,title,val,'number','required min="'+min+'" max="999999999999" step="1" inputmode="numeric"');
  const split = (...items) => '<div class="grid2">'+items.join('')+'</div>';
  const formDate = (title='Date') => input('date',title,today(),'date','required max="'+txt(today())+'"');
  const promptTitle = (title,explanation) => '<div><h1>'+txt(title)+'</h1><p>'+txt(explanation)+'</p></div>';
  const summary = (title,amount) => '<div class="fin-total"><span>'+txt(title)+'</span><span>UGX '+money(amount)+'</span></div>';
  const details = items => '<div class="fin-detail">'+items.map(([a,b])=>'<div><strong>'+txt(a)+'</strong>'+txt(b || '—')+'</div>').join('')+'</div>';
  const htmlTable = (heads,rows,records=false) => '<div class="fin-table'+(records?' fin-records':'')+'"><table><thead><tr>'+heads.map(h=>'<th scope="col"'+(h[0]==='#'?' class="fin-num"':'')+'>'+txt(h.replace(/^#/,''))+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((c,i)=>'<td data-fi-label="'+txt(heads[i].replace(/^#/,''))+'"'+(heads[i][0]==='#'?' class="fin-num"':'')+'><div>'+c+'</div></td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  function titleRow(title,actions='') {return '<div class="fin-row fin-pad"><h3>'+txt(title)+'</h3><div class="fin-btns">'+actions+'</div></div>'}
  const searches = (values,q) => !q || clean(values.join(' ')).includes(clean(q));
  const pageSize=12;
  let report=null, paper=null;
  function table(title,heads,items,custom='',filter=true,empty='No records match this view.',exportHeads=heads) {
    const list=filter ? items.filter(r=>searches(r.values,s.q)) : items;
    const pages=Math.max(1,Math.ceil(list.length/pageSize));
    s.pageNo=Math.min(Math.max(0,s.pageNo),pages-1);
    const start=s.pageNo*pageSize;
    const shown=list.slice(start,start+pageSize);
    const count=list.length;
    report={title,heads:exportHeads.map(h=>h.replace(/^#/,'')),rows:list.map(r=>r.values)};
    const paging=pages>1 ? '<div class="fin-btns">'+(start?btn('prev','Previous','','','btn small'):'')+note('Page '+(s.pageNo+1)+' of '+pages)+(start+pageSize<count?btn('next','Next','','','btn small'):'')+'</div>' : '';
    const withActions=items.some(r=>r.actions);
    const hasTools=count>0?btn('csv','CSV','Download','','btn small')+btn('excel','Excel','Download','','btn small')+btn('print','Print','Printer','','btn small'):'';
    const search=filter?'<input type="search" id="fiSearch" data-fi-filter="q" placeholder="Search records…" aria-label="Search records" value="'+txt(s.q)+'">':'';
    return '<section class="panel fin-card">'+titleRow(title,hasTools)+(search||custom?'<div class="fin-filters">'+search+custom+'</div>':'')+
       (count?htmlTable(withActions?[...heads,'Actions']:heads,shown.map(r=>withActions?[...r.cells,r.actions || '']:r.cells),true):'<div class="fin-empty">'+txt(empty)+'</div>')+
       (count?'<div class="fin-row fin-pad">'+note((start+1)+'–'+(start+shown.length)+' of '+count+' records')+paging+'</div>':'')+'</section>';
  }
  function exportReport(print) {
    if(!report) return;
    const {title,heads,rows}=report;
    const period=[s.term,s.year,s.month,s.classId?classLabel(s.classId):'',s.method,s.status].filter(Boolean).join(' · ');
    if (print) {
      printDoc(title,'<div class="fin">'+note([period,'Amounts in UGX',s.q?'Search “'+s.q+'”':''].filter(Boolean).join(' · '))+htmlTable(heads,rows.map(r=>r.map(v=>typeof v==='number'?money(v):txt(v))))+'</div>');
    } else csv('Angeda-'+s.tab+'-'+today()+'.csv',[heads,...rows]);
  }
  function filters(monthly=false) {
    const years=Array.from(new Set([current().year,...db.invoices.map(i=>i.year),...db.entries.map(i=>i.year),...db.budgets.map(i=>i.year),...db.payroll.map(i=>i.year),...db.fees.map(i=>i.year)])).filter(Boolean).sort().reverse();
    return dropdown('term','All terms',schoolTerms)+dropdown('year','All years',years)+(monthly?'<input aria-label="Calendar month" type="month" data-fi-filter="month" value="'+txt(s.month)+'">':'');
  }
  const classFilter = () => dropdown('classId','All classes',db.classes.filter(c=>!c._sample||user?.isSample).map(c=>[c.id,c.name]));
  function studentFilters() {
    if(s.studentId) return btn('all','All learners','X','','btn small');
    return schoolUser()?classFilter():'';
  }
  const matchStudent = r => (!s.classId || r.classId===s.classId) && (!s.studentId || r.studentId===s.studentId);
  const periodLabel = () => (s.term || 'All terms')+' · '+(s.year || 'All years');
  function financeView() {
    const canBill=canPost('invoices'), canPay=canPost('payments');
    const allRows=balanceRows(), rows=allRows.filter(r=>inPeriod(r,s)&&matchStudent(r)).reverse().sort(byDate);
    const ids=new Set(rows.map(r=>r.id));
    const t=totals(rows);
    const tabs=schoolUser()?feeTabs:{invoices:'Invoices',payments:'Payments',arrears:'Arrears'};
    if(!tabs[s.tab]) s.tab='invoices';
    const extra=s.tab==='fees'?btn('rate','New fee item','Plus'):s.tab==='bursaries'?btn('adjust','Request adjustment','Plus'):btn('invoice','New invoice','Plus',s.studentId);
    const heading=promptTitle('Fees & payments',periodLabel()+(s.studentId?' · '+label(s.studentId):' · Ugandan shillings'));
    const actions=(canBill?extra:'')+(canPay?cta('pay','Record payment','Wallet',s.studentId):'');
    let html='<div class="pagehead">'+heading+'<div class="fin-btns">'+actions+'</div></div>';
    if(s.tab!=='fees') html+=kpis(['FileText','Net billed',t.billed,'UGX · '+rows.length+' invoices'],['Wallet','Collected',t.collected],['Clock','Outstanding',t.outstanding],['CalendarClock','Overdue',t.arrears]);
    html+=switcher(tabs);
    const fields=filters()+studentFilters();
    if(s.tab==='instalments'){
      const list=rows.filter(r=>r.portions>1).flatMap(r=>schedule(r).map((x,j)=>{
        const state=x.out===0?'Settled':x.due<today()?'Overdue':'Scheduled';
        return {values:[label(r.studentId),r.number,j+1,x.due,x.charge,x.applied,x.out,state],
          cells:[nameCell(r),link('bill',r.number,r.id),txt(j+1),dateText(x.due),money(x.charge),money(x.applied),money(x.out),status(state)]};
      }));
      return html+table('Instalment schedule',['Learner','Invoice','No.','Due','#Charge','#Covered','#Balance','Status'],list,fields,true,'No split invoices. Use Split into instalments when creating an invoice.');
    }
    if(s.tab==='invoices'||s.tab==='arrears') {
      const arrears=s.tab==='arrears';
      const set=rows.filter(r=>arrears?r.status==='Overdue':!s.status||s.status===r.status);
      const list=set.map(r=>({
        values:[label(r.studentId),r.number,r.item,termOf(r),r.nextDue,r.net,r.paid,arrears?r.late:r.balance,r.status],
        cells:[nameCell(r),link('bill',r.number,r.id)+small(r.item),dateText(r.nextDue)+small(termOf(r)),money(r.net),money(r.paid),'<strong>'+money(arrears?r.late:r.balance)+'</strong>',status(r.status)],
        actions:canPay&&r.balance>0?link('payInvoice','Pay',r.id):link('bill','View',r.id)
      }));
      return html+table(arrears?'Overdue invoices':'Learner invoices',['Learner','Invoice','Due date','#Net billed','#Paid',arrears?'#Overdue':'#Balance','Status'],list,fields+(arrears?'':dropdown('status','All statuses',['Settled','Overdue','Part paid','Unpaid','Credit'])),true,arrears?'No overdue invoices in this view.':'No invoices in this view.',['Learner','Invoice','Item','Term','Due date','#Net billed','#Paid',arrears?'#Overdue':'#Balance','Status']);
    }
    if(s.tab==='payments') {
      const items=db.payments.filter(p=>ids.has(p.invoiceId)&&(!s.method||p.method===s.method)).reverse().sort(byDate);
      const reversed=new Set(db.bursaries.filter(a=>a.type==='Reversal'&&ok(a)).map(a=>a.paymentId));
      const list=items.map(p=>{
        const state=reversed.has(p.id)?'Reversed':'Received';
        return {values:[p.date,label(p.studentId),p.number,p.method,p.reference,p.amount,state],cells:[dateText(p.date),nameCell(p),link('receipt',p.number,p.id),txt(p.method),txt(p.reference || '—'),money(p.amount),status(state)],actions:link('receipt','View receipt',p.id)};
      });
      return html+table('Payments & receipts',['Date','Learner','Receipt','Method','Reference','#Amount','Status'],list,fields+dropdown('method','All methods',methods));
    }
    if(s.tab==='awards'){
      const selected=db.bursaries.filter(a=>a.type==='Bursary'&&ids.has(a.invoiceId)&&(!s.status||a.status===s.status));
      const booked=awardTotals();
      const list=selected.sort(byDate).map(a=>{
        const source=get('invoices',a.invoiceId),applied=ok(a)?a.amount:0;
        const ref=a.awardRef||'Legacy',who=a.sponsor||a.reason||'Unspecified';
        const limit=a.limit||'',remaining=limit===''?'':limit-(booked.get(a.awardRef)||0);
        const state=a.status==='Approved'?'Beneficiary':a.status;
        return {values:[who,ref,label(a.studentId),source.item,source.number,a.amount,applied,limit,remaining,state],
           cells:[txt(who),link('review',ref,a.id),nameCell(a),txt(source.item),link('bill',source.number,source.id),money(a.amount),money(applied),limit?money(limit):'—',limit?money(remaining):'—',status(state)]};
      });
      return html+note('Search by sponsor or application reference. Applied is per invoice. The award limit and remaining funds repeat across linked invoices and include all terms. Legacy requests may not have a limit.')+
        table('Sponsor & beneficiary report',['Sponsor','Award','Learner','Item','Invoice','#Requested','#Applied','#Limit','#Remaining','Status'],list,fields+dropdown('status','All statuses',['Pending','Approved','Rejected']));
    }
    if(s.tab==='bursaries') {
      const list=db.bursaries.filter(a=>ids.has(a.invoiceId)&&(!s.status||s.status===a.status)).sort(byDate).map(a=>({
        values:[a.date,label(a.studentId),get('invoices',a.invoiceId).number,a.type,a.reason,a.amount,a.status],
        cells:[dateText(a.date),nameCell(a),link('bill',get('invoices',a.invoiceId).number,a.invoiceId),txt(a.type),txt(a.reason),money(a.amount),status(a.status)],
        actions:link('review',canReview(a)?'Review':'Details',a.id)
      }));
      return html+table('Bursaries & adjustments',['Date','Learner','Invoice','Type','Sponsor or reason','#Amount','Status'],list,fields+dropdown('status','All statuses',['Pending','Approved','Rejected']));
    }
    const list=db.fees.filter(f=>inPeriod(f,s)&&(!s.classId||f.classId===s.classId)).map(f=>({
      values:[f.item,classLabel(f.classId),f.category,termOf(f),f.amount],
      cells:[txt(f.item),txt(classLabel(f.classId)),txt(f.category),txt(termOf(f)),money(f.amount)],
      actions:canBill?link('batch','Bill class',f.id)+' '+link('rate','Edit',f.id):''
    }));
    return html+table('Fee structure',['Fee item','Class','Learners','Term','#Rate (UGX)'],list,filters()+classFilter());
  }
  // Printable financial records. A reprint never issues another payment.
  function documentView(title,html,actions='',wide=false,printTitle=title) {
    paper={owner:user,title:printTitle,html:'<div class="fin fin-paper">'+html+'</div>'};
    modal(title,paper.html+'<div class="actions">'+actions+cta('docPrint','Print','Printer')+'</div>',wide);
  }
  function statement(id) {
    if(!learner(id).id) return toast('Choose a learner to view a fee statement.');
    const rows=balanceRows().filter(r=>r.studentId===id).sort(byDate);
    const t=totals(rows);
    const detailsHtml=details([['Learner',label(id)],['Class',classLabel(learner(id).classId)],['Statement date',fmtDate(today())],['Period','All terms']]);
    const bills=rows.map(r=>[link('bill',r.number,r.id),txt(termOf(r)),txt(r.item),money(r.amount),money(r.adjusted),money(r.paid),money(r.balance)]);
    const receipts=db.payments.filter(p=>p.studentId===id).sort(byDate).map(p=>[dateText(p.date),link('receipt',p.number,p.id),txt(p.method),txt(p.reference),hasReversal(p.id)?'Reversed':money(p.amount)]);
    const html=detailsHtml+(bills.length?htmlTable(['Invoice','Term','Item','#Billed','#Relief','#Paid','#Due'],bills)+summary('Total due',t.outstanding):note('This learner has no invoices.'))+(receipts.length?'<h3>Receipts</h3>'+htmlTable(['Date','Receipt','Method','Reference','#UGX'],receipts):'');
    documentView('Fee statement',html,(canPost('invoices')?btn('invoice','New invoice','Plus',id):'')+(canPost('payments')&&t.outstanding>0?btn('pay','Record payment','Wallet',id):''),true);
  }
  function bill(id) {
    const r=balanceRows().find(i=>i.id===id);
    if(!r) return toast('Invoice unavailable.');
    const related=db.payments.filter(p=>p.invoiceId===id).sort(byDate);
    const records=related.map(p=>[dateText(p.date),link('receipt',p.number,p.id),txt(p.method),hasReversal(p.id)?'Reversed':money(p.amount)]);
    const html=details([['Learner',label(r.studentId)],['Class',classLabel(r.classId)],['Invoice',r.number],['Term',termOf(r)],['Issue date',fmtDate(r.date)],[r.portions>1?'First due date':'Due date',fmtDate(r.due)]])+
      htmlTable(['Item','#Gross','#Relief','#Paid'],[[txt(r.item),money(r.amount),money(r.adjusted),money(r.paid)]])+summary('Balance due',r.balance)+
      (r.portions>1?'<h3>Instalments</h3>'+htmlTable(['Due date','#Charge','#Covered','#Balance'],schedule(r).map(x=>[dateText(x.due),money(x.charge),money(x.applied),money(x.out)]))+note('Amounts covered include approved relief and payments.'):'')+
      (records.length?htmlTable(['Date','Receipt','Method','#UGX'],records):'');
    documentView('Fee invoice',html,btn('statement','Statement','',r.studentId)+(r.balance>0&&canPost('bursaries')?btn('adjust','Adjust','',id):'')+(r.balance>0&&canPost('payments')?btn('payInvoice','Record payment','Wallet',id):''));
  }
  function receipt(id,first=false) {
    const p=get('payments',id), i=get('invoices',p.invoiceId);
    if(!p.id) return toast('Receipt unavailable.');
    const reversed=hasReversal(id), requested=db.bursaries.some(a=>a.paymentId===id&&a.status==='Pending');
    const title=reversed?'Reversed receipt':first?'Payment receipt':'Payment receipt · Copy';
    let html=details([['Receipt number',p.number],['Payment date',fmtDate(p.date)],['Learner',label(p.studentId)],['Class',classLabel(i.classId)],['Fee item',i.item],['Invoice',i.number],['Payment method',p.method],['Transaction reference',p.reference],['Term',termOf(p)],['Status',reversed?'Reversed':requested?'Reversal requested':'Received']])+summary(reversed?'Reversed amount':'Amount received',p.amount);
    html+=note(reversed?'This payment has been reversed. It no longer counts towards the learner’s fees.':'Quote the receipt number when making an enquiry.');
    documentView(title,html,btn('statement','Statement','',p.studentId)+(!reversed&&!requested&&canPost('bursaries')?btn('reverse','Request reversal','',p.id):''));
  }
  let submitter=null;
  function ask(title,fields,submitLabel,apply,wide=false) {
    const owner=user;
    submitter=async data=>{
      if(owner!==user||!owner||mode!=='cloud')throw Error('Reopen this action from your current account.');
      return apply(data);
    };
    modal(title,'<form id="finForm" class="stack fin">'+fields+'<p class="fin-error" role="alert" hidden></p><div class="actions">'+btn('cancel','Cancel')+'<button class="btn primary" type="submit">'+txt(submitLabel)+'</button></div></form>',wide);
  }
  function rate(id) {
    if(!canPost('fees')) return;
    const f=id?get('fees',id):{...current(),category:'All'};
    if(!db.classes.some(c=>!c._sample)) return toast('Add a class before setting a fee.');
    ask(id?'Edit fee item':'New fee item',note('A rate applies to one class and term. Changing it keeps issued invoices intact.')+
      split(chooser('classId','Class',db.classes.filter(c=>!c._sample||user?.isSample).map(c=>[c.id,c.name]),f.classId),chooser('category','Learners',['All','Day','Boarding'],f.category))+
      split(chooser('term','Term',schoolTerms,f.term),input('year','Year',f.year,'number','required min="2000" max="2200"'))+
      input('item','Fee item',f.item || 'Tuition','text','required maxlength="70" list="fi-items"')+'<datalist id="fi-items">'+options(categories)+'</datalist>'+cost('amount','Rate per learner (UGX)',f.amount),
      'Save rate',async v=>{
        if(!v.item) throw Error('Enter a fee item.');
        if(db.fees.some(g=>g.id!==id&&inPeriod(g,v)&&g.classId===v.classId&&clean(v.item)===clean(g.item)&&(v.category===g.category||v.category==='All'||g.category==='All'))) throw Error('This fee is already configured for the selected learners.');
        await save('fees',{...f,...v,amount:positive(v.amount)},'Fee rate saved.');
      });
  }
  const studentsSorted = () => db.students.filter(x=>(!x._sample||user?.isSample)&&x.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
  const invoiceRecord = (r,item,amount,date,due,period) => {
    const id=uid();
    return {id,studentId:r.id,classId:r.classId,year:period.year,term:period.term,date,due,item,amount,number:numId('INV',id)};
  };
  const alreadyBilled = (r,item,t) => db.invoices.some(i=>i.studentId===r.id && inPeriod(i,t) && clean(i.item)===clean(item));
  const candidates = f => studentsSorted().filter(x=>x.classId===f.classId&&(f.category==='All'||x.category===f.category)&&!alreadyBilled(x,f.item,f));
  function batch(id) {
    if(!canPost('invoices')) return;
    const f=get('fees',id), eligible=candidates(f);
    if(!eligible.length) return toast('No unbilled learners match this rate.');
    const count=eligible.length, preview=eligible.map(r=>r.id).join(',');
    ask('Bill a class','<div class="fin-paper">'+details([['Class',classLabel(f.classId)],['Fee item',f.item],['Term',termOf(f)],['Category',f.category],['Learners',count],['Per learner','UGX '+money(f.amount)]])+summary('Total to bill',count*f.amount)+note('Active learners who already have this fee item for the selected term are excluded.')+'</div>'+
      input('due','First payment due',today(),'date','required min="'+txt(today())+'"')+planFields(),
      'Issue '+count+' invoices',async v=>{
        const selected=candidates(f);
        if(selected.map(r=>r.id).join(',')!==preview) throw Error('The roster changed. Reopen this form.');
        await commit(selected.map(r=>({kind:'invoices',record:{...invoiceRecord(r,f.item,f.amount,today(),v.due,f),...plan(v,f.amount)}})),count+' invoices issued.');
      });
  }
  function quickLookup(kind,rows,toPair) {
    const field=$('#finForm [name="'+kind+'"]'), query=$('#finForm [name="lookup"]');
    query.addEventListener('input',()=>{
      const filtered=rows.map(toPair).filter(([,v])=>searches([v],query.value));
      field.innerHTML=options([['',filtered.length?'Select a match':'No matches'],...filtered],filtered.length===1?filtered[0][0]:'');
      field.dispatchEvent(new Event('change'));
    });
  }
  const searchField = () => input('lookup','Find learner','','search','placeholder="Name or admission number" autocomplete="off"');
  function invoice(id='') {
    if(!canPost('invoices')) return toast('Issuing invoices requires finance access.');
    const list=studentsSorted(), term=current(), toPair=r=>[r.id,label(r.id)+' · '+classLabel(r.classId)];
    if(!list.length) return toast('Register an active learner first.');
    ask('New invoice',note('Billing period · '+termOf(term))+searchField()+chooser('studentId','Learner',[['','Select a learner'],...list.map(toPair)],id)+
      chooser('rate','Fee structure',[['','Custom charge']],'',false)+input('item','Fee item','Tuition','text','required maxlength="70" list="fi-items"')+'<datalist id="fi-items">'+options(categories)+'</datalist>'+cost()+split(formDate('Issue date'),input('due','First payment due',today(),'date'))+planFields(),
      'Issue invoice',async v=>{
        const r=learner(v.studentId);
        if(r.status!=='Active'||!v.item) throw Error('Select an active learner and enter a fee item.');
        if(v.date>v.due) throw Error('The due date must fall on or after the issue date.');
        if(alreadyBilled(r,v.item,term)) throw Error('This learner already has an invoice for this item and term. Choose another fee item or request an adjustment.');
        const rec={...invoiceRecord(r,v.item,positive(v.amount),v.date,v.due,term),...plan(v,positive(v.amount))};
        if(await save('invoices',rec,'Invoice issued.')) bill(rec.id);
      });
    const f=$('#finForm').elements;
    function setRate() {
      const item=get('fees',f.rate.value);
      f.namedItem('item').value=item.item || 'Tuition'; f.amount.value=item.amount || '';
    }
    function eligibleRates() {
      const r=learner(f.studentId.value);
      const rates=db.fees.filter(x=>inPeriod(x,term)&&x.classId===r.classId&&(x.category==='All'||r.category===x.category)&&!alreadyBilled(r,x.item,term));
      f.rate.innerHTML=options([['','Custom charge'],...rates.map(x=>[x.id,x.item+' · UGX '+money(x.amount)])],rates[0]?.id);
      setRate();
    }
    f.studentId.addEventListener('change',eligibleRates);f.rate.addEventListener('change',setRate);eligibleRates();
    quickLookup('studentId',list,toPair);
  }
  function awardTotals(){
    const map=new Map();
    for(const a of db.bursaries)if(ok(a)&&a.type==='Bursary'&&a.awardRef)map.set(a.awardRef,(map.get(a.awardRef)||0)+a.amount);
    return map;
  }
  function awardFields(){
    return '<div class="stack" id="awardFields">'+note('Apply to the selected invoice. Reuse one award reference for all covered fee items of the same pupil. The director reviews each request.')+
      split(input('sponsor','Sponsor or funding source','','text','maxlength="90"'),input('awardRef','Application / award reference','','text','maxlength="48"'))+
      cost('limit','Total award limit (UGX)')+input('support','Supporting evidence or file reference','','text','maxlength="240"')+
      note('Reference the approved school file. Do not enter sensitive medical or family details.')+'</div>';
  }
  function collectForm(studentId='',id='',adjust=false) {
    if(!canPost(adjust?'bursaries':'payments')) return toast('This action requires finance access.');
    const list=balanceRows().filter(i=>i.balance>0&&(!studentId||i.studentId===studentId)&&(!id||i.id===id)).sort((a,b)=>String(a.due).localeCompare(String(b.due)));
    if(!list.length) return modal('No outstanding invoices','<div class="stack fin">'+note('Issue a fee invoice before recording a payment or requesting an adjustment.')+'<div class="actions">'+btn('cancel','Close')+(canPost('invoices')?cta('invoice','New invoice','Plus',studentId):'')+'</div></div>');
    const pair=i=>[i.id,label(i.studentId)+' · '+i.item+' · '+termOf(i)+' · '+i.number];
    const selected=id || (list.length===1?list[0].id:'');
    ask(adjust?'Request adjustment':'Record payment',(studentId||id?'':searchField())+
      chooser('invoiceId','Unpaid invoice',[['','Select an invoice'],...list.map(pair)],selected)+
      '<div class="fin-paper" id="fiDue"></div>'+cost()+
      (adjust?chooser('type','Adjustment type',types)+input('reason','Reason for application','','text','required maxlength="160"')+awardFields()+note('A different director must approve the adjustment. If there is one director, ask an administrator or bursar to submit the request.'):
       split(formDate('Payment date'),chooser('method','Method',methods))+input('reference','Transaction reference','','text','maxlength="100" placeholder="Required for bank or mobile money"')+note('Record funds already received. This form does not initiate a transfer.')),
      adjust?'Submit for review':'Save payment',async v=>{
        const i=balanceRows().find(r=>r.id===v.invoiceId), amount=positive(v.amount);
        if(!i||amount>i.balance) throw Error('The amount exceeds the current invoice balance.');
        if(adjust) {
          if(!v.reason) throw Error('Enter the sponsor or a reason.');
          if(v.type!=='Bursary')return requestAdjustment(i,v.type,v.reason,amount);
          const awardRef=v.awardRef.toUpperCase(),limit=positive(v.limit);
          if(!v.sponsor||!v.support||!/^[-A-Z0-9_./]{1,48}$/.test(awardRef))throw Error('Enter the sponsor, evidence and an award reference using letters, digits, dots, underscores, hyphens or slashes.');
          const existing=db.bursaries.filter(a=>a.awardRef===awardRef&&a.status!=='Rejected');
          if(existing.some(a=>a.studentId!==i.studentId||a.sponsor!==v.sponsor||a.limit!==limit))throw Error('That reference already belongs to a different learner, sponsor or award limit.');
          if(amount+(awardTotals().get(awardRef)||0)>limit)throw Error('The requested amount exceeds available award funds.');
          return requestAdjustment(i,v.type,v.reason,amount,'',{awardRef,sponsor:v.sponsor,limit,support:v.support});
        }
        if(v.date<i.date) throw Error('The payment date cannot be earlier than the invoice.');
        if(v.method!=='Cash'&&!v.reference) throw Error('Enter the bank or mobile money reference.');
        if(v.method!=='Cash'&&db.payments.some(p=>p.method!=='Cash'&&clean(p.reference)===clean(v.reference))) throw Error('This transaction reference has already been recorded.');
        const id=uid();
        const p={id,number:numId('RCT',id),invoiceId:i.id,studentId:i.studentId,year:i.year,term:i.term,amount,date:v.date,method:v.method,reference:v.reference};
        if(await save('payments',p,'Payment recorded.')) receipt(id,true);
      });
    const f=$('#finForm').elements;
    function showDue() {
      const row=list.find(i=>i.id===f.invoiceId.value);
      $('#fiDue').innerHTML=row?summary('Balance due',row.balance)+note('Invoice dated '+fmtDate(row.date)+' · '+row.number):note('Choose the invoice to see its balance.');
      f.amount.max=row?row.balance:999999999999;f.amount.value='';
      if(f.date) f.date.min=row?.date || '';
    }
    f.invoiceId.addEventListener('change',showDue);showDue();
    if(adjust){
      const group=$('#awardFields'),type=f.namedItem('type');
      const update=()=>{group.hidden=type.value!=='Bursary';group.style.display=group.hidden?'none':'';group.querySelectorAll('input').forEach(el=>{el.disabled=group.hidden;el.required=!group.hidden})};
      type.addEventListener('change',update);update();
    }
    if(f.method) f.method.addEventListener('change',()=>{f.reference.required=f.method.value!=='Cash'});
    if(!studentId&&!id) quickLookup('invoiceId',list,pair);
  }
  async function requestAdjustment(i,type,reason,amount,paymentId='',award={}) {
    await save('bursaries',{id:uid(),studentId:i.studentId,invoiceId:i.id,year:i.year,term:i.term,date:today(),paymentId,type,...award,reason,amount,status:'Pending',creator:user.id},'Request submitted for review.');
  }
  function reverse(id) {
    if(!canPost('bursaries')) return;
    const p=get('payments',id), i=get('invoices',p.invoiceId);
    ask('Request payment reversal',note(label(p.studentId)+' · '+p.number+' · UGX '+money(p.amount))+input('reason','Reason for reversal','','text','required maxlength="160"')+note('A different director must approve the reversal. If there is one director, ask an administrator or bursar to submit it. Approval restores the balance and preserves the receipt.'),
      'Submit for review',async v=>{
        if(!v.reason) throw Error('Enter the reason for this reversal.');
        if(db.bursaries.some(r=>r.paymentId===id&&r.status!=='Rejected')) throw Error('There is already a request for this payment.');
        await requestAdjustment(i,'Reversal',v.reason,p.amount,id);
      });
  }
  function review(id) {
    const a=get('bursaries',id), i=get('invoices',a.invoiceId);
    const html=details([['Learner',label(a.studentId)],['Invoice',i.number],['Type',a.type],['Status',a.status],['Requested',fmtDate(a.date)],['Reason',a.reason],...(a.awardRef?[['Award reference',a.awardRef],['Sponsor',a.sponsor],['Fee item',i.item],['Evidence',a.support],['Limit',money(a.limit)],['Unspent after approvals',money(a.limit-(awardTotals().get(a.awardRef)||0))]]:[]),...(a.paymentId?[['Receipt',get('payments',a.paymentId).number]]:[])])+summary('Amount',a.amount);
    documentView('Adjustment request',html+(a.status==='Pending'&&!canReview(a)?note('A different authorised reviewer must approve this request.'):''),
      canReview(a)?btn('reject','Reject','',id,'btn danger')+btn('approve','Approve','Check',id):'');
  }
  // Every ledger row carries one debit and one credit of equal value.
  const baseAccounts=[
    ['1000','Cash','Asset',true],['1010','Bank','Asset',true],['1020','Mobile money','Asset',true],
    ['1100','Learner receivables','Asset'],['1200','Equipment','Asset'],['2000','Supplier payables','Liability'],
    ['2100','Salaries payable','Liability'],['2110','PAYE payable','Liability'],['2120','Pension payable','Liability'],
    ['2130','Other deductions','Liability'],['3000','Opening equity','Equity'],['4000','School fees','Income'],
    ['4100','Other income','Income'],['5000','Operations','Expense'],['5100','Payroll','Expense'],
    ['5200','Fee relief','Expense'],['5300','Supplies','Expense'],['5400','Utilities','Expense']
  ];
  const chart = () => [...baseAccounts.map(([code,name,type,cash=false])=>({code,name,type,cash})),...db.accounts];
  const cashCode = m => ({'Cash':'1000','Bank':'1010','Mobile money':'1020'}[m] || '1010');
  const isCash = c => chart().some(a=>a.code===c&&a.cash);
  const describe = c => {const a=chart().find(a=>a.code===c);return a?c+' · '+a.name:c};
  const classify = c => chart().find(a=>a.code===c)?.type;
  function ledger(scope=db) {
    const list=[...scope.entries];
    function post(r,date,debit,credit,amount,description,reference,department='Administration') {
      if(amount>0) list.push({date,debit,credit,amount,description,reference,year:r.year,term:r.term,department});
    }
    const invoiceIndex=new Map(scope.invoices.map(i=>[i.id,i]));
    const paymentIndex=new Map(scope.payments.map(p=>[p.id,p]));
    for(const i of scope.invoices) post(i,i.date,'1100','4000',i.amount,i.item,i.number);
    for(const p of scope.payments) post(p,p.date,cashCode(p.method),'1100',p.amount,'Fee payment',p.number);
    for(const a of scope.bursaries.filter(ok)) {
      const p=paymentIndex.get(a.paymentId), reversal=a.type==='Reversal';
      post(a,a.approvedDate,reversal?'1100':'5200',reversal?cashCode(p?.method):'1100',a.amount,a.type,reversal?p?.number:invoiceIndex.get(a.invoiceId)?.number);
    }
    for(const r of scope.payroll.filter(a=>ok(a)||a.status==='Paid')) {
      const reference=numId('PAY',r.id), desc='Payroll · '+r.month;
      for(const [key,code] of [['amount','2100'],['paye','2110'],['pension','2120'],['other','2130']]) post(r,r.approvedDate,'5100',code,r[key],desc,reference,r.department);
      if(r.status==='Paid') post(r,r.paidDate,'2100',cashCode(r.method),r.amount,'Salary payment',reference,r.department);
    }
    return list.sort(byDate);
  }
  const cashMove = e => Number(isCash(e.debit))-Number(isCash(e.credit));
  function trialBalance(rows) {
    return chart().map(a=>{
      const debit=sum(rows.filter(r=>r.debit===a.code)),credit=sum(rows.filter(r=>r.credit===a.code));
      return {...a,debit,credit,net:['Asset','Expense'].includes(a.type)?debit-credit:credit-debit};
    });
  }
  const line = (name,n) => ({values:[name,n],cells:[txt(name),money(n)]});
  function accountView() {
    if(!accountTabs[s.tab])s.tab='entries';
    const allEntries=ledger();
    const rows=allEntries.filter(r=>inPeriod(r,s)&&(!s.month||r.date.slice(0,7)===s.month));
    const tb=trialBalance(rows);
    const total=t=>sum(tb.filter(a=>a.type===t),'net');
    const income=total('Income'), expense=total('Expense'), cash=sum(tb.filter(a=>a.cash),'net');
    const entryAction=canPost('entries')?cta('entry','New entry','Plus'):'';
    const extraTools=btn('yearly','Financial year','CalendarDays');
    const buttons=s.tab==='budgets'&&canPost('budgets')?btn('budget','Set budget','Plus'):s.tab==='accounts'&&canPost('accounts')?btn('account','Add account','Plus'):s.tab==='cash'?btn('reconcile','Reconcile','Landmark'):'';
    let html='<div class="pagehead">'+promptTitle('Accounting',periodLabel()+' · Ugandan shillings')+'<div class="fin-btns">'+extraTools+buttons+entryAction+'</div></div>';
    const f=filters(true);
    html+=kpis(['Wallet','Income',income],['Receipt','Expenditure',expense],['ChartColumn','Surplus',income-expense],['Landmark','Net cash flow',cash])+switcher(accountTabs);
    if(s.tab==='entries') {
      const items=rows.map(r=>({
        values:[r.date,r.description,r.reference,describe(r.debit),describe(r.credit),r.department,r.amount],
        cells:[dateText(r.date),txt(r.description),txt(r.reference),txt(describe(r.debit)),txt(describe(r.credit)),txt(r.department),money(r.amount)]
      }));
      return html+table('General ledger',['Date','Description','Reference','Debit','Credit','Department','#UGX'],items,f);
    }
    if(s.tab==='cash') {
      const items=rows.filter(r=>isCash(r.debit)||isCash(r.credit)).map(r=>{
        const d=isCash(r.debit)?r.amount:0,c=isCash(r.credit)?r.amount:0;
        return {values:[r.date,r.description,r.reference,d?describe(r.debit):'',c?describe(r.credit):'',d,c],cells:[dateText(r.date),txt(r.description),txt(r.reference),d?txt(describe(r.debit)):'—',c?txt(describe(r.credit)):'—',dash(d),dash(c)]};
      });
      return html+table('Cashbook',['Date','Description','Reference','To','From','#In','#Out'],items,f);
    }
    if(s.tab==='trial') {
      const items=tb.filter(r=>r.debit||r.credit).map(r=>{
        const d=Math.max(0,r.debit-r.credit),c=Math.max(0,r.credit-r.debit);
        return {values:[r.code,r.name,r.type,d,c],cells:[txt(r.code),txt(r.name),txt(r.type),dash(d),dash(c)]};
      });
      const d=items.reduce((n,x)=>n+x.values[3],0), c=items.reduce((n,x)=>n+x.values[4],0);
      items.push({values:['','Total','',d,c],cells:['','<strong>Total</strong>','',money(d),money(c)]});
      return html+table('Trial balance · period movements',['Code','Account','Type','#Debit','#Credit'],items,f,false);
    }
    if(s.tab==='reports') {
      const toDate=s.month?allEntries.filter(r=>r.date.slice(0,7)<=s.month):allEntries;
      const balances=trialBalance(toDate), cumulative=t=>sum(balances.filter(a=>a.type===t),'net');
      const statements=[line('Income',income),line('Expenditure',expense),line('Surplus / deficit',income-expense),line('Cash inflow',sum(rows.filter(r=>cashMove(r)>0))),line('Cash outflow',sum(rows.filter(r=>cashMove(r)<0))),line('Net cash flow',cash)];
      const asOf=s.month?'through '+s.month:'all recorded dates';
      statements.push({values:['Balance sheet · '+asOf,''],cells:['<strong>Balance sheet · '+txt(asOf)+'</strong>','']});
      for(const item of balances.filter(a=>a.net&&['Asset','Liability','Equity'].includes(a.type))) statements.push(line(item.name,item.net));
      const surplus=cumulative('Income')-cumulative('Expense');
      statements.push(line('Accumulated surplus',surplus),line('Total assets',cumulative('Asset')),line('Liabilities and equity',cumulative('Liability')+cumulative('Equity')+surplus));
      return html+table('Income, expenditure & cash flow',['Measure','#UGX'],statements,f,false)+note('Income and cash flow use the selected period. The balance sheet includes all postings through the selected month, across terms and years.');
    }
    if(s.tab==='budgets') {
      const grouped=new Map();
      const bucket=r=>{
        const key=[r.department,r.term,r.year].join('|');
        if(!grouped.has(key)) grouped.set(key,{department:r.department,term:r.term,year:r.year,budget:0,spent:0});
        return grouped.get(key);
      };
      for(const r of db.budgets.filter(b=>inPeriod(b,s))) Object.assign(bucket(r),{budget:r.amount,id:r.id});
      for(const e of rows) {
        let v=Number(classify(e.debit)==='Expense')-Number(classify(e.credit)==='Expense');
        if(v) bucket(e).spent+=v*e.amount;
      }
      const items=[...grouped.values()].map(r=>({
        values:[r.department,termOf(r),r.budget,r.spent,r.budget-r.spent],
        cells:[txt(r.department),txt(termOf(r)),money(r.budget),money(r.spent),money(r.budget-r.spent)],
        actions:r.id&&canPost('budgets')?link('budget','Edit',r.id):''
      }));
      return html+table('Budget performance',['Department','Term','#Budget','#Actual','#Remaining'],items,filters());
    }
    const items=tb.map(a=>({values:[a.code,a.name,a.type,a.net],cells:[txt(a.code),txt(a.name),txt(a.type),money(a.net)]}));
    return html+table('Chart of accounts',['Code','Account','Type','#Net movement'],items,f);
  }
  function account() {
    if(!canPost('accounts')) return;
    ask('Add account',input('code','Account code','','text','required pattern="[0-9]{4,8}" placeholder="4 to 8 digits"')+input('name','Account name','','text','required maxlength="75"')+
      chooser('type','Type',['Asset','Bank account','Liability','Equity','Income','Expense']),'Add account',async v=>{
        if(!v.name||chart().some(a=>a.code===v.code||clean(a.name)===clean(v.name))) throw Error('Enter a unique name and account code.');
        await save('accounts',{...v,type:v.type==='Bank account'?'Asset':v.type,cash:v.type==='Bank account'},'Account added.');
      });
  }
  function budget(id) {
    if(!canPost('budgets')) return;
    const b=id?get('budgets',id):current();
    ask('Department budget',note(termOf(b))+(id?note(b.department):chooser('department','Department',departments))+cost('amount','Term budget (UGX)',b.amount),'Save budget',async v=>{
      const existing=db.budgets.find(a=>a.department===v.department&&inPeriod(a,b));
      if(!id&&existing) throw Error('This budget already exists. Open it to change the amount.');
      await save('budgets',{...b,...v,amount:positive(v.amount)},'Budget saved.');
    });
  }
  function entry() {
    if(!canPost('entries')) return;
    const accounts=chart().filter(a=>!['1100','2100','4000'].includes(a.code)).map(a=>[a.code,describe(a.code)]);
    ask('Post journal entry',note(termOf(current())+' · Fees and payroll post automatically. To correct a journal, enter an opposite posting with a new reference.')+
      split(formDate(),chooser('department','Department',departments))+
      split(chooser('debit','Debit account',accounts,'5000'),chooser('credit','Credit account',accounts,'1010'))+
      cost()+input('reference','Unique reference','','text','required maxlength="80"')+input('description','Description','','text','required maxlength="100"')+
      note('For a cash expense, debit the expense account and credit Cash. To enter opening funds, debit the bank or cash account and credit Opening equity.'),
      'Post entry',async v=>{
        if(!v.reference||!v.description||v.debit===v.credit) throw Error('Enter a reference and description, and choose different accounts.');
        if(ledger().some(e=>clean(e.reference)===clean(v.reference)))throw Error('That reference is already in use.');
        await save('entries',{...current(),...v,amount:positive(v.amount)},'Entry posted.');
      },true);
  }
  function reportPaper(title,about,headers,rows,end=''){
    const display=rows.map(r=>r.map(x=>typeof x==='number'?money(x):txt(x)));
    documentView(title,about+htmlTable(headers,display)+end,btn('paperCsv','Export CSV','Download')+btn('paperExcel','Excel','Download'),true);
    paper.data=[headers.map(x=>x.replace(/^#/,'')),...rows];
    paper.owner=user;
  }
  function yearly(){
    const year=today().slice(0,4);
    ask('Financial year',note('Choose the first month of a 12-month period. Earlier postings form the opening balances. The report includes all school terms.')+
      input('start','First month',year+'-01','month','required min="1901-01" max="2199-12"'),'Generate statement',v=>{
        if(!/^(19|20|21)\d{2}-(0[1-9]|1[0-2])$/.test(v.start))throw Error('Enter a valid starting month.');
        const start=v.start+'-01',next=(Number(start.slice(0,4))+1)+start.slice(4),end=dateOffset(-1,next);
        const all=ledger(),currentYear=all.filter(r=>r.date>=start&&r.date<next);
        const prev=trialBalance(all.filter(r=>r.date<start)),during=trialBalance(currentYear),last=trialBalance(all.filter(r=>r.date<next));
        const netRoll=(r)=>r.debit-r.credit;
        const rows=during.map((r,j)=>[r.code,r.name,netRoll(prev[j]),r.debit,r.credit,netRoll(last[j])]);
        const netType=t=>sum(during.filter(a=>a.type===t),'net');
        const debit=sum(during,'debit'),credit=sum(during,'credit');
        const ok=rows.every(r=>r[2]+r[3]-r[4]===r[5])&&debit===credit&&sum(prev,'debit')===sum(prev,'credit');
        rows.push(['','Total',sum(prev,'debit')-sum(prev,'credit'),debit,credit,sum(last,'debit')-sum(last,'credit')]);
        reportPaper('Financial year · '+v.start,details([['Start',fmtDate(start)],['End',fmtDate(end)],['Journal lines',String(currentYear.length)],['Reconciliation',ok?'Balanced':'Review required']])+
          note('Signed account values are debits less credits in UGX. Verify the opening figures against the school’s approved accounts.'),
          ['Code','Account','#Opening','#Debits','#Credits','#Closing'],rows,
          summary('Annual income',netType('Income'))+summary('Annual expenditure',netType('Expense'))+summary('Annual surplus or deficit',netType('Income')-netType('Expense')));
      });
  }
  function statementLines(text,date){
    const rows=text?text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[];
    if(rows.length>3000)throw Error('Compare a maximum of 3,000 rows at a time.');
    return rows.map((line,i)=>{
      const fields=line.split(/[,\t]/).map(x=>x.trim()),[day,ref,signed]=fields;
      if(fields.length!==3||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(+asDate(day))||dateOffset(0,day)!==day||day>date||
         !ref||ref.length>160||!/^[-+]?[1-9]\d{0,11}$/.test(signed))
        throw Error('Check statement row '+(i+1)+'. Use YYYY-MM-DD, reference, signed whole UGX without thousands separators.');
      return {day,ref,value:Number(signed)};
    });
  }
  function reconcile() {
    const bank=chart().filter(a=>a.cash).map(a=>[a.code,describe(a.code)]);
    ask('Reconcile a closing balance',note('Compare all postings up to the statement date. For individual matching, paste statement rows below, one line per transaction without a heading.')+
      chooser('code','Account',bank,'1010')+formDate('Statement date')+cost('amount','Statement balance (UGX)','',-999999999999)+
      '<label>Statement transactions (optional)<textarea name="statement" rows="5" maxlength="500000" placeholder="YYYY-MM-DD,reference,signed UGX"></textarea></label>'+
      note('Use commas or tabs. Receipts are positive and withdrawals negative. A match needs the same date, amount and receipt or transaction reference. Statement rows stay in this comparison only.'),
      'Compare balances',v=>{
        const items=ledger().filter(e=>e.date<=v.date&&(e.debit===v.code||e.credit===v.code));
        const recorded=sum(items.filter(e=>e.debit===v.code))-sum(items.filter(e=>e.credit===v.code));
        const diff=Number(v.amount)-recorded;
        const lines=statementLines(v.statement,v.date), first=lines.map(r=>r.day).sort()[0]||'';
        const refMap=new Map(db.payments.map(p=>[p.number,p.reference]));
        const ledgerRows=items.filter(r=>!first||r.date>=first).map(e=>({
          day:e.date,ref:e.reference,other:refMap.get(e.reference),value:e.debit===v.code?e.amount:-e.amount,matched:false}));
        const buckets=new Map();
        const key=(d,r,n)=>JSON.stringify([d,clean(r),n]);
        for(const row of ledgerRows)for(const ref of new Set([row.ref,row.other].filter(Boolean))){
          const k=key(row.day,ref,row.value);
          if(!buckets.has(k))buckets.set(k,[]);
          buckets.get(k).push(row);
        }
        const rows=lines.map(x=>{
          const block=buckets.get(key(x.day,x.ref,x.value)), match=block?.find(y=>!y.matched);
          if(match)match.matched=true;
          return [x.day,x.ref,match?.ref||'',x.value,match?'Matched':'Statement only'];
        });
        for(const r of ledgerRows)if(!r.matched)rows.push([r.day,'',r.ref,r.value,first?'Cashbook only':'Recorded']);
        const pending=rows.filter(r=>r[4]!=='Matched').length;
        const message=first?'Compared from '+fmtDate(first)+' through '+fmtDate(v.date)+'. '+pending+' unmatched entries. Check dates and references before making adjustments.':'No statement rows were pasted. Only closing balances were compared.';
        reportPaper('Bank reconciliation',details([['Account',describe(v.code)],['Date',fmtDate(v.date)],['Statement','UGX '+money(v.amount)],['Records','UGX '+money(recorded)]])+summary('Difference',diff)+note(message),
          ['Date','Statement ref.','Cashbook ref.','#Signed UGX','Result'],rows);
      },true);
  }
  const prepares=()=>canPost('payroll')&&['admin','bursar'].includes(user.role);
  const dutyText='Three separate officers are required. An administrator or bursar prepares the payslip, the director approves it and a different bursar records the transfer.';
  function salarySchedule(){
    if(!sees('payroll'))return;
    ask('Salary payment schedule',input('month','Pay month',s.month||today().slice(0,7),'month')+
      chooser('scope','Include',[['Approved','Approved and unpaid'],['Paid','Paid'],['All','Approved and paid']])+note('This list covers the whole pay month. Pending and rejected slips are excluded.'),
      'View schedule',v=>{
        const rows=db.payroll.filter(r=>r.month===v.month&&['Approved','Paid'].includes(r.status)&&(v.scope==='All'||v.scope===r.status)).sort((a,b)=>a.department.localeCompare(b.department));
        if(!rows.length)throw Error('No matching payslips for the selected month.');
        const data=rows.map(r=>{
          const person=get('teachers',r.teacherId);
          return [numId('PAY',r.id),person.code,person.name,r.department,r.amount,r.status,r.method||'',r.paidDate||''];
        });
        reportPaper('Salary schedule · '+v.month,note('Financial record for authorised staff. This document does not transfer funds.'),
          ['Reference','Staff ID','Name','Department','#Net pay','Status','Method','Paid on'],data,
          summary('Approved and unpaid',sum(rows.filter(ok)))+summary('Already paid',sum(rows.filter(r=>r.status==='Paid'))));
      });
  }
  const bp=(value,rate)=>Math.floor(value/10000)*rate+Math.floor(((value%10000)*rate+5000)/10000);
  function calculateDeductions(raw){
    const asRate=s=>{
      if(!/^\d{1,3}(\.\d{1,2})?$/.test(s)||Number(s)>100)throw Error('Use a percentage from 0 to 100 with up to two decimal places.');
      return Math.round(Number(s)*100);
    };
    const gross=positive(raw.basic)+positive(raw.allowance,true);
    const taxable=positive(raw.taxable,true),floor=positive(raw.floor,true),fixed=positive(raw.fixed,true);
    const rate=asRate(raw.taxRate), pensionable=positive(raw.pensionable,true), pensionRate=asRate(raw.pensionRate);
    if(taxable<floor||taxable>gross||pensionable>gross)throw Error('Check the band threshold, taxable pay and pensionable pay against the gross salary.');
    const paye=fixed+bp(taxable-floor,rate),pension=bp(pensionable,pensionRate);
    if(paye>taxable)throw Error('The calculated PAYE exceeds the taxable pay.');
    return {paye,pension,calculation:{taxable,floor,fixed,rate,pensionable,pensionRate,source:raw.source.trim()}};
  }
  function formulaInputs(){
    const rate=(name,label)=>input(name,label,'','number','required min="0" max="100" step="0.01"');
    return chooser('calcMethod','How to determine deductions',[['manual','Enter verified amounts'],['band','Calculate from approved band']])+
      '<div class="stack" id="payRules">'+note('Use the approved band for this employee and month. PAYE equals fixed tax plus the percentage on pay above the threshold. Pension uses the pensionable amount. Each rounds to the nearest whole shilling.')+
      input('source','Approved schedule reference and effective date','','text','maxlength="100" required')+
      split(cost('taxable','Taxable pay','',0),cost('floor','Band threshold','',0))+
      split(cost('fixed','Fixed tax at threshold','',0),rate('taxRate','Marginal tax rate (%)'))+
      split(cost('pensionable','Pensionable pay','',0),rate('pensionRate','Employee pension rate (%)'))+'</div>';
  }
  function payrollView() {
    const rows=db.payroll.filter(r=>inPeriod(r,s)&&(!s.month||r.month===s.month)&&(!s.status||s.status===r.status)).sort((a,b)=>b.month.localeCompare(a.month));
    const running=rows.filter(r=>r.status!=='Rejected');
    const html='<div class="pagehead">'+promptTitle('Payroll',periodLabel()+' · Ugandan shillings')+'<div class="fin-btns">'+btn('salarySchedule','Payment schedule','CalendarDays')+(prepares()?cta('prepare','Prepare payslip','Plus'):'')+'</div></div>'+note(dutyText)+
      kpis(['Briefcase','Gross pay',sum(running,'basic')+sum(running,'allowance')],['Clock','Pending review',sum(running.filter(r=>r.status==='Pending'))],['Check','Approved net pay',sum(running.filter(r=>ok(r)))],['Wallet','Paid',sum(running.filter(r=>r.status==='Paid'))]);
    const items=rows.map(r=>{
      const employee=get('teachers',r.teacherId);
      const gross=r.basic+r.allowance, net=r.amount;
      return {values:[r.month,employee.name,r.department,gross,gross-net,net,r.status],cells:[txt(r.month),link('slip',employee.name||'Staff record',r.id)+small(employee.code),txt(r.department),money(gross),money(gross-net),money(net),status(r.status)],actions:link('slip',canReview(r)?'Review':canPaySalary(r)?'Pay':'Payslip',r.id)};
    });
    return html+table('Payroll records',['Month','Staff member','Department','#Gross','#Deductions','#Net pay','Status'],items,filters(true)+dropdown('status','All statuses',['Pending','Approved','Paid','Rejected']));
  }
  const canPaySalary = r => canPost('payroll') && user.role==='bursar' && ok(r) && r.creator && r.approver && r.approver!==user.id && r.creator!==user.id;
  function prepare() {
    if(!prepares()) return;
    const staff=db.teachers.filter(r=>!r._sample&&r.status==='Active').sort((a,b)=>a.name.localeCompare(b.name));
    if(!staff.length) return toast('Add an active staff member first.');
    ask('Prepare payslip',note('Use payroll amounts and deductions verified by the school. All amounts are in UGX.')+
      chooser('teacherId','Staff member',[['','Choose staff member'],...staff.map(r=>[r.id,r.name+' · '+r.code])])+
      split(input('month','Pay month',today().slice(0,7),'month'),chooser('department','Department',departments))+
      split(cost('basic','Basic salary'),cost('allowance','Allowances',0,0))+
      formulaInputs()+split(cost('paye','PAYE',0,0),cost('pension','Employee pension / NSSF',0,0))+
      cost('other','Other deductions',0,0)+'<div class="fin-paper" id="fiNet"></div>',
      'Submit for review',async v=>{
        if(!/^\d{4}-\d{2}$/.test(v.month)) throw Error('Enter a valid pay month.');
        if(db.payroll.some(r=>r.teacherId===v.teacherId&&r.month===v.month&&r.status!=='Rejected')) throw Error('A payslip already exists for this employee and month.');
        const raw=v;
        v={teacherId:raw.teacherId,month:raw.month,department:raw.department};
        for(const k of ['basic','allowance','other']) v[k]=positive(raw[k],k!=='basic');
        if(raw.calcMethod==='band'){
          if(!raw.source)throw Error('Enter the approved schedule reference and date.');
          Object.assign(v,calculateDeductions(raw));
        }else{
          v.paye=positive(raw.paye,true);v.pension=positive(raw.pension,true);
        }
        const amount=v.basic+v.allowance-v.paye-v.pension-v.other;
        if(amount<=0) throw Error('Deductions must be less than gross pay.');
        await save('payroll',{...current(),...v,amount:positive(amount),creator:user.id,status:'Pending',date:today()},'Payslip submitted for review.');
      });
    const f=$('#finForm');
    function preview() {
      const use=f.elements.namedItem('calcMethod').value==='band',group=$('#payRules');
      group.style.display=use?'':'none';
      group.querySelectorAll('input').forEach(el=>{el.disabled=!use});
      const tax=f.elements.namedItem('paye'),pension=f.elements.namedItem('pension');
      tax.readOnly=pension.readOnly=use;
      const data=Object.fromEntries(new FormData(f));
      if(use){
        try{
          const calc=calculateDeductions(data);
          tax.value=data.paye=calc.paye;pension.value=data.pension=calc.pension;
        }catch(e){tax.value=pension.value='';$('#fiNet').innerHTML=note(e.message);return}
      }
      const v=k=>Number(data[k]||0);
      $('#fiNet').innerHTML=summary('Net pay',v('basic')+v('allowance')-v('paye')-v('pension')-v('other'));
    }
    f.addEventListener('input',preview);f.addEventListener('change',preview);preview();
  }
  function payslip(id) {
    const r=get('payroll',id), staff=get('teachers',r.teacherId);
    if(!r.id) return toast('Payslip unavailable.');
    const parts=[['Basic salary',r.basic],['Allowances',r.allowance],['Gross pay',r.basic+r.allowance],['PAYE',r.paye],['Employee pension / NSSF',r.pension],['Other deductions',r.other]];
    const calc=r.calculation;
    const breakdown=calc?details([['Schedule',calc.source],['Taxable pay',money(calc.taxable)],['Threshold',money(calc.floor)],['Fixed tax',money(calc.fixed)],['Marginal rate',calc.rate/100+'%'],['Pensionable pay',money(calc.pensionable)],['Pension rate',calc.pensionRate/100+'%']]):note('Deductions entered manually.');
    const html=details([['Staff member',staff.name],['Staff number',staff.code],['Pay month',r.month],['Department',r.department],['Reference',numId('PAY',r.id)],['Status',r.status],...(r.status==='Paid'?[['Paid on',fmtDate(r.paidDate)],['Method',r.method]]:[])])+htmlTable(['Component','#UGX'],parts.map(([k,v])=>[txt(k),money(v)]))+summary('Net pay',r.amount)+breakdown+
      (r.status==='Pending'&&!canReview(r)?note('A separate authorised reviewer must approve this payslip.'):ok(r)&&!canPaySalary(r)?note('Another authorised user must record the payment.'):'');
    const actions=canReview(r)?btn('rejectSalary','Reject','',id,'btn danger')+btn('approveSalary','Approve','Check',id):canPaySalary(r)?btn('paySalary','Record salary payment','Wallet',id):'';
    documentView('Payslip',html,actions);
  }
  function paySalary(id) {
    const r=get('payroll',id);
    if(!canPaySalary(r)) return toast('A different authorised user must record payment.');
    ask('Record salary payment',note(get('teachers',r.teacherId).name+' · '+r.month+' · UGX '+money(r.amount))+
      formDate('Payment date')+chooser('method','Payment method',methods)+note('Confirm only after funds have been transferred.'),'Mark paid',async v=>{
        if(v.date<r.approvedDate) throw Error('The payment date precedes approval.');
        await save('payroll',{...r,status:'Paid',method:v.method,paidDate:v.date},'Salary payment recorded.');
      });
  }
  async function decide(kind,id,approve) {
    const r=get(kind,id);
    if(!canReview(r)||!canPost(kind)) return toast('A different authorised reviewer must decide this request.');
    if(kind==='bursaries'&&approve) {
      const invoice=balanceRows().find(i=>i.id===r.invoiceId);
      if(!invoice || (r.type==='Reversal'?hasReversal(r.paymentId):r.amount>invoice.balance)) return toast('The balance changed. Reject this request and submit an updated amount.');
    }
    const updated=approve?{...r,status:'Approved',approvedDate:today(),approver:user.id}:{...r,status:'Rejected'};
    await save(kind,updated,approve?'Request approved.':'Request rejected.');
  }
  function page(route,params={}) {
    const signature=[mode,user?.id,user?.role,config().year,config().term].join('/');
    if(s.page!==route||s.session!==signature||params?.studentId) {
      s.page=route;s.session=signature;s.tab=route==='finance'?'invoices':route==='accounts'?'entries':'payroll';
      clearFilters();s.studentId=params?.studentId||'';
    }
    const html=route==='finance'?financeView():route==='accounts'?accountView():payrollView();
    return '<div class="fin">'+html+'</div>';
  }
  const actions={
    tab:id=>{s.tab=id;s.pageNo=0;s.status='';s.method='';s.q='';if(['fees','budgets','accounts'].includes(id))s.month='';if(id==='fees')s.studentId='';render()},
    all:()=>{s.studentId='';s.pageNo=0;render()},
    prev:()=>{s.pageNo--;render()},next:()=>{s.pageNo++;render()},
    cancel:()=>closeModal(),csv:()=>exportReport(false),excel:()=>{if(report)exportXlsx(report.title,[report.heads,...report.rows])},print:()=>exportReport(true),docPrint:()=>{if(paper&&paper.owner===user) printDoc(paper.title,paper.html)},
    bill,statement,receipt:id=>receipt(id),review,reverse,invoice,rate,batch,
    pay:id=>collectForm(id),payInvoice:id=>collectForm('',id),adjust:id=>collectForm('',id,true),
    account,entry,budget,reconcile,yearly,prepare,slip:payslip,paySalary,salarySchedule,
    paperExcel:()=>{if(paper?.owner===user&&paper.data)exportXlsx(paper.title,paper.data)},paperCsv:()=>{if(paper?.owner===user&&paper.data)csv('Angeda-'+paper.title+'.csv',paper.data)},
    approve:id=>decide('bursaries',id,true),reject:id=>decide('bursaries',id,false),
    approveSalary:id=>decide('payroll',id,true),rejectSalary:id=>decide('payroll',id,false)
  };
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-fin]'); if(!b) return;
    e.preventDefault();if(b.disabled) return;
    b.disabled=true;
    try {await actions[b.dataset.fin]?.(b.dataset.fiId)} catch(err) {toast(err.message)} finally {b.disabled=false}
  });
  document.addEventListener('change',e=>{
    const key=e.target.dataset.fiFilter;
    if(!key||key==='q') return;
    s[key]=e.target.value;s.pageNo=0;render();
  });
  document.addEventListener('input',e=>{
    if(e.target.id!=='fiSearch') return;
    const pos=e.target.selectionStart;
    s.q=e.target.value;s.pageNo=0;render();
    const input=$('#fiSearch');
    if(input){input.focus({preventScroll:true});input.setSelectionRange(pos,pos)}
  });
  document.addEventListener('submit',async e=>{
    const form=e.target;
    if(form.id!=='finForm') return;
    e.preventDefault();
    const b=form.querySelector('[type="submit"]'), message=form.querySelector('.fin-error');
    if(b.disabled) return;
    b.disabled=true;message.hidden=true;
    try {
      const values=Object.fromEntries([...new FormData(form)].map(([key,v])=>[key,String(v).trim()]));
      await submitter(values);
    } catch(err) {message.textContent=err.message;message.hidden=false}
    finally {b.disabled=false}
  });
  return {stats,page,invoice,payment:(id='')=>collectForm(id),statement,receipt,ledger,balanceRows,chart,classify};
})();
function financePage(page,params){return Finance.page(page,params)}
// Shared report centre. Build the on-screen page, complete CSV and print view
// from the same filtered rows. Role restrictions apply before data is queried.
// The directory projection omits admission dates, appointment dates and staff contacts for these other roles.
function fullDirectory(){return ['admin','director','head','deputy'].includes(user?.role)}
const reports = (() => {
  const definitions = [
    ['Students','enrolment','Enrolment by class','students','classId category'],
    ['Students','register','Student register','students','classId category status'],
    ['Students','registrations','Admissions by date','students','classId category dates'],
    ['Students','departures','Withdrawals & graduates','students','classId category'],
    ['Students','trend','Enrolment by admission month','students','classId category dates'],
    ['Students','applications','Applications','admissions','classId dates'],
    ['Academics','attendance','Class attendance','attendance','period classId dates'],
    ['Academics','absences','Absences & late arrivals','attendance','period classId dates'],
    ['Academics','performance','Performance by subject','marks','period classId subject'],
    ['Academics','marks','Individual marks','marks','period classId subject'],
    ['Academics','teaching','Teaching coverage','lessons','period classId subject dates'],
    ['Staff','staff','Staff register','teachers','role'],
    ['Staff','staffattendance','Staff attendance','staffattendance','period dates'],
    ['Staff','stafflogs','Staff activity','stafflogs','dates'],
    ['Staff','payroll','Monthly payroll','payroll','period month department'],
    ['Finance','fees','Fee collection by class','invoices','period classId'],
    ['Finance','balances','Outstanding fees','invoices','period classId'],
    ['Finance','methods','Payments by method','payments','period classId dates'],
    ['Finance','assistance','Bursaries & adjustments','bursaries','period classId dates'],
    ['Campus','occupancy','Dormitory occupancy','dorms',''],
    ['Campus','boarding','Boarding register','boarding','classId'],
    ['Campus','rollcall','Boarding attendance','rollcall','period classId dates'],
    ['Campus','assets','Asset register','assets',''],
    ['Campus','stock','Stock & reorder levels','stock',''],
    ['Campus','transport','Transport register','transport','classId'],
    ['Campus','medical','Clinic visits by month','medical','dates']
  ];
  const unique = list=>[...new Set(list.filter(Boolean))];
  const sum = (rows,field)=>rows.reduce((n,x)=>n+Number(x[field]||0),0);
  const count = (rows,field,value)=>rows.filter(x=>x[field]===value).length;
  const asPercent = (x,n)=>n?num(x*100/n)+'%':'—';
  const group = (rows,key)=>{
    const groups=new Map();
    for(const x of rows) {
      const k=key(x);
      if(!groups.has(k))groups.set(k,[]);
      groups.get(k).push(x);
    }
    return [...groups.entries()];
  };
  const showName = (kind,id)=>byId(kind,id)?.name||'—';
  const student = id=>byId('students',id)||{};
  const periodOf = x=>[x.term,x.year].filter(Boolean).join(' ');
  const byDate=(a,b)=>String(b.date||'').localeCompare(String(a.date||''));
  const byName=(a,b)=>String(a.name||'').localeCompare(String(b.name||''));
  const moneyTotal = (rows,key='amount')=>'UGX '+num(sum(rows,key));
  const size=12;
  let state={}, sheet=null;
  function selectReport(key){
    const spec=available().find(item=>item[1]===key);if(!spec)return;
    state={owner:user.id+'|'+user.role+'|'+periodOf(config())+'|'+scopeVersion,key,group:spec[0],page:0,
      period:spec[4].includes('period')?periodOf(config()):'',classId:'',from:'',to:'',category:'',department:'',subject:'',month:'',role:'',status:''};
  }
  function where(r){
    const st=state;
    return (!st.classId||r.classId===st.classId) && (!st.from||r.date>=st.from) &&
      (!st.to||r.date<=st.to) && (!st.category||st.category===r.category) &&
      (!st.period||periodOf(r)===st.period) && (!st.department||st.department===r.department) &&
      (!st.subject||st.subject===r.subject) && (!st.role||st.role===r.role) &&
      (!st.month||st.month===r.month) && (!st.status||st.status===r.status);
  }
  // In raw tables, numeric values remain numbers for spreadsheet calculations.
  function dataFor(kind){
    const key=state.key;
    const result=(columns,rows,stats=[],note='')=>({columns,rows,stats,note});
    const registrations = ['register','registrations','departures','enrolment','trend'];
    if(registrations.includes(key)){
      let list=db.students.filter(where);
      if(key==='departures')list=list.filter(x=>x.status==='Withdrawn'||x.status==='Graduated');
      if(key==='enrolment')list=list.filter(x=>x.status==='Active');
      const totals=[['Students',list.length],['Day scholars',count(list,'category','Day')],['Boarding',count(list,'category','Boarding')]];
      if(key==='enrolment') {
        const rows=db.classes.filter(c=>!state.classId||state.classId===c.id).map(c=>{
          const a=list.filter(x=>x.classId===c.id);
          return [c.name,count(a,'gender','Male'),count(a,'gender','Female'),count(a,'category','Day'),count(a,'category','Boarding'),a.length,c.capacity??'—'];
        });
        return result(['Class','Boys','Girls','Day','Boarding','Enrolled','Capacity'],rows,totals,user.role==='matron'?'Active boarders by current class.':'Active students by current class.');
      }
      if(key==='trend')return result(['Admission month','Day','Boarding','Still active','Admitted'],
        group(list,x=>x.date?.slice(0,7)||'Unknown').sort((a,b)=>b[0].localeCompare(a[0])).map(([m,rows])=>[m,count(rows,'category','Day'),count(rows,'category','Boarding'),count(rows,'status','Active'),rows.length]),totals,'Grouped by admission month. Class and section are current.');
      return result(['Student ID','Student','Class','Gender','Section',...(fullDirectory()?['Admitted']:[]),'Status'],
        list.sort(key==='registrations'?byDate:byName).map(x=>[x.code,x.name,classNameOf(x.classId),x.gender,x.category,...(fullDirectory()?[x.date]:[]),x.status]),totals);
    }
    if(key==='applications'){
      const list=db.admissions.filter(where).sort(byDate);
      return result(['Date','Applicant','Class','Guardian','Status'],list.map(x=>[x.date,x.name,classNameOf(x.classId),x.guardian,x.status]));
    }
    if(['attendance','staffattendance','rollcall','absences'].includes(key)){
      const list=db[kind].filter(where).sort(byDate);
      if(key==='absences'){
        const subset=list.filter(x=>x.status!=='Present');
        return result(['Date','Student','Class','Status','Reason'],subset.map(x=>[x.date,student(x.studentId).name,classNameOf(x.classId),x.status,x.reason]),
          [['Absent',count(list,'status','Absent')],['Excused',count(list,'status','Excused')],['Late',count(list,'status','Late')]]);
      }
      const staff=key==='staffattendance';
      const groups=group(list,x=>staff?x.teacherId:x.classId);
      const rows=groups.map(([id,items])=>{
        const [present,late,absent,excused]=['Present','Late','Absent','Excused'].map(k=>count(items,'status',k));
        return [staff?showName('teachers',id):classNameOf(id),present,late,absent,excused,items.length,asPercent(present+late,items.length)];
      });
      const attended=count(list,'status','Present')+count(list,'status','Late');
      return result([staff?'Staff member':'Class','Present','Late','Absent','Excused','Entries','Attended'],rows,
        [['Register entries',list.length],['Attended',attended],['Attendance',asPercent(attended,list.length)]],
        'Late arrivals count as attended. Each entry represents one recorded day for one person.');
    }
    if(key==='marks'||key==='performance'){
      const items=db.marks.filter(where);
      const marks=items.map(m=>({...m,score:study.score(m)}));
      const completed=marks.filter(m=>m.score!=null);
      const average=list=>list.length?num(sum(list,'score')/list.length)+'%':'—';
      const totals=[['Graded',completed.length],['Incomplete',marks.length-completed.length],['Mean score',average(completed)]];
      if(key==='marks')return result(['Term','Student','Class','Subject','CA','Exam','Final %'],marks.map(m=>[periodOf(m),student(m.studentId).name,classNameOf(m.classId),m.subject,m.ca,m.exam,m.score]),totals,'CA and exam scores are out of 100. The final score uses the weights for the term.');
      return result(['Term','Class','Subject','Graded','Mean','Lowest %','Highest %'],group(completed,x=>JSON.stringify([x.term,x.year,x.classId,x.subject])).map(([,list])=>{
        const m=list[0],scores=list.map(r=>r.score);
        return [periodOf(m),classNameOf(m.classId),m.subject,list.length,average(list),Math.min(...scores),Math.max(...scores)];
      }),totals,'Only completed results contribute to the mean.');
    }
    if(key==='teaching'){
      const list=db.lessons.filter(x=>x.type!=='Syllabus topic'&&where(x));
      const rows=group(list,x=>JSON.stringify([x.term,x.year,x.classId,x.subject])).map(([,a])=>{
        const done=count(a,'status','Complete');
        return [periodOf(a[0]),classNameOf(a[0].classId),a[0].subject,a.length,done,asPercent(done,a.length)];
      });
      return result(['Term','Class','Subject','Records','Completed','Coverage'],rows,[],'Includes schemes of work, lesson plans and assignments by target date.');
    }
    if(key==='staff'){
      const list=db.teachers.filter(where).sort(byName);
      return result(['Staff ID','Staff member','Role','Subject',...(fullDirectory()?['Appointed']:[]),'Status'],list.map(x=>[x.code,x.name,x.role,x.subject,...(fullDirectory()?[x.date]:[]),x.status]),
        [['Staff members',list.length],['Teachers',count(list,'role','Teacher')],['Active',count(list,'status','Active')]]);
    }
    if(key==='stafflogs'){
      const list=db.stafflogs.filter(where).sort(byDate);
      return result(['Date','Staff member','Type','Status'],list.map(x=>[x.date,showName('teachers',x.teacherId),x.type,x.status]));
    }
    if(key==='payroll'){
      const list=db.payroll.filter(where).sort((a,b)=>b.month.localeCompare(a.month));
      const rows=list.map(x=>{
        const deductions=Number(x.paye||0)+Number(x.pension||0)+Number(x.other||0);
        return [x.month,showName('teachers',x.teacherId),x.department,x.amount+deductions,deductions,x.amount,x.status];
      });
      return result(['Month','Staff member','Department','Gross','Deductions','Net','Status'],rows,
        ['Pending','Approved','Paid'].map(label=>[label+' net',moneyTotal(list.filter(r=>r.status===label))]),'All amounts in UGX. The approval status is shown for each payslip.');
    }
    if(key==='fees'||key==='balances'){
      const list=Finance.balanceRows().filter(where).filter(x=>key==='fees'||x.balance>0);
      const totals=[['Net billed',moneyTotal(list,'net')],['Collected',moneyTotal(list,'paid')],['Outstanding',moneyTotal(list,'balance')]];
      if(key==='balances')return result(['Student','Class','Invoice','Due','Balance','Status'],list.sort((a,b)=>b.balance-a.balance).map(x=>[student(x.studentId).name,classNameOf(x.classId),x.number,x.nextDue,x.balance,x.status]),totals,'Amounts in UGX for invoices with an outstanding balance.');
      const rows=group(list,x=>JSON.stringify([x.term,x.year,x.classId])).map(([,a])=>[periodOf(a[0]),classNameOf(a[0].classId),a.length,sum(a,'net'),sum(a,'paid'),sum(a,'balance'),asPercent(sum(a,'paid'),sum(a,'net'))]);
      return result(['Term','Class','Invoices','Net billed','Collected','Balance','Collected %'],rows,totals,'Amounts in UGX after approved reversals and adjustments.');
    }
    if(key==='methods'||key==='assistance'){
      const list=db[kind].filter(x=>where({...x,classId:byId('invoices',x.invoiceId)?.classId})).sort(byDate);
      if(key==='assistance')return result(['Date','Student','Type','Sponsor or reason','Amount','Status'],list.map(x=>[x.date,student(x.studentId).name,x.type,x.reason,x.amount,x.status]),[],'Amounts in UGX.');
      const reversals=new Set(db.bursaries.filter(x=>x.type==='Reversal'&&x.status==='Approved').map(x=>x.paymentId));
      const net=list.filter(x=>!reversals.has(x.id));
      return result(['Method','Receipts','Received','Reversed','Net collected'],group(list,x=>x.method).map(([method,a])=>{
        const reversed=sum(a.filter(x=>reversals.has(x.id)),'amount');
        return [method,a.length,sum(a,'amount'),reversed,sum(a,'amount')-reversed];
      }),[['Receipts',list.length],['Reversed',list.length-net.length],['Net collected',moneyTotal(net)]],'UGX by original receipt date, including subsequent approved reversals.');
    }
    if(key==='occupancy'){
      const rows=db.dorms.map(x=>{
        const used=db.boarding.filter(b=>b.dormId===x.id&&b.status==='In residence').length;
        return [x.name,x.capacity,used,Math.max(0,x.capacity-used),asPercent(used,x.capacity)];
      });
      return result(['Dormitory','Capacity','Occupied','Vacant','Occupancy'],rows);
    }
    if(key==='boarding'||key==='transport'){
      const list=db[kind].filter(x=>where({classId:student(x.studentId).classId}));
      const isBoarding=key==='boarding';
      return result(['Student','Class',isBoarding?'Dormitory':'Route',isBoarding?'Bed':'Amount (UGX)',isBoarding?'Status':'Date'],list.map(x=>{
        const p=student(x.studentId);
        return [p.name,classNameOf(p.classId),isBoarding?showName('dorms',x.dormId):showName('routes',x.routeId),isBoarding?x.bed:x.amount,isBoarding?x.status:x.date];
      }));
    }
    if(key==='assets')return result(['Asset','Location','Quantity','Condition','Cost (UGX)','Acquired'],db.assets.slice().sort(byName).map(x=>[x.name,x.location,x.quantity,x.condition,x.amount,x.date]));
    if(key==='stock'){
      const low=db.stock.filter(x=>x.quantity<=x.minimum);
      return result(['Item','Unit','In stock','Minimum','Status'],db.stock.slice().sort(byName).map(x=>[x.name,x.unit,x.quantity,x.minimum,x.quantity<=x.minimum?'Reorder':'In stock']),
        [['Stock items',db.stock.length],['Reorder',low.length],['Out of stock',count(db.stock,'quantity',0)]]);
    }
    if(key==='medical')return result(['Month','Visits','Students seen'],group(db.medical.filter(where).sort(byDate),x=>x.date?.slice(0,7)).map(([k,rows])=>[k,rows.length,unique(rows.map(x=>x.studentId)).length]),[],'Only visit counts are included.');
    return result([],[]);
  }
  const control=(key,text,ic='',cls='btn',disabled=false)=>`<button class="${cls}" type="button" data-report="${esc(key)}" ${disabled?'disabled':''}>${ic?icon(ic,16):''}${esc(text)}</button>`;
  const select=(key,label,items)=>`<label>${esc(label)}<select data-rfilter="${key}">${items.map(i=>{
    const [v,t]=Array.isArray(i)?i:[i,i];
    return `<option value="${esc(v)}" ${v===state[key]?'selected':''}>${esc(t)}</option>`;
  }).join('')}</select></label>`;
  const date=(key,label,type='date')=>`<label>${label}<input data-rfilter="${key}" value="${esc(state[key])}" type="${type}"></label>`;
  function filters(specs,kind,options){
    const keys=options.split(' ');
    const list=db[kind];
    let html=select('key','Report',specs.filter(a=>a[0]===state.group).map(a=>[a[1],a[2]]));
    if(keys.includes('period'))html+=select('period','Term',[['','All terms'],...unique([periodOf(config()),...list.map(periodOf)])]);
    if(keys.includes('classId'))html+=select('classId','Class',[['','All classes'],...db.classes.map(c=>[c.id,recordName(c)])]);
    if(keys.includes('category'))html+=select('category','Section',[['','All sections'],'Day','Boarding']);
    if(keys.includes('dates'))html+=date('from','From')+date('to','Through');
    if(keys.includes('month'))html+=date('month','Pay month','month');
    for (const [k,label] of [['role','Role'],['subject','Subject'],['department','Department'],['status','Status']]) {
      if(keys.includes(k))html+=select(k,label,[['','All '+(k==='status'?'statuses':k+'s')],...unique(list.map(r=>r[k])).sort()]);
    }
    return '<div class="panel pad rp-filters">'+html+control('reset','Reset','','link')+'</div>';
  }
  const tags={
    Active:'green',Approved:'green',Paid:'green',Admitted:'green','In stock':'green','In residence':'green',Present:'green',
    Overdue:'red',Reorder:'red',Declined:'red',Absent:'red',Withdrawn:'gray',Inactive:'gray',Graduated:'blue',Pending:'amber',Late:'amber'
  };
  const showCell=(v,title)=>{
    if(v==null||v==='')return '—';
    if(typeof v==='number')return num(v);
    if(title==='Status'&&Object.prototype.hasOwnProperty.call(tags,v))return badge(v,tags[v]);
    if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v))return esc(fmtDate(v));
    return esc(v);
  };
  function asTable(rows,printing=false){
    const {columns}=sheet;
    const right=columns.map((_,i)=>rows.some(r=>typeof r[i]==='number'));
    const cell=(tag,text,i)=>'<'+tag+(right[i]?' class="rp-num"':'')+'>'+text+'</'+tag+'>';
    return '<div class="tablewrap"><table><thead><tr>'+columns.map((h,i)=>cell('th',esc(h),i)).join('')+'</tr></thead><tbody>'+
      rows.map(r=>'<tr>'+r.map((v,i)=>cell('td',printing?(typeof v==='number'?num(v):esc(v??'—')):showCell(v,columns[i]),i)).join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  const available=()=>family()?[]:definitions.filter(spec=>sees(spec[3])&&(fullDirectory()||!['registrations','trend'].includes(spec[1])));
  function view(){
    const items=available();
    if(!items.length)return '<div class="empty">No reports available for this account.</div>';
    if(state.owner!==user.id+'|'+user.role+'|'+periodOf(config())+'|'+scopeVersion||!items.some(x=>x[1]===state.key))selectReport(items[0][1]);
    const [,key,title,kind,opts]=items.find(x=>x[1]===state.key);
    const tabs=unique(items.map(x=>x[0])).map(label=>control('group-'+label,label,'',state.group===label?'active':'')).join('');
    const invalid=state.from&&state.to&&state.to<state.from;
    sheet={...dataFor(kind),title};
    const {rows,note,stats}=sheet,n=rows.length;
    const buttons=control('csv','Export CSV','Download','btn',!n)+control('excel','Excel','Download','btn',!n)+control('print','Print report','Printer','btn primary',!n);
    const tiles=stats.length?'<div class="rp-metrics">'+stats.map(([name,val],i)=>
      `<div class="panel"><span class="muted">${esc(name)}</span><b class="rp-n${i}">${esc(val)}</b></div>`).join('')+'</div>':'';
    const end=Math.max(0,Math.ceil(n/size)-1);
    state.page=Math.max(0,Math.min(end,state.page));
    const skip=state.page*size;
    const count=n>size?(skip+1)+'–'+Math.min(n,skip+size)+' of '+num(n):num(n)+(n===1?' row':' rows');
    const pages=end?`<div class="rp-pages bar between"><span class="muted small">Page ${state.page+1} of ${end+1}</span><div class="bar">${control('prev','Previous','','btn small',state.page===0)}${control('next','Next','','btn small',state.page===end)}</div></div>`:'';
    const body=n?asTable(rows.slice(skip,skip+size))+pages:'<div class="empty">'+(invalid?'The end date must be on or after the start date.':'No matching records.')+'</div>';
    return `<div class="rp-page">${pageHead('Reports','Print or download all rows that match your filters.',buttons)}
      <div class="tabs">${tabs}</div><div class="stack">${filters(items,kind,opts)}${tiles}
      <section class="panel"><div class="panelhead"><div><h2>${esc(title)}</h2>${note?'<p class="muted small">'+esc(note)+'</p>':''}</div><span class="muted small">${count}</span></div>${body}</section></div></div>`;
  }
  document.addEventListener('change',e=>{
    const key=e.target.dataset.rfilter;
    if(!key||route!=='reports')return;
    if(key==='key')selectReport(e.target.value);
    else state[key]=e.target.value;
    state.page=0;render();
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-report]');
    if(!button||!sheet||route!=='reports'||!available().some(a=>a[1]===state.key))return;
    const code=button.dataset.report;
    if(code==='excel')return exportXlsx('Angeda-'+state.key+'-'+today(),[sheet.columns,...sheet.rows]);
    if(code==='csv')return csv('Angeda-'+state.key+'-'+today()+'.csv',[sheet.columns,...sheet.rows]);
    if(code==='print'){
      const context=[state.period,state.classId?classNameOf(state.classId):'',state.role,state.subject,state.category,state.status,
        state.department,state.month,state.from?'From '+fmtDate(state.from):'',state.to?'Through '+fmtDate(state.to):''].filter(Boolean);
      const summary=sheet.stats.map(([k,v])=>k+' '+v).join(' · ');
      return printDoc(sheet.title,`<div class="rp-print"><p>${esc(context.join(' · '))}</p><p>${esc(sheet.note)}</p><p><b>${esc(summary)}</b></p>${asTable(sheet.rows,true)}</div>`);
    }
    if(code==='reset')selectReport(state.key);
    if(code.startsWith('group-'))selectReport(available().find(a=>a[0]===code.slice(6))[1]);
    if(code==='prev')state.page--;
    if(code==='next')state.page++;
    render();
  });
  return view;
})();
// Leadership reports use the already authorised workspace without downloading additional records.
function leadership14(){return leadershipView14()}
const leadershipView14=(()=>{
  const keys=new WeakMap();
  const permitted=()=>mode==='cloud'&&user&&!user.isSample&&['director','admin'].includes(user.role)&&
    ['students','teachers','entries','invoices','payroll','marks'].every(sees);
  const clean=xs=>(xs||[]).filter(r=>!r._sample);
  const choices=values=>[...new Set(values.filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
  const pick=(key,label,items,selected='')=>'<label>'+esc(label)+'<select name="'+key+'"><option value="">All</option>'+
    items.map(v=>{const [id,t]=Array.isArray(v)?v:[v,v];return '<option value="'+esc(id)+'"'+(id===selected?' selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select></label>';
  const trigger=(code,iconName,title,primary=false)=>'<button class="btn'+(primary?' primary':'')+'" type="button" data-lead="'+code+'">'+icon(iconName,16)+esc(title)+'</button>';
  const n=(x)=>Number.isFinite(+x)?Number(x):0;
  const total=(xs,key='amount')=>xs.reduce((sum,r)=>sum+n(r[key]),0);
  const pct=(x,all)=>all?Math.round(x/all*1000)/10+'%':'—';
  const count=(xs,key,val)=>xs.reduce((t,r)=>t+Number(r[key]===val),0);
  const presence=xs=>pct(count(xs,'status','Present')+count(xs,'status','Late'),xs.length);
  const mean=xs=>xs.length?Math.round(total(xs,'score')/xs.length*10)/10+'%':'—';
  const summarise=(xs,key,row)=>{
    const groups=new Map();
    for(const x of xs){const k=key(x);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
    return [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>row(v,k));
  };
  const hcell=(x,paper)=>{
    const str=String(x??''), value=/^[0-9]+(\.[0-9]+)?%$/.test(str)?parseFloat(str):NaN;
    return !paper&&value>=0&&value<=100?'<span class="leadRate"><progress max="100" value="'+value+'" aria-hidden="true"></progress>'+esc(str)+'</span>':esc(typeof x==='number'?num(x):x);
  };
  function results(f){
    const raw=Object.fromEntries(Object.entries(db).map(([k,v])=>[k,clean(v)]));
    const classNames=new Map(raw.classes.map(c=>[c.id,c.name]));
    const byPupil=new Map(raw.students.map(r=>[r.id,r]));
    const classLabel=id=>classNames.get(id)||'Unassigned';
    const sectionLabel=f.classId?classLabel(f.classId):'All classes';
    const start=f.from||'',end=f.to||'';
    const period=r=>(!f.term||f.term===r.term)&&(!f.year||f.year===String(r.year));
    const dateOK=d=>(!start||d&&d>=start)&&(!end||d&&d<=end);
    const dated=r=>dateOK(r.date)&&(!f.year||String(r.date||'').slice(0,4)===f.year);
    const cohort=(p,classId)=>p&&(!f.classId||(classId||p.classId)===f.classId)&&(!f.category||p.category===f.category);
    const relevant=r=>cohort(byPupil.get(r.studentId),r.classId);
    const dept=r=>!f.department||r.department===f.department;
    const named=raw.students.filter(p=>cohort(p));
    const active=named.filter(p=>p.status==='Active');
    const admit=named.filter(dated);
    const exits=raw.conduct.filter(r=>r.type==='Withdrawal'&&relevant(r)&&dated(r));
    const registeredOut=count(named,'status','Withdrawn');
    const grouped=list=>{
      const map=new Map();for(const r of list){const k=r.classId||'';if(!map.has(k))map.set(k,[]);map.get(k).push(r)}return map;
    };
    const activeBy=grouped(active),admittedBy=grouped(admit),outBy=grouped(named.filter(x=>x.status==='Withdrawn'));
    const ids=[...new Set([...raw.classes.map(c=>c.id),...activeBy.keys(),...admittedBy.keys(),...outBy.keys()])].filter(id=>!f.classId||id===f.classId);
    const classRows=ids.map(id=>{
      const a=activeBy.get(id)||[];
      return [classLabel(id),a.length,count(a,'category','Day'),count(a,'category','Boarding'),admittedBy.get(id)?.length||0,outBy.get(id)?.length||0]
    });
    classRows.push(['Total',active.length,count(active,'category','Day'),count(active,'category','Boarding'),admit.length,registeredOut]);
    const attend=raw.attendance.filter(r=>dateOK(r.date)&&period(r)&&relevant(r));
    const rolls=raw.rollcall.filter(r=>dateOK(r.date)&&period(r)&&relevant(r));
    const attendanceRow=(label,xs)=>[label,xs.length,count(xs,'status','Present'),count(xs,'status','Late'),count(xs,'status','Absent'),count(xs,'status','Excused'),presence(xs)];
    const fees=Finance.balanceRows(raw).filter(r=>period(r)&&dateOK(r.date)&&relevant(r));
    const feeGroups=x=>[total(x,'net'),total(x,'paid'),total(x,'balance'),total(x,'late'),pct(total(x,'paid'),total(x,'net'))];
    const feeRows=summarise(fees,r=>r.classId||'',(xs,key)=>[classLabel(key),...feeGroups(xs)]);
    feeRows.push(['Total',...feeGroups(fees)]);
    const marks=raw.marks.filter(r=>period(r)&&relevant(r)&&(!f.subject||r.subject===f.subject))
      .map(r=>({year:r.year,term:r.term,subject:r.subject,classId:r.classId,score:study.score(r)}));
    const done=marks.filter(r=>Number.isFinite(r.score));
    const trend=summarise(marks,r=>r.year+' · '+r.term,(xs,k)=>{
      const graded=xs.filter(x=>Number.isFinite(x.score));return [k,xs.length,graded.length,xs.length-graded.length,mean(graded)];
    });
    const subjectRows=summarise(marks,r=>JSON.stringify([r.year,r.term,classLabel(r.classId),r.subject,r.classId]),xs=>{
      const [r]=xs,graded=xs.filter(x=>Number.isFinite(x.score));
      return [r.year+' · '+r.term,classLabel(r.classId),r.subject,graded.length,mean(graded)];
    });
    const ledger=Finance.ledger(raw),activity=ledger.filter(r=>period(r)&&dateOK(r.date)&&dept(r));
    const accounts=Finance.chart().filter(a=>!a._sample),types=new Map(accounts.map(a=>[a.code,a.type]));
    const movement=(r,type)=>n(r.amount)*(Number(types.get(r.debit)===type)-Number(types.get(r.credit)===type));
    const net=(xs,type)=>xs.reduce((acc,r)=>acc+movement(r,type),0);
    const spend=net(activity,'Expense'), income=-net(activity,'Income');
    const budget=raw.budgets.filter(r=>period(r)&&dept(r));
    const centres=choices([...activity.map(e=>e.department),...budget.map(e=>e.department)]);
    const budgetRows=centres.map(k=>{
      const approved=total(budget.filter(r=>r.department===k));
      const charged=net(activity.filter(r=>r.department===k),'Expense');
      return [k,approved,charged,approved-charged,pct(charged,approved)];
    });
    const through=[today(),end,f.year?f.year+'-12-31':''].filter(Boolean).sort()[0];
    const cash=accounts.filter(a=>a.cash).map(a=>{
      const receipts=total(activity.filter(r=>r.debit===a.code)),out=total(activity.filter(r=>r.credit===a.code));
      const balance=ledger.reduce((sum,r)=>r.date<=through?sum+n(r.amount)*(Number(r.debit===a.code)-Number(r.credit===a.code)):sum,0);
      return [a.name,receipts,out,receipts-out,balance];
    });
    const staff=raw.teachers.filter(dept);
    const staffIds=new Set(staff.map(r=>r.id));
    const staffDays=raw.staffattendance.filter(r=>staffIds.has(r.teacherId)&&period(r)&&dateOK(r.date));
    const staffLeave=raw.stafflogs.filter(r=>r.type==='Leave'&&staffIds.has(r.teacherId)&&['Approved','Complete'].includes(r.status)&&
      (!start||(r.end||r.date)>=start)&&(!end||r.date<=end)&&(!f.year||((r.end||r.date)>=f.year+'-01-01'&&r.date<=f.year+'-12-31')));
    const salaries=raw.payroll.filter(r=>dept(r)&&period(r)&&['Approved','Paid'].includes(r.status));
    const earned=salaries.filter(r=>dateOK(r.approvedDate)),paid=salaries.filter(r=>r.status==='Paid'&&dateOK(r.paidDate));
    const beds=raw.boarding.filter(r=>r.status==='In residence'&&relevant(r)).length;
    const capacity=total(raw.dorms,'capacity');
    const clinic=raw.medical.filter(r=>dated(r)&&relevant(r));
    const catering=net(ledger.filter(r=>r.department==='Catering'&&period(r)&&dateOK(r.date)),'Expense');
    const menus=raw.meals.filter(dated);
    const intro=[f.year||'All years',f.term||'All terms',sectionLabel,f.category||'All sections',f.department||'All departments',f.subject||'All subjects',start?'From '+fmtDate(start):'',end?'Through '+fmtDate(end):''].filter(Boolean).join(' · ');
    const blocks=[];
    const add=(title,head,rows,note='')=>blocks.push({title,head,rows,note});
    add('Enrolment by class',['Class','Active','Day','Boarding','Admitted','Withdrawn'],classRows,
      'Headcounts and withdrawals use current pupil status. Admissions follow the date range and year. Dated withdrawal history entries in range · '+exits.length+'.');
    add('Attendance',['Register','Entries','Present','Late','Absent','Excused','Attended'],[attendanceRow('Pupils',attend),attendanceRow('Boarding roll call',rolls),attendanceRow('Staff',staffDays)],'Late arrivals count as attended. The denominator is the number of register entries.');
    add('Fees by class',['Class','Net billed','Collected','Outstanding','Overdue','Collection'],feeRows,
      'Invoices issued in the selected range, with all recorded receipts, approved relief and reversals to date. Overdue excludes future instalments.');
    add('Academic trend',['Period','Marks','Complete','Incomplete','Mean score'],trend,'Choose all terms to compare results. Only complete marks count towards the mean.');
    add('Results by subject',['Period','Class','Subject','Complete','Mean score'],subjectRows);
    add('Income and expenditure',['Income','Expenses','Surplus or deficit'],[[income,spend,income-spend]],'Journal postings include fee and payroll entries. Amounts are in UGX.');
    add('Budget performance',['Department','Budget','Spent','Remaining','Used'],budgetRows,'Budget covers the selected school terms in full. Spending uses posting dates.');
    add('Cash and bank',['Account','In','Out','Net movement','Closing balance'],cash,'Movements use the filters. Closing balances include all departments and postings through '+fmtDate(through)+'.');
    add('Staff and payroll',['Measure','Total'],[
      ['Active or on leave',staff.filter(x=>['Active','On leave'].includes(x.status)).length],['Staff currently on leave',count(staff,'status','On leave')],
      ['Approved leave records in range',staffLeave.length],['Gross payroll approved',total(earned,'basic')+total(earned,'allowance')],['Net wages paid',total(paid)]
    ],'Staff counts use current employment. Approved payroll and net payments follow approval and payment dates respectively.');
    add('Boarding and welfare',['Measure','Total'],[
      ['Beds allocated to selected pupils',beds],['School bed capacity',capacity],['Share of school capacity',pct(beds,capacity)],
      ['Boarding incidents in range',raw.boarding.filter(r=>r.status==='Incident'&&relevant(r)&&dated(r)).length],
      ['Clinic records in range',clinic.length],['Injury records',count(clinic,'type','Injury')],['Referrals',count(clinic,'type','Referral')],
      ['School menu costs',total(menus)],['Catering expenditure in ledger',catering]
    ],'Occupancy is current. Menu costs and catering postings cover the school and are shown separately to avoid double counting.');
    const cards=[['Active pupils',num(active.length),'Current register'],['Attendance',presence(attend),num(attend.length)+' entries'],
      ['Net fees collected',money(total(fees,'paid')),'Against selected invoices'],['Mean score',mean(done),num(done.length)+' complete marks']];
    return {intro,blocks,cards};
  }
  const scopeNote='School records only. Class and section apply to pupils. Department applies to staff and accounts. Subject applies to marks. Terms apply to term records and date limits apply to dated activity.';
  function body(data,paper=false){
    const head=paper?'':'<div class="leadCards">'+data.cards.map(([title,value,desc])=>'<article class="panel"><span>'+esc(title)+'</span><strong>'+esc(value)+'</strong><small>'+esc(desc)+'</small></article>').join('')+'</div>';
    return head+'<p class="leadIntro">'+esc(data.intro)+'</p>'+(paper?'<p>'+scopeNote+'</p>':'')+data.blocks.map(({title,head,rows,note})=>
      '<section class="leadSection'+(paper?'':' panel')+'"><h2>'+esc(title)+'</h2>'+
      (rows.length?'<div class="tablewrap"><table><thead><tr>'+head.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(r=>'<tr>'+r.map(cell=>'<td>'+hcell(cell,paper)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>No records match these filters.</p>')+
      (note?'<p>'+esc(note)+'</p>':'')+'</section>').join('');
  }
  function downloadRows(data){
    const rows=[['Report','Measure','Column','Value','Filters','Notes']];
    for(const b of data.blocks){
      if(!b.rows.length)rows.push([b.title,'No matching entries','','',data.intro,b.note]);
      for(const r of b.rows){
        const offset=b.title==='Results by subject'?3:b.title==='Income and expenditure'?0:1;
        const key=offset?r.slice(0,offset).join(' · '):'Total';
        for(let i=offset;i<r.length;i++)rows.push([b.title,key,b.head[i],r[i],data.intro,b.note]);
      }
    }
    return rows;
  }
  function go(form,op){
    if(!form?.isConnected||route!=='leadership'||!permitted()||keys.get(user)!==form.dataset.session||enforceIdle())return;
    if(op==='clear')form.reset();
    if(!form.reportValidity())return;
    const f=Object.fromEntries(new FormData(form));
    if(f.from&&f.to&&f.from>f.to)return toast('The start date must come before the end date.');
    const data=results(f);
    $('#leadershipResults').innerHTML=body(data);
    if(op==='print')printDoc('Executive Director’s report','<div class="leadPrint">'+body(data,true)+'</div>');
    if(op==='xlsx')exportXlsx('Angeda-Director-'+today()+'.xlsx',downloadRows(data));
    if(op==='csv')csv('Angeda-Director-'+today()+'.csv',downloadRows(data));
  }
  document.addEventListener('submit',e=>{
    if(e.target?.id!=='leadershipFilters')return;
    e.preventDefault();go(e.target,'apply');
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-lead]');if(!b)return;
    e.preventDefault();go(b.closest('form'),b.dataset.lead);
  });
  return function(){
    if(!permitted())return '<p class="panel pad">Leadership access is required.</p>';
    const nonce=uid();keys.set(user,nonce);
    const year=String(config().year);
    const dates=choices([year,...['marks','attendance','entries','budgets','payroll','invoices','students','meals','medical','staffattendance','conduct','payments','stafflogs','rollcall','boarding'].flatMap(k=>clean(db[k]).map(r=>String(r.year||r.date||'').slice(0,4)).filter(x=>/^\d{4}$/.test(x)))]).reverse();
    const deps=choices(['Nursery','Primary','Boarding','Transport','Administration','Catering',...['teachers','entries','payroll','budgets'].flatMap(k=>clean(db[k]).map(r=>r.department))]);
    const subjects=choices(clean(db.marks).map(m=>m.subject));
    const filters=pick('year','Year',dates,year)+pick('term','Term',['Term 1','Term 2','Term 3'])+
      pick('classId','Class',clean(db.classes).map(c=>[c.id,c.name]))+pick('category','Section',['Day','Boarding'])+
      pick('department','Department',deps)+pick('subject','Subject',subjects)+
      '<label>From<input type="date" name="from"></label><label>Through<input type="date" name="to"></label>';
    return '<div class="stack leadPage">'+pageHead('Executive Director’s dashboard','Enrolment, learning, finance and welfare · UGX')+
      '<form class="panel pad stack" id="leadershipFilters" data-session="'+esc(nonce)+'"><div class="leadFields">'+filters+'</div><small>'+scopeNote+'</small>'+
      '<div class="bar between"><div class="bar"><button type="submit" class="btn primary">'+icon('Check',16)+'Apply filters</button>'+trigger('clear','X','Reset')+
      '</div><div class="bar">'+trigger('xlsx','Download','Excel')+trigger('csv','Download','CSV')+trigger('print','Printer','Print / PDF')+'</div></div></form>'+
      '<div id="leadershipResults" aria-live="polite">'+body(results({year}))+'</div></div>';
  };
})();

const sections=[
 ['Main menu',['home','Dashboard','LayoutDashboard'],['leadership','Director’s overview','ChartNoAxesCombined'],['students','Students','GraduationCap','students'],['teachers','Teachers & staff','UsersRound','teachers'],['classes','Classes','School','classes'],['attendance','Attendance','CalendarCheck','attendance'],['academics','Academics','BookOpen','marks'],['timetable','Timetable','CalendarDays','timetable']],
 ['Management',['finance','Fees & payments','Wallet','invoices'],['accounts','Accounting','Landmark','entries'],['payroll','Payroll','Banknote','payroll'],['campus','School operations','Building2','campus'],['comms','Communications','MessagesSquare','comms'],['reports','Reports','ChartNoAxesCombined','reports']],
 ['System',['settings','Settings','Settings']]
];
const allPages=sections.flatMap(group=>group.slice(1)), campusKinds=['boarding','dorms','medical','meals','routes','transport','assets','stock','library','procurement'], commsKinds=['events','notices','messages'];
function allowed([page,,,kind]){
 if(page==='leadership')return isAdmin()&&!user.isSample;
 if(page==='attendance'&&sees('rollcall'))return true; if(family())return (page==='finance'&&sees('invoices'))||['home','comms','settings'].includes(page);
 if(page==='reports')return sees('students')||sees('teachers')||sees('stock');
 return !kind||(kind==='campus'?campusKinds.some(sees):kind==='comms'?commsKinds.some(sees):sees(kind))
}
const pageName=page=>page==='home'&&family()?'My portal':allPages.find(x=>x[0]===page)?.[1];
function schoolMode(){
 return '<button class="mode" data-act="sync" title="Refresh school records" aria-label="Refresh Supabase records">'+icon('Cloud',14)+'<span>'+(navigator.onLine?'Supabase':'Offline')+'</span></button>'
}
function shell(){
 const roleNames={admin:'Administrator',director:'Executive Director',head:'Head Teacher',studies:'Director of Studies'};
 const seen=new Set(seenNotices);
 const unread=db.notices.filter(n=>!seen.has(n.id)).length;
 const notification=()=>`<button data-act="alerts" class="bell" aria-label="Notifications${unread?', '+unread+' unread':''}" title="Notifications">${icon('Bell',18)}<span>Notifications</span>${unread?'<i>'+unread+'</i>':''}</button>`;
 const titles={teachers:'Teachers & staff',finance:'Fees & payments',comms:'Communications',campus:'Operations'};
 return `<div id="veil" data-act="sidebar"></div><aside id="sidebar" aria-label="School navigation">
 <button class="brand" data-act="go:home" aria-label="Angeda Stars dashboard"><img width="42" height="42" src="${CREST}" alt=""><span>Angeda Stars<small>Nursery &amp; Primary School</small></span></button>
 <button class="fold" data-act="sidebar" title="Toggle sidebar" aria-label="Toggle sidebar">${icon('ChevronLeft',17)}</button>
 <button class="finder" data-act="search" aria-label="Search school records" title="Search school records">${icon('Search',17)}<span>Search records</span><kbd>Ctrl K</kbd></button>
 <nav>${sections.map(([name,...list])=>{const pages=list.filter(allowed);return pages.length?'<div class="navtitle">'+name+'</div>'+pages.map(([key,label,ic])=>`<button data-act="go:${key}" title="${pageName(key)}" ${key===route?'aria-current="page"':''}>${icon(ic,18)}<span>${titles[key]||pageName(key)}</span></button>`).join(''):''}).join('')}</nav>
 <div class="dockend">${sees('notices')?notification():''}
 <button class="account" data-act="profile" title="Account and sign out" aria-label="Account and sign out">${avatar(user)}<span class="accountname"><b>${esc(user.name)}</b><small>${esc(roleNames[user.role]||user.role)}</small></span>${icon('ChevronDown',16)}</button></div></aside>
 <div class="workspace${route==='home'&&!family()?' overview':''}"><header class="compactnav">${tool('sidebar','Toggle menu','PanelLeft')}<strong>${pageName(route)}</strong>${schoolMode()}${tool('search','Search','Search')}${sees('notices')?notification():''}</header>
 ${user.isSample===true?'<div class="sampleBanner" role="note"><strong>Sample account</strong> · Use fictional information only.</div>':''}
 ${sampleScopeBar()}<div id="phoneNudge">${PhoneAlerts.prompt()}</div><main id="view"></main></div>`
}
// A foreground check is incremental. Never redraw a register, a dialog or an active search.
let lastBoardSync=0,boardDay='',checkingBoard=false;
function quietBoard(){
 return !!(user&&mode==='cloud'&&!busy&&!ending&&!removingSamples&&!document.hidden&&
   ['home','comms'].includes(route)&&!$('#dialog')?.open&&
   !document.querySelector('dialog[open], [data-study-form][data-edited], [aria-busy="true"]')&&
   !document.activeElement?.matches?.('input,textarea,select,[contenteditable=true]'));
}
async function refreshBoard(){
 if(checkingBoard||!quietBoard()||enforceIdle())return;
 const day=today();
 if(boardDay!==day){boardDay=day;agendaDate='';chartDay='';render()}
 if(navigator.onLine===false||Date.now()-lastBoardSync<60000)return;
 const who=user,before=loadedRows,version=scopeVersion,page=route;
 checkingBoard=true;lastBoardSync=Date.now();
 try{
   const pkg=await Cloud.load();
   if(!quietBoard()||user!==who||version!==scopeVersion||loadedRows!==before||route!==page){
     if(user===who)lastBoardSync=0;
     return;
   }
   if(!pkg?.user||pkg.user.id!==who.id||pkg.user.role!==who.role||pkg.user.isSample!==who.isSample){
     return logOut('Your school access has changed. Sign in again.');
   }
   if(pkg.user===who)return;
   user=pkg.user;rights=pkg.writable;readable=pkg.readable;
   if(!user.hasSamples)includeSamples=true;
   scopeRows(assemble(pkg.data));scopeVersion++;
   if(!allPages.some(entry=>entry[0]===page&&allowed(entry)))return go('home');
   render();
 }catch{
   if(who===user&&page===route&&navigator.onLine!==false)toast('Could not refresh school notices. Use Settings to retry.');
 }finally{checkingBoard=false}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refreshBoard()});
window.addEventListener('online',()=>{lastBoardSync=0;void refreshBoard()});
setInterval(()=>{if(!document.hidden&&user&&boardDay!==today())void refreshBoard()},60000);
function go(p,params={}){
 if(!user)return;
 closeModal();closeMenu();document.body.classList.remove('shown');
 if(p==='home'){animateHome=true;agendaDate='';chartDay=''}
 route=allPages.some(x=>x[0]===p&&allowed(x))?p:'home';routeParams=params;render();window.scrollTo(0,0);
 if((p==='home'||p==='comms')&&Date.now()-lastBoardSync>=60000)void refreshBoard();
}
function render(){
 if(!user)return;
 const hold=$('nav')?.scrollTop||0;
 $('#app').className='';$('#app').innerHTML=shell();$('nav').scrollTop=hold;
 const p=routeParams;routeParams={};
 $('#view').innerHTML=route==='home'?(family()?portal():dashboard()):['academics','attendance','timetable'].includes(route)?studyPage(route,p):['finance','accounts','payroll'].includes(route)?financePage(route,p):route==='leadership'?leadership14():route==='reports'?reports():route==='settings'?settingsPage():recordsPage(route,p);
 if(route==='academics'&&$('#teacherCard'))study.fetchTeacherCard();
 if(route==='home'&&user.passwordOnly&&isAdmin()){
   $('#view').insertAdjacentHTML('afterbegin','<aside id="mfaReminder" class="panel pad bar between securityReminder"><div><strong>Protect your school account</strong><p class="small muted">Two-step verification is optional. You can turn it on anytime in Settings.</p></div>'+action('secure','Set up two-step verification','KeyRound','btn small')+'</aside>');
 }
 if(route==='home'&&!family())runFigures();
 document.title=pageName(route)+' · Angeda Stars';
}
const activeStudents=()=>db.students.filter(s=>s.status==='Active');
const classNameOf=id=>byId('classes',id)?.name||'Unassigned';
const classShort=id=>classNameOf(id).replace('Primary ','P').replace(' Class','').replace(' (Sample)',' · S');
const shortUGX=n=>n>=1e9?num(n/1e9)+'B':n>=1e6?num(n/1e6)+'M':n>=1000?num(n/1000)+'K':num(n);
const totalOf=(a,k='amount')=>a.reduce((n,x)=>n+Number(x[k]||0),0);
const validTerm=r=>r.year===config().year&&r.term===config().term;
const pc=(n,d)=>d?num(n/d*100)+'%':'—';
let enrollmentMode='gender', chartDay='';
function enrollment(){
 const pool=activeStudents(), data=db.classes.map(k=>{
  const pupils=pool.filter(s=>s.classId===k.id),first=pupils.filter(s=>enrollmentMode==='gender'?s.gender==='Male':s.category==='Day').length;
  return [k.id,first,pupils.length-first]
 });
 const labels=enrollmentMode==='gender'?['Boys','Girls']:['Day','Boarding'];
 const step=Math.max(1,Math.ceil(Math.max(0,...data.flatMap(x=>x.slice(1)))/4)),max=step*4;
 return `<div class="panel plot"><div class="panelhead"><h2>${user.role==='matron'?'Boarders by class':'Student enrolment'}</h2><select aria-label="Enrolment breakdown" class="compact" id="breakdown"><option value="gender">By gender</option><option value="category" ${enrollmentMode==='category'?'selected':''}>By section</option></select></div>
 <div class="legend"><span><i></i>${labels[0]}</span><span><i></i>${labels[1]}</span></div>
 ${!data.length?'<div class="empty">'+(can('classes')?'Add your first class to see enrolment.':'No classes available for this account.')+'</div>':`<div class="plotarea">
 ${[4,3,2,1,0].map(n=>'<div class="gridline" style="bottom:'+n*25+'%"><span>'+step*n+'</span></div>').join('')}
 ${data.map(([id,a,b])=>`<button class="barset" data-act="class:${esc(id)}" aria-label="${esc(classNameOf(id))}, ${a} ${labels[0]}, ${b} ${labels[1]}"><i style="height:${a*100/max}%"></i><i style="height:${b*100/max}%"></i><span data-short="${esc(classShort(id).slice(0,3))}">${esc(classShort(id))}</span><em>${a} / ${b}</em></button>`).join('')}</div>`}
 </div>`
}
function roll(day){
 const enrolled=new Set(activeStudents().map(s=>s.id));
 const marks=db.attendance.filter(s=>s.date===day&&enrolled.has(s.studentId));
 const [present,late,absent,excused]=['Present','Late','Absent','Excused'].map(x=>marks.filter(m=>m.status===x).length);
 return {present,late,absent,excused,count:marks.length,rate:marks.length?(present+late)/marks.length*100:0}
}
function ring(){
 const day=chartDay||today(), r=roll(day);
 const stats=[['Present',r.present,'#92254a'],['Late',r.late,'#D39044'],['Absent',r.absent,'#de7480'],...(r.excused?[['Excused',r.excused,'#996c9a']]:[])];
 let pos=0;
 return `<div class="panel ringpanel"><div class="panelhead"><h2>Attendance</h2><select aria-label="Attendance day" id="chartDay" class="compact">${[...new Set([today(),...db.attendance.map(x=>x.date).sort().reverse()])].slice(0,8).map(d=>'<option value="'+esc(d)+'" '+(day===d?'selected':'')+'>'+(d===today()?'Today':fmtDate(d,{day:'numeric',month:'short'}))+'</option>').join('')}</select></div>
 <button class="donut" data-act="registerday:${esc(day)}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle fill="none" stroke="#e8edf6" stroke-width="15" cx="60" cy="60" r="50"/>${stats.filter(x=>x[1]).map(([,n,c])=>{const size=n/(r.count||1)*100,v=pos;pos+=size;return '<circle fill="none" stroke="'+c+'" stroke-width="15" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="'+Math.max(.3,size-(size===100?0:.55))+' 100" stroke-dashoffset="-'+v+'"/>'}).join('')}</svg><span><b>${r.count?num(r.rate)+'%':'—'}</b>${r.count?'Attended':'Unmarked'}</span></button>
 <div class="dist">${stats.map(([label,n,c])=>'<div><i style="background:'+c+'"></i>'+label+'<strong>'+n+'</strong></div>').join('')}</div></div>`
}

// Visibility comes from the authenticated server projection. No local role filters.
const eventGroups=['Everyone','Staff','Teachers','Parents','Students','Families'];
const eventDayLabel=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Kampala',day:'numeric',month:'short',year:'numeric'});
const byEventDate=(a,b)=>String(a.date).localeCompare(b.date)||String(a.time||'').localeCompare(b.time||'')||String(a.title).localeCompare(b.title);
const eventSample=r=>r._sample===true||r.sampleEvent===true;
const eventScopes=()=>canManageSamples()&&(typeof includeSamples==='undefined'||includeSamples);
function eventReach(r){
 const name=r.classId?byId('classes',r.classId)?.name:'';
 return [isAdmin()&&eventSample(r)&&!String(name||'').endsWith('(Sample)')&&'Sample',r.audience||'Everyone',name].filter(Boolean).join(' · ')
}
function eventClassChoices(forSamples,selected=''){
 const rooms=db.classes.filter(c=>(c._sample===true)===forSamples)
  .sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
 return options([['','All classes'],...rooms.map(c=>[c.id,c.name])],selected)
}
function eventSummary(audience,classId,sample){
 const room=classId?byId('classes',classId):null;
 const who=room
  ? {Everyone:'Students, their parents and assigned teachers',Staff:'Assigned teachers',Teachers:'Assigned teachers',Parents:'Parents of students',Students:'Students',Families:'Students and their parents'}[audience]
  : {Everyone:'Everyone',Staff:'All staff, including teachers',Teachers:'Teachers',Parents:'Parents',Students:'Students',Families:'Students and parents'}[audience];
 return (sample?'Sample accounts only. ':'')+who+(room?' in '+room.name:'')+(sample?'. Administrators and directors can also see it.':'. Administrators, directors, the head teacher and deputies can also see it.')
}
function eventInputs(r){
 const sample=eventSample(r),audience=r.audience||'Everyone',classId=r.classId||'';
 const scope=eventScopes()?
  (r.id?'<span class="eventFixed">'+esc(sample?'Sample accounts':'School accounts')+'</span>':
   '<label class="full"><span>Calendar</span><select name="sampleEvent">'+options([['school','School accounts'],['sample','Sample accounts only']],sample?'sample':'school')+'</select></label>'):'';
 return `<label class="full"><span>Event name <em>*</em></span><input name="title" value="${esc(r.title||'')}" maxlength="180" required></label>
 <label><span>Date <em>*</em></span><input type="date" name="date" min="1901-01-01" max="9998-12-31" value="${esc(r.date||today())}" required></label>
 <label><span>Start time (Uganda)</span><input type="time" name="time" value="${esc(r.time||'')}"><small class="muted">Leave blank for all day.</small></label>
 <label><span>Event type</span><select name="type">${options([['','Choose a type'],'Meeting','Sports','Academic','Club','Other'],r.type||'')}</select></label>
 <label><span>Venue</span><input name="location" maxlength="180" value="${esc(r.location||'')}"></label>
 <fieldset class="full eventRecipients"><legend>Who can see this event?</legend><div class="formgrid">${scope}
 <label><span>Audience <em>*</em></span><select name="audience" required>${options(eventGroups,audience)}</select></label>
 <label><span>Class</span><select name="classId">${eventClassChoices(sample,classId)}</select></label>
 <p id="eventAudience" role="status" class="full">${esc(eventSummary(audience,classId,sample))}</p></div></fieldset>
 <label class="full"><span>Notes for attendees</span><textarea name="details" maxlength="3500">${esc(r.details||'')}</textarea></label>`
}
function connectEventFields(form,r){
 const fields=form.elements;
 if(!fields)return;
 const scope=fields.namedItem('sampleEvent'),room=fields.namedItem('classId'),audience=fields.namedItem('audience');
 if(r.classId&&room.value!==r.classId)room.selectedIndex=-1;
 function refresh(e){
  const sample=scope?scope.value==='sample':eventSample(r);
  if(e?.target===scope){
   const wasTargeted=!!room.value||room.selectedIndex===-1;
   room.innerHTML=eventClassChoices(sample);
   if(wasTargeted)room.selectedIndex=-1;
  }
  $('#eventAudience').textContent=room.selectedIndex===-1?'Choose a class or select All classes.':eventSummary(audience.value,room.value,sample)
 }
 form.addEventListener('change',refresh);
 refresh();
}
function checkEvent(item,fd,old){
 item.sampleEvent=old?eventSample(old):eventScopes()&&fd.get('sampleEvent')==='sample';
 if(!eventGroups.includes(item.audience))throw Error('Select the audience for this event.');
 if(!fd.has('classId'))throw Error('Select a class or choose All classes.');
 if(item.sampleEvent&&!eventScopes())throw Error('Refresh to review your sample accounts.');
 const room=byId('classes',item.classId);
 if(item.classId&&(!room||(room._sample===true)!==item.sampleEvent))throw Error('Choose a class from this calendar.');
}
function eventFilters(filters){
 const sel=(key,label,choices)=>'<select class="compact" aria-label="'+esc(label)+'" data-filter="'+key+'"><option value="">'+esc(label)+'</option>'+options(choices,filters[key])+'</select>';
 const dates=new Set(),classIds=new Set(),audiences=new Set(),categories=new Set();
 for(const event of db.events){
  dates.add(event.date);
  if(event.classId)classIds.add(event.classId);
  audiences.add(event.audience||'Everyone');
  if(event.type)categories.add(event.type)
 }
 const rooms=db.classes.filter(c=>classIds.has(c.id)).map(c=>[c.id,c.name+(c._sample&&isAdmin()&&!c.name.endsWith('(Sample)')?' · Sample':'')]);
 const groups=eventGroups.filter(g=>audiences.has(g));
 const types=[...categories].sort();
 // A transfer or an audience change can remove the last option for a filter.
 // Never keep filtering by a choice the user can no longer see or reset.
 if(!eventScopes())delete filters.calendar;
 if(!rooms.some(([id])=>id===filters.classId))delete filters.classId;
 if(!groups.includes(filters.audience))delete filters.audience;
 if(types.length<2||!categories.has(filters.type))delete filters.type;
 if(!['upcoming','past'].includes(filters.period)&&!dates.has(filters.period))delete filters.period;
 const periods=[['upcoming','Today and later'],['past','Past dates']];
 for(const day of [...dates].sort()){
  const date=asDate(day);
  if(Number.isFinite(+date))periods.push([day,eventDayLabel.format(date)])
 }
 return sel('period','All dates',periods)+
  (eventScopes()?sel('calendar','Both calendars',[['school','School only'],['sample','Samples only']]):'')+
  sel('audience','All audiences',groups)+(rooms.length?sel('classId','All classes',rooms):'')+
  (types.length>1?sel('type','All event types',types):'')
}
function eventMatches(r,key,val,day=today()){
 if(key==='period')return val==='upcoming'?r.date>=day:val==='past'?r.date<day:r.date===val;
 if(key==='calendar')return eventSample(r)===(val==='sample');
 if(key==='audience')return (r.audience||'Everyone')===val;
 return r[key]===val
}
function eventPanel(){
 const day=today(),list=db.events.filter(x=>x.date>=day).sort(byEventDate).slice(0,3);
 return `<section class="panel campusEvents"><div class="panelhead"><h2>Upcoming events</h2>${action('tab:events','View all','','link')}</div><div class="familyDates">${list.map((e,i)=>`<button class="event" data-act="view:events:${esc(e.id)}"><span class="datebox ${['blue','purple','green'][i]}">${fmtDate(e.date,{month:'short'}).toUpperCase()}<b>${String(e.date).slice(-2)}</b></span><span><strong>${esc(e.title)}</strong><small>${esc([fmtDate(e.date,{weekday:'short'}),e.time||'All day',e.location].filter(Boolean).join(' · '))}</small><small>${esc(eventReach(e))}</small></span></button>`).join('')||'<p class="small muted">No upcoming events.</p>'}</div></section>`
}
function recent(){
 const dated=fullDirectory(),list=db.students.slice().sort(dated?(a,b)=>String(b.date||'').localeCompare(a.date||''):(a,b)=>a.name.localeCompare(b.name)).slice(0,5);
 return `<div class="panel recent"><div class="panelhead"><h2>${dated?'Recent students':'Student directory'}</h2>${action('go:students','View all','','link')}</div><div class="tablewrap"><table><thead><tr><th>Student name</th><th>Student ID</th><th>Class</th><th>${dated?'Admission date':'Section'}</th><th>Status</th></tr></thead><tbody>${list.map(s=>'<tr><td><button class="person" data-act="view:students:'+esc(s.id)+'">'+avatar(s)+esc(s.name)+sampleLabel(s)+'</button></td><td>'+esc(s.code)+'</td><td>'+esc(classNameOf(s.classId))+'</td><td>'+(dated?fmtDate(s.date):esc(s.category))+'</td><td>'+badge(s.status,s.status==='Active'?'green':'gray')+'</td></tr>').join('')}</tbody></table>${list.length?'':'<p class="empty">No students to display.</p>'}</div></div>`
}
// School dashboard. Render only records and actions the signed-in user can use.
const hasPage=key=>allowed(allPages.find(p=>p[0]===key));
function runFigures(){
 const node=$('.landing.intro');
 if(!node||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const figures=[...node.querySelectorAll('[data-count]')];
 const begin=performance.now();
 function frame(t){
  if(!node.isConnected)return;
  const x=Math.min(1,Math.max(0,(t-begin-100)/760));
  for(const target of figures){
   const v=+target.dataset.count;
   target.textContent=num(x===1?v:Math.round(v*(1-(1-x)**4)));
  }
  if(x<1)requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
const countUp=v=>'<span data-count="'+Number(v)+'">'+num(v)+'</span>';
function trendLine(series,i){
 if(!series.length||!series.some(x=>x))return '';
 const low=Math.min(...series),range=Math.max(...series)-low;
 const points=series.map((v,j)=>[3+j*82/(series.length-1||1),range?33-(v-low)*26/range:18]);
 const d=points.reduce((s,[x,y],j)=>{if(!j)return 'M'+x+' '+y;const [px,py]=points[j-1];return s+' C'+[(px+x)/2,py,(px+x)/2,y,x,y].join(' ')},'');
 const [x,y]=points[points.length-1];
 return `<svg class="trend" aria-hidden="true" viewBox="0 0 92 44"><defs><linearGradient id="shade${i}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="currentColor" stop-opacity=".3"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${d}V44H3Z" fill="url(#shade${i})"/><path class="inkline" d="${d}" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" pathLength="100"/><circle cx="${x}" cy="${y}" r="4.2" fill="currentColor" stroke="white" stroke-width="2.4"/></svg>`
}
function focusPanel(r){
 const staff=db.teachers.filter(t=>t.status==='Active'&&t.role==='Teacher');
 const school=config(),marked=r.count,attended=r.present+r.late;
 const attendance=sees('attendance')&&sees('students'),rate=attendance&&marked?Math.round(r.rate*10)/10:null;
 const progress=rate??0;
 const faces=sees('teachers')?staff.slice(0,6).map((t,i)=>'<span class="face f'+i+'">'+avatar(t)+'</span>').join(''):'';
 const text=attendance?(marked?num(attended)+' of '+num(marked)+' students attended today, including '+num(r.late)+' late arrival'+(r.late===1?'':'s')+'.':'No attendance recorded today. Open the register to check your class.'):esc(school.motto);
 const stats=attendance?[[r.present,'Present'],[r.late,'Late'],[r.absent,'Absent'],...(r.excused?[[r.excused,'Excused']]:[])]:[];
 const work=hasPage('reports')?action('go:reports','View reports','','outlinebtn'):hasPage('classes')?action('go:classes','Classes','','outlinebtn'):'';
 const first=attendance?action('go:attendance',marked?'View register':'Take attendance','','whitebtn'):hasPage('campus')?action('go:campus','Operations','','whitebtn'):action('go:settings','Settings','','whitebtn');
 return `<section class="focuscard${attendance?'':' simplefocus'}">
 <div class="focuscopy"><div class="liveday"><i></i>${esc(school.term)} · ${esc(school.year)}</div>
 <h2>Today <em>at</em><br> Angeda Stars</h2><p>${text}</p>
 ${stats.length?'<div class="focusstats">'+stats.map(([n,label])=>'<div><b>'+countUp(n)+'</b><span>'+label+'</span></div>').join('')+'</div>':''}
 <div class="focusbuttons">${first}${work}</div></div>
 ${attendance?`<button class="orbit" data-act="go:attendance" title="Open the attendance register" aria-label="Attendance today, ${rate===null?'no entries':num(rate)+'% of marked students'}">
 <svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="62" stroke="#ffffff3d" fill="none" stroke-width="8"/>
 ${progress?`<circle class="progressline" transform="rotate(-90 70 70)" cx="70" cy="70" r="62" pathLength="100" stroke="white" stroke-linecap="round" stroke-width="8" fill="none" stroke-dasharray="${progress} 100"/><circle cx="70" cy="8" r="3.5" stroke="white" fill="#790f31" stroke-width="2" transform="rotate(${progress*3.6} 70 70)"/>`:''}</svg>
 <span class="rate"><strong>${rate!==null?countUp(rate)+'%':'—'}</strong>Attendance</span><span class="faces" aria-hidden="true">${faces}</span></button>`:'<img class="focuscrest" src="'+CREST+'" alt="">'}
 </section>`
}
let agendaDate='';

function agenda(){
 const day=agendaDate||today(),list=db.events.slice().sort(byEventDate);
 const onDay=list.filter(e=>e.date===day),upcoming=list.filter(e=>e.date>day);
 const week=dateOffset(-((asDate(day).getUTCDay()+6)%7),day);
 const days=Array.from({length:7},(_,i)=>dateOffset(i,week));
 const weekButtons=days.map((d,i)=>{
  const n=list.filter(e=>e.date===d).length;
  return `<button data-act="day:${d}" aria-label="${fmtDate(d)}${n?', '+n+(n===1?' event':' events'):''}" aria-pressed="${d===day}" class="${n?'hasdate':''}">${'MTWTFSS'[i]}<b>${Number(d.slice(-2))}</b></button>`
 }).join('');
 const row=(e,later=false)=>{
  const meta=[later&&e.time,e.location||e.type,eventReach(e)].filter(Boolean).join(' · ');
  return `<button data-act="view:events:${esc(e.id)}" class="agendaevent" title="${esc([e.title,fmtDate(e.date),e.time||'All day',e.location,eventReach(e)].filter(Boolean).join(' · '))}">
  <time datetime="${esc(e.date)}">${later?fmtDate(e.date,{day:'numeric',month:'short'}):esc(e.time||'All day')}</time><span><b>${esc(e.title)}</b><small>${esc(meta)}</small></span></button>`
 };
 const next=upcoming.slice(0,Math.max(0,2-onDay.length));
 return `<section class="agenda glass" aria-label="School calendar"><div class="agendahead">
 <strong>${day.slice(-2)}</strong>
 <div><b>${fmtDate(day,{weekday:'long'})}</b><small>${fmtDate(day,{month:'long',year:'numeric'})}</small></div>
 ${tool('calendar','Choose a date or view all events','CalendarDays')}</div>
 <div class="week">${weekButtons}</div>
 <div class="agendaevents">${onDay.slice(0,3).map(e=>row(e)).join('')}${next.length?'<small>'+(onDay.length?'Coming up':'No events this day · Coming up')+'</small>'+next.map(e=>row(e,true)).join(''):''}${!onDay.length&&!next.length?'<div class="noagenda">No scheduled events</div>':''}</div>
 <div class="eventFoot">${onDay.length>3?action('events-on:'+day,'View all '+num(onDay.length)+' on '+fmtDate(day,{day:'numeric',month:'short'}),'','link'):action('tab:events','All events','','link')}${can('events')?action('newday:'+day,'Add event','Plus','link'):''}</div></section>`
}
function changeDay(d){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!$('.agenda'))return;
 agendaDate=d;$('.agenda').outerHTML=agenda();
 const target=$('.week [aria-pressed="true"]');
 target?.focus({preventScroll:true})
}
function calendarMenu(){
 const d=agendaDate||today();
 modal('School calendar','<form id="datejump" class="stack"><label>Select a date<input type="date" required min="1901-01-01" max="9998-12-31" name="ondate" value="'+d+'"></label><div class="bar">'+action('day:'+today(),'Today')+action('tab:events','All events','CalendarDays')+'<button class="btn primary" type="submit">View date</button></div></form>');
 $('#datejump').onsubmit=e=>{e.preventDefault();const v=e.currentTarget.ondate.value;closeModal();changeDay(v)}
}
function shortcuts(pool,r,fs,staff){
 const days=db.events.filter(e=>e.date>=today()).length;
 const paths=[
 ['edit:students','Add student',num(pool.length)+' enrolled','UserRoundPlus','students'],
 ['pay','Record payment',sees('invoices')?'UGX '+shortUGX(Math.abs(fs.outstanding))+(fs.outstanding<0?' credit':' due'):'Issue a receipt','Wallet','payments'],
 ['go:attendance','Take attendance',r.count?num(r.count)+' marked today':'Open register','ClipboardCheck','attendance'],
 ['edit:teachers','Add staff',num(staff.length)+' active staff','UserPlus','teachers'],
 ['edit:events','Add event',days+' upcoming','CalendarPlus','events'],
 ['go:reports','View reports','Print or export','ChartColumn','']
 ].filter(x=>x[4]?can(x[4]):hasPage('reports'));
 if(!paths.length)return '';
 return '<section aria-label="Quick actions" class="fastlinks">'+paths.map(([code,name,hint,ic])=>`<button data-act="${code}" class="glass lift">${chip(ic,'',17)}<span><b>${name}</b><small>${esc(hint)}</small></span></button>`).join('')+'</section>';
}
function numbers(pool,staff,fs){
 const teachers=staff.filter(t=>t.role==='Teacher'),board=pool.filter(x=>x.category==='Boarding').length;
 const dates=(list,n)=>Array.from({length:9},(_,i)=>{const end=dateOffset((i-8)*n);return list.filter(x=>x.date&&x.date<=end).length});
 const currentBills=new Set(db.invoices.filter(validTerm).map(i=>i.id));
 const received=db.payments.filter(p=>currentBills.has(p.invoiceId));
 const reversed=db.bursaries.filter(b=>currentBills.has(b.invoiceId)&&b.type==='Reversal'&&b.status==='Approved');
 const amounts=Array.from({length:9},(_,i)=>{const end=dateOffset((i-8)*7);return totalOf(received.filter(x=>x.date<=end))-totalOf(reversed.filter(x=>x.date<=end))});
 const places=totalOf(db.classes,'capacity'),sizes=db.classes.map(c=>pool.filter(s=>s.classId===c.id).length);
 const gain=(list,n)=>list.filter(x=>x.date&&x.date>=dateOffset(-n)&&x.date<=today()).length;
 const tiles=[
 ['students','GraduationCap',countUp(pool.length),user.role==='matron'?'Active boarders':'Total students',user.role==='matron'?'Boarding register':num(board)+' boarders',fullDirectory()?'+'+gain(pool,30):'',fullDirectory()?'Admissions in the last 30 days':'Active students',fullDirectory()?dates(pool,30):[]],
 ['teachers','UsersRound',countUp(teachers.length),'Teachers',num(staff.length-teachers.length)+' support staff',fullDirectory()?'+'+gain(teachers,365):'',fullDirectory()?'Teacher appointments in the last year':'Active teachers',fullDirectory()?dates(teachers,120):[]],
 ['finance','Wallet','<small>UGX</small> '+shortUGX(fs.collected),'Fees collected',esc(config().term)+' · '+esc(config().year),pc(fs.collected,fs.billed),money(fs.collected)+' received this term as a share of billed fees',amounts],
 ['classes','School',countUp(db.classes.length),'Classes',num(places)+' places',sees('students')&&user.role!=='matron'?pc(pool.length,places):'','Class list',sees('students')&&user.role!=='matron'?sizes:[]]
 ].filter(([page])=>hasPage(page));
 return tiles.length?`<section class="numbergrid" aria-label="School figures" style="--n:${tiles.length}">${tiles.map(([page,ic,n,label,sub,delta,hint,data],i)=>`
 <button data-act="go:${page}" title="${esc(hint)}" class="glass lift numbercard ${page}">
 <span class="numberhead">${chip(ic,'',19)}${delta?'<span class="change">'+delta+'</span>':''}</span>
 <strong>${n}</strong><span class="numcaption"><b>${label}</b><small>${sub}</small></span>${trendLine(data,i)}</button>`).join('')}</section>`:''
}
let animateHome=true;
function dashboard(){
 const s=config(),pool=activeStudents(),staff=db.teachers.filter(t=>t.status==='Active'),r=roll(today()),fs=Finance.stats();
 const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Kampala',hour:'2-digit',hourCycle:'h23'}).format(new Date()));
 const greeting=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
 const first=user.name==='School Administrator'?'Administrator':user.name.trim().split(/\s+/)[0];
 const setup=mode==='cloud'&&!db.classes.length&&can('classes');
 const next=can('students')&&!setup?action('edit:students','Add student','Plus','blackbtn'):can('events')?action('edit:events','Add event','Plus','blackbtn'):'';
 const enter=animateHome?' intro':'';
 animateHome=false;
 return `<div class="stack landing${enter}">
 <header class="greet"><div><h1>${greeting}, ${esc(first)}</h1><div class="greetdate">${fmtDate(today(),{weekday:'long',day:'numeric',month:'long'})}${schoolMode()}</div></div>
 <div class="greetbuttons">${DeviceUI.home('mistbtn')}${isAdmin()?action('audit','Activity log','History','mistbtn'):''}${next}</div></header>
 ${setup?'<div class="panel pad bar between"><div><h2>Set up your school</h2><p>Check the term and add classes before admitting students.</p></div>'+action('go:settings','School settings','Settings')+action('defaults','Add standard classes','Plus','btn primary')+'</div>':''}
 <div class="focal${sees('events')?'':' solo'}">${focusPanel(r)}${sees('events')?agenda():''}</div>
 ${numbers(pool,staff,fs)}${shortcuts(pool,r,fs,staff)}
 <div class="morestats${sees('students')&&sees('attendance')?'':' solo'}">${sees('students')?enrollment():''}${sees('attendance')?ring():''}${sees('students')?recent():''}</div>
 </div>`
}
document.addEventListener('change',e=>{
 if(e.target.id==='breakdown'){enrollmentMode=e.target.value;$('.plot').outerHTML=enrollment()}
 if(e.target.id==='chartDay'){chartDay=e.target.value;$('.ringpanel').outerHTML=ring()}
});
// Each register declares a field list, a safe set of visible columns and its filters.
const forms={
 students:['Students','student','name|Full name*;code|Student ID*;classId|Class*|@classes;gender|Gender*|Female,Male;dob|Date of birth|date;category|Section*|Day,Boarding;date|Admission date*|date;status|Status*|Active,Withdrawn,Transferred,Graduated;guardian|Parent or guardian*;phone|Phone number|tel;email|Guardian email|email;relationship|Relationship;address|Home address;emergency|Emergency contact;previous|Previous school;documents|Supporting documents and private file references|memo;verified|Document check|Pending,Verified,Not required;photo|Photo|photo','name code classId gender category status','classId gender status category'],
 admissions:['Applications','application','name|Applicant name*;date|Application date*|date;classId|Class*|@classes;gender|Gender*|Female,Male;dob|Date of birth|date;category|Section*|Day,Boarding;guardian|Guardian*;phone|Telephone*|tel;previous|Previous school;documents|Supporting documents and private file references|memo;verified|Document check|Pending,Verified,Not required;status|Status*|Pending,Declined;details|Supporting information|memo','name classId guardian phone date status','classId status'],
 parents:['Guardians','guardian','name|Full name*;studentId|Student*|@students;relationship|Relationship*;phone|Phone number*|tel;email|Email|email;address|Address;contact|Preferred contact|Phone,SMS,Email,WhatsApp','name studentId relationship phone contact','relationship'],
 conduct:['Student history','history entry','studentId|Student*|@students;date|Date*|date;type|Entry*|Award,Discipline,Transfer,Withdrawal,Graduation,Other;details|Details*|memo','studentId date type details','type studentId'],
 teachers:['Staff directory','staff member','name|Full name*;code|Staff ID*;role|Job title*|Teacher,Head Teacher,Deputy Head Teacher,Bursar,Nurse,Matron,Driver,Office staff,Storekeeper,Catering,Other;department|Department;entitlement|Annual leave allowance in calendar days|int;subject|Subject or specialism;phone|Phone number|tel;email|Email|email;date|Appointment date*|date;gender|Gender|Female,Male;contract|Contract|Permanent,Fixed term,Part time,Temporary;status|Employment*|Active,On leave,Inactive;qualifications|Qualifications;emergency|Next of kin and contact;photo|Photo|photo','name code role department subject phone status','role status subject department'],
 stafflogs:['Staff records','staff record','teacherId|Staff member*|@teachers;date|Start date*|date;end|End date|date;type|Record type*|Leave,Contract,Appraisal,Discipline,Training;status|Status*|Pending,Approved,Declined,Complete;details|Details*|memo','teacherId type date end status','type status'],
 classes:['Classes','class','name|Class name*;levelName|Class level;stream|Stream;teacherId|Class teacher|@teachers;capacity|Number of places*|int;subjects|Subjects separated by commas*|memo','name levelName stream teacherId students capacity subjects','teacherId'],
 events:['Events','event','title|Event name*;date|Event date*|date;time|Start time|time;location|Venue;type|Event type|Meeting,Sports,Academic,Club,Other;audience|Audience*|Everyone,Staff,Teachers,Parents,Students,Families;classId|Class|@classes;details|Notes|memo','title date time location audience classId type','type audience classId'],
 notices:['Noticeboard','notice','title|Subject*;date|Date*|date;audience|Audience*|Everyone,Staff,Families;details|Announcement*|memo','title audience date details','audience'],
 messages:['Family inbox','message','studentId|Student*|@students;details|Message*|memo','studentId from date details','studentId'],
 dorms:['Dormitories','dormitory','name|Dormitory name*;capacity|Number of beds*|int;supervisor|Supervisor','name capacity occupied available supervisor',''],
 boarding:['Boarding','boarding record','studentId|Boarding student*|@students;dormId|Dormitory*|@dorms;room|Room*;bed|Bed number in dormitory*;date|Date*|date;status|Status*|In residence,Leave out,Returned,Checked out,Visitor,Incident;leaveType|Leave type|Weekend,Holiday,Other;authority|Leave authorisation reference;releaseTo|Released to;expected|Expected return|date;returned|Actual return|date;details|Departure, visitor or incident notes|memo','studentId dormId room bed date status','dormId status'],
 medical:['Clinic','clinic record','studentId|Student*|@students;date|Date*|date;type|Type*|Consultation,Medical alert,Allergy,Injury,Referral;details|Clinical notes*|memo;treatment|Treatment and follow-up|memo;guardianAction|Guardian contact|Pending,Contacted,Not required;guardianDate|Contact date|date;guardianChannel|Contact method|Phone,Family inbox,In person;guardianRef|Verified guardian or contact reference','studentId date type','type'],
 meals:['Meals','meal','date|Date*|date;type|Meal*|Breakfast,Break,Lunch,Supper;name|Menu*;audiencePlan|Meals for*|Automatic,All pupils,Boarders,Day pupils;extra|Additional servings|int;quantity|Servings*|int;amount|Total cost in UGX|int;used|Consumed servings|int;discarded|Wasted servings|int;details|Consumption and waste|memo','date type name quantity amount','type'],
 routes:['Routes','route','name|Route name*;vehicle|Vehicle*;driver|Driver*;capacity|Seats*|int;plate|Registration number;licence|Driver permit reference;insurance|Insurance reference;insuranceDue|Insurance expiry|date;inspection|Next inspection|date;maintenance|Next maintenance|date;date|Next service|date;details|Inspection and service details|memo','name vehicle driver capacity occupied date',''],
 transport:['Transport','allocation','studentId|Student*|@students;routeId|Route*|@routes;date|From*|date;until|End date|date;feeItem|Matching invoice item (default Transport);location|Pick-up point*;amount|Agreed charge in UGX|int;status|Status*|Active,Ended','studentId routeId location date amount status','routeId status'],
 stock:['Stores','stock item','name|Item*;group|Category|Supplies,Food,Other;unit|Unit*;quantity|On hand*|int;minimum|Reorder level*|int;amount|Unit cost in UGX|int;details|Movement notes|memo','name group quantity unit minimum amount reorder','group'],
 assets:['Assets','asset','name|Asset*;code|Asset number*;quantity|Quantity*|int;date|Acquired*|date;location|Location*;amount|Total cost in UGX|int;condition|Condition*|Good,Fair,Repair;custodian|Custodian;details|Transfers, servicing or disposal|memo','name code location quantity amount condition','condition location'],
 library:['Library','library entry','name|Book title*;code|Copy number*;borrower|Borrower;date|Date borrowed|date;due|Return by|date;status|Status*|Available,On loan,Lost,Under repair','name code borrower due status','status'],
 procurement:['Procurement','requisition','name|Item*;date|Date*|date;quantity|Quantity*|int;supplier|Selected supplier*;reference|Selected quotation reference*;amount|Quoted total in UGX*|int;status|Status*|text;details|Comparative quotes and request notes|memo','name supplier date quantity amount status','status'],
 settings:['School profile','school profile','intake|Online admissions|Open,Paused;name|School name*;motto|Motto;phone|School phone|tel;email|School email|email;location|Location*;year|Academic year*|year;term|Active term*|Term 1,Term 2,Term 3','','']
};
const families={students:['students','admissions','parents','conduct'],teachers:['teachers','stafflogs'],classes:['classes'],campus:campusKinds,comms:commsKinds};
const labelOf=(k,f)=>fieldList(k).find(x=>x[0]===f)?.[1]||({students:'Students',occupied:'Occupied',available:'Available',reorder:'Stock level',from:'From',date:'Date'}[f]||f);
const fieldList=k=>forms[k][2].split(';').map(v=>{const [f,l,t='text']=v.split('|');return [f,l.replace('*',''),t,l.endsWith('*')]});
const refKey={studentId:'students',classId:'classes',teacherId:'teachers',dormId:'dorms',routeId:'routes'};
function valueOf(k,r,f){
 if(k==='events'){
  if(f==='classId'&&!r.classId)return 'All classes';
  if(f==='audience')return r.audience||'Everyone';
  if(f==='time')return r.time||'All day'
 }
 if(refKey[f])return byId(refKey[f],r[f])?.name||'—';
 if(f==='students')return activeStudents().filter(s=>s.classId===r.id).length;
 if(f==='occupied')return k==='routes'?db.transport.filter(s=>s.routeId===r.id&&s.status==='Active').length:db.boarding.filter(s=>s.dormId===r.id&&s.status==='In residence').length;
 if(f==='available')return r.capacity-valueOf(k,r,'occupied');
 if(f==='reorder')return Number(r.quantity)<=Number(r.minimum)?'Reorder':'In stock';
 if(['date','dob','due','end'].includes(f))return fmtDate(r[f]);
 if(f==='amount'&&r[f]!==undefined&&r[f]!=='')return money(r[f]);
 return r[f]??''
}
const statusTag=v=>badge(v,['Active','In residence','Admitted','Good','Approved','In stock','Received','Available','Complete'].includes(v)?'green':['Reorder','Declined','Lost','Inactive','Withdrawn'].includes(v)?'red':['On leave','Pending','Requested','On loan'].includes(v)?'amber':'blue');
function options(list,val){return list.map(entry=>{let [k,l]=Array.isArray(entry)?entry:[entry,entry];return '<option value="'+esc(k)+'" '+(k===val?'selected':'')+'>'+esc(l)+'</option>'}).join('')}
let listView={};
function directoryColumns(k){
 return forms[k][3].split(' ').filter(f=>!(k==='teachers'&&['phone','department'].includes(f)&&!fullDirectory())&&!(k==='classes'&&f==='teacherId'&&!sees('teachers')))
}
function filtered(k){
 const {q='',filters={}}=listView,fields=directoryColumns(k);
 const d=k==='events'?today():null,criteria=Object.entries(filters),search=q.trim().toLowerCase();
 const rows=db[k].filter(r=>criteria.every(([a,b])=>!b||(k==='events'?eventMatches(r,a,b,d):r[a]===b))&&(!search||fields.map(f=>valueOf(k,r,f)).join(' ').toLowerCase().includes(search)));
 if(k==='events'){
  return rows.sort((a,b)=>a.date<d?(b.date<d?-byEventDate(a,b):1):b.date<d?-1:byEventDate(a,b))
 }
 if(['classes','teachers','dorms','routes'].includes(k))return rows.sort((a,b)=>(a.name||'').localeCompare(b.name,'en',{numeric:true}));
 return rows.reverse().sort((a,b)=>String(b.date||'').localeCompare(a.date||''))
}

function campusCanAdd(k){
 return can(k)&&(k!=='procurement'||['admin','head','deputy','storekeeper'].includes(user.role))
}
function campusCanEdit(k,r){
 return !!r&&can(k)&&!['messages','procurement'].includes(k)&&!(k==='admissions'&&r.status==='Admitted')&&
  !(k==='assets'&&r.condition==='Disposed')&&!(k==='boarding'&&r.status==='Returned')
}
function campusCanDelete(k,r){
 return campusCanEdit(k,r)&&k!=='medical'&&!(k==='boarding'&&r.status==='Leave out')&&
  !(['stock','assets'].includes(k)&&r.campusLog)
}
const CampusOps=(()=>{
 const titles={teachers:'Leave balances',boarding:'Welfare report',stock:'Stock valuation',assets:'Asset history',meals:'Catering costs',routes:'Fleet schedule',transport:'Transport income',procurement:'Purchase register',medical:'Guardian follow-up'};
 const hints={
 teachers:'Record each staff member’s annual entitlement. Balances count calendar days of approved or completed leave.',
 boarding:'Keep the bed allocation active. Add a separate leave record, then edit that record on return.',
 stock:'Set the starting balance once. Open an item to post a purchase, issue, return or waste.',
 assets:'Open an asset to record verification, transfers, maintenance or disposal.',
 procurement:'An authorised requester submits a quote. A director reviews it, the requester places the order, a different officer confirms receipt and a bursar records payment.',
 medical:'Verify guardians before contacting them. Keep all clinical details in the clinic record.',
 meals:'Choose the date and meal before calculating servings. Log ingredient purchases and meal issues in Stores.',
 transport:'Record route charges here. Accounts with finance access can compare Transport invoices with receipts.'
 };
 const btn=(op,label,key='',primary=false)=>action('campus-op:'+op+':'+key,label,'',primary?'btn primary':'btn');
 const scoped=(k)=>db[k].filter(x=>!sampleRow(x));
 const group=(rows,pred)=>rows.reduce((s,r)=>s+(Number(pred(r))||0),0);
 const person=(r)=>byId('students',r.studentId)?.name||'—';
 const years=()=>[...new Set([today().slice(0,4),String(config().year),...scoped('stafflogs').flatMap(s=>[s.date,s.end].filter(Boolean).map(t=>t.slice(0,4)))])].filter(v=>/^\d{4}$/.test(v)).sort().reverse();
 function panel(k){
   if(!titles[k]||k==='teachers'&&!sees('stafflogs')||family())return '';
   const year=k==='teachers'?'<label>Leave year<select id="leaveYear">'+options(years(),today().slice(0,4))+'</select></label>':'';
   return '<div class="panel pad stack"><div class="bar between"><strong>'+esc(forms[k][0])+'</strong><div class="bar">'+year+btn('report',titles[k],k)+(k==='stock'?btn('report','Movement report','moves'):'')+'</div></div>'+
    '<p class="small muted">'+esc(hints[k]||'Check vehicle, inspection and maintenance deadlines.')+' Reports use school records only.</p></div>'
 }
 const steps={Approved:['approval','Approve','Approval reference'],Declined:['approval','Decline','Reason for decline'],Ordered:['order','Place order','Purchase order number'],Received:['receipt','Confirm receipt','Goods received note number'],Paid:['payment','Record payment','Posted payment reference']};
 function decisions(r){
   if(!r.requestedBy||!can('procurement'))return [];
   const id=user.id,role=user.role;
   if(r.status==='Requested'&&role==='director'&&id!==r.requestedBy)return ['Approved','Declined'];
   if(r.status==='Approved'&&id===r.requestedBy&&campusCanAdd('procurement'))return ['Ordered'];
   if(r.status==='Ordered'&&['storekeeper','head','deputy'].includes(role)&&![r.requestedBy,r.approvalBy].includes(id))return ['Received'];
   if(r.status==='Received'&&role==='bursar'&&![r.requestedBy,r.approvalBy,r.receiptBy].includes(id))return ['Paid'];
   return []
 }
 function controls(k,r,vals){
   if(k==='procurement'){
     if(!r.requestedBy)vals.push(['Archive','Historical entry · create a new request for further processing']);
     else for(const [step,label] of [['requested','Requested by'],['approval','Decision'],['order','Purchase order'],['receipt','Goods received'],['payment','Payment']]){
       if(r[step+'Name'])vals.push([label,[r[step+'Date'],r[step+'Name'],r[step+'Ref']].filter(Boolean).join(' · ')])
     }
     return decisions(r).map(d=>btn(d,steps[d][1],r.id,d!=='Declined')).join('')
   }
   if(k==='medical'&&can('messages')&&byId('students',r.studentId))return btn('contact','Prepare family message',r.id);
   if(!['stock','assets'].includes(k))return '';
   const list=r.campusLog||[],last=list[list.length-1];
   if(last)vals.push(['Last activity',last.date+' · '+last.type+' · '+last.note]);
   return (campusCanEdit(k,r)?btn(k,k==='stock'?'Post movement':'Record asset event',r.id,true):'')+
      (last?btn('log'+k,'View history',r.id):'')
 }
 function mealCount(date,type,plan,extra){
   if(!date||!Number.isFinite(+asDate(date)))return null;
   const pupils=scoped('students').filter(r=>r.status==='Active'&&(!r.date||r.date<=date));
   const away=new Set(scoped('boarding').filter(r=>['Leave out','Returned'].includes(r.status)&&r.date<=date&&(!r.returned||r.returned>date)).map(r=>r.studentId));
   const day=user.role==='matron'?user.mealDayCount:pupils.filter(r=>r.category==='Day').length;
   const board=pupils.filter(r=>r.category==='Boarding'&&!away.has(r.id)).length;
   const weekend=[0,6].includes(asDate(date).getUTCDay());
   const useDays=plan==='Automatic'?(!weekend&&['Break','Lunch'].includes(type)):plan!=='Boarders';
   const useBoard=plan!=='Day pupils';
   if(useDays&&!Number.isInteger(day))return null;
   const d=useDays?day:0,b=useBoard?board:0;
   return {d,b,weekend,count:d+b+extra}
 }
 function connect(k,r,form){
   if(!form?.elements)return;
   const field=f=>form.elements.namedItem(f);
   const lock=f=>{if(field(f))field(f).readOnly=true};
   if(k==='procurement'){field('status').value='Requested';lock('status');field('amount').min=1;field('quantity').min=1;field('date').max=today()}
   if(k==='stock'&&r.id){lock('quantity');lock('unit')}
   if(k==='assets'&&r.id){lock('code');lock('location');lock('custodian')}
   if(k==='boarding'){
     const target=field('status');
     const sync=()=>{
       const leaving=['Leave out','Returned'].includes(target.value);
       for(const name of ['authority','releaseTo','leaveType','expected','returned']){
         const visible=leaving&&(name!=='returned'||target.value==='Returned');
         field(name).closest('label').hidden=!visible;
         field(name).required=visible
       }
     };
     target.addEventListener('change',sync);sync()
   }
   if(k!=='meals')return;
   field('quantity').closest('label').insertAdjacentHTML('afterend','<div class="full panel pad stack"><span id="mealEstimate" aria-live="polite"></span><div><button class="btn" type="button" id="applyServings">Use calculated servings</button></div><small class="muted">Automatic uses boarders for weekends, breakfast and supper. School-day break and lunch add day pupils. The count excludes boarders on recorded leave. Adjust for other absences before saving.</small></div>');
   const preview=()=>{
     const result=mealCount(field('date').value,field('type').value,field('audiencePlan').value,Number(field('extra').value||0));
     $('#mealEstimate').textContent=result?(result.weekend?'Weekend':'Weekday')+' · '+result.b+' boarding + '+result.d+' day + '+Number(field('extra').value||0)+' extra = '+result.count+' servings':'Refresh to load the pupil counts or enter servings manually.';
     $('#applyServings').disabled=!result;
     $('#applyServings').onclick=()=>{if(result)field('quantity').value=result.count}
   };
   form.addEventListener('input',preview);form.addEventListener('change',preview);preview()
 }
 function validate(k,r,old){
   if(k==='meals'&&Number(r.used)+Number(r.discarded)>r.quantity)throw Error('Consumed and wasted servings exceed the planned quantity.');
   if(k==='medical'&&r.guardianAction==='Contacted'&&(!r.guardianDate||!r.guardianChannel||!r.guardianRef||r.guardianDate>today()||r.guardianDate<r.date))throw Error('Record the contact date, method and verified guardian.');
   if(k==='boarding'&&old&&r.status==='Leave out')throw Error('Add leave separately. Edit open leave only to record the return.');
   if(k==='boarding'&&r.status==='Returned'&&old?.status!=='Leave out')throw Error('Edit the original leave record to mark the return.');
   if(k==='stafflogs'&&r.type==='Leave'&&['Approved','Complete'].includes(r.status)&&!r.end)throw Error('Record the last day of leave.');
   if(k==='stock'&&r.amount==='')r.amount=0;
   if(k==='transport'&&r.until&&r.until<r.date)throw Error('The transport end date is earlier than the start.');
 }
 function transaction(title,html,button,fn){
   const who=user;
   modal(title,'<form id="campusTransaction" class="stack">'+html+footer(button)+'</form>');
   const form=$('#campusTransaction');
   form.onsubmit=async e=>{
     e.preventDefault();
     if(busy||who!==user||!form.isConnected)return;
     const data=Object.fromEntries(new FormData(form));
     for(const k of Object.keys(data))data[k]=data[k].trim();
     try{await fn(data)}catch(error){toast(error.message)}
   }
 }
 function purchase(r,op){
   if(!r||!decisions(r).includes(op))return;
   const [,label,ref]=steps[op];
   const note=op==='Paid'?'<p class="explain">Record a payment already posted in the accounts. This action does not transfer funds or post a second journal.</p>':'';
   transaction(label,facts([['Purchase',r.name],['Quantity',r.quantity],['Supplier',r.supplier],['Quote',r.reference],['Amount',money(r.amount)]])+note+
     '<label>'+ref+'<input name="stepRef" maxlength="160" required></label>',label,v=>{
       if(!v.stepRef)throw Error('Enter a reference or decision note.');
       return save('procurement',{...r,status:op,stepRef:v.stepRef},'Purchase updated.')
     })
 }
 function movement(k,r){
   if(!campusCanEdit(k,r))return;
   const stock=k==='stock';
   const kinds=stock?['Purchase','Issue','Return','Waste','Meal issue']:['Verification','Transfer','Maintenance','Disposal'];
   const fields=stock?'<label>Quantity in '+esc(r.unit)+'<input type="number" min="1" max="999999999" name="qty" required></label><label>Waste within meal issue<input name="waste" type="number" value="0" min="0"></label>':
    '<label>New location<input name="location" maxlength="160"></label><label>New custodian<input name="custodian" maxlength="160"></label>';
   transaction(stock?'Post stock movement':'Record asset event',
    '<p>'+esc(r.name)+' · '+esc(r.quantity)+(stock?' '+esc(r.unit)+' on hand':' · '+esc(r.location))+'</p>'+
    '<label>Activity<select name="type">'+options(kinds,kinds[0])+'</select></label><div class="formgrid"><label>Date<input type="date" name="date" value="'+today()+'" max="'+today()+'" required></label>'+fields+'</div>'+
    '<label>Reference and notes<input name="note" required maxlength="240" placeholder="Document number, destination or findings"></label><p class="small muted">Posted activity remains on file.'+(stock?' Record each purchase at the current unit cost. For meals, include the wasted portion in the quantity issued.':' Disposal closes this record.')+'</p>',
    'Record activity',v=>{
      if(!v.note)throw Error('Enter a reference.');
      if(stock){
        v.qty=Number(v.qty);v.waste=v.type==='Meal issue'?Number(v.waste):0;
        if(v.waste>v.qty)throw Error('Waste exceeds the quantity issued.')
      }else if(v.type!=='Transfer'){delete v.location;delete v.custodian}
      return save(k,{...r,campusPost:v},'Activity recorded.')
    });
   const f=$('#campusTransaction').elements;
   const update=()=>{for(const n of stock?['waste']:['location','custodian']){
     const el=f.namedItem(n),show=f.namedItem('type').value===(stock?'Meal issue':'Transfer');
     el.closest('label').hidden=!show;el.required=show
   }};
   f.namedItem('type').onchange=update;update()
 }
 const deposit=(e,field)=>e[field]!==undefined&&e[field]!==''?Number(e[field]):null;
 function leaveRows(staff,year){
   const low=year+'-01-01',high=year+'-12-31';
   const dates=new Map(staff.map(r=>[r.id,new Set()]));
   for(const x of scoped('stafflogs')){
     if(x.type!=='Leave'||!['Approved','Complete'].includes(x.status)||!dates.has(x.teacherId)||!x.date)continue;
     const start=x.date>low?x.date:low,last=(x.end||x.date)<high?(x.end||x.date):high;
     for(let dt=+asDate(start),end=+asDate(last),n=0;dt<=end&&n<366;dt+=86400000,n++)dates.get(x.teacherId).add(dt);
   }
   return staff.map(r=>{
     const used=dates.get(r.id).size,allowance=deposit(r,'entitlement');
     return [r.code,r.name,r.department||'—',allowance??'Unset',used,allowance===null?'Unset':allowance-used]
   })
 }
 function activityRows(rows,stock,from,to){
   const out=[];
   for(const r of rows)for(const x of r.campusLog||[]){
     if(from&&x.date<from||to&&x.date>to)continue;
     const cols=stock?[r.name+' · '+r.unit,x.type,x.qty,x.type==='Meal issue'?x.qty-x.waste:'',x.type==='Meal issue'?x.waste:x.type==='Waste'?x.qty:'',x.balance,x.unitCost]:
       [r.code+' · '+r.name,x.type,x.location,x.custodian];
     out.push([x.date,...cols,x.note,x.actor])
   }
   return out.sort((a,b)=>String(b[0]).localeCompare(a[0]))
 }
 const incomeAccess=()=>['invoices','payments','bursaries'].every(sees);
 function incomeRows(allocations,from,to){
   const term=config(),money=incomeAccess();
   const out=allocations.map(r=>[person(r),byId('routes',r.routeId)?.name||'—',r.status,r.amount,...(money?[0,0,0]:[])]);
   if(!money)return out;
   const index=new Map();
   scoped('transport').forEach(x=>{
     if(!index.has(x.studentId))index.set(x.studentId,[]);
     index.get(x.studentId).push(x)
   });
   const items=new Map(allocations.map((r,i)=>[r.id,out[i]]));
   for(const bill of Finance.balanceRows()){
     if(sampleRow(bill)||bill.term!==term.term||String(bill.year)!==String(term.year)||from&&bill.date<from||to&&bill.date>to)continue;
     const norm=s=>String(s||'Transport').trim().toLowerCase();
     const matches=(index.get(bill.studentId)||[]).filter(x=>x.date<=bill.date&&(!x.until||x.until>=bill.date)&&norm(x.feeItem)===norm(bill.item));
     if(matches.length===1){
       const line=items.get(matches[0].id);
       if(line){line[4]+=bill.net;line[5]+=bill.paid;line[6]+=bill.balance}
     }else if(matches.some(x=>items.has(x.id))||(!matches.length&&norm(bill.item)==='transport'&&!listView.q&&!Object.values(listView.filters||{}).some(Boolean))){
       out.push([person(bill),'Check allocation',bill.number,'—',bill.net,bill.paid,bill.balance])
     }
   }
   return out
 }
 function report(key,id=''){
   const k=key==='moves'?'stock':key;
   if(!titles[k]||!sees(k)||family()||k==='teachers'&&!sees('stafflogs'))return;
   const selected=id?byId(k,id):null;
   if(id&&!selected||!id&&listView.tab!==k)return;
   const owner=user,year=$('#leaveYear')?.value||today().slice(0,4),hasDates=(key!=='transport'||incomeAccess())&&['assets','moves','procurement','meals','boarding','transport','medical'].includes(key);
   const source=(id?[selected]:filtered(k)).filter(r=>!sampleRow(r));
   if(id&&!source.length)return toast('Activity reports are available for school items only.');
   let title=(key==='moves'?'Stock movements':titles[k])+(key==='teachers'?' · '+year:'')+(id?' · '+selected.name:'');
   if(key==='transport'&&!incomeAccess())title='Route charges';
   const dateLabel=key==='transport'?'Invoice dates':key==='boarding'?'Entry dates':'Dates';
   const filters=hasDates?'<div class="bar"><label>'+dateLabel+' from<input id="opsFrom" type="date"></label><label>Through<input id="opsTo" type="date"></label></div>':'';
   modal(title,'<div class="stack">'+filters+'<div id="opsOutput"></div><div class="actions">'+
     action('close','Close')+'<button type="button" id="opsExport" class="btn">Export</button><button type="button" id="opsPrint" class="btn primary">Print</button></div></div>',true);
   const show=()=>{
     const from=$('#opsFrom')?.value||'',to=$('#opsTo')?.value||'';
     const output=$('#opsOutput'),exp=$('#opsExport'),print=$('#opsPrint');
     exp.disabled=print.disabled=true;
     if(from&&to&&from>to){output.textContent='Choose an end date on or after the start.';return}
     const rows=!hasDates||['moves','assets','transport'].includes(key)?source:source.filter(r=>(!from||r.date>=from)&&(!to||r.date<=to));
     let labels,values,notes='';
     const join=(...parts)=>parts.filter(Boolean).join(' · ');
     if(key==='teachers'){
       labels=['Staff ID','Employee','Department','Allowed','Used','Balance'];values=leaveRows(rows,year);
       notes='Calendar days, including approved future leave. Based on the current annual entitlement for each staff member.'
     }else if(key==='boarding'){
       labels=['Date','Pupil','Dorm / room / bed','Record','Authority or notes','Expected','Returned'];
       values=rows.map(r=>[r.date,person(r),join(byId('dorms',r.dormId)?.name,r.room,r.bed),r.status,r.authority||r.details,r.expected,r.returned]);
       notes='Incidents '+rows.filter(r=>r.status==='Incident').length+' · Visitors '+rows.filter(r=>r.status==='Visitor').length+' · Overdue returns '+rows.filter(r=>r.status==='Leave out'&&r.expected&&r.expected<today()).length
     }else if(key==='procurement'){
       labels=['Date','Item','Supplier','Quote','UGX','Stage','Order','Receipt','Payment'];
       values=rows.map(r=>[r.date,r.name,r.supplier,r.reference,r.amount,r.status,r.orderRef,r.receiptRef,r.paymentRef]);
       notes='Paid '+money(group(rows,r=>r.status==='Paid'?r.amount:0))+' · Awaiting approval '+rows.filter(r=>r.status==='Requested').length
     }else if(key==='medical'){
       labels=['Date','Pupil','Guardian contact','Method','Contacted on'];values=rows.map(r=>[r.date,person(r),r.guardianAction||'Review',r.guardianChannel,r.guardianDate]);
       notes='For authorised clinic staff only. Follow up with the verified guardian before marking contact complete.'
     }else if(key==='meals'){
       labels=['Date','Meal','Menu','Servings','Eaten','Waste','Cost UGX','UGX / serving'];
       values=rows.map(r=>[r.date,r.type,r.name,r.quantity,r.used,r.discarded,r.amount,r.quantity&&r.amount!==''?Math.round(r.amount/r.quantity):'—']);
       notes='Servings '+num(group(rows,r=>r.quantity))+' · Wasted '+num(group(rows,r=>r.discarded))+' · Recorded cost '+money(group(rows,r=>r.amount))+'. Enter costs once in Accounts for financial reporting.'
     }else if(key==='routes'){
       labels=['Route','Vehicle','Driver','Insurance due','Inspection','Service','Maintenance'];
       values=rows.map(r=>[r.name,join(r.plate,r.vehicle),r.driver,r.insuranceDue,r.inspection,r.date,r.maintenance]);
       notes='Due today or overdue on '+rows.filter(r=>[r.insuranceDue,r.inspection,r.date,r.maintenance].some(x=>x&&x<=today())).length+' routes. Review missing dates.'
     }else if(key==='transport'){
       const finance=incomeAccess();labels=['Pupil','Route','Status','Agreed UGX',...(finance?['Billed','Paid','Due']:[])];
       values=incomeRows(rows,from,to);
       notes=finance?config().term+' · '+config().year+' · Net collected '+money(group(values,r=>r[5]))+'. Matches invoice item, pupil and date. Review ambiguous allocations separately.':'These charges do not confirm payment. Finance access is needed to view collections.'
     }else if(key==='stock'){
       labels=['Item','Group','Unit','On hand','Unit UGX','Value UGX','Reorder'];
       values=rows.map(r=>[r.name,r.group,r.unit,r.quantity,r.amount,Math.round(r.quantity*(r.amount||0)),valueOf('stock',r,'reorder')]);
       notes='Stock at current unit cost '+money(group(values,v=>v[5]))+'. Review any missing unit costs.'
     }else if(key==='moves'||key==='assets'){
       labels=key==='moves'?['Date','Item','Activity','Qty','Used','Waste','Balance','Unit UGX','Reference','Officer']:['Date','Asset','Activity','Location','Custodian','Reference','Officer'];
       values=activityRows(rows,key==='moves',from,to);
       notes=key==='moves'?'Used and waste show the split of each meal issue. Waste entered separately is also deducted.':'Edits to basic asset details appear in the activity log.'
     }else return;
     const tableRow=(row,tag)=>'<tr>'+row.map(v=>'<'+tag+'>'+esc(v??'')+'</'+tag+'>').join('')+'</tr>';
     const note=join(notes,from&&'From '+from,to&&'Through '+to,values.length+' rows');
     const html='<div class="rp-print"><p class="small muted">'+esc(note)+'</p><div class="tablewrap"><table><thead>'+tableRow(labels,'th')+'</thead><tbody>'+values.map(r=>tableRow(r,'td')).join('')+'</tbody></table></div></div>';
     output.innerHTML=html;
     exp.disabled=print.disabled=!values.length;
     const allowed=()=>user===owner&&sees(k)&&output.isConnected;
     exp.onclick=()=>{if(allowed())csv(title,[labels,...values])};
     print.onclick=()=>{if(allowed())printDoc(title,html)}
   };
   if(hasDates)$('#opsFrom').onchange=$('#opsTo').onchange=show;
   show()
 }
 function open(op,id){
   if(!user||busy)return;
   if(op==='report')return report(id);
   if(op==='logstock'||op==='logassets')return report(op==='logstock'?'moves':'assets',id);
   if(op==='stock'||op==='assets')return movement(op,byId(op,id));
   if(op==='contact'&&sees('medical')&&can('messages')){
     const r=byId('medical',id);
     if(!r||!byId('students',r.studentId))return;
     return confirmDo('Contact verified family','Check the pupil’s linked guardian accounts before continuing. The draft contains no medical diagnosis or treatment. Review it and choose Send to inbox only when authorised.',()=>editRecord('messages','',{studentId:r.studentId,details:'Please contact the school office privately about your child as soon as possible.'}),'Open draft')
   }
   if(Object.prototype.hasOwnProperty.call(steps,op))purchase(byId('procurement',id),op)
 }
 return {open,panel,controls,connect,validate}
})();
function recordsPage(page,p){
 const tabs=families[page].filter(sees);
 if(listView.page!==page||p.tab||p.filters)listView={page,tab:tabs.includes(p.tab)?p.tab:tabs[0],q:'',filters:p.filters||{},idx:0};
 const {tab:k,filters}=listView;
 const [title,record,,,filterspec]=forms[k];
 const info={students:'Manage enrolment, guardian details and student history.',classes:'Assign teachers, subjects and class sizes.',teachers:'Manage teaching and support staff.',campus:'Manage welfare, transport and school resources.',comms:family()?'School announcements and messages about your children.':'Manage school events, notices and family messages.'};
 const filtersHTML=k==='events'?eventFilters(filters):filterspec.split(' ').filter(f=>f&&(f!=='teacherId'||sees('teachers'))&&(f!=='department'||fullDirectory())).map(f=>{
  const choices=refKey[f]?db[refKey[f]].map(r=>[r.id,recordName(r)]):[...new Set(db[k].map(r=>r[f]).filter(Boolean))].sort();
  return '<select class="compact" aria-label="'+esc(labelOf(k,f))+'" data-filter="'+f+'"><option value="">'+esc(({classId:'All classes',teacherId:'All staff',studentId:'All students',status:'All statuses',category:'All sections',gender:'All genders',subject:'All subjects',role:'All roles'})[f]||'All · '+labelOf(k,f))+'</option>'+options(choices,filters[f])+'</select>'
 }).join('');
 const stats=summaryTiles(k)+CampusOps.panel(k);
 return pageHead(pageName(page),info[page],(k==='students'&&can(k)?action('roster','Import','Upload'):'')+action('exportlist','CSV','Download')+action('excel14','Excel','Download')+(campusCanAdd(k)?action('edit:'+k,k==='messages'?'New message':'Add '+record,'Plus','btn primary'):''))+
 (tabs.length>1?'<div class="tabs">'+tabs.map(t=>action('tab:'+t,forms[t][0],'',k===t?'active':'')).join('')+'</div>':'')+
 '<div class="stack">'+(k==='notices'&&user.role==='admin'?'<p class="explain">Open a saved notice and select <strong>Send phone alert</strong> to notify people who enabled alerts.</p>':'')+stats+'<div class="panel"><div class="filters bar"><div>'+icon('Search',17)+'<input id="findrow" type="search" aria-label="Search '+esc(title)+'" placeholder="Search '+esc(title.toLowerCase())+'…" value="'+esc(listView.q)+'"></div>'+filtersHTML+tool('tab:'+k,'Reset filters','RotateCcw')+'</div><div id="listbody">'+recordTable()+'</div></div></div>'
}
function summaryTiles(k){
 const active=activeStudents(),staff=db.teachers;
 let items;
 if(k==='students')items=[['Active students',active.length,'GraduationCap'],['Boys',active.filter(x=>x.gender==='Male').length,'Users'],['Girls',active.filter(x=>x.gender==='Female').length,'UsersRound'],['Boarders',active.filter(x=>x.category==='Boarding').length,'BedDouble']];
 if(k==='teachers')items=[['Total staff',staff.length,'UsersRound'],['Teachers',staff.filter(t=>t.role==='Teacher').length,'BookOpen'],['Active staff',staff.filter(t=>t.status==='Active').length,'UserCheck'],['On leave',staff.filter(t=>t.status==='On leave').length,'CalendarClock']];
 if(k==='classes')items=[['Classes',db.classes.length,'School'],['Students',active.length,'GraduationCap'],['Subjects',new Set(db.classes.flatMap(x=>x.subjects?.split(',').map(s=>s.trim())).filter(Boolean)).size,'BookOpen'],['Available places',totalOf(db.classes,'capacity')-active.length,'Armchair']];
 if(['boarding','dorms'].includes(k))items=[['Dormitories',db.dorms.length,'Building2'],['Boarders',active.filter(r=>r.category==='Boarding').length,'Users'],['In residence',db.boarding.filter(x=>x.status==='In residence').length,'BedDouble'],['Beds',totalOf(db.dorms,'capacity'),'Bed']];
 return items?'<div class="grid4">'+items.map(([t,n,i],idx)=>'<div class="panel statbar">'+chip(i,['blue','green','purple','amber'][idx],22)+'<span>'+t+'<b>'+num(n)+'</b></span></div>').join('')+'</div>':''
}
function recordTable(){
 const k=listView.tab,data=filtered(k),fields=directoryColumns(k),pageSize=10,n=Math.max(1,Math.ceil(data.length/pageSize));
 listView.idx=Math.max(0,Math.min(n-1,listView.idx));const start=listView.idx*pageSize;
 const head=fields.map(f=>'<th>'+esc(labelOf(k,f))+'</th>').join('')+'<th>Actions</th>';
 const rows=data.slice(start,start+pageSize).map(r=>{
  const target=k+':'+r.id;
  const values=fields.map((f,i)=>{const v=valueOf(k,r,f);
   return '<td data-label="'+esc(labelOf(k,f))+'">'+(i===0?'<button class="person" data-act="view:'+esc(target)+'">'+(['students','teachers','admissions','parents'].includes(k)?avatar(r):'')+esc(v)+sampleLabel(r)+'</button>':['status','reorder','condition'].includes(f)?statusTag(v):'<span class="celltext">'+esc(v===''?'—':v)+'</span>')+'</td>'
  });
  const writable=campusCanEdit(k,r);
  return '<tr>'+values.join('')+'<td class="rowtools">'+tool('view:'+target,'View details','Eye')+(writable?tool('edit:'+target,'Edit','Pencil')+(campusCanDelete(k,r)?tool('delete:'+target,'Remove','Trash2'):''):'')+'</td></tr>'
 }).join('');
 return (data.length?'<div class="tablewrap"><table class="registry"><thead><tr>'+head+'</tr></thead><tbody>'+rows+'</tbody></table></div>':'<div class="empty">No matching records.</div>')+
 '<div class="pagination"><span>'+num(data.length?start+1:0)+'–'+num(Math.min(start+pageSize,data.length))+' of '+num(data.length)+'</span><div class="bar">'+action('page:-1','','ChevronLeft','iconbtn','aria-label="Previous page" '+(!start?'disabled':''))+'<strong>'+(listView.idx+1)+' / '+n+'</strong>'+action('page:1','','ChevronRight','iconbtn','aria-label="Next page" '+(listView.idx>=n-1?'disabled':''))+'</div></div>'
}
function updateRows(keep=false){if(!keep)listView.idx=0;$('#listbody').innerHTML=recordTable()}
function exportList(excel=false){
 const k=listView.tab,fields=directoryColumns(k),rows=filtered(k);
 const mark=canManageSamples()&&rows.some(sampleRow);
 (excel?exportXlsx:csv)(forms[k][0]+'-'+today(),[fields.map(f=>labelOf(k,f)).concat(mark?['Record source']:[]),
   ...rows.map(r=>fields.map(f=>valueOf(k,r,f)).concat(mark?[sampleRow(r)?'Sample':'School']:[]))])
}

// Portraits are fetched only by the person's explicit choice in a record.
const pendingPortraits=new WeakMap();
function hasPortrait(k,r){
 return !!r?.id && (k==='students'||k==='teachers') && (r._hasPhoto===true||!!r.photo) && sees(k);
}
function portraitSlot(k,r){
 if(!hasPortrait(k,r))return '';
 return '<div class="bar"><button type="button" class="btn small" id="showPortrait" aria-controls="savedPortrait" aria-expanded="false">'+icon('Eye',16)+'Show photo</button><span id="savedPortrait" role="status" aria-live="polite"></span></div>'
}
function connectPortrait(k,r){
 if(!hasPortrait(k,r))return;
 const button=$('#showPortrait'),slot=$('#savedPortrait'),owner=user,rev=r._rev;
 if(!button||!slot)return;
 const current=()=>button.isConnected && $('#dialog').open && user===owner && mode==='cloud' &&
   sees(k) && byId(k,r.id)===r && r._rev===rev;
 button.onclick=async()=>{
  if(button.disabled||!current()||enforceIdle())return;
  if(button.getAttribute('aria-expanded')==='true'){
   setContents(slot);button.setAttribute('aria-expanded','false');button.textContent='Show photo';return
  }
  button.disabled=true;slot.textContent='Loading photo…';
  try{
   let data=r.photo;
   if(!data){
    if(navigator.onLine===false)throw Error('Reconnect to view this photo.');
    let pending=pendingPortraits.get(r);
    if(!pending){
     pending=Promise.resolve(Cloud.photo(k,r.id,rev)).finally(()=>pendingPortraits.delete(r));
     pendingPortraits.set(r,pending)
    }
    data=await pending;
   }
   if(!current())return;
   if(typeof data!=='string'||data.length>750000||!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(data))
    throw Error('Photo unavailable. Refresh the record and try again.');
   // Non-enumerable keeps an unchanged cached image out of ordinary edit payloads.
   Object.defineProperty(r,'photo',{value:data,writable:true,configurable:true,enumerable:false});
   const img=document.createElement('img');
   img.alt='Photo of '+r.name;img.style.cssText='display:block;max-width:min(180px,55vw);max-height:210px;border-radius:12px;object-fit:contain';
   img.onerror=()=>{if(current()&&img.isConnected){slot.textContent='This photo could not be displayed.';button.setAttribute('aria-expanded','false');button.textContent='Show photo'}};
   img.src=data;setContents(slot,img);button.setAttribute('aria-expanded','true');button.textContent='Hide photo'
  }catch(err){if(current())slot.textContent=err.message||'Could not load this photo.'}
  finally{if(current())button.disabled=false}
 };
}
// Re-encode only a new upload. Canvas draws the displayed orientation, preserves
// the aspect ratio and leaves the source file and its identifying metadata behind.
async function preparePortrait(file,documentScan=false){
 const limit=documentScan?348000:32*1024;
 if(!file?.size||file.size>8*1024*1024||!['image/jpeg','image/webp','image/png'].includes(file.type))
  throw Error('Choose a JPG, WebP or PNG of 8 MB or less.');
 const invalid='This photo could not be read. Choose a valid JPG, WebP or PNG.';
 let h;
 try{h=new Uint8Array(await file.slice(0,12).arrayBuffer())}catch{throw Error(invalid)}
 const matches=(start,bytes)=>bytes.every((v,i)=>h[start+i]===v);
 if(!(file.type==='image/jpeg'?matches(0,[255,216,255]):file.type==='image/png'?matches(0,[137,80,78,71,13,10,26,10]):
  matches(0,[82,73,70,70])&&matches(8,[87,69,66,80])))throw Error(invalid);
 const src=URL.createObjectURL(file), img=new Image(), canvas=document.createElement('canvas');
 try{
  await new Promise((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(Error(invalid));img.src=src});
  const w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h)throw Error(invalid);
  if(w*h>24000000||Math.max(w,h)>10000)throw Error('Choose a smaller photo of up to 24 megapixels.');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('This browser cannot resize photos. Try another browser.');
  for(const [edge,quality] of documentScan?[[1800,.86],[1550,.78],[1350,.73],[1100,.68],[800,.64]]:[[320,.84],[320,.71],[280,.69],[224,.65],[160,.6]]){
   const scale=Math.min(1,edge/Math.max(w,h));
   canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const data=canvas.toDataURL('image/jpeg',quality);
   if(data.startsWith('data:image/jpeg;base64,')&&data.length>23&&Math.ceil((data.length-23)*3/4)<=limit)return data;
  }
  throw Error('Choose a smaller image and try again.');
 }finally{
  img.onload=img.onerror=null;
  URL.revokeObjectURL(src);canvas.width=canvas.height=0
 }
}

function inputFields(k,r){
 if(k==='events')return eventInputs(r);
 return (k==='classes'?'<p class="full explain">Use a unique class name such as Primary 5 East. To compare streams, give each the same class level, such as Primary 5, and a different stream name, such as East or West. Otherwise leave both fields blank.</p>':'')+(k==='admissions'&&r.online===true?'<p class="full explain">Online application. Confirm the family details and enter protected school file references. Mark the check as Verified or Not required only after review. Save and reopen the application to admit.</p>':'')+fieldList(k).map(([f,l,t,req])=>{
  const val=r[f]??(f==='date'?today():''),attr='name="'+f+'" '+(req?'required ':'');
  let html;
  if(t.startsWith('@')||t.includes(',')){
   const list=t.startsWith('@')?db[t.slice(1)].filter(s=>!canManageSamples()||k==='events'||
     (['parents','messages','conduct'].includes(k)&&!r.id)||
     sampleRow(s)===sampleRow(r)).filter(s=>k!=='boarding'||f!=='studentId'||s.category==='Boarding').map(s=>[s.id,recordName(s)+(s.code?' · '+s.code:'')]).sort((a,b)=>a[1].localeCompare(b[1])):t.split(',');
   html='<select '+attr+'>'+((t.startsWith('@')||!req)?'<option value="">Select '+esc(l.toLowerCase())+'</option>':'')+options(list,val)+'</select>'
  }else if(t==='memo')html='<textarea '+attr+'maxlength="3500">'+esc(val)+'</textarea>';
  else if(t==='photo')return '<div class="full stack"><label>Photo<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" aria-describedby="photoSize"></label>'+
   '<span id="photoSize" class="muted small">JPG, WebP or PNG up to 8 MB. New photos are resized on this device to 32 KB or less.</span>'+
   (hasPortrait(k,r)?'<div class="bar">'+portraitSlot(k,r)+'<label><input name="clearPhoto" type="checkbox">Remove photo</label></div>':'')+'</div>';
  else html='<input '+attr+' type="'+(t==='year'||t==='int'?'number':t)+'" value="'+esc(val)+'" '+(t==='int'?'min="'+(['minimum','amount','quantity','entitlement','extra','used','discarded'].includes(f)?0:1)+'" max="99999999999" step="1"':t==='year'?'min="2000" max="2100"':f==='levelName'?'maxlength="90"':f==='stream'?'maxlength="60"':f==='dob'||(f==='date'&&['students','admissions','teachers'].includes(k))?'max="'+today()+'"':'maxlength="180"')+'>';
  return '<label '+(t==='memo'?'class="full"':'')+'><span>'+esc(l)+(req?' <em>*</em>':'')+'</span>'+html+'</label>'
 }).join('')
}
function nextCode(k){
 const stem=k==='students'?'AS-':'STF';
 const nums=db[k].map(x=>x.code?.startsWith(stem)?parseInt(x.code.slice(stem.length))||0:0);
 return stem+String(Math.max(k==='students'?1000:0,...nums)+1).padStart(3,'0')
}
function editRecord(k,id,prefill={},application=null){
 if(id?!campusCanEdit(k,byId(k,id)):!campusCanAdd(k))return;
 const old=byId(k,id);
 if((k==='students'||k==='admissions')&&!db.classes.some(c=>!canManageSamples()||sampleRow(c)===sampleRow(old))){confirmDo('Create a class first','Each student needs a class. Create your classes and then return to the register.',()=>go('classes'),'Open classes');return}
 const r={...(k==='settings'?config():{}),...(['students','teachers'].includes(k)&&!id?{code:nextCode(k)}:{}),...prefill,...old};
 const formName=forms[k][1];
 modal((id?'Edit ':k==='messages'?'New ':'Add ')+formName,'<form id="recordform"><div class="formgrid">'+inputFields(k,r)+(k==='notices'?PhoneAlerts.scopeChoices(r):'')+'</div>'+footer(k==='messages'?'Send to inbox':application?'Admit student':'Save '+formName)+'</form>',fieldList(k).length>5);
 if(k==='events')connectEventFields($('#recordform'),r);
 CampusOps.connect(k,r,$('#recordform'));
 if(old)connectPortrait(k,old);
 $('#recordform').onsubmit=async e=>{
  e.preventDefault();const form=e.currentTarget, fd=new FormData(form),item={...old,id:id||r.id||uid()};
  try{
   for(const [f,l,t,req] of fieldList(k)){
    const val=fd.get(f);
    if(k==='events'&&f==='classId'&&val===null)throw Error('Select a class or choose All classes.');
    if(t==='photo'){
     if(fd.has('clearPhoto')&&val?.size)throw Error('To replace this photo, untick Remove photo.');
     if(fd.has('clearPhoto'))item.photo='';
     if(val?.size){
      const owner=user,saveButton=form.querySelector('button[type="submit"]');
      if(saveButton.disabled)return;
      const previous=saveButton.innerHTML;
      saveButton.disabled=true;saveButton.textContent='Preparing photo…';
      try{item.photo=await preparePortrait(val)}
      catch(err){if(form.isConnected&&user===owner)toast(err.message);return}
      finally{saveButton.innerHTML=previous;saveButton.disabled=false}
      if(!form.isConnected||owner!==user||!can(k))return;
     }
     continue
    }
    if(req&&!val?.trim())throw Error('Enter '+l.toLowerCase()+'.');
    item[f]=t==='int'&&val!==''?Number(val):val.trim();
   }
   CampusOps.validate(k,item,old);
   if(k==='events')checkEvent(item,fd,old);
   if(k==='notices')item.sampleNotice=PhoneAlerts.scope(fd,old);
   if(k==='messages'){item.from=family()?'Family':'School';item.date=today()}
   if(k==='classes')item.subjects=[...new Set(item.subjects.split(',').map(x=>x.trim()).filter(Boolean))].join(', ');
   validateRecord(k,item);
   const changes=[{kind:k,record:item}];
   if(application){
     if(application.online===true&&(!canAdmitReviewed(application)||item.verified!==application.verified||item.documents!==(application.documents||'')))throw Error('Match the document references and check saved in the online application.');
     changes.push({kind:'admissions',record:{...application,status:'Admitted',studentId:item.id}});
   }
   if(k==='students'&&old&&(item.status!==old.status||item.classId!==old.classId))changes.push({kind:'conduct',record:{id:uid(),studentId:item.id,date:today(),type:'Status change',details:classNameOf(old.classId)+' · '+old.status+' → '+classNameOf(item.classId)+' · '+item.status}});
   if(!old&&listView.tab===k){listView.q='';listView.idx=0;listView.filters={}}
   if(form.isConnected){
    const saved=await commit(changes,k==='messages'?'Message posted in the family inbox':application?'Student admitted':'Saved successfully');
    if(saved&&k==='notices'&&user?.role==='admin')viewRecord(k,item.id)
   }
  }catch(err){toast(err.message)}
 }
}
function validateRecord(k,r){
 if(k==='students'||k==='admissions'){
  if(/(https?:\/\/|data:|www\.)/i.test(r.documents||''))throw Error('Enter internal file references only. Keep documents in protected school storage.');
  if(r.verified==='Verified'&&!r.documents?.trim())throw Error('Enter the verified document references.');
 }
 const others=db[k].filter(s=>s.id!==r.id);
 const same=(a,b)=>String(a).trim().toLowerCase()===String(b).trim().toLowerCase();
 if(r.code&&others.some(x=>same(x.code,r.code)))throw Error('This identification number is already in use.');
 if(['classes','dorms','routes'].includes(k)&&others.some(x=>same(x.name,r.name)))throw Error('This name is already in use.');
 if(['students','admissions'].includes(k)&&r.dob&&r.date<r.dob)throw Error('Check the date of birth.');
 if(k==='students'){
  if(r.status==='Active'&&others.filter(s=>s.status==='Active'&&s.classId===r.classId).length>=byId('classes',r.classId).capacity)throw Error('This class is full. Choose another class or increase its capacity.');
  if((r.status!=='Active'||r.category!=='Boarding')&&db.boarding.some(x=>x.studentId===r.id&&x.status==='In residence'))throw Error('Check the student out of boarding first.');
 }
 if(k==='classes'&&r.stream&&!r.levelName)throw Error('Add a shared class level to group this stream.');
 if(k==='classes'&&r.stream&&others.some(c=>sampleRow(c)===sampleRow(r)&&same(c.levelName,r.levelName)&&same(c.stream,r.stream)))throw Error('This class level already has a stream with that name.');
 if(k==='classes'&&(!r.subjects||r.capacity<valueOf(k,r,'students')))throw Error('Include subjects and enough places for current enrolment.');
 if(k==='stafflogs'&&r.end&&r.end<r.date)throw Error('The end date is earlier than the start date.');
 if(k==='boarding'&&r.status==='In residence'){
  const current=others.filter(x=>x.status==='In residence');
  if(current.some(x=>x.studentId===r.studentId||x.dormId===r.dormId&&same(x.bed,r.bed)))throw Error('This bed or student already has an active allocation.');
  if(current.filter(x=>x.dormId===r.dormId).length>=byId('dorms',r.dormId).capacity)throw Error('No beds available.');
 }
 if(k==='transport'&&r.status==='Active'){
  const current=others.filter(x=>x.status==='Active'&&x.routeId===r.routeId);
  if(current.some(x=>x.studentId===r.studentId)||current.length>=byId('routes',r.routeId).capacity)throw Error('This student is already on the route or the vehicle is full.');
 }
 if(['routes','dorms'].includes(k)&&r.capacity<valueOf(k,r,'occupied'))throw Error('Capacity cannot be below current occupancy.');
 if(k==='library'&&r.status==='On loan'&&(!r.borrower||!r.date||!r.due||r.date>r.due))throw Error('Enter the borrower and valid loan and return dates.')
}
function deleteRecord(k,id){
 const r=byId(k,id);if(!campusCanDelete(k,r))return;
 const ref=Object.keys(refKey).find(f=>refKey[f]===k);
 if(ref&&kinds.some(t=>db[t].some(i=>i[ref]===id))){
  modal('This record has history','<p>Other records link to this entry. Keep it on file and update its status or assignments instead.</p><div class="actions">'+action('edit:'+k+':'+id,'Edit record','Pencil','btn primary')+'</div>');return
 }
 confirmDo('Remove '+forms[k][1]+'?',(r.name||r.title||'This entry')+' will be removed from the register.',()=>removeRecord(k,id),'Remove',true)
}
function facts(rows){return '<dl class="facts">'+rows.map(([key,v])=>'<div><dt>'+esc(key)+'</dt><dd>'+esc(v||'—')+'</dd></div>').join('')+'</dl>'}
function canAdmitReviewed(r){
 return !!r&&r.status==='Pending'&&(r.online!==true||['Verified','Not required'].includes(r.verified));
}
function printAdmission(id){
 const child=byId('students',id);
 if(!child||!sees('students')||!sees('admissions'))return toast('Admission record unavailable.');
 const application=db.admissions.find(r=>r.studentId===child.id&&sampleRow(r)===sampleRow(child));
 const lines=arr=>'<table><tbody>'+arr.map(([k,v])=>'<tr><th style="width:36%;text-align:left">'+esc(k)+'</th><td style="white-space:normal;overflow-wrap:anywhere">'+esc(v||'—')+'</td></tr>').join('')+'</tbody></table>';
 const data='<article class="st-card">'+(sampleRow(child)?'<b>SAMPLE RECORD</b>':'')+
 '<h2>'+esc(child.name)+'</h2><p>Admission number <b>'+esc(child.code)+'</b> · '+esc(fmtDate(child.date))+'</p>'+
 lines([['Class and section',classNameOf(child.classId)+' · '+child.category],['Date of birth',child.dob&&fmtDate(child.dob)],['Gender',child.gender],['Previous school',child.previous],['Parent or guardian',child.guardian],['Relationship',child.relationship],['Telephone',child.phone],['Email',child.email],['Home address',child.address],['Emergency contact',child.emergency],['Application date',application?.date&&fmtDate(application.date)],['Documents checked',child.verified||'Pending']])+
 '<p>I confirm the information above and will tell the school if any contact details change.</p>'+
 '<div class="st-signatures"><div>Parent or guardian</div><div>Admissions officer</div><div>Date and stamp</div></div></article>';
 printDoc('Admission form',data)
}
function viewRecord(k,id,checked=false){
 if(k==='medical'&&!checked&&sees('medical')&&byId(k,id)&&!sampleRow(byId(k,id))){
  const owner=user,place=route,rev=byId(k,id)._rev;
  if(rev)return Cloud.secure('medical-view',{id,rev}).then(res=>{
   if(res.ok&&user===owner&&route===place&&byId(k,id)?._rev===rev&&!$('#dialog').open)viewRecord(k,id,true)
  }).catch(e=>{if(user===owner)toast(e.message)})
 }
 const r=byId(k,id);if(!r||!sees(k))return;
 const t=k+':'+id;
 const vals=fieldList(k).filter(([f])=>f!=='photo'&&r[f]!==undefined&&r[f]!=='').map(([f,l])=>[l,valueOf(k,r,f)]);
 if(k==='events'){
   if(!r.time)vals.push(['Start time','All day']);
   if(!r.audience)vals.push(['Audience','Everyone']);
   if(!r.classId)vals.push(['Class','All classes']);
   if(isAdmin()&&user.hasSamples)vals.push(['Calendar',eventSample(r)?'Sample accounts':'School accounts'])
 }
 const title=r.name||r.title||forms[k][0];
 let links='';
 if(k==='students'){
  if(sees('attendance')){
   const a=db.attendance.filter(x=>x.studentId===r.id&&validTerm(x));
   vals.push(['Attendance this term',pc(a.filter(x=>['Present','Late'].includes(x.status)).length,a.length)])
  }
  if(sees('invoices')&&(!sampleRow(r)||user.isSample))links+=action('statement:'+id,'Fee statement','Wallet');
  if(sees('marks'))links+=action('report:'+id,'Report card','BookOpen');
  if(can('parents'))links+=action('guardian:'+id,'Add guardian','UserPlus');
  if(can('messages'))links+=action('message:'+id,'Message','Mail');
  if(sees('conduct'))links+=action('history:'+id,'History','History');
 }
 if(canFile(k,r))links+=action('files14:'+t,'Supporting documents','FileText');
 if(k==='students'&&can('messages')&&!family())links+=action('contact14:'+t,'Contact guardian','Mail');
 if(k==='events'&&can('notices')&&!r.classId&&['Everyone','Families','Staff'].includes(r.audience)&&!sampleRow(r))links+=action('contact14:'+t,'Draft notice','Bell');
 if(k==='classes'&&sees('students'))links+=action('class:'+id,'Class list','UsersRound');
 if(k==='messages'&&can('messages'))links+=action('message:'+r.studentId,'Reply','Mail');
 if(k==='students'&&sees('admissions'))links+=action('admissionprint:'+r.id,'Admission form','Printer');
 if(k==='admissions'&&r.online===true){
  vals.unshift(['Source','Online application']);
  if(r.status==='Pending'&&!canAdmitReviewed(r))vals.push(['Next step','Check the applicant and documents. Edit and save the document check before admission.']);
 }
 if(k==='admissions'&&r.status==='Pending'&&can('students')&&canAdmitReviewed(r))links+=action('admit:'+id,'Admit student','UserRoundPlus','btn primary');
 if(k==='notices'){
   if(isAdmin()&&user.hasSamples)vals.push(['Recipients',sampleRow(r)||r.sampleNotice?'Sample accounts only':'School accounts']);
   links+=PhoneAlerts.sendButton(r)
 }
 if(k==='notices'||k==='messages')links+='<a class="btn" href="mailto:?subject='+encodeURIComponent(r.title||'Angeda Stars')+'&body='+encodeURIComponent(r.details)+'">Draft email</a>';
 links+=CampusOps.controls(k,r,vals);
 if(campusCanEdit(k,r))links+=action('edit:'+t,'Edit','Pencil');
 const details=printing=>'<div class="bar">'+(r.name?avatar(r):'')+'<h3>'+esc(title)+'</h3>'+sampleLabel(r)+'</div>'+(printing?'':portraitSlot(k,r))+facts(vals);
 modal(forms[k][0],'<div id="recorddetails">'+details(false)+'</div><div class="actions">'+links+action('printrow','Print','Printer')+'</div>',vals.length>6);
 connectPortrait(k,r);
 $('#dialog [data-act="printrow"]').onclick=()=>printDoc(forms[k][0],details(true))
}
function portal(){
 return pageHead('My school',user.role==='learner'?'Your classes, assignments and reports.':'Attendance, term reports and updates for your family.',DeviceUI.home())+'<div class="stack">'+(sees('events')?eventPanel():'')+db.students.map(s=>{
  const at=db.attendance.filter(x=>x.studentId===s.id&&validTerm(x)).sort((a,b)=>b.date.localeCompare(a.date));
  const topics=db.lessons.filter(r=>r.type==='Assignment'&&r.classId===s.classId&&validTerm(r));
  return '<div class="panel pad stack"><div class="bar">'+avatar(s)+'<h2>'+esc(s.name)+'</h2>'+badge(classNameOf(s.classId),'blue')+'</div><div class="bar">'+action('report:'+s.id,'Report card','BookOpen','btn primary')+(sees('invoices')?action('statement:'+s.id,'Fee statement','Wallet'):'')+(can('messages')?action('message:'+s.id,'Contact school','Mail'):'')+'</div><h3>Recent attendance</h3><div class="bar">'+(at.slice(0,6).map(r=>'<span class="small">'+fmtDate(r.date)+' '+statusTag(r.status)+'</span>').join('')||'No register for this term yet.')+'</div><h3>Assignments</h3>'+(topics.map(r=>'<p><b>'+esc(r.subject)+' · '+esc(r.topic)+'</b><br>'+esc(r.details)+' · '+fmtDate(r.date)+'</p>').join('')||'No assignments available.')+familyPlan(s)+'</div>'
 }).join('')+(db.students.length?'':'<div class="empty">There are no students linked to this account. Contact the school office.</div>')+familyMeals()+'</div>'
}
function familyPlan(student){
 if(!family()||!sees('timetable'))return '';
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const rows=db.timetable.filter(r=>r.classId===student.classId&&validTerm(r)).sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||String(a.start).localeCompare(String(b.start)));
 return '<details class="homeplan"><summary>Class timetable</summary>'+(rows.length?rows.map(r=>'<div><b>'+esc(r.day)+(r.date?' · '+fmtDate(r.date):'')+' · '+esc(r.start)+' – '+esc(r.end)+'</b><p>'+esc(r.subject)+(r.room?' · '+esc(r.room):'')+'</p></div>').join(''):'<p>No periods scheduled for this term.</p>')+'</details>'
}
function familyMeals(){
 if(!family()||!sees('meals')||!db.students.length)return '';
 const list=db.meals.filter(r=>r.date>=today()&&r.date<=dateOffset(6)).sort((a,b)=>String(a.date).localeCompare(String(b.date))||['Breakfast','Break','Lunch','Supper'].indexOf(a.type)-['Breakfast','Break','Lunch','Supper'].indexOf(b.type));
 return list.length?'<section class="panel pad stack"><h2>School meals this week</h2>'+list.map(r=>'<p><b>'+fmtDate(r.date)+' · '+esc(r.type)+'</b> &nbsp; '+esc(r.name)+'</p>').join('')+'</section>':''
}
// Admissions import. The final commit is one atomic batch, with no overwrites.
const rosterHeader=['Student ID','Full name','Class','Gender','Section','Admission date','Birth date','Guardian','Phone'];
function rosterRows(text){
 const rows=[],header=rosterHeader;
 let quoted=false,closed=false,cells=[],value='';
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(quoted){
   if(ch!=='"')value+=ch;
   else if(text[i+1]==='"'){value+='"';i++}
   else{quoted=false;closed=true}
  }else if(ch===','||ch==='\n'){
   cells.push(value.trim().replace(/^'(?=\+)/,''));value='';closed=false;
   if(ch==='\n'){if(cells.some(Boolean))rows.push(cells);cells=[]}
  }else if(!closed&&ch==='"'&&!value)quoted=true;
  else if(closed||ch==='"')throw Error('Check quotation marks in the CSV file.');
  else value+=ch
 }
 if(quoted||!rows.length||rows[0].length!==header.length||header.some((h,i)=>rows[0][i]!==h))throw Error('Use the template with its original column headings.');
 if(rows.length<2||rows.length>501)throw Error('Add between 1 and 500 students at a time.');
 const codes=new Set(db.students.map(x=>x.code.toLowerCase())),enrolled=new Map(db.classes.map(c=>[c.id,activeStudents().filter(s=>s.classId===c.id).length]));
 const iso=x=>/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(+asDate(x))&&isoDay(asDate(x))===x;
 return rows.slice(1).map((values,i)=>{
  const bad=message=>{throw Error('Row '+(i+2)+' · '+message)};
  const [code,name,cls,gender,category,date,dob,guardian,phone]=values;
  const c=db.classes.find(t=>!sampleRow(t)&&t.name.toLowerCase()===cls.toLowerCase());
  if(values.length!==header.length||!code||!name||!guardian||values.some(s=>s.length>180))bad('Check all nine columns and enter the ID, full name and guardian.');
  if(!c)bad('The class must match an existing class.');
  if(codes.has(code.toLowerCase()))bad('The student ID is already in use.');
  if(!['Male','Female'].includes(gender)||!['Day','Boarding'].includes(category))bad('Use Male or Female and Day or Boarding.');
  if(!iso(date)||date>today()||dob&&(!iso(dob)||dob>date))bad('Check dates and use YYYY-MM-DD.');
  codes.add(code.toLowerCase());enrolled.set(c.id,enrolled.get(c.id)+1);
  if(enrolled.get(c.id)>c.capacity)bad(c.name+' has no places left.');
  return {id:uid(),code,name,classId:c.id,gender,category,date,dob,guardian,phone,status:'Active'}
 })
}
function rosterImport(){
 if(!can('students'))return;
 modal('Import students','<form class="stack" id="rosterImport"><p>Use the CSV template to add up to 500 students. The student IDs must be unique. Class names must match your class list.</p><p class="explain">Enter dates as YYYY-MM-DD. Use Male or Female for gender and Day or Boarding for section. Birth date and phone are optional.</p>'+
 action('template','Download CSV template','Download')+'<label>Completed CSV file<input required name="file" type="file" accept=".csv,text/csv"></label><p role="status" class="small" id="csvNotice"></p>'+footer('Review students','UsersRound')+'</form>');
 $('#rosterImport').onsubmit=async e=>{
  e.preventDefault();const f=e.currentTarget;
  try{
   const file=f.file.files[0];if(!file||file.size>1000000)throw Error('Choose a CSV file smaller than 1 MB.');
   const records=rosterRows(await file.text());
   if(!f.isConnected)return;
   modal('Review '+records.length+' new students','<div class="tablewrap"><table><thead><tr><th>Student ID</th><th>Name</th><th>Class</th><th>Guardian</th></tr></thead><tbody>'+
     records.map(x=>'<tr><td>'+esc(x.code)+'</td><td>'+esc(x.name)+'</td><td>'+esc(classNameOf(x.classId))+'</td><td>'+esc(x.guardian)+'</td></tr>').join('')+
    '</tbody></table></div><div class="actions">'+action('close','Cancel')+'<button class="btn primary" id="doImport">Add students</button></div>',true);
   $('#doImport').onclick=()=>{listView.q='';listView.filters={};listView.idx=0;commit(records.map(record=>({kind:'students',record})),records.length+' students added')}
  }catch(err){if(f.isConnected)$('#csvNotice').textContent=err.message}
 }
}
const isAdmin=()=>['admin','director'].includes(user?.role);
const canManageSamples=()=>mode==='cloud' && isAdmin() && user.hasSamples===true && user.isSample!==true;

// An opt-in is attached to one verified account and this browser's subscription.
// Never retain user IDs, endpoint strings or tokens in web storage.
const PhoneAlerts = (() => {
 let state='checking', detail='', reg, key, job=0, dismissed=false, opening=false;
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
   off:'Get a short alert when the school sends a notice. Only enable this on a personal device.',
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
     ${['on','off'].includes(state)?'<p class="muted small">The lock screen shows a general alert. Open the noticeboard to read the message. Delivery depends on your network and phone settings.</p>':''}
     <div class="bar">${buttons}${action('tab:notices','Noticeboard','Mail','link')}</div>`
 }
 function prompt(){
   if(!user||!sees('notices'))return '';
   if(pending)return '<div class="phonePrompt"><span>'+icon('Bell')+'A school alert is waiting.</span>'+action('push-open','Open noticeboard','','btn primary')+'</div>';
   if(route!=='home'||dismissed||state!=='off'||!installed())return '';
   return `<div class="phonePrompt"><span>${icon('Bell')}Get school alerts on your personal device, even when the app is closed.</span>
    <div class="bar">${action('push-later','Not now','','link')}${action('push-on','Enable phone alerts','','btn primary')}</div></div>`
 }
 function update(next,info=''){
   state=next;detail=info;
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
   if(pending&&sees('notices')){pending=false;go('comms',{tab:'notices'})}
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
     pending=false;listView={};startCloud(pkg);go('comms',{tab:'notices'})
   }catch{if(user===who)toast('Reconnect and open the noticeboard to read the latest notice.')}
   finally{opening=false}
 }
 if(typeof navigator!=='undefined'&&navigator.serviceWorker?.addEventListener){
   navigator.serviceWorker.addEventListener('message',event=>{
     if(!event.source||event.source!==navigator.serviceWorker.controller)return;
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
     field=r.id?'<p class="full explain">Recipients · '+(sampleNotice(r)?'Sample accounts only':'School accounts')+'</p>':
       '<label class="full"><span>Recipients</span><select name="sampleNotice"><option value="school">School accounts</option><option value="sample">Sample accounts only</option></select></label>'
   }
   return field+(maySend()?'<p class="full explain">Saving publishes the notice to the selected audience. You can send a phone alert separately after saving.</p>':'')
 }
 function noticeScope(r){
   const groups={Staff:'Staff',Families:'Parents and students',Everyone:'Everyone'};
   return (sampleNotice(r)?'Sample accounts only':'School accounts')+' · '+(groups[r.audience]||'Unknown audience')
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
 return Object.freeze({controls,prompt,onLogin,signOut,openBoard,enable,disable,inspect,review,sendButton,scopeChoices,
   scope:(fd,old)=>old?sampleNotice(old):canManageSamples()&&includeSamples&&fd.get('sampleNotice')==='sample',
   later:()=>{dismissed=true;update(state,detail);toast('You can turn on phone alerts in Settings.')},
   pending:()=>pending
 })
})();

function settingsPage(){
 const s=config();
 return pageHead('Settings','School profile, access and data management.')+`<div class="grid2"><div class="panel pad stack"><div class="bar">${chip('School')}<h2>School profile</h2></div>${facts([['School',s.name],['Motto',s.motto],['Location',s.location],['Online admissions',s.intake||'Open'],['Academic period',s.term+' · '+s.year],['Email',s.email],['Phone',s.phone]])}${can('settings')?'<div class="bar">'+action('edit:settings:'+s.id,'Edit school profile','Pencil')+'</div>':''}</div>
 <div class="panel pad stack"><div class="bar">${chip('Cloud','green')}<h2>School account</h2></div><p class="explain">Signed in as ${esc(user.email)}. Refresh records to load the latest changes from Supabase. Your session ends after 20 minutes of inactivity.</p>
 <div class="bar">${action('sync','Refresh records','RefreshCw','btn primary')+action('password','Change password','KeyRound')+action('secure','Two-step verification','KeyRound')+DeviceUI.settings()}${isAdmin()?action('members','Manage access','UsersRound')+action('audit','Activity log','History'):''}${canManageSamples()?action('samples','Sample accounts','GraduationCap'):''}</div></div>
 ${sees('notices')?'<section class="panel pad stack" id="phoneSettings">'+PhoneAlerts.controls()+'</section>':''}
 ${isAdmin()?'<div class="panel pad stack"><div class="bar">'+chip('DatabaseBackup','purple')+'<h2>Data management</h2></div><p class="explain">The JSON export contains confidential school records and excludes samples. Store it on an encrypted school device. The project owner manages database recovery in Supabase.</p><div class="bar">'+action('backup','Export records','Download')+'</div></div>':''}
 <div class="panel pad stack"><div class="bar">${chip('MonitorSmartphone','amber')}<h2>Using the app</h2></div><p class="explain">Use the search box or Ctrl K to find a student, class or member of staff. Print a report and choose Save as PDF to keep a copy. Sign out before you leave a shared device.</p><div class="bar">${policyLinks()}</div><div class="bar">${action('install','Install app','Download')}${action('logout','Sign out','LogOut')}</div></div></div>`
}
let exportingSchool=false;
async function backup(){
 if(!isAdmin()||exportingSchool)return;
 const who=user;
 exportingSchool=true;
 try{
   toast('Preparing school export…');
   const records=await Cloud.exportSchool();
   if(user!==who||!isAdmin())return;
   const data=records?assemble(records):Object.fromEntries(kinds.map(k=>[k,db[k].filter(r=>!sampleRow(r))]));
   if(Array.isArray(records?.progress))data.progress=records.progress;
   const out={schema:'angeda-3',mode,at:new Date().toISOString(),data};
   download('Angeda-'+mode+'-'+today()+'.json',JSON.stringify(out),'application/json');
   toast('School export ready.');
 }catch(e){if(user===who)toast(e.message)}finally{exportingSchool=false}
}
async function auditView(){
 if(!isAdmin())return;
 const who=user,pages=[];
 let current=0;
 const draw=()=>{
   const logs=pages[current],more=logs.length===40;
   const nav='<div class="bar between" style="margin-bottom:12px">'+
     '<button type="button" class="btn small" id="newerActivity" '+(current?'':'disabled')+'>Newer</button>'+
     '<span class="muted small">Page '+(current+1)+'</span>'+
     '<button type="button" class="btn small" id="olderActivity" '+(more?'':'disabled')+'>Older</button></div>';
   modal('Recent activity',(current||more?nav:'')+(logs.length?'<div class="tablewrap"><table><thead><tr><th>Time (Uganda)</th><th>User</th><th>Action</th><th>Register</th></tr></thead><tbody>'+logs.map(r=>'<tr><td>'+esc(new Date(r.date).toLocaleString('en-GB',{timeZone:'Africa/Kampala'}))+'</td><td>'+esc(r.actor)+'</td><td>'+esc(r.action)+'</td><td>'+esc(forms[r.kind]?.[0]||r.kind)+'</td></tr>').join('')+'</tbody></table></div>':'<p class="empty">No earlier activity in this workspace.</p>'),true);
   if(!current&&!more)return;
   const back=$('#newerActivity'),next=$('#olderActivity');
   back.onclick=()=>{if(current){current--;draw()}};
   next.onclick=async()=>{
     if(!more||user!==who||next.disabled)return;
     next.disabled=true;
     try{
       const older=pages[current+1]||await Cloud.audit(logs[logs.length-1].id);
       if(user!==who||!next.isConnected||!$('#dialog').open)return;
       if(!older.length||older[0].id>=logs[logs.length-1].id){toast('No earlier activity.');return}
       pages[++current]=older;draw()
     }catch(e){if(user===who){next.disabled=false;toast(e.message)}}
   };
 };
 pages.push(await Cloud.audit());if(who===user)draw();
}
function newClasses(){
 const names=['Baby Class','Middle Class','Top Class',...Array.from({length:7},(_,i)=>'Primary '+(i+1))];
 confirmDo('Create ten classes?','Create Baby, Middle and Top Class, plus Primary 1 to 7. Each starts with 40 places. You can change subjects, capacity and teachers in Classes.',()=>commit(names.map((name,i)=>({kind:'classes',record:{id:'class-'+(i+1),name,capacity:40,teacherId:'',subjects:i<3?'Early literacy, Numeracy, Creative arts':'English, Mathematics, Science, Social Studies'}})),'Classes created'),'Create classes')
}
function showSearch(){
 modal('Search school records','<input type="search" id="globalfind" placeholder="Name, student ID, class or page" aria-label="Search" autocomplete="off"><div id="results"></div>');
 const field=$('#globalfind');field.focus();field.oninput=()=>{
  const q=field.value.toLowerCase().trim(),result=[];
  for(const [p,,ic] of allPages.filter(allowed))if(pageName(p).toLowerCase().includes(q))result.push(['go:'+p,pageName(p),ic,'Page']);
  if(q&&!family())for(const k of ['students','teachers','classes'])if(sees(k))db[k].filter(x=>(x.name+' '+(x.code||'')+' '+(x.classId?classNameOf(x.classId):'')).toLowerCase().includes(q)).slice(0,20).forEach(r=>result.push(['view:'+k+':'+r.id,recordName(r),k==='students'?'GraduationCap':k==='classes'?'School':'UserRound',r.code||'Class']));
  $('#results').innerHTML=result.map(([a,l,i,info])=>'<button type="button" class="result" data-act="'+esc(a)+'">'+icon(i)+esc(l)+'<small>'+esc(info)+'</small></button>').join('')||'<p class="empty">No results found.</p>'
 };field.oninput();field.onkeydown=e=>{if(e.key==='Enter')$('#results button')?.click()}
}
function closeMenu(){$('#menu').hidden=true;setContents($('#menu'))}
function menu(name){
 const list=name==='profile'?[['go:settings','Settings','Settings'],['install','Install app','Download'],['sync','Refresh records','RefreshCw'],['logout','Sign out','LogOut']]:db.notices.slice().reverse().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5).map(r=>['view:notices:'+r.id,r.title,'Megaphone']);
 if(name==='alerts'){
  seenNotices=db.notices.map(r=>r.id);document.querySelectorAll('.bell').forEach(b=>{b.querySelector('i')?.remove();b.setAttribute('aria-label','Notifications')});list.push(['tab:notices','All notices','Mail'])
 }
 const el=$('#menu');el.innerHTML='<h3>'+(name==='alerts'?'Notifications':esc(user.name))+'</h3>'+list.map(([a,l,i])=>action(a,l,i,'result')).join('');el.hidden=false
}
function changePassword(){
 const min = Cloud.minimumPasswordLength();
 modal('Change password',`<form id="pass" class="stack">
  <label>New password<input type="password" name="pw" required minlength="${min}" autocomplete="new-password" aria-describedby="pwHelp"></label>
  <p class="muted small" id="pwHelp">Use at least ${min} characters and at most 72 bytes. Choose a password you do not use elsewhere.</p>
  <label>Confirm password<input type="password" name="repeat" required minlength="${min}" autocomplete="new-password"></label>
  ${footer('Change password')}</form>`);
 $('#pass').onsubmit=async e=>{e.preventDefault();const f=e.target;if(f.pw.value!==f.repeat.value)return toast('The passwords do not match.');try{await Cloud.password(f.pw.value);closeModal();toast('Password changed.')}catch(err){toast(err.message)}}
}
function confirmSampleRemoval(owner,count){
 if(owner!==user||!canManageSamples()||user.role!=='admin'||busy||removingSamples||!count)return;
 modal('Remove sample records?',`<form id="sampleRemoval" class="stack">
  <p>All sample students, teachers, guardians, classes, events and related records will be permanently removed. This includes any changes you made to them. Real school records stay in place.</p>
  <p>All ${num(count)} sample logins will lose school access. The identities will remain in Supabase Authentication. You must have signed in within the last 30 minutes.</p>
  <label>Type <strong>REMOVE SAMPLES</strong> to confirm<input required name="confirm" autocomplete="off" autocapitalize="characters" spellcheck="false" pattern="REMOVE SAMPLES"></label>
  <p class="explain" role="status" aria-live="polite"></p>
  <div class="actions">${action('close','Cancel')}<button class="btn danger" type="submit" disabled>Remove permanently</button></div>
 </form>`);
 const form=$('#sampleRemoval'),field=form.elements.namedItem('confirm'),submit=form.querySelector('[type="submit"]');
 const status=form.querySelector('[role="status"]');
 const current=()=>owner===user&&canManageSamples()&&user.role==='admin'&&form.isConnected&&$('#dialog').open;
 field.oninput=()=>{submit.disabled=field.value!=='REMOVE SAMPLES'||removingSamples};
 field.focus();
 form.onsubmit=async e=>{
  e.preventDefault();
  if(busy||removingSamples||!current()||field.value!=='REMOVE SAMPLES')return;
  if(!navigator.onLine){status.textContent='Reconnect to remove samples.';return}
  const buttons=$('#dialog').querySelectorAll('button');
  busy=removingSamples=true;
  form.setAttribute('aria-busy','true');
  buttons.forEach(el=>el.disabled=true);
  field.disabled=true;status.textContent='Removing sample records…';
  let complete=false;
  try{
   const result=await Cloud.removeSamples();
   if(!current())return;
   complete=true;
   if(!Number.isSafeInteger(result?.removed)||!Number.isSafeInteger(result?.accounts))throw Error('Refresh to verify removal.');
   status.textContent='Refreshing school records…';
   const pkg=await Cloud.load();
   if(!current())return;
   if(pkg?.user?.id!==owner.id||pkg.user.hasSamples===true)throw Error('Sign in again to confirm the update.');
   removingSamples=false;
   listView={};setContents($('#print'));
   startCloud(pkg);go('settings');
   toast(num(result.removed)+' sample records removed. School access ended for '+num(result.accounts)+' accounts.');
  }catch(error){
   if(complete){if(user===owner)logOut('Sign in again to verify removal.');return}
   if(!current())return;
   status.textContent=error.message||'Unable to verify removal. Refresh before trying again.';
   field.value='';field.disabled=false;buttons.forEach(el=>el.disabled=false);submit.disabled=true;
   field.focus();
  }finally{
   busy=removingSamples=false;
   form.removeAttribute('aria-busy');
  }
 };
}
// The one-time handoff belongs only to the currently open admin dialog.
function mayIssuePassword(r){
 return mode==='cloud'&&user?.role==='admin'&&!user.isSample&&!!r?.enabled&&!r.blocked&&
  r.id!==user.id&&!['admin','director'].includes(r.role)&&!!r.email;
}
function issuePassword(root,r,create,sample,summary,back,refresh){
 const owner=user, dialog=$('#dialog');
 const allowed=()=>mode==='cloud'&&owner===user&&user?.role==='admin'&&!user.isSample&&
  root.isConnected&&dialog.open&&(create?!['admin','director'].includes(r.role):mayIssuePassword(r));
 if(!allowed())return;
 const call=create?'create-member':'reset-password',title=create?'Create member':'Reset password';
 const min=['teacher','learner'].includes(r.role)?6:12;
 const identify=create?'I verified this person owns the email address'+(r.loginId||r.loginPhone?' and any sign-in ID or phone shown above':'')+' and checked their role and linked records.':
  'I verified the identity of the person who requested this reset and confirmed the account above.';
 root.innerHTML=`<h3>${title}</h3>${summary}
   <form class="stack issueLogin" autocomplete="off">
    <p class="explain">${create?'This creates a confirmed sign-in and grants the selected school access.':'This replaces their password, ends existing school sessions and removes their phone alert registrations. Two-step verification stays in place.'} Sign in again first if more than 30 minutes have passed.</p>
    <label>Default password<select name="method">
     <option value="auto">Generate a unique password automatically</option>
     <option value="manual">Choose a password myself</option>
    </select></label>
    <div class="chosenLogin stack" hidden>
     <div class="grid2"><label>New password<input type="password" name="initial" autocomplete="new-password" spellcheck="false" maxlength="72" disabled></label>
     <label>Confirm password<input type="password" name="confirmInitial" autocomplete="new-password" spellcheck="false" maxlength="72" disabled></label></div>
     <p class="muted small">Use at least ${min} characters and at most 72 bytes. Choose a different password for each person.</p>
    </div>
    <label class="identityCheck"><input type="checkbox" name="identity" required>${identify}</label>
    <label class="identityCheck"><input type="checkbox" name="delivery" required>I will share the password privately with this person or their verified guardian.</label>
    <p role="alert" class="issueError"></p>
    <div class="actions"><button type="button" class="btn goBack">Back</button><button type="submit" class="btn primary">${title}</button></div>
   </form>`;
 dialog.scrollTop=0;
 const form=root.querySelector('.issueLogin'),f=form.elements,err=form.querySelector('.issueError');
 const connected=()=>allowed()&&form.isConnected;
 let running=false;
 function clear(){f.initial.value='';f.confirmInitial.value=''}
 f.method.onchange=()=>{
  const auto=f.method.value==='auto';
  form.querySelector('.chosenLogin').hidden=auto;
  for(const x of [f.initial,f.confirmInitial]){x.disabled=auto;x.required=!auto}
  clear();err.textContent='';
  if(!auto)f.initial.focus();
 };
 form.querySelector('.goBack').onclick=()=>{if(!running&&connected()){clear();back()}};
 form.onsubmit=async event=>{
  event.preventDefault();event.stopPropagation();
  if(!connected()||running||!f.identity.checked||!f.delivery.checked)return;
  const manual=f.method.value==='manual';
  let password=manual?f.initial.value:'';
  if(manual){
    if(password!==f.confirmInitial.value){err.textContent='The passwords do not match.';return}
    if(!password.trim()||[...password].length<min||new TextEncoder().encode(password).length>72||password.includes('\0')){
      err.textContent='Use at least '+min+' characters and at most 72 bytes.';return
    }
  }
  const fields=create?{member:r}:{id:r.id,email:r.email,sample,revision:String(sample?r.revision:r._rev)};
  const prevent=e=>{e.preventDefault();e.stopImmediatePropagation()};
  const controls=[...dialog.querySelectorAll('input,select,button')].filter(x=>!x.disabled);
  running=true;dialog.addEventListener('cancel',prevent,true);
  controls.forEach(x=>x.disabled=true);form.setAttribute('aria-busy','true');
  err.textContent=create?'Creating account…':'Updating password…';
  clear();
  let result;
  try{
   const request=Cloud.schoolService(call,{...fields,verified:true,password});
   password='';
   result=await request;
   if(!connected())return;
   if(!result?.ok||!result.password||typeof result.password!=='string'||result.role!==r.role||
      result.email?.toLowerCase()!==r.email.trim().toLowerCase())throw Error();
   root.innerHTML=`<section class="panel pad stack loginReceipt">
    <h3>${create?'Member created':'Password reset'}</h3>
    <div><strong>${esc(r.name)}</strong><p>${esc(result.email)}</p>${memberLoginText(create?result:r)}</div>
    ${r.role==='learner'?'<p>Students sign in with their student ID and password. To change the ID, edit the linked student record.</p>':''}
    <p>This is the only time the school portal will show this password. Share it privately now. The member can change it anytime under Settings → Change password.</p>
    <label>Default password<input class="issuedPassword" readonly type="password" autocomplete="off" spellcheck="false" autocapitalize="none"></label>
    <div class="bar"><button type="button" class="btn revealIssued" aria-pressed="false">Show password</button><button type="button" class="btn copyIssued">Copy password</button></div>
    <p class="muted small" role="status">This screen clears after two minutes. Avoid copying on a shared device.</p>
    <div class="actions"><button type="button" class="btn primary finishIssue">Done</button></div></section>`;
   const receipt=root.querySelector('.loginReceipt'),field=receipt.querySelector('.issuedPassword'),
         show=receipt.querySelector('.revealIssued'),status=receipt.querySelector('[role=status]');
   field.value=result.password;
   result=null;
   const here=()=>allowed()&&receipt.isConnected;
   function mask(hidden){
     field.type=hidden?'password':'text';
     show.textContent=hidden?'Show password':'Hide password';
     show.setAttribute('aria-pressed',String(!hidden));
   }
   function clean(){
    clearTimeout(timer);field.value='';mask(true);
    dialog.removeEventListener('close',clean);
    document.removeEventListener('visibilitychange',hide);
    window.removeEventListener('pagehide',clean);
   }
   function hide(){if(document.hidden)mask(true)}
   function done(){const open=here();clean();if(open)refresh()}
   const timer=setTimeout(done,120000);
   dialog.addEventListener('close',clean,{once:true});
   document.addEventListener('visibilitychange',hide);
   window.addEventListener('pagehide',clean,{once:true});
   show.onclick=()=>{if(here())mask(field.type!=='password')};
   receipt.querySelector('.copyIssued').onclick=async()=>{
     if(!here())return;
     try{await navigator.clipboard.writeText(field.value);
      if(here())status.textContent='Copied. Clear the clipboard after sharing privately.'}
     catch{if(here())status.textContent='Clipboard unavailable. Choose Show password and copy it manually.'}
   };
   receipt.querySelector('.finishIssue').onclick=done;
   dialog.scrollTop=0;show.focus();
  }catch(error){
   if(!connected())return;
   f.identity.checked=false;f.delivery.checked=false;
   const conflict=error?.status===409;
   const message=error?.message;
   err.textContent=([400,401,403,409,428,429].includes(error?.status)&&typeof message==='string'&&message.length<=240)?
      message:'Could not confirm the change. Refresh the accounts before trying again. Sign out and back in if needed.';
   if(conflict){
    form.querySelector('[type=submit]').hidden=true;
    const button=form.querySelector('.goBack');button.textContent='Refresh accounts';button.onclick=refresh;
   }
  }finally{
   password='';result=null;running=false;
   dialog.removeEventListener('cancel',prevent,true);
   controls.forEach(x=>{if(x.isConnected)x.disabled=false});
   form.removeAttribute('aria-busy');
  }
 };
}
function canSetMemberLogin(){
 return mode==='cloud'&&user?.role==='admin'&&!user.isSample;
}
function canEditMemberLogin(r){
 return canSetMemberLogin()&&!!r?.id&&r.role!=='learner'&&typeof r.loginRev==='string'&&
   (r.id===user.id||!['admin','director'].includes(r.role));
}
function memberLoginText(r){
 if(!canSetMemberLogin()||!r.loginId)return '';
 if(r.role==='learner')return '<p class="small">Student ID <strong>'+esc(r.loginId)+'</strong></p>';
 return '<p class="small">Sign-in ID <strong>'+esc(r.loginId)+'</strong></p>'+
   (r.loginPhone?'<p class="small">Phone '+esc(r.loginPhone)+'</p>':'');
}
function memberMatches(r,role,query){
 const search=query.trim().toLowerCase();
 if(!search||[r.name,r.email,role].join(' ').toLowerCase().includes(search))return true;
 if(!canSetMemberLogin())return false;
 if(r.loginId?.toLowerCase().includes(search))return true;
 if(r.role==='learner')return false;
 const phone=search.replace(/[\s()-]/g,'').replace(/^00/,'+');
 return !!phone&&!!r.loginPhone&&(r.loginPhone.includes(phone)||r.loginPhone.replace(/^\+?256/,'0').includes(phone));
}
function memberLoginFields(r,assign=false){
 return `<div class="grid2">
   <label>Sign-in ID${assign?' (optional)':''}<input name="loginId" ${assign?'placeholder="Assign automatically"':'required'} value="${esc(r.loginId||'')}" maxlength="40" autocomplete="off" spellcheck="false" autocapitalize="none"></label>
   <label>Sign-in phone (optional)<input type="tel" name="loginPhone" value="${esc(r.loginPhone||'')}" maxlength="32" placeholder="07XX XXX XXX or +256…" autocomplete="off"></label>
  </div>
  <p class="small muted">Use a unique school ID such as STAFF-023. Only add a verified phone number used by this person alone.${assign?'':' Clear the phone field to remove phone sign-in.'}</p>
  <p class="issueError" role="alert"></p>`;
}
function normalMemberPhone(value){
 const phone=value.replace(/[\s()-]/g,'').replace(/^00/,'+');
 if(phone.startsWith('+256'))return /^\+256[1-9]\d{8}$/.test(phone)?phone:'';
 if(/^\+[1-9]\d{7,14}$/.test(phone))return phone;
 if(/^0[1-9]\d{8}$/.test(phone))return '+256'+phone.slice(1);
 if(/^[734]\d{8}$/.test(phone))return '+256'+phone;
 if(/^256[1-9]\d{8}$/.test(phone))return '+'+phone;
 return '';
}
function readMemberLogin(form,assign=false){
 const f=form.elements,loginId=f.loginId.value.trim(),phone=f.loginPhone.value.trim();
 const fail=(field,message)=>{form.querySelector('.issueError').textContent=message;field.focus();return null};
 if((loginId||!assign)&&!/^[a-zA-Z0-9][a-zA-Z0-9._-]{2,39}$/.test(loginId))
   return fail(f.loginId,'Use 3–40 letters, digits, dots, dashes or underscores. Start with a letter or digit.');
 if(normalMemberPhone(loginId))
   return fail(f.loginId,'This ID looks like a phone number. Add a letter prefix such as STAFF-.');
 const loginPhone=normalMemberPhone(phone);
 if(phone&&!loginPhone)
   return fail(f.loginPhone,'Enter a 10-digit local phone number or include the international code starting with +.');
 return assign&&!loginId&&!loginPhone?{}:{loginId,loginPhone};
}
function editMemberLogin(root,r,sample,back,refresh){
 const owner=user,dialog=$('#dialog');
 const current=()=>owner===user&&root.isConnected&&dialog.open&&canEditMemberLogin(r)&&(!sample||canManageSamples());
 if(!current())return;
 root.innerHTML=`<h3>Sign-in details</h3>
  <div class="panel pad stack loginIdentity"><strong>${esc(r.name)}</strong><span>${esc(r.email)}</span>
   <span class="small muted">${sample?'Sample account':'School account'} · ${esc(r.role)}</span></div>
  <form class="stack issueLogin" autocomplete="off">
   <p class="explain">Changes apply at the next sign-in. The password, email and two-step verification stay the same.</p>
   ${memberLoginFields(r)}
   <label class="identityCheck"><input type="checkbox" name="identity" required>I checked this person’s identity and verified that the ID and any phone number entered belong to them.</label>
   <div class="actions"><button type="button" class="btn goBack">Cancel</button><button type="submit" class="btn primary">Save sign-in details</button></div>
  </form>`;
 dialog.scrollTop=0;
 const form=root.querySelector('form'),err=form.querySelector('.issueError'),cancel=form.querySelector('.goBack');
 const connected=()=>current()&&form.isConnected;
 let busy=false,stale=false;
 form.elements.loginId.focus();
 cancel.onclick=()=>{if(connected()&&!busy)(stale?refresh:back)()};
 form.oninput=e=>{
  if(e.target!==form.elements.identity){form.elements.identity.checked=false;err.textContent=''}
 };
 form.onsubmit=async e=>{
  e.preventDefault();e.stopPropagation();
  if(!connected()||busy||stale||!form.elements.identity.checked)return;
  const details=readMemberLogin(form);
  if(!details)return;
  busy=true;
  form.setAttribute('aria-busy','true');
  const controls=[...form.elements];
  controls.forEach(c=>c.disabled=true);
  err.textContent='';
  try{
   const result=await Cloud.members('signin',{id:r.id,loginRev:r.loginRev,...details,sample});
   if(!connected())return;
   if(!result?.ok||!result.loginId||typeof result.loginRev!=='string')throw Error();
   toast('Sign-in details saved.');
   await refresh();
  }catch(error){
   if(!connected())return;
   form.elements.identity.checked=false;
   stale=error.status!==400;
   err.textContent=[400,409].includes(error.status)&&error.message?error.message:'Could not confirm the change. Refresh the accounts before trying again.';
   if(stale)cancel.textContent='Refresh accounts';
  }finally{
   busy=false;
   form.removeAttribute('aria-busy');
   controls.forEach(c=>c.disabled=stale&&c!==cancel);
  }
 };
}
function resetMemberPassword(root,row,sample,back,refresh){
 if(!mayIssuePassword(row))return;
 const details='<div class="panel pad stack loginIdentity"><strong>'+esc(row.name)+'</strong><span>'+esc(row.email)+'</span>'+memberLoginText(row)+'<span class="small muted">'+
   (sample?'Sample account':'School account')+' · '+esc(row.role==='learner'?'Student':row.role)+'</span></div>';
 issuePassword(root,row,false,sample,details,back,refresh);
}
async function samplePanel(){
 if(!canManageSamples())return;
 const owner=user;
 modal('Sample accounts','<div id="sampleDirectory" class="stack"><p role="status">Loading accounts…</p></div>',true);
 const root=$('#sampleDirectory');
 const current=()=>root.isConnected&&$('#dialog')?.open&&owner===user&&canManageSamples();
 const groups=[['learner','Students'],['teacher','Teachers'],['parent','Parents']];
 let rows=[],waiting=false,pending=null,query='';
 const retry='<div><button type="button" class="btn" data-sample="refresh">Refresh accounts</button></div>';
 function directory(){
   const card=r=>{
     const label=r.enabled?'Disable':'Enable';
     const children=r.role==='parent'?'<span>Linked students · '+esc(r.children.join(', ')||'None')+'</span>':'';
     const classes=r.classes.length?'<span>'+esc(r.classes.join(', '))+'</span>':'';
     return `<article class="sampleRow">
       <div><strong>${esc(r.name)}</strong><span class="muted">${esc(r.email)}</span>${memberLoginText(r)}</div>
       <div>${children}${classes}</div>
       <div class="sampleTools" style="max-width:252px">${r.enabled?badge('Enabled'):badge('Disabled','amber')}
         ${canEditMemberLogin(r)?'<button class="btn small" type="button" data-sample="signin" data-pos="'+rows.indexOf(r)+'">Sign-in details</button>':''}
         ${mayIssuePassword(r)?'<button class="btn small" type="button" data-sample="reset" data-pos="'+rows.indexOf(r)+'">Reset password</button>':''}
         <button class="btn small" type="button" data-sample="review" data-pos="${rows.indexOf(r)}" aria-label="${label} access for ${esc(r.name)}">${label}</button>
       </div></article>`;
   };
   root.innerHTML=`<div class="bar between"><span class="small muted">${rows.filter(r=>r.enabled).length} of ${rows.length} enabled</span>
      <button type="button" class="btn small" data-sample="refresh">Refresh</button></div>
      <p class="explain">These logins only open fictional records. School registers and counts include samples until you choose Hide samples. School finances always exclude them.</p>
      <input type="search" id="sampleSearch" aria-label="Find sample account" placeholder="Search by name, email${canSetMemberLogin()?', ID, phone':''} or role" value="${esc(query)}">
      <div id="sampleList"></div>`+
     (user.role==='admin'&&rows.length?'<section class="sampleCleanup"><h3>Finished testing?</h3><p>Remove the fictional records and end their school access.</p><button type="button" class="btn danger" data-sample="remove">Remove samples</button></section>':'');
   function draw(){
     pending=null;
     root.querySelector('#sampleList').innerHTML=groups.map(([key,title])=>{
       const group=rows.filter(r=>r.role===key&&memberMatches(r,title,query)).sort((a,b)=>a.name.localeCompare(b.name));
       return group.length?`<section><h3>${title} · ${group.length}</h3>${group.map(card).join('')}</section>`:'';
     }).join('')||'<p class="empty">'+(rows.length?'No accounts match your search.':'No sample accounts available.')+'</p>';
   }
   root.querySelector('#sampleSearch').oninput=e=>{if(!waiting&&current()){query=e.target.value;draw()}};
   draw();
 }
 async function requestList(change){
   if(waiting||!current())return;
   waiting=true;pending=null;
   root.setAttribute('aria-busy','true');
   root.querySelectorAll('button').forEach(b=>b.disabled=true);
   try{
     const result=change?await Cloud.sampleAccess(change):await Cloud.samples();
     if(!current())return;
     if(!Array.isArray(result)||result.some(r=>!r?.id||typeof r.name!=='string'||typeof r.email!=='string'||
       typeof r.enabled!=='boolean'||!r.revision||!Array.isArray(r.classes)||!Array.isArray(r.children)||
       !groups.some(([key])=>key===r.role)))throw Error('The account list was incomplete. Refresh and try again.');
     if(change&&!result.some(r=>r.id===change.id&&r.enabled===change.enabled))throw Error('Could not confirm the change. Refresh to check the account.');
     rows=result;
     directory();
     if(change){
       const i=rows.findIndex(r=>r.id===change.id);
       root.querySelector('[data-pos="'+i+'"]')?.focus({preventScroll:true});
       toast(change.enabled?'Sample access enabled.':'Sample access disabled.');
     }
   }catch(error){
     if(!current())return;
     root.innerHTML='<p role="alert">'+esc(error.message)+'</p>'+retry;
     $('#dialog').scrollTop=0;
   }finally{
     waiting=false;
     root.removeAttribute('aria-busy');
   }
 }
 root.onclick=e=>{
   const button=e.target.closest('[data-sample]');
   if(!button||waiting||!current()||!root.contains(button))return;
   switch(button.dataset.sample){
     case 'refresh':return requestList();
     case 'signin':{
       pending=null;
       return editMemberLogin(root,rows[Number(button.dataset.pos)],true,directory,()=>{query='';return requestList()});
     }
     case 'reset':{
       const row=rows[Number(button.dataset.pos)];
       if(mayIssuePassword(row)){pending=null;resetMemberPassword(root,row,true,directory,()=>requestList());$('#dialog').scrollTop=0}
       return;
     }
     case 'remove':return confirmSampleRemoval(owner,rows.length);
     case 'review':{
       const row=rows[Number(button.dataset.pos)];
       if(!row)return;
       const verb=row.enabled?'Disable':'Enable';
       pending={id:row.id,revision:row.revision,enabled:!row.enabled};
       root.querySelector('.sampleReview')?.remove();
       const prompt=document.createElement('div');
       prompt.className='sampleReview';
       prompt.innerHTML=`<p>${verb} access for <strong>${esc(row.name)}</strong> (${esc(row.email)})? This only changes access to the fictional records.</p>
        <div class="bar"><button type="button" data-sample="cancel" class="btn small">Cancel</button>
        <button type="button" data-sample="apply" class="btn small ${row.enabled?'danger':'primary'}">${verb} access</button></div>`;
       button.closest('.sampleRow').append(prompt);
       prompt.querySelector('button').focus();
       break;
     }
     case 'cancel':{
       pending=null;
       button.closest('.sampleRow').querySelector('[data-pos]').focus();
       button.closest('.sampleReview').remove();
       break;
     }
     case 'apply':if(pending)return requestList(pending);
   }
 };
 await requestList();
}
// School account access is independent of the staff directory. Supabase Auth
// handles identity creation. The RPC verifies every request again on the server.
async function memberPanel() {
  const self = user, privileged = role => role === 'admin' || role === 'director';
  if (mode !== 'cloud' || !privileged(self?.role)) return toast('Sign in as an administrator or director to manage access.');
  const roles = {
    teacher:'Teacher', head:'Head teacher', deputy:'Deputy head teacher', studies:'Director of studies',
    bursar:'Bursar', matron:'Matron', nurse:'Nurse', storekeeper:'Storekeeper',
    transport:'Transport officer', parent:'Parent or guardian', learner:'Learner',
    admin:'Administrator', director:'Executive director'
  };
  const names = {grant:'Grant access',update:'Save changes',restore:'Restore access',suspend:'Suspend access',revoke:'Revoke access'};
  const messages = {grant:'School access granted.',update:'Account updated.',restore:'Account restored.',suspend:'School access suspended.',revoke:'School access revoked.'};
  const button = (action, label, cls='', pos='') => '<button type="button" class="btn '+cls+'" data-member="'+action+'" data-pos="'+pos+'">'+esc(label)+'</button>';
  const check = (key, val, label, checked, type='checkbox') =>
    '<label style="display:flex;gap:9px;align-items:center;padding:7px 0;font-weight:500;cursor:pointer">'+
    '<input style="width:17px;flex:none" type="'+type+'" name="'+key+'" value="'+esc(val)+'"'+(checked?' checked':'')+'>'+esc(label)+'</label>';
  const group = (title, contents) => '<div><h3>'+esc(title)+'</h3><div style="padding:5px 12px;margin-top:8px;border:1px solid var(--line);border-radius:10px;max-height:185px;overflow:auto">'+contents+'</div></div>';
  const studentLabel = s => [s.name,s.code,byId('classes',s.classId)?.name].filter(Boolean).join(' · ');
  const byName = (a,b) => String(a.name).localeCompare(String(b.name));
  const reference = r => ({email:r.email,id:r.id,_rev:r._rev});
  let members=[], waiting=false, draft=null, query='', pending=null;
  modal('School accounts','<div id="schoolMembers" class="stack"><p role="status">Loading accounts…</p></div>',true);
  const root = $('#schoolMembers'), find = s => root.querySelector(s);
  const current = () => root.isConnected && user===self && mode==='cloud' && $('#dialog')?.open;
  function display(html) {
    root.innerHTML=html;
    $('#dialog').scrollTop=0;
  }
  async function send(action, body={}) {
    if (waiting || !current()) return;
    waiting=true;
    root.setAttribute('aria-busy','true');
    root.querySelectorAll('button').forEach(b=>b.disabled=true);
    try {
      const rows=await Cloud.members(action,body);
      if(!current())return;
      if(!Array.isArray(rows))throw Error('The server returned an incomplete account list. Refresh and try again.');
      members=rows;
      if(action!=='list')query='';
      list();
      if(messages[action])toast(messages[action]);
    } catch(error) {
      if(!current())return;
      const message=error.code==='PGRST202'?'The account service is unavailable. Contact the project owner.':error.message;
      if(action==='list') display('<p role="alert">'+esc(message)+'</p><div>'+button('refresh','Retry')+'</div>');
      else {
        root.querySelectorAll('button').forEach(b=>b.disabled=false);
        find('[data-member-error]').textContent=message;
        if(error.status===409) {
          find('[data-member=confirm]').disabled=true;
          find('[data-member-error]').insertAdjacentHTML('beforeend',' '+button('refresh','Refresh accounts','small'));
        }
      }
    } finally {
      waiting=false;
      root.removeAttribute('aria-busy');
    }
  }
  function list() {
    draft=null; pending=null;
    display('<div class="bar between"><h3>'+members.length+' school account'+(members.length===1?'':'s')+'</h3><div class="bar">'+
      button('refresh','Refresh','small')+button('new','Grant access',self.role==='admin'?'small':'primary')+
      (self.role==='admin'?button('create','Create member','primary'):'')+'</div></div>'+
      '<input type="search" id="memberSearch" aria-label="Find account" placeholder="Search by name, email'+(canSetMemberLogin()?', ID, phone':'')+' or role" value="'+esc(query)+'">'+
      '<div id="memberList"></div><p class="muted small">'+(self.role==='admin'?'Use Create member for a new login and default password. ':'')+'Use Grant access for an existing, confirmed Supabase account. This is required for administrators and executive directors. Changing school access leaves the sign-in account intact.</p>');
    drawRows();
  }
  function drawRows() {
    const rows=members.map((r,i)=>{
      if(!memberMatches(r,roles[r.role],query))return '';
      const status=r.blocked?badge('Auth blocked','red'):r.enabled?badge('Active'):badge('Suspended','amber');
      const verification=r.enrolled?'Authenticator verified':r.requireMfa?'Authenticator required':'Password sign-in';
      return '<div class="bar between" style="padding:14px 0;border-bottom:1px solid var(--line)"><div style="min-width:0;overflow-wrap:anywhere;flex:1 1 200px">'+
        '<strong>'+esc(r.name)+'</strong> '+(r.id===self.id?badge('You','blue'):'')+'<p class="muted small">'+esc(r.email)+'</p>'+memberLoginText(r)+'</div>'+
        '<div style="flex:1 1 165px"><strong>'+esc(roles[r.role]||r.role)+'</strong><p class="muted small">'+verification+'</p>'+status+'</div>'+
        '<div class="bar" style="flex:1 1 255px;gap:8px">'+(r.id===self.id?'':button('edit','Manage','small',i))+
        (canEditMemberLogin(r)?button('signin','Sign-in details','small',i):'')+(mayIssuePassword(r)?button('reset','Reset password','small',i):'')+'</div></div>';
    }).join('');
    find('#memberList').innerHTML=rows||'<div class="empty">No accounts match your search.</div>';
  }
  function edit(record, values=record, creating=false) {
    if(creating&&self.role!=='admin')return;
    draft=record;
    const v=values||{role:'',name:'',email:'',classIds:[],subjects:[],studentIds:[],requireMfa:false};
    const options=Object.entries(roles).filter(([key])=>!creating||!privileged(key)).map(([key,label])=>'<option value="'+key+'"'+(v.role===key?' selected':'')+'>'+esc(label)+'</option>').join('');
    display('<div class="bar between"><h3>'+(record?'Manage access':creating?'Create member':'Grant school access')+'</h3>'+button('list','All accounts','small')+'</div>'+
      '<form class="stack" autocomplete="off"><div class="grid2"><label>'+(creating?'Member email':'Confirmed email')+'<input type="email" required name="email" maxlength="320" value="'+esc(v.email)+'"'+(record?' readonly':'')+'></label>'+
      '<label>Display name<input name="name" required maxlength="100" value="'+esc(v.name)+'"></label></div>'+
      '<label>School role<select required name="role"><option value="">Choose a role</option>'+options+'</select></label>'+
      (!record&&canSetMemberLogin()?'<div id="memberLogin"></div>':'')+
      '<div class="stack" id="memberLinks"></div><div id="memberFactor"></div>'+
      (record&&!record.enabled?'<p class="muted">Saving changes keeps this account suspended until you restore it.</p>':'')+
      '<div class="actions">'+button('list','Cancel')+'<button type="submit" class="btn primary">Review access</button></div></form>'+
      (record?'<div class="bar between" style="padding-top:15px;border-top:1px solid var(--line)">'+
        button(record.enabled?'suspend':'restore',record.enabled?'Suspend access':'Restore access')+button('revoke','Revoke access','danger')+'</div>':
        creating?'<p class="muted small">Review the assigned access, then generate a password or choose one yourself.</p>':
        '<p class="muted small">Use the verified email shown under Authentication → Users in Supabase. This preserves the existing password.</p>'));
    const form=find('form'), role=form.elements.role;
    const checked = key => [...form.querySelectorAll('input[name="'+key+'"]:checked')].map(el=>el.value);
    function subjects(selected,initial=false) {
      const chosen=checked('classes');
      const boxes=db.classes.filter(c=>!sampleRow(c)&&chosen.includes(c.id)).map(c=>{
        const options=[...new Set(String(c.subjects||'').split(',').map(t=>t.trim()).filter(t=>t&&t!=='*'))].sort();
        return group('Subjects · '+esc(c.name),options.map(t=>{
          const key='@'+c.id+'/'+t;
          return check('subjects',key,t,selected.includes(key)||(initial&&chosen.length===1&&selected.includes(t)));
        }).join('')||'<p class="muted">No subjects in this class yet.</p>');
      });
      find('#memberSubjects').innerHTML=boxes.join('')||'<p class="muted small">Select a class to choose subjects.</p>';
    }
    find('#memberFactor').innerHTML=check('mfa','yes','Require an authenticator for this account',v.requireMfa)+
      '<p class="muted small">'+(record?.enrolled?'This member already uses an authenticator. Clearing this box keeps it active.':'Leave this unchecked to let the member choose two-step verification in Settings.')+'</p>';
    function links() {
      const kind=role.value;
      const sensitive=['admin','director','head','deputy','nurse','bursar'].includes(kind);
      const login=find('#memberLogin');
      if(login){
        if(!kind||kind==='learner')setContents(login);
        else if(!login.firstChild)login.innerHTML='<div class="stack">'+memberLoginFields(v,true)+'</div>';
      }
      const box=find('#memberLinks');
      if(kind==='teacher') {
        box.innerHTML=group('Assigned classes',db.classes.filter(c=>!sampleRow(c)).map(c=>check('classes',c.id,c.name,v.classIds?.includes(c.id))).join('')||'<p>Create a class first.</p>')+
          '<div id="memberSubjects"></div><p class="small muted">Select the subjects this teacher marks in each class. Leaving them blank prevents mark entry. To enable report printing, match the teacher’s account email in the staff directory and assign that staff member as class teacher in Classes.</p>';
        subjects(v.subjects||[],true);
      } else if(kind==='parent'||kind==='learner') {
        box.innerHTML='<p class="muted">'+(kind==='learner'?'Choose this learner’s own record. They will sign in with the student ID on that record and their password.':'Verify each guardian relationship before granting access.')+'</p>'+
          '<input type="search" id="memberStudentSearch" placeholder="Find a student or admission number" aria-label="Find student">'+
          group('Linked students',db.students.filter(s=>!sampleRow(s)).sort(byName).map(s=>check('students',s.id,studentLabel(s),v.studentIds?.includes(s.id),kind==='learner'?'radio':'checkbox')).join('')||'<p>Register a student first.</p>');
      } else box.innerHTML=sensitive?'<p class="muted">This role gives access to confidential school records. We recommend two-step verification.</p>':'';
    }
    links();
    form.onchange=e=>{
      if(e.target===role)links();
      if(e.target.name==='classes')subjects(checked('subjects'));
    };
    form.oninput=e=>{
      if(e.target.id==='memberStudentSearch')form.querySelectorAll('input[name=students]').forEach(el=>{
        const label=el.closest('label');
        label.style.display=label.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase())?'flex':'none';
      });
    };
    form.onsubmit=e=>{
      e.preventDefault(); e.stopPropagation();
      const body={...(record?reference(record):{}),email:form.elements.email.value.trim(),name:form.elements.namedItem('name').value.trim(),
        role:role.value,classIds:checked('classes'),subjects:checked('subjects'),studentIds:checked('students'),requireMfa:form.elements.mfa.checked};
      if(body.role==='teacher'&&body.classIds.length===1){
        const prefix='@'+body.classIds[0]+'/';
        body.subjects=body.subjects.map(v=>v.startsWith(prefix)&&!v.slice(prefix.length).startsWith('@')?v.slice(prefix.length):v);
      }
      if(!body.name)return toast('Enter a display name.');
      if(!record&&members.some(r=>r.email?.toLowerCase()===body.email.toLowerCase()))return toast('Choose Manage on the existing account.');
      if(body.role==='teacher'&&!body.classIds.length)return toast('Select at least one assigned class.');
      if(['parent','learner'].includes(body.role)&&!body.studentIds.length)return toast('Select a student to link.');
      if(!record&&body.role!=='learner'&&canSetMemberLogin()){
        const login=readMemberLogin(form,true);
        if(!login)return;
        Object.assign(body,login);
      }
      review(record?'update':creating?'create':'grant',body);
    };
  }
  function review(action,body) {
    pending={action,body};
    const v=body.role?body:draft;
    const details=[
      ['Email',v.email],['Name',v.name],['Role',roles[v.role]],
      ...(['create','grant','update'].includes(action)&&v.role==='learner'?[
        ['Student sign-in','Student ID '+(byId('students',v.studentIds[0])?.code||'on the linked record')+' and password']
      ]:[]),
      ...(['create','grant'].includes(action)&&v.role!=='learner'&&canSetMemberLogin()?[
        ['Sign-in ID',v.loginId||'Assigned automatically'],['Sign-in phone',v.loginPhone||'None']
      ]:[]),
      ...(v.role==='teacher'?[
        ['Classes',v.classIds.map(id=>byId('classes',id)?.name||id).join(', ')],
        ['Subjects',v.subjects.map(item=>{
          const i=item.indexOf('/');
          return item.startsWith('@')&&i>1?(byId('classes',item.slice(1,i))?.name||'Class')+' · '+item.slice(i+1):item;
        }).join(', ')||'No mark entry']
      ]:[]),
      ...(['parent','learner'].includes(v.role)?[['Students',v.studentIds.map(id=>{
        const s=byId('students',id);return s?studentLabel(s):id;
      }).join(', ')]]:[]),
      ['Authenticator',v.requireMfa?'Required':draft?.enrolled?'Already enabled':'Optional']
    ];
    if(action==='create'){
      const summary='<div class="panel pad stack loginIdentity">'+details.map(([k,val])=>'<div class="bar between"><span class="muted small">'+esc(k)+'</span><strong>'+esc(val)+'</strong></div>').join('')+'</div>';
      pending=null;
      return issuePassword(root,body,true,false,summary,()=>edit(null,body,true),()=>{query='';return send('list')});
    }
    const text={
      revoke:'School access and assignments will be removed. The Supabase Auth account remains.',
      suspend:'This person will lose access to shared school records. Their assignments will be retained.',
      restore:'This person will regain access under the saved role and assignments.',
      update:draft?.enabled?'Check the role and linked records before saving.':'These changes keep the account suspended.',
      grant:'Confirm that this email and the selected access belong to the same person.'
    }[action];
    display('<h3>'+esc(names[action])+'</h3><p>'+esc(text)+'</p><div class="panel pad stack">'+
      details.map(([k,val])=>'<div class="bar between"><span class="muted small">'+esc(k)+'</span><strong style="overflow-wrap:anywhere">'+esc(val)+'</strong></div>').join('')+
      '</div>'+(action==='grant'&&(v.loginId||v.loginPhone)?check('ownership','yes','I verified that the sign-in ID and any phone number entered belong to this person.',false):'')+
      '<p role="alert" data-member-error style="color:var(--red)"></p><div class="actions">'+button('back','Back')+
      button('confirm',names[action],['suspend','revoke'].includes(action)?'danger':'primary')+'</div>');
  }
  root.oninput=e=>{if(e.target.id==='memberSearch'){query=e.target.value;drawRows();}};
  root.onclick=e=>{
    const b=e.target.closest('[data-member]');
    if(!b||waiting||!current())return;
    const key=b.dataset.member;
    if(key==='refresh')return send('list');
    if(key==='list')return list();
    if(key==='new')return edit(null);
    if(key==='create'&&self.role==='admin')return edit(null,null,true);
    if(key==='signin')return editMemberLogin(root,members[Number(b.dataset.pos)],false,list,()=>{query='';return send('list')});
    if(key==='reset')return resetMemberPassword(root,members[Number(b.dataset.pos)],false,list,()=>send('list'));
    if(key==='edit')return edit(members[Number(b.dataset.pos)]);
    if(key==='back'&&pending)return edit(draft,pending.body.role?pending.body:draft);
    if(key==='confirm'&&pending){
      if(pending.action==='grant'&&(pending.body.loginId||pending.body.loginPhone)&&!find('[name=ownership]')?.checked){
        find('[data-member-error]').textContent='Verify the sign-in details before granting access.';
        return find('[name=ownership]')?.focus();
      }
      return send(pending.action,pending.body);
    }
    if(draft&&['suspend','restore','revoke'].includes(key))review(key,reference(draft));
  };
  return send('list');
}

// Passkey prompts stay in the browser. Only the verified school attendance result enters the register.
const DeviceUI=(()=>{
  const supported=()=>window.isSecureContext&&!!window.PublicKeyCredential&&
    typeof navigator.credentials?.get==='function'&&typeof navigator.credentials?.create==='function';
  const member=()=>mode==='cloud'&&user&&!user.isSample;
  const eligible=()=>member()&&user.role!=='parent';
  const home=(cls='btn')=>eligible()&&supported()?action('device-in','Check in','CalendarCheck',cls):'';
  const settings=()=>member()?action('devices','Passkeys','KeyRound'):'';
  const login=()=>supported()?'<button type="submit" class="btn" id="pass-login" formnovalidate>'+icon('KeyRound',18)+'Sign in with a passkey</button>':'';
  const available=(kind,cls,date)=>eligible()&&can(kind)&&date===today()&&
    (kind==='staffattendance'||(kind==='attendance'&&!!byId('classes',cls)&&!sampleRow(byId('classes',cls))));
  const alertText='<p data-device-error role="alert" class="loginMessage pad" hidden></p>';
  function screen(title,body){
    const owner=user;
    modal(title,'<div id="devicePanel" class="stack">'+body+'</div>');
    const box=$('#devicePanel');
    const active=()=>owner===user&&box.isConnected&&$('#dialog').open;
    async function task(work){
      if(!active()||box.getAttribute('aria-busy')==='true'||enforceIdle())return;
      const inputs=Array.from(box.querySelectorAll('button,input')).filter(el=>!el.disabled);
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
    const {box,active,task}=screen('Passkeys','');
    const load=async()=>{
      box.innerHTML='<p role="status">Loading your passkeys…</p>'+alertText;
      let list;
      try{list=await Cloud.device('list');if(!Array.isArray(list?.keys))throw Error('Unable to read your passkeys.');}
      catch(e){if(active())box.innerHTML='<p>Could not load passkeys.</p>'+alertText+action('devices','Retry','RefreshCw','btn small');throw e;}
      if(!active())return;
      const keys=list.keys;
      const records=keys.map((k,i)=>'<div class="deviceRow"><div><strong>'+esc(k.label||'Passkey')+'</strong>'+
        '<div class="muted small">Added '+esc(fmtDate(isoDay(new Date(k.created))))+'</div></div>'+
        '<button type="button" class="btn small danger" data-remove-key="'+i+'" aria-label="Remove '+esc(k.label||'passkey')+'">Remove</button></div>').join('');
      const add=!supported()?'<p class="st-note">To add a passkey, open the portal in a compatible browser over HTTPS on your personal device.</p>':
        '<form id="newDeviceKey" class="stack"><div><h3>Add a passkey</h3><p class="muted small">Sign in with your password and return here within 10 minutes. Use a private device that only you can unlock.</p></div>'+
        '<label>Passkey name<input type="text" name="label" placeholder="My phone" maxlength="40" required autocomplete="off"></label>'+
        '<label class="deviceConsent"><input type="checkbox" required name="privateDevice"><span>I want to use a passkey on my personal device.</span></label>'+
        '<button type="submit" class="btn primary">'+icon('KeyRound',17)+'Add passkey</button></form>';
      box.innerHTML='<p class="explain">Your device checks your face, fingerprint or screen lock. The school never receives a face scan, fingerprint or device PIN.</p>'+
        (records?'<div>'+records+'</div>':'<p class="muted small">No passkeys registered yet.</p>')+
        (keys.length?home():'')+alertText+add;
      const form=box.querySelector('form');
      if(form)form.onsubmit=e=>{
        e.preventDefault();
        const label=form.elements.label.value.trim();
        if(!label||!form.elements.privateDevice.checked)return toast('Name your passkey and confirm this is your personal device.');
        void task(async()=>{
          await Cloud.device('register',{label});
          if(!active())return;
          toast('Passkey added.');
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
  return {login,settings,home,available,manage,checkIn,share};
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
 <p>If you turn on phone alerts, Supabase links your account to this browser’s delivery address and subscription keys. The phone or browser provider relays a general alert and may hold it for up to three days if you are offline. Open the app and sign in to read the notice. The lock screen never includes the notice text or pupil records.</p>
 <p>Use a personal device. To disconnect it, turn off alerts in Settings or sign out manually while online. Closing the app and automatic timeouts leave alerts on. A notice already sent may still arrive. Tell the school if you lose your device.</p>
 <h3>Optional passkeys and attendance</h3>
 <p>Use passkeys only on a personal device. Your device may check your face, fingerprint or PIN. The school receives a public credential and verification result. It stores the credential identifier, public key, name and registration details. The school does not receive your fingerprint, facial scan or PIN.</p>
 <p>For attendance, a registered passkey and a short-lived register code confirm a check-in. The school records your attendance and keeps the activity in its history. A check-in alone cannot prove physical presence. Staff can also mark attendance manually. You can remove a passkey under Settings and continue using your password.</p>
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
document.addEventListener('submit',async e=>{
 const f=e.target;if(f.dataset.login!=='yes')return;e.preventDefault();
 const msg=f.querySelector('.loginMessage'),submit=f.querySelector('button[type=submit]'),{url,key}=SCHOOL_PROJECT;
 const err=m=>{msg.hidden=false;msg.textContent=m};
 if(submit.disabled||user)return;
 submit.disabled=true;msg.hidden=true;
 f.querySelectorAll('button').forEach(b=>b.disabled=true);submit.setAttribute('aria-busy','true');
 try{
  const pkg=await Cloud.connect(url,key,f.email.value,f.password.value,e.submitter?.id==='pass-login');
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
 case 'delete':deleteRecord(a,b);break;
 case 'template':csv('Angeda-Student-Template',[rosterHeader]);break;
 case 'roster':rosterImport();break;
 case 'exportlist':exportList();break;
 case 'pay':Finance.payment();break;
 case 'report':studyReport(a);break;
 case 'statement':Finance.statement(a);break;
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
 case 'samples':await samplePanel();break;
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
 <h3>Signing in</h3><p>Students must enter the student ID on their school record and their password. Email and phone sign-in are unavailable for students.</p><p>Parents and staff use their school ID, registered phone number or existing email with their password. Ugandan mobile numbers can start with 07 or +2567. Ask the school office for your ID or to update a phone number.</p>
 <div>${action('probe','Check connection','Cloud')}<p id="connectionStatus" role="status"></p></div>
 <h3>How do I use my face or fingerprint?</h3><p>Sign in with your password on your own device. Within ten minutes, open Settings, then Passkeys. Add a passkey and follow the device prompt. Next time choose Sign in with a passkey. Your device may also accept a screen lock. Never register on a shared school computer.</p>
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
 case 'sync':{if(busy||mode!=='cloud')break;const who=user,keep=route,before=loadedRows,version=scopeVersion;toast('Refreshing records…');const pkg=await Cloud.load();if(who!==user||busy||removingSamples||version!==scopeVersion||before!==loadedRows||keep!==route||$('#dialog').open)return;listView={};startCloud(pkg);go(keep);toast('School records refreshed');break}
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
 worker.addEventListener('controllerchange',()=>{
   const prior=previous;
   previous=worker.controller;
   if(!prior||!previous||prior===previous||ending)return;
   const login=$('form[data-login="yes"]');
   if(!user&&!busy&&!mode&&login&&!document.hidden&&navigator.onLine!==false&&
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
}
init().catch(()=>{loginScreen('Please reload to open the school portal.')});
