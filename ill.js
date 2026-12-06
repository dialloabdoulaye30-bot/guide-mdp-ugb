const ILL={
musee:'<polygon points="20,34 60,14 100,34" fill="#f0b42f"/><g fill="#fff"><rect x="28" y="38" width="8" height="26"/><rect x="48" y="38" width="8" height="26"/><rect x="68" y="38" width="8" height="26"/><rect x="88" y="38" width="8" height="26"/></g><rect x="20" y="66" width="80" height="6" fill="#f0b42f"/>',
archives:'<rect x="26" y="20" width="68" height="14" fill="#fff"/><rect x="26" y="38" width="68" height="14" fill="#f0b42f"/><rect x="26" y="56" width="68" height="14" fill="#fff"/><g fill="#0b3d91"><rect x="52" y="25" width="16" height="4"/><rect x="52" y="43" width="16" height="4"/><rect x="52" y="61" width="16" height="4"/></g>',
livre:'<path d="M60 22C48 16 34 16 22 20v44c12-4 26-4 38 2z" fill="#fff"/><path d="M60 22c12-6 26-6 38-2v44c-12-4-26-4-38 2z" fill="#f0b42f"/>',
guide:'<path d="M60 12c-12 0-20 9-20 20 0 15 20 38 20 38s20-23 20-38c0-11-8-20-20-20z" fill="#f0b42f"/><circle cx="60" cy="32" r="8" fill="#0b3d91"/><ellipse cx="60" cy="72" rx="22" ry="4" fill="#fff" opacity=".4"/>',
pci:'<ellipse cx="60" cy="26" rx="28" ry="9" fill="#f0b42f"/><path d="M32 26v28c0 5 12 10 28 10s28-5 28-10V26c0 5-12 9-28 9s-28-4-28-9z" fill="#fff"/><path d="M40 40l10 18M60 44v20M80 40L70 58" stroke="#2f9e44" stroke-width="3" fill="none"/>',
site:'<path d="M26 70V40a34 34 0 0 1 68 0v30z" fill="#fff"/><path d="M42 70V42a18 18 0 0 1 36 0v28z" fill="#0b3d91"/><rect x="18" y="68" width="84" height="6" fill="#f0b42f"/>',
expo:'<rect x="24" y="14" width="72" height="50" fill="#f0b42f"/><rect x="30" y="20" width="60" height="38" fill="#fff"/><polygon points="30,58 50,36 64,50 74,42 90,58" fill="#2f9e44"/><path d="M48 64l-8 10M72 64l8 10" stroke="#fff" stroke-width="3"/>',
tourisme:'<circle cx="60" cy="42" r="28" fill="#fff"/><circle cx="60" cy="42" r="22" fill="none" stroke="#0b3d91" stroke-width="2"/><polygon points="60,24 68,42 60,60 52,42" fill="#f0b42f"/><polygon points="60,24 68,42 52,42" fill="#2f9e44"/>'
};
function ill(k){return '<svg viewBox="0 0 120 80" role="img" aria-label="Illustration du métier"><rect width="120" height="80" fill="#0b3d91"/><circle cx="106" cy="12" r="7" fill="#f0b42f" opacity=".85"/>'+(ILL[k]||ILL.musee)+'</svg>';}
