import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Volume2, VolumeX, RotateCcw, HelpCircle, Pause, Play, ArrowLeft,
  Star, Award, Home, Lock, CheckCircle2, Sparkles, Clock, Trash2,
  BookOpen, Heart, ShieldCheck, ChevronRight, RefreshCw, Plus, Check,
  Sliders, Users, Eye, Smile, Sun, Droplets, Compass
} from 'lucide-react';

// ============================================================================
// 1. KONSTANTA, MODEL DATA & SKALA OBSERVASI
// ============================================================================

const STORAGE_KEY = 'petualangan_pintar_v1_data';

const AVATARS = [
  { id: 'kiki', name: 'Kiki Kelinci', color: 'bg-pink-100 border-pink-400', accent: '#f472b6', desc: 'Suka melompat & memecahkan teka-teki' },
  { id: 'bimo', name: 'Bimo Beruang', color: 'bg-amber-100 border-amber-400', accent: '#f59e0b', desc: 'Ramah, sabar & suka berhitung' },
  { id: 'lala', name: 'Lala Rubah', color: 'bg-orange-100 border-orange-400', accent: '#fb923c', desc: 'Ceria, kreatif & suka bercerita' },
  { id: 'tiko', name: 'Tiko Tupai', color: 'bg-emerald-100 border-emerald-400', accent: '#34d399', desc: 'Gesit, ingin tahu & suka bereksperimen' }
];

const INDICATORS = {
  KOGNITIF: { id: 'KOGNITIF', name: 'Kognitif & Fungsi Eksekutif', color: 'bg-purple-100 text-purple-800 border-purple-300' },
  NUMERASI: { id: 'NUMERASI', name: 'Numerasi & Geometri Awal', color: 'bg-sky-100 text-sky-800 border-sky-300' },
  LITERASI: { id: 'LITERASI', name: 'Bahasa & Literasi Awal', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  SOSEM: { id: 'SOSEM', name: 'Sosial-Emosional & Kemandirian', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  SAINS: { id: 'SAINS', name: 'Sains Awal & Pemecahan Masalah', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' }
};

const HOME_DECORATIONS = [
  { id: 'deco_flower', name: 'Pot Bunga Matahari', cost: 2, emoji: '🌻', slot: 'left' },
  { id: 'deco_rug', name: 'Karpet Pelangi', cost: 4, emoji: '🌈', slot: 'floor' },
  { id: 'deco_lamp', name: 'Lampu Bintang', cost: 6, emoji: '🏮', slot: 'top' },
  { id: 'deco_books', name: 'Rak Buku Cerita', cost: 9, emoji: '📚', slot: 'right' },
  { id: 'deco_telescope', name: 'Teropong Penemu', cost: 12, emoji: '🔭', slot: 'window' },
  { id: 'deco_trophy', name: 'Piala Persahabatan', cost: 15, emoji: '🏆', slot: 'table' }
];

const SCREEN_FREE_ACTIVITIES = [
  {
    worldId: 1,
    worldTitle: 'Hutan Pola dan Logika',
    title: 'Membuat Pola dengan Benda Rumah Tangga',
    desc: 'Ajak anak menyusun sendok dan garpu secara bergantian (Sendok - Garpu - Sendok - Garpu) atau mengelompokkan kaus kaki berdasarkan warna bersama-sama.',
    duration: '10–15 Menit'
  },
  {
    worldId: 2,
    worldTitle: 'Kota Angka',
    title: 'Menghitung Buah atau Mainan',
    desc: 'Minta anak membantu menyiapkan meja makan: "Tolong ambilkan 3 buah jeruk dan 2 piring plastik." Hitung bersama dengan menunjuk satu per satu.',
    duration: '10 Menit'
  },
  {
    worldId: 3,
    worldTitle: 'Pulau Kata dan Cerita',
    title: 'Membaca Buku Bergambar & Tebak Bunyi',
    desc: 'Baca satu buku cerita pendek sebelum tidur. Tunjuk gambar hewan/benda dan tanyakan, "Ini gambar apa? Suaranya bagaimana ya?"',
    duration: '15 Menit'
  },
  {
    worldId: 4,
    worldTitle: 'Desa Perasaan',
    title: 'Bermain Bergiliran & Bercerita Perasaan',
    desc: 'Mainkan lempar tangkap bola lembut secara bergiliran. Setelah bermain, ceritakan satu hal yang membuat senang hari ini.',
    duration: '10–15 Menit'
  },
  {
    worldId: 5,
    worldTitle: 'Laboratorium Penemu',
    title: 'Eksperimen Air & Menyiram Tanaman',
    desc: 'Siapkan baskom air saat mandi dan coba masukkan daun, sendok plastik, dan batu kecil untuk melihat mana yang mengapung dan tenggelam.',
    duration: '15 Menit'
  }
];

// ============================================================================
// 2. DATA 5 DUNIA & 25 MISI LENGKAP
// ============================================================================

const WORLDS = [
  {
    id: 1,
    title: 'Hutan Pola dan Logika',
    subtitle: 'Kelompokkan, temukan pola, dan latih ingatan',
    themeBg: 'from-emerald-100 via-teal-50 to-lime-100',
    cardBorder: 'border-emerald-400',
    badgeColor: 'bg-emerald-500',
    badgeName: 'Penjelajah Hutan Bijak',
    icon: '🌲',
    missions: [
      { id: '1-1', worldId: 1, num: 1, title: 'Keranjang Warna', indicator: 'KOGNITIF', type: 'SORT_BASKET', story: 'Kiki sedang memanen buah di hutan. Ayo bantu memasukkan buah ke keranjang warna yang sesuai!' },
      { id: '1-2', worldId: 1, num: 2, title: 'Jalur Pola', indicator: 'KOGNITIF', type: 'PATTERN_PATH', story: 'Untuk menyeberangi sungai kecil, batu pijakan harus disusun berpola rapi. Batu apa berikutnya?' },
      { id: '1-3', worldId: 1, num: 3, title: 'Teman yang Berbeda', indicator: 'KOGNITIF', type: 'ODD_ONE_OUT', story: 'Ada satu benda yang tidak termasuk kelompok di meja piknik. Ayo temukan yang berbeda!' },
      { id: '1-4', worldId: 1, num: 4, title: 'Ingat Jejak Kelinci', indicator: 'KOGNITIF', type: 'MEMORY_SEQ', story: 'Perhatikan urutan benda yang ditunjukkan Kiki Kelinci, lalu susun kembali urutannya ya!' },
      { id: '1-5', worldId: 1, num: 5, title: 'Aturan Berubah', indicator: 'KOGNITIF', type: 'RULE_SHIFT', story: 'Awalnya kita mengelompokkan berdasarkan WARNA, sekarang aturannya berubah menjadi BENTUK!' }
    ]
  },
  {
    id: 2,
    title: 'Kota Angka',
    subtitle: 'Berhitung ceria, angka, dan bentuk geometri',
    themeBg: 'from-sky-100 via-blue-50 to-indigo-100',
    cardBorder: 'border-sky-400',
    badgeColor: 'bg-sky-500',
    badgeName: 'Sahabat Angka Ceria',
    icon: '🏘️',
    missions: [
      { id: '2-1', worldId: 2, num: 1, title: 'Pesanan Buah', indicator: 'NUMERASI', type: 'COUNT_ORDER', story: 'Toko buah Bimo ramai pembeli! Ayo masukkan jumlah buah yang pas ke keranjang pesanan.' },
      { id: '2-2', worldId: 2, num: 2, title: 'Rumah Angka', indicator: 'NUMERASI', type: 'MATCH_NUMBER', story: 'Setiap rumah di Kota Angka punya nomor. Cocokkan angka dengan jumlah jendela yang menyala!' },
      { id: '2-3', worldId: 2, num: 3, title: 'Siapa Lebih Banyak?', indicator: 'NUMERASI', type: 'COMPARE_MORE', story: 'Bandingkan dua keranjang camilan di meja. Keranjang mana yang isinya lebih banyak?' },
      { id: '2-4', worldId: 2, num: 4, title: 'Bentuk untuk Rumah', indicator: 'NUMERASI', type: 'SHAPE_HOUSE', story: 'Ayo pasang bagian atap segitiga, dinding persegi, dan jendela lingkaran pada rumah kayu!' },
      { id: '2-5', worldId: 2, num: 5, title: 'Antarkan Pesanan', indicator: 'NUMERASI', type: 'MULTI_ORDER', story: 'Pesanan spesial datang! Ambil dua jenis buah dengan jumlah yang diminta ke dalam kotak.' }
    ]
  },
  {
    id: 3,
    title: 'Pulau Kata dan Cerita',
    subtitle: 'Kenali benda, bunyi huruf, dan susun cerita',
    themeBg: 'from-amber-100 via-orange-50 to-yellow-100',
    cardBorder: 'border-amber-400',
    badgeColor: 'bg-amber-500',
    badgeName: 'Pendongeng Pulau Kata',
    icon: '🏝️',
    missions: [
      { id: '3-1', worldId: 3, num: 1, title: 'Cari Benda Ajaib', indicator: 'LITERASI', type: 'OBJECT_FUNC', story: 'Lala Rubah mencari benda di tas petualang. Dengarkan kegunaannya dan pilih benda yang tepat!' },
      { id: '3-2', worldId: 3, num: 2, title: 'Bunyi Pembuka', indicator: 'LITERASI', type: 'INITIAL_SOUND', story: 'Setiap kata punya bunyi awal. Ayo dengarkan bunyi hurufnya dan pilih gambar yang cocok!' },
      { id: '3-3', worldId: 3, num: 3, title: 'Kenali Huruf', indicator: 'LITERASI', type: 'FIND_LETTER', story: 'Pulau Kata penuh balon huruf! Ayo sentuh balon dengan huruf yang diminta.' },
      { id: '3-4', worldId: 3, num: 4, title: 'Susun Ceritaku', indicator: 'LITERASI', type: 'STORY_ORDER', story: 'Gambar cerita Lala teracak! Ayo susun dari awal sampai akhir menjadi cerita yang runtut.' },
      { id: '3-5', worldId: 3, num: 5, title: 'Dengarkan Cerita', indicator: 'LITERASI', type: 'STORY_COMP', story: 'Dengarkan cerita singkat tentang petualangan di pantai, lalu jawab pertanyaan serunya!' }
    ]
  },
  {
    id: 4,
    title: 'Desa Perasaan',
    subtitle: 'Kenali emosi, berbagi, dan mandiri',
    themeBg: 'from-rose-100 via-pink-50 to-purple-100',
    cardBorder: 'border-rose-400',
    badgeColor: 'bg-rose-500',
    badgeName: 'Teman Baik Hati',
    icon: '🏡',
    missions: [
      { id: '4-1', worldId: 4, num: 1, title: 'Wajah dan Perasaan', indicator: 'SOSEM', type: 'EMOTION_FACE', story: 'Teman-teman di desa merasakan berbagai hal hari ini. Wajah mana yang menunjukkan perasaan mereka?' },
      { id: '4-2', worldId: 4, num: 2, title: 'Saat Kecewa', indicator: 'SOSEM', type: 'CALM_DOWN', story: 'Menara balok Tiko jatuh dan ia merasa kecewa. Apa cara baik agar hati kembali tenang?' },
      { id: '4-3', worldId: 4, num: 3, title: 'Main Bergiliran', indicator: 'SOSEM', type: 'TAKE_TURNS', story: 'Kiki dan Bimo sama-sama ingin naik ayunan. Ayo atur giliran bermain agar semua senang!' },
      { id: '4-4', worldId: 4, num: 4, title: 'Dua Teman, Satu Mainan', indicator: 'SOSEM', type: 'SHARE_TOY', story: 'Hanya ada satu set balok di taman bermain. Bagaimana cara terbaik agar Lala dan Tiko bisa bermain?' },
      { id: '4-5', worldId: 4, num: 5, title: 'Aku Bisa Mandiri', indicator: 'SOSEM', type: 'DAILY_ROUTINE', story: 'Sebelum makan siang, tangan harus bersih! Ayo urutkan langkah mencuci tangan dengan benar.' }
    ]
  },
  {
    id: 5,
    title: 'Laboratorium Penemu',
    subtitle: 'Eksperimen sains dan ciptakan karya',
    themeBg: 'from-teal-100 via-cyan-50 to-emerald-100',
    cardBorder: 'border-teal-400',
    badgeColor: 'bg-teal-500',
    badgeName: 'Penemu Cilik Hebat',
    icon: '🔬',
    missions: [
      { id: '5-1', worldId: 5, num: 1, title: 'Tenggelam atau Mengapung?', indicator: 'SAINS', type: 'SINK_FLOAT', story: 'Tiko punya bak air di laboratorium. Menurutmu, benda ini akan mengapung di atas atau tenggelam ke bawah?' },
      { id: '5-2', worldId: 5, num: 2, title: 'Pilih Alat yang Tepat', indicator: 'SAINS', type: 'RIGHT_TOOL', story: 'Ada beberapa benda yang perlu diperbaiki atau dibersihkan. Alat mana yang paling pas digunakan?' },
      { id: '5-3', worldId: 5, num: 3, title: 'Bangun Jembatan', indicator: 'SAINS', type: 'BUILD_BRIDGE', story: 'Bantu Bimo menyeberangi sungai kecil dengan memilih balok jembatan yang ukurannya paling pas!' },
      { id: '5-4', worldId: 5, num: 4, title: 'Kebun yang Haus', indicator: 'SAINS', type: 'PLANT_CARE', story: 'Bunga matahari di kebun tampak layu. Berikan apa yang dibutuhkan tanaman agar tumbuh segar!' },
      { id: '5-5', worldId: 5, num: 5, title: 'Proyek Penemu Kecil', indicator: 'SAINS', type: 'INVENTOR_ROCKET', story: 'Saatnya merakit kendaraan roket impianmu! Pilih badan roket, sayap, dan jumlah roda sesuai rencana.' }
    ]
  }
];

// ============================================================================
// 3. SISTEM AUDIO (WEB SPEECH API RAMAH ANAK + EFEK SUARA LEMBUT)
// ============================================================================

const useAudioSystem = (muted) => {
  const synthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null);

  const speak = (text) => {
    if (muted || !synthRef.current || !text) return;
    try {
      synthRef.current.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.92; // Sedikit lebih lambat & jelas untuk anak 4-5 tahun
      utterance.pitch = 1.15; // Nada ramah & hangat
      const voices = synthRef.current.getVoices();
      const idVoice = voices.find((v) => v.lang.includes('id'));
      if (idVoice) utterance.voice = idVoice;
      synthRef.current.speak(utterance);
    } catch (e) {
      // Fallback aman jika browser memblokir TTS
    }
  };

  const playTone = (type = 'success') => {
    if (muted) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.12); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.24); // G5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else if (type === 'tap') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      } else if (type === 'gentle') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(349.23, ctx.currentTime); // F4 lembut
        osc.frequency.setValueAtTime(329.63, ctx.currentTime + 0.15); // E4 lembut
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      }
    } catch (e) {
      // Abaikan jika audio context belum diizinkan
    }
  };

  return { speak, playTone };
};

// ============================================================================
// 4. ILUSTRASI KARAKTER HEWAN SVG RAMAH ANAK
// ============================================================================

const AnimalAvatarSVG = ({ avatarId, size = 96, className = '' }) => {
  switch (avatarId) {
    case 'kiki':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          {/* Telinga Kelinci */}
          <ellipse cx="42" cy="30" rx="11" ry="26" fill="#fbcfe8" stroke="#ec4899" strokeWidth="3" />
          <ellipse cx="42" cy="30" rx="5" ry="18" fill="#f472b6" />
          <ellipse cx="78" cy="30" rx="11" ry="26" fill="#fbcfe8" stroke="#ec4899" strokeWidth="3" />
          <ellipse cx="78" cy="30" rx="5" ry="18" fill="#f472b6" />
          {/* Kepala */}
          <circle cx="60" cy="72" r="34" fill="#fdf2f8" stroke="#ec4899" strokeWidth="3" />
          {/* Mata & Pipi */}
          <circle cx="48" cy="68" r="4.5" fill="#1e293b" />
          <circle cx="72" cy="68" r="4.5" fill="#1e293b" />
          <circle cx="49.5" cy="66.5" r="1.5" fill="#ffffff" />
          <circle cx="73.5" cy="66.5" r="1.5" fill="#ffffff" />
          <ellipse cx="39" cy="77" rx="6" ry="3.5" fill="#f9a8d4" />
          <ellipse cx="81" cy="77" rx="6" ry="3.5" fill="#f9a8d4" />
          {/* Hidung & Senyum */}
          <polygon points="56,76 64,76 60,81" fill="#ec4899" />
          <path d="M52 85 Q60 92 68 85" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'bimo':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          {/* Telinga Beruang */}
          <circle cx="32" cy="42" r="14" fill="#d97706" stroke="#92400e" strokeWidth="3" />
          <circle cx="32" cy="42" r="7" fill="#fde68a" />
          <circle cx="88" cy="42" r="14" fill="#d97706" stroke="#92400e" strokeWidth="3" />
          <circle cx="88" cy="42" r="7" fill="#fde68a" />
          {/* Kepala */}
          <circle cx="60" cy="68" r="36" fill="#f59e0b" stroke="#92400e" strokeWidth="3" />
          <ellipse cx="60" cy="77" rx="16" ry="13" fill="#fef3c7" />
          {/* Mata & Senyum */}
          <circle cx="46" cy="62" r="4.5" fill="#1e293b" />
          <circle cx="74" cy="62" r="4.5" fill="#1e293b" />
          <ellipse cx="60" cy="73" rx="6" ry="4" fill="#451a03" />
          <path d="M53 81 Q60 88 67 81" stroke="#451a03" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'lala':
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          {/* Telinga Rubah */}
          <polygon points="26,56 36,20 54,46" fill="#f97316" stroke="#c2410c" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="94,56 84,20 66,46" fill="#f97316" stroke="#c2410c" strokeWidth="3" strokeLinejoin="round" />
          {/* Kepala */}
          <path d="M26 62 Q60 32 94 62 Q90 96 60 102 Q30 96 26 62 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="3" />
          <path d="M28 68 Q45 72 60 100 Q35 95 28 68 Z" fill="#fff7ed" />
          <path d="M92 68 Q75 72 60 100 Q85 95 92 68 Z" fill="#fff7ed" />
          {/* Mata & Hidung */}
          <circle cx="46" cy="66" r="4.5" fill="#1e293b" />
          <circle cx="74" cy="66" r="4.5" fill="#1e293b" />
          <circle cx="60" cy="84" r="5" fill="#1e293b" />
          <path d="M54 90 Q60 95 66 90" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    default: // tiko
      return (
        <svg width={size} height={size} viewBox="0 0 120 120" className={className}>
          {/* Telinga Tupai */}
          <ellipse cx="36" cy="40" rx="10" ry="15" fill="#10b981" stroke="#065f46" strokeWidth="3" />
          <ellipse cx="84" cy="40" rx="10" ry="15" fill="#10b981" stroke="#065f46" strokeWidth="3" />
          {/* Kepala */}
          <circle cx="60" cy="68" r="35" fill="#34d399" stroke="#065f46" strokeWidth="3" />
          <ellipse cx="60" cy="76" rx="22" ry="15" fill="#ecfdf5" />
          {/* Mata & Gigi Lucu */}
          <circle cx="47" cy="62" r="4.5" fill="#1e293b" />
          <circle cx="73" cy="62" r="4.5" fill="#1e293b" />
          <ellipse cx="60" cy="72" rx="5" ry="3.5" fill="#065f46" />
          <rect x="56" y="79" width="8" height="6" rx="1.5" fill="#ffffff" stroke="#065f46" strokeWidth="1.5" />
        </svg>
      );
  }
};

// ============================================================================
// 5. GENERATOR KONTEN MISI DINAMIS BERDASARKAN LEVEL ADAPTIF (A / B / C)
// ============================================================================

const buildMissionChallenge = (mission, level = 'A') => {
  switch (mission.type) {
    // --- DUNIA 1: HUTAN POLA & LOGIKA ---
    case 'SORT_BASKET': {
      const itemsPool = [
        { id: 'ap1', emoji: '🍎', name: 'Apel Merah', group: 'merah' },
        { id: 'st1', emoji: '🍓', name: 'Stroberi Merah', group: 'merah' },
        { id: 'ch1', emoji: '🍒', name: 'Ceri Merah', group: 'merah' },
        { id: 'wa1', emoji: '🍉', name: 'Semangka Merah', group: 'merah' },
        { id: 'pi1', emoji: '🍌', name: 'Pisang Kuning', group: 'kuning' },
        { id: 'le1', emoji: '🍋', name: 'Lemon Kuning', group: 'kuning' },
        { id: 'ja1', emoji: '🌽', name: 'Jagung Kuning', group: 'kuning' },
        { id: 'pe1', emoji: '🍍', name: 'Nanas Kuning', group: 'kuning' },
        { id: 'bl1', emoji: '🫐', name: 'Bluberi Biru', group: 'biru' },
        { id: 'gr1', emoji: '🪻', name: 'Bunga Biru', group: 'biru' },
        { id: 'bu1', emoji: '🫑', name: 'Paprika Hijau', group: 'hijau' },
        { id: 'ki1', emoji: '🥝', name: 'Kiwi Hijau', group: 'hijau' }
      ];
      const baskets = level === 'C'
        ? [
            { id: 'merah', label: 'Keranjang Merah', color: 'bg-rose-100 border-rose-400 text-rose-800' },
            { id: 'kuning', label: 'Keranjang Kuning', color: 'bg-amber-100 border-amber-400 text-amber-800' },
            { id: 'biru', label: 'Keranjang Biru', color: 'bg-sky-100 border-sky-400 text-sky-800' },
            { id: 'hijau', label: 'Keranjang Hijau', color: 'bg-emerald-100 border-emerald-400 text-emerald-800' }
          ]
        : [
            { id: 'merah', label: 'Keranjang Merah', color: 'bg-rose-100 border-rose-400 text-rose-800' },
            { id: 'kuning', label: 'Keranjang Kuning', color: 'bg-amber-100 border-amber-400 text-amber-800' }
          ];
      const perBasket = level === 'A' ? 2 : level === 'B' ? 3 : 3;
      const selectedItems = baskets.flatMap((basket) =>
        itemsPool.filter((it) => it.group === basket.id).slice(0, perBasket)
      ).sort(() => Math.random() - 0.5);
      return {
        prompt: 'Masukkan setiap buah ke keranjang warna yang sesuai!',
        hint1: 'Coba perhatikan warna buah dan warna keranjangnya.',
        hint2: 'Sentuh buah, lalu sentuh keranjang dengan warna yang sama.',
        baskets,
        items: selectedItems
      };
    }

    case 'PATTERN_PATH': {
      if (level === 'A') {
        return {
          prompt: 'Lanjutkan pola batu: Apel, Pisang, Apel, Pisang, ... apa berikutnya?',
          hint1: 'Lihat polanya bergantian: Apel, lalu Pisang.',
          sequence: ['🍎', '🍌', '🍎', '🍌'],
          answer: '🍎',
          options: [
            { id: '🍎', label: 'Apel' },
            { id: '🍇', label: 'Anggur' },
            { id: '🍉', label: 'Semangka' }
          ]
        };
      } else if (level === 'B') {
        return {
          prompt: 'Lanjutkan pola A-A-B: Bintang, Bintang, Bulan, Bintang, Bintang, ...?',
          hint1: 'Setiap dua Bintang diikuti oleh satu Bulan.',
          sequence: ['⭐', '⭐', '🌙', '⭐', '⭐'],
          answer: '🌙',
          options: [
            { id: '⭐', label: 'Bintang' },
            { id: '🌙', label: 'Bulan' },
            { id: '☀️', label: 'Matahari' }
          ]
        };
      } else {
        return {
          prompt: 'Lanjutkan pola A-B-C: Bunga, Daun, Jamur, Bunga, Daun, ...?',
          hint1: 'Urutan tiga benda berulang: Bunga, Daun, lalu Jamur.',
          sequence: ['🌸', '🍃', '🍄', '🌸', '🍃'],
          answer: '🍄',
          options: [
            { id: '🌸', label: 'Bunga' },
            { id: '🍃', label: 'Daun' },
            { id: '🍄', label: 'Jamur' }
          ]
        };
      }
    }

    case 'ODD_ONE_OUT': {
      if (level === 'A') {
        return {
          prompt: 'Manakah yang BUKAN buah-buahan?',
          hint1: 'Tiga gambar bisa dimakan sebagai buah, satu adalah kendaraan.',
          answer: '🚗',
          options: [
            { id: '🍎', label: 'Apel' },
            { id: '🍌', label: 'Pisang' },
            { id: '🚗', label: 'Mobil' },
            { id: '🍊', label: 'Jeruk' }
          ]
        };
      } else if (level === 'B') {
        return {
          prompt: 'Manakah hewan yang TIDAK hidup di air?',
          hint1: 'Coba lihat mana yang berjalan di darat.',
          answer: '🐕',
          options: [
            { id: '🐟', label: 'Ikan' },
            { id: '🐙', label: 'Gurita' },
            { id: '🐕', label: 'Anjing' },
            { id: '🦀', label: 'Kepiting' }
          ]
        };
      } else {
        return {
          prompt: 'Empat benda memiliki bentuk yang hampir bulat. Benda mana yang memiliki sudut dan sisi datar?',
          hint1: 'Bayangkan benda yang bisa menggelinding dan benda yang punya pojok.',
          answer: '📘',
          options: [
            { id: '⚽', label: 'Bola' },
            { id: '🍩', label: 'Donat' },
            { id: '🪙', label: 'Koin' },
            { id: '📘', label: 'Buku' },
            { id: '🫧', label: 'Gelembung' },
            { id: '🍊', label: 'Jeruk' }
          ]
        };
      }
    }

    case 'MEMORY_SEQ': {
      const seq = level === 'A' ? ['🦋', '🐞', '🐝'] : level === 'B' ? ['🦋', '🐞', '🐝', '🐢'] : ['🦋', '🐞', '🐝', '🐢', '🐌'];
      return {
        prompt: 'Ingat urutan teman kecil yang muncul, lalu susun kembali urutannya!',
        hint1: 'Perhatikan siapa yang muncul pertama kali tadi.',
        targetSeq: seq,
        choices: ['🦋', '🐞', '🐝', '🐢', '🐌'].slice(0, seq.length + 1)
      };
    }

    case 'RULE_SHIFT': {
      return {
        prompt: level === 'A'
          ? 'Aturan baru! Pilih semua benda yang berbentuk LINGKARAN (abaikan warnanya).'
          : 'Aturan berubah! Kelompokkan semua benda yang berukuran BESAR ke kotak kanan.',
        hint1: 'Jangan terkecoh warnanya ya, perhatikan bentuk atau ukurannya.',
        mode: level === 'A' ? 'SHAPE_CIRCLE' : 'SIZE_BIG',
        items: [
          { id: 'c1', emoji: '⚽', label: 'Bola', isTarget: true, big: true },
          { id: 's1', emoji: '📕', label: 'Buku', isTarget: false, big: true },
          { id: 'c2', emoji: '🍪', label: 'Biskuit', isTarget: true, big: false },
          { id: 's2', emoji: '🧃', label: 'Kotak Susu', isTarget: false, big: false }
        ]
      };
    }

    // --- DUNIA 2: KOTA ANGKA ---
    case 'COUNT_ORDER': {
      const targetCount = level === 'A' ? 4 : level === 'B' ? 7 : 10;
      return {
        prompt: `Masukkan tepat ${targetCount} buah jeruk ke dalam keranjang!`,
        hint1: `Hitung pelan-pelan satu per satu sampai ${targetCount}.`,
        emoji: '🍊',
        itemName: 'Jeruk',
        targetCount
      };
    }

    case 'MATCH_NUMBER': {
      const targetNum = level === 'A' ? 4 : level === 'B' ? 7 : 9;
      const nums = level === 'A' ? [3, 4, 5, 6] : level === 'B' ? [5, 6, 7, 8, 9] : [7, 8, 9, 10, 11, 12];
      return {
        prompt: `Hitung ada berapa jendela bintang di rumah ini, lalu pilih angkanya!`,
        hint1: 'Tunjuk setiap bintang dari kiri ke kanan sambil berhitung.',
        targetNum,
        options: nums
      };
    }

    case 'COMPARE_MORE': {
      const leftCount = level === 'A' ? 4 : level === 'B' ? 7 : 8;
      const rightCount = level === 'A' ? 5 : level === 'B' ? 8 : 9;
      const answer = leftCount > rightCount ? 'left' : 'right';
      return {
        prompt: 'Keranjang mana yang berisi kue LEBIH BANYAK?',
        hint1: 'Lihat tumpukan kue yang terlihat lebih penuh dan banyak.',
        left: { count: leftCount, emoji: '🧁' },
        right: { count: rightCount, emoji: '🧁' },
        answer
      };
    }

    case 'SHAPE_HOUSE': {
      return {
        prompt: 'Susun rumah! Pilih bentuk SEGITIGA untuk atap, PERSEGI untuk dinding, dan LINGKARAN untuk jendela.',
        hint1: 'Atap rumah lancip seperti segitiga.',
        parts: [
          { slot: 'roof', label: 'Atap Rumah', expected: 'triangle' },
          { slot: 'wall', label: 'Dinding Rumah', expected: 'square' },
          { slot: 'window', label: 'Jendela Bulat', expected: 'circle' }
        ],
        shapes: [
          { id: 'triangle', name: 'Segitiga', color: 'text-rose-500' },
          { id: 'square', name: 'Persegi', color: 'text-sky-500' },
          { id: 'circle', name: 'Lingkaran', color: 'text-amber-500' }
        ]
      };
    }

    case 'MULTI_ORDER': {
      const reqA = level === 'A' ? 1 : 2;
      const reqB = level === 'A' ? 2 : level === 'B' ? 2 : 3;
      return {
        prompt: `Siapkan kotak bekal berisi ${reqA} Apel dan ${reqB} Pisang!`,
        hint1: `Periksa angka di bawah gambar apel (${reqA}) dan pisang (${reqB}).`,
        reqA,
        reqB
      };
    }

    // --- DUNIA 3: PULAU KATA DAN CERITA ---
    case 'OBJECT_FUNC': {
      const scenarios = {
        A: {
          prompt: 'Benda manakah yang kita pakai agar tidak kehujanan?',
          hint1: 'Benda ini dibuka di atas kepala saat turun hujan.',
          answer: '☂️',
          options: [
            { id: '☂️', label: 'Payung' },
            { id: '🥄', label: 'Sendok' },
            { id: '👟', label: 'Sepatu' }
          ]
        },
        B: {
          prompt: 'Benda manakah yang digunakan untuk menyikat gigi agar bersih?',
          hint1: 'Kita memakainya bersama pasta gigi di kamar mandi.',
          answer: '🪥',
          options: [
            { id: '🪥', label: 'Sikat Gigi' },
            { id: '🖍️', label: 'Krayon' },
            { id: '🔑', label: 'Kunci' },
            { id: '🧢', label: 'Topi' }
          ]
        },
        C: {
          prompt: 'Benda manakah yang membantu kita melihat benda kecil menjadi tampak besar?',
          hint1: 'Para penemu memakainya untuk mengamati semut atau daun.',
          answer: '🔍',
          options: [
            { id: '🔍', label: 'Kaca Pembesar' },
            { id: '✂️', label: 'Gunting' },
            { id: '🪣', label: 'Ember' },
            { id: '🧸', label: 'Boneka' }
          ]
        }
      };
      return scenarios[level];
    }

    case 'INITIAL_SOUND': {
      const sets = {
        A: {
          prompt: 'Pilih gambar yang berawalan bunyi huruf "B" (Beh)!',
          hint1: 'Ucapkan pelan-pelan: B-B-Bola.',
          letter: 'B',
          answer: '⚽',
          options: [
            { id: '⚽', label: 'Bola' },
            { id: '🍎', label: 'Apel' },
            { id: '🐟', label: 'Ikan' }
          ]
        },
        B: {
          prompt: 'Pilih gambar yang berawalan bunyi huruf "K" (Kah)!',
          hint1: 'Hewan lucu yang mengeong: K-K-Kucing.',
          letter: 'K',
          answer: '🐱',
          options: [
            { id: '🐱', label: 'Kucing' },
            { id: '🦆', label: 'Bebek' },
            { id: '🍌', label: 'Pisang' },
            { id: '🌻', label: 'Bunga' }
          ]
        },
        C: {
          prompt: 'Pilih gambar yang berawalan bunyi huruf "M" (Em)!',
          hint1: 'Bersinar terang di siang hari: M-M-Matahari.',
          letter: 'M',
          answer: '☀️',
          options: [
            { id: '☀️', label: 'Matahari' },
            { id: '🐢', label: 'Kura-kura' },
            { id: '🚲', label: 'Sepeda' },
            { id: '🍉', label: 'Semangka' }
          ]
        }
      };
      return sets[level];
    }

    case 'FIND_LETTER': {
      const target = level === 'A' ? 'A' : level === 'B' ? 'S' : 'M';
      const pool = level === 'A' ? ['A', 'O', 'I'] : level === 'B' ? ['S', 'C', 'B', 'P'] : ['M', 'N', 'W', 'H', 'K'];
      return {
        prompt: `Sentuh balon yang bertuliskan huruf "${target}"!`,
        hint1: `Perhatikan bentuk huruf "${target}" dengan teliti.`,
        target,
        options: pool
      };
    }

    case 'STORY_ORDER': {
      const steps = level === 'A'
        ? [
            { step: 1, emoji: '🌱', text: 'Menanam biji' },
            { step: 2, emoji: '🚿', text: 'Menyiram air' },
            { step: 3, emoji: '🌻', text: 'Bunga mekar' }
          ]
        : [
            { step: 1, emoji: '🥚', text: 'Telur di sarang' },
            { step: 2, emoji: '🐣', text: 'Telur menetas' },
            { step: 3, emoji: '🐥', text: 'Anak ayam makan' },
            { step: 4, emoji: '🐓', text: 'Ayam tumbuh besar' }
          ];
      return {
        prompt: 'Susun urutan cerita dari awal sampai akhir dengan menyentuh kartu secara berurutan!',
        hint1: 'Pikirkan apa yang terjadi paling pertama sebelum semuanya tumbuh.',
        steps
      };
    }

    case 'STORY_COMP': {
      return {
        prompt: 'Cerita: "Hari ini Kiki pergi ke taman membawa bola merah. Di taman, Kiki bermain bersama Bimo dengan gembira." Apa warna bola yang dibawa Kiki?',
        hint1: 'Dengarkan lagi ceritanya: Kiki membawa bola berwarna...',
        answer: 'merah',
        options: [
          { id: 'merah', emoji: '🔴', label: 'Bola Merah' },
          { id: 'biru', emoji: '🔵', label: 'Bola Biru' },
          { id: 'hijau', emoji: '🟢', label: 'Bola Hijau' }
        ]
      };
    }

    // --- DUNIA 4: DESA PERASAAN ---
    case 'EMOTION_FACE': {
      const scenarios = {
        A: {
          prompt: 'Lala mendapat hadiah kue ulang tahun dari teman-temannya. Bagaimana perasaan Lala?',
          hint1: 'Saat mendapat kejutan yang menyenangkan, kita tersenyum.',
          answer: 'senang',
          options: [
            { id: 'senang', emoji: '😄', label: 'Senang' },
            { id: 'sedih', emoji: '😢', label: 'Sedih' },
            { id: 'marah', emoji: '😠', label: 'Marah' }
          ]
        },
        B: {
          prompt: 'Balon milik Bimo terbang terbawa angin ke langit. Bagaimana perasaan Bimo?',
          hint1: 'Ketika kehilangan mainan kesayangan, hati terasa sedih.',
          answer: 'sedih',
          options: [
            { id: 'senang', emoji: '😄', label: 'Senang' },
            { id: 'sedih', emoji: '😢', label: 'Sedih' },
            { id: 'kaget', emoji: '😲', label: 'Terkejut' }
          ]
        },
        C: {
          prompt: 'Tiba-tiba terdengar suara petir yang keras di luar jendela. Bagaimana perasaan Tiko?',
          hint1: 'Suara keras yang mengejutkan membuat kita merasa takut atau kaget.',
          answer: 'takut',
          options: [
            { id: 'senang', emoji: '😄', label: 'Senang' },
            { id: 'takut', emoji: '😨', label: 'Takut' },
            { id: 'ngantuk', emoji: '😴', label: 'Mengantuk' }
          ]
        }
      };
      return scenarios[level];
    }

    case 'CALM_DOWN': {
      return {
        prompt: 'Menara balok Tiko roboh dan ia merasa kesal. Apa pilihan yang baik untuk menenangkan diri?',
        hint1: 'Menarik napas dalam dan meminta bantuan teman membuat hati lebih tenang.',
        answer: 'breath',
        options: [
          { id: 'breath', emoji: '🌬️', label: 'Tarik napas pelan & coba bangun lagi' },
          { id: 'throw', emoji: '💥', label: 'Melempar balok ke lantai' },
          { id: 'yell', emoji: '📢', label: 'Berteriak keras pada teman' }
        ]
      };
    }

    case 'TAKE_TURNS': {
      return {
        prompt: 'Kiki baru saja selesai naik ayunan. Sekarang giliran siapa yang naik ayunan?',
        hint1: 'Bermain bergiliran berarti bergantian secara adil.',
        answer: 'bimo',
        options: [
          { id: 'bimo', emoji: '🐻', label: 'Giliran Bimo naik ayunan' },
          { id: 'kiki_again', emoji: '🐰', label: 'Kiki terus tanpa bergantian' }
        ]
      };
    }

    case 'SHARE_TOY': {
      return {
        prompt: 'Lala dan Tiko sama-sama ingin bermain kereta kayu, tetapi hanya ada satu kereta. Apa solusinya?',
        hint1: 'Bermain bersama membuat kedua teman merasa senang.',
        answer: 'together',
        options: [
          { id: 'together', emoji: '🤝', label: 'Bermain kereta kayu bersama-sama' },
          { id: 'grab', emoji: '🙅', label: 'Merebut kereta dan menyembunyikannya' }
        ]
      };
    }

    case 'DAILY_ROUTINE': {
      return {
        prompt: 'Susun urutan mencuci tangan yang bersih dari langkah 1 sampai 3!',
        hint1: 'Pertama basahi tangan dengan air dan sabun, lalu bilas, lalu keringkan.',
        steps: [
          { step: 1, emoji: '🧼', text: 'Gosok tangan pakai sabun' },
          { step: 2, emoji: '🚿', text: 'Bilas dengan air bersih' },
          { step: 3, emoji: '🧻', text: 'Keringkan pakai handuk' }
        ]
      };
    }

    // --- DUNIA 5: LABORATORIUM PENEMU ---
    case 'SINK_FLOAT': {
      const obj = level === 'A'
        ? { emoji: '🦆', name: 'Bebek Karet Ringan', expected: 'float' }
        : level === 'B'
        ? { emoji: '🪨', name: 'Batu Kali Berat', expected: 'sink' }
        : { emoji: '🍃', name: 'Daun Kering Tipis', expected: 'float' };
      return {
        prompt: `Menurutmu, jika ${obj.name} dimasukkan ke air, apakah akan MENGAPUNG di atas atau TENGGELAM ke bawah?`,
        hint1: 'Benda yang sangat ringan biasanya mengapung di permukaan air.',
        obj
      };
    }

    case 'RIGHT_TOOL': {
      const task = level === 'A'
        ? {
            prompt: 'Bunga di pot kering dan kehausan. Alat mana yang harus kita pilih?',
            hint1: 'Kita membutuhkan alat untuk menyiram air.',
            answer: 'watering',
            options: [
              { id: 'watering', emoji: '🚿', label: 'Gembor Air' },
              { id: 'hammer', emoji: '🔨', label: 'Palu' },
              { id: 'brush', emoji: '🖌️', label: 'Kuas Lukis' }
            ]
          }
        : {
            prompt: 'Kertas gambar sobek menjadi dua bagian. Alat mana yang bisa menyatukannya kembali?',
            hint1: 'Pilih benda yang bisa merekatkan kertas.',
            answer: 'glue',
            options: [
              { id: 'glue', emoji: '🧴', label: 'Lem Kertas' },
              { id: 'spoon', emoji: '🥄', label: 'Sendok' },
              { id: 'ball', emoji: '⚽', label: 'Bola' }
            ]
          };
      return task;
    }

    case 'BUILD_BRIDGE': {
      const targetLen = level === 'A' ? 2 : level === 'B' ? 4 : 5;
      return {
        prompt: `Sungai ini lebarnya ${targetLen} kotak. Pilih balok kayu dengan panjang ${targetLen} kotak agar Bimo bisa menyeberang!`,
        hint1: `Hitung kotak pada balok kayu yang jumlahnya ${targetLen}.`,
        targetLen,
        options: [2, 3, 4, 5, 6]
      };
    }

    case 'PLANT_CARE': {
      return {
        prompt: 'Bantu bibit bunga tumbuh mekar! Berikan Air, Sinar Matahari, dan Pupuk secara bergantian.',
        hint1: 'Sentuh ketiga tombol kebutuhan tanaman di bawah ini.',
        needs: [
          { id: 'water', emoji: '💧', label: 'Siram Air' },
          { id: 'sun', emoji: '☀️', label: 'Sinar Matahari' },
          { id: 'soil', emoji: '🌱', label: 'Pupuk Subur' }
        ]
      };
    }

    case 'INVENTOR_ROCKET':
    default: {
      return {
        prompt: 'Rakit Roket Penemu! Pilih warna badan roket, bentuk jendela, dan pasang 2 sayap pendorong.',
        hint1: 'Lengkapi semua bagian roket pada panel di bawah hingga siap meluncur!',
        colors: [
          { id: 'red', label: 'Merah Ceria', hex: '#f43f5e' },
          { id: 'blue', label: 'Biru Langit', hex: '#0ea5e9' },
          { id: 'amber', label: 'Kuning Emas', hex: '#f59e0b' }
        ],
        windows: [
          { id: 'circle', label: 'Jendela Bulat' },
          { id: 'star', label: 'Jendela Bintang' }
        ]
      };
    }
  }
};

// Pengacak Fisher–Yates: hasil acak merata dan tidak mengubah isi data.
const shuffleArray = (items = []) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

// Bank soal tambahan. Setiap percobaan memilih skenario baru sesuai tingkat kesulitan.
const pickRandom = (items) => items[Math.floor(Math.random() * items.length)];
const varyChallenge = (mission, level, base) => {
  const c = { ...base };
  if (mission.type === 'PATTERN_PATH') {
    const bank = {
      A: [
        {prompt:'Lanjutkan pola: Apel, Pisang, Apel, Pisang, ...?',sequence:['🍎','🍌','🍎','🍌'],answer:'🍎',options:[{id:'🍎',label:'Apel'},{id:'🍌',label:'Pisang'},{id:'🍇',label:'Anggur'}],hint1:'Dua gambar muncul bergantian.'},
        {prompt:'Lanjutkan pola: Mobil, Bus, Mobil, Bus, ...?',sequence:['🚗','🚌','🚗','🚌'],answer:'🚗',options:[{id:'🚗',label:'Mobil'},{id:'🚌',label:'Bus'},{id:'🚲',label:'Sepeda'}],hint1:'Perhatikan kendaraan yang bergantian.'},
        {prompt:'Lanjutkan pola: Kucing, Ikan, Kucing, Ikan, ...?',sequence:['🐱','🐟','🐱','🐟'],answer:'🐱',options:[{id:'🐱',label:'Kucing'},{id:'🐟',label:'Ikan'},{id:'🐶',label:'Anjing'}],hint1:'Dua gambar ini muncul secara bergantian.'}
      ],
      B: [
        {prompt:'Lanjutkan pola: Bintang, Bintang, Bulan, Bintang, Bintang, ...?',sequence:['⭐','⭐','🌙','⭐','⭐'],answer:'🌙',options:[{id:'⭐',label:'Bintang'},{id:'🌙',label:'Bulan'},{id:'☀️',label:'Matahari'}],hint1:'Dua bintang diikuti satu bulan.'},
        {prompt:'Lanjutkan pola: Merah, Merah, Biru, Merah, Merah, ...?',sequence:['🔴','🔴','🔵','🔴','🔴'],answer:'🔵',options:[{id:'🔴',label:'Merah'},{id:'🔵',label:'Biru'},{id:'🟡',label:'Kuning'}],hint1:'Dua merah diikuti satu biru.'},
        {prompt:'Lanjutkan pola: Daun, Daun, Bunga, Daun, Daun, ...?',sequence:['🍃','🍃','🌸','🍃','🍃'],answer:'🌸',options:[{id:'🍃',label:'Daun'},{id:'🌸',label:'Bunga'},{id:'🍄',label:'Jamur'}],hint1:'Cari gambar setelah dua daun.'}
      ],
      C: [
        {prompt:'Lanjutkan pola: Bunga, Daun, Jamur, Bunga, Daun, ...?',sequence:['🌸','🍃','🍄','🌸','🍃'],answer:'🍄',options:[{id:'🌸',label:'Bunga'},{id:'🍃',label:'Daun'},{id:'🍄',label:'Jamur'}],hint1:'Urutan tiga benda berulang.'},
        {prompt:'Lanjutkan pola: Lingkaran, Segitiga, Persegi, Lingkaran, Segitiga, ...?',sequence:['🔵','🔺','🟩','🔵','🔺'],answer:'🟩',options:[{id:'🔵',label:'Lingkaran'},{id:'🔺',label:'Segitiga'},{id:'🟩',label:'Persegi'}],hint1:'Ingat urutan tiga bentuk.'},
        {prompt:'Lanjutkan pola: Apel, Pisang, Anggur, Apel, Pisang, ...?',sequence:['🍎','🍌','🍇','🍎','🍌'],answer:'🍇',options:[{id:'🍎',label:'Apel'},{id:'🍌',label:'Pisang'},{id:'🍇',label:'Anggur'}],hint1:'Buah ketiga akan muncul lagi.'}
      ]
    };
    Object.assign(c, pickRandom(bank[level]));
  }
  if (mission.type === 'COUNT_ORDER') {
    const range = level === 'A' ? [2,5] : level === 'B' ? [5,9] : [8,12];
    const targetCount = range[0] + Math.floor(Math.random() * (range[1]-range[0]+1));
    const fruit = pickRandom([{emoji:'🍊',name:'jeruk'},{emoji:'🍎',name:'apel'},{emoji:'🍐',name:'pir'},{emoji:'🍓',name:'stroberi'},{emoji:'🍌',name:'pisang'}]);
    Object.assign(c,{targetCount,emoji:fruit.emoji,itemName:fruit.name,prompt:`Masukkan tepat ${targetCount} ${fruit.name} ke dalam keranjang!`,hint1:`Hitung satu per satu sampai ${targetCount}.`});
  }
  if (mission.type === 'MATCH_NUMBER') {
    const range = level === 'A' ? [1,5] : level === 'B' ? [4,9] : [7,12];
    const targetNum = range[0] + Math.floor(Math.random() * (range[1]-range[0]+1));
    const pool = new Set([targetNum]);
    while (pool.size < (level === 'A' ? 4 : level === 'B' ? 5 : 6)) pool.add(Math.max(1,Math.min(12,targetNum + (Math.random()<.5?-1:1)*(1+Math.floor(Math.random()*4)))));
    Object.assign(c,{targetNum,options:shuffleArray([...pool])});
  }
  if (mission.type === 'COMPARE_MORE') {
    const max = level === 'A' ? 5 : level === 'B' ? 9 : 12;
    const min = level === 'A' ? 1 : level === 'B' ? 3 : 5;
    const leftCount = min + Math.floor(Math.random() * Math.max(1,max-min-1));
    const rightCount = Math.min(max,leftCount + 1 + Math.floor(Math.random()*(level==='A'?2:level==='B'?3:4)));
    Object.assign(c,{left:{count:leftCount,emoji:pickRandom(['🧁','🍪','🍓','⭐'])},right:{count:rightCount,emoji:pickRandom(['🧁','🍪','🍓','⭐'])},answer:'right'});
  }
  if (mission.type === 'ODD_ONE_OUT') {
    const bank = {
      A:[{prompt:'Manakah yang BUKAN buah?',answer:'🚗',options:[{id:'🍎',label:'Apel'},{id:'🍌',label:'Pisang'},{id:'🚗',label:'Mobil'},{id:'🍊',label:'Jeruk'}],hint1:'Tiga gambar adalah buah, satu kendaraan.'},{prompt:'Manakah yang bukan hewan?',answer:'🪑',options:[{id:'🐱',label:'Kucing'},{id:'🐟',label:'Ikan'},{id:'🪑',label:'Kursi'},{id:'🐰',label:'Kelinci'}],hint1:'Cari benda yang bukan makhluk hidup.'}],
      B:[{prompt:'Hewan mana yang tidak hidup di air?',answer:'🐕',options:[{id:'🐟',label:'Ikan'},{id:'🐙',label:'Gurita'},{id:'🐕',label:'Anjing'},{id:'🦀',label:'Kepiting'}],hint1:'Cari hewan yang hidup di darat.'},{prompt:'Mana yang bukan alat transportasi?',answer:'🥕',options:[{id:'🚲',label:'Sepeda'},{id:'🚌',label:'Bus'},{id:'🥕',label:'Wortel'},{id:'🚂',label:'Kereta'}],hint1:'Tiga benda bisa membawa orang atau barang.'}],
      C:[{prompt:'Benda mana yang memiliki sudut dan sisi datar, bukan bulat?',answer:'📘',options:[{id:'⚽',label:'Bola'},{id:'🍩',label:'Donat'},{id:'🪙',label:'Koin'},{id:'📘',label:'Buku'},{id:'🫧',label:'Gelembung'}],hint1:'Bayangkan benda yang punya pojok.'},{prompt:'Mana yang bukan alat ukur?',answer:'🧸',options:[{id:'📏',label:'Penggaris'},{id:'⚖️',label:'Timbangan'},{id:'🌡️',label:'Termometer'},{id:'🧸',label:'Boneka'}],hint1:'Pilih benda yang tidak dipakai untuk mengukur.'}]
    };
    Object.assign(c,pickRandom(bank[level]));
  }
  if (mission.type === 'MEMORY_SEQ') {
    const bank={A:[['🦋','🐞','🐝'],['🐱','🐶','🐰'],['🍎','🍌','🍇']],B:[['🦋','🐞','🐝','🐢'],['🚗','🚌','🚲','🚂'],['🌞','☁️','🌈','⭐']],C:[['🦋','🐞','🐝','🐢','🐌'],['🍎','🍌','🍇','🍓','🍐'],['🚗','🚌','🚲','🚂','✈️']]};
    const targetSeq=pickRandom(bank[level]); const all=[...new Set(Object.values(bank).flat(2))]; const extras=all.filter(x=>!targetSeq.includes(x));
    Object.assign(c,{targetSeq,choices:shuffleArray([...targetSeq,pickRandom(extras)])});
  }
  if (mission.type === 'FIND_LETTER') {
    const letters={A:['A','O','I'],B:['S','C','B','P'],C:['M','N','W','H','K']}; const options=letters[level]; const target=pickRandom(options);
    Object.assign(c,{target,options:shuffleArray([...options]),prompt:`Sentuh balon yang bertuliskan huruf "${target}"!`,hint1:`Perhatikan bentuk huruf "${target}" dengan teliti.`});
  }
  if (mission.type === 'INITIAL_SOUND') {
    const bank = {
      A: [
        {letter:'B',answer:'⚽',word:'Bola',distractors:[['🍎','Apel'],['🐟','Ikan']]},
        {letter:'A',answer:'🍎',word:'Apel',distractors:[['🚗','Mobil'],['🐟','Ikan']]},
        {letter:'S',answer:'🧦',word:'Sandal',distractors:[['🍌','Pisang'],['🐱','Kucing']]}
      ],
      B: [
        {letter:'K',answer:'🐱',word:'Kucing',distractors:[['🦆','Bebek'],['🍌','Pisang'],['🌻','Bunga']]},
        {letter:'L',answer:'🐝',word:'Lebah',distractors:[['🚲','Sepeda'],['🍎','Apel'],['🐢','Kura-kura']]},
        {letter:'M',answer:'🍉',word:'Melon',distractors:[['🐰','Kelinci'],['🚂','Kereta'],['🌻','Bunga']]}
      ],
      C: [
        {letter:'M',answer:'☀️',word:'Matahari',distractors:[['🐢','Kura-kura'],['🚲','Sepeda'],['🍉','Semangka']]},
        {letter:'N',answer:'🍍',word:'Nanas',distractors:[['🦁','Singa'],['🚗','Mobil'],['🐟','Ikan']]},
        {letter:'R',answer:'🚀',word:'Roket',distractors:[['🍌','Pisang'],['🐱','Kucing'],['🚲','Sepeda']]}
      ]
    };
    const item = pickRandom(bank[level]);
    Object.assign(c,{letter:item.letter,answer:item.answer,prompt:`Pilih gambar yang berawalan bunyi huruf "${item.letter}"!`,hint1:`Ucapkan bunyi awal kata ${item.word}.`,options:[{id:item.answer,label:item.word},...item.distractors.map(([id,label])=>({id,label}))]});
  }
  if (mission.type === 'STORY_ORDER') {
    const bank = {
      A: [[{step:1,emoji:'🌱',text:'Menanam biji'},{step:2,emoji:'🚿',text:'Menyiram air'},{step:3,emoji:'🌻',text:'Bunga mekar'}],[{step:1,emoji:'🥚',text:'Telur utuh'},{step:2,emoji:'🐣',text:'Telur menetas'},{step:3,emoji:'🐥',text:'Anak ayam keluar'}]],
      B: [[{step:1,emoji:'🧼',text:'Basahi tangan'},{step:2,emoji:'🫧',text:'Gosok dengan sabun'},{step:3,emoji:'🚿',text:'Bilas tangan'},{step:4,emoji:'🧻',text:'Keringkan tangan'}],[{step:1,emoji:'🌰',text:'Menanam biji'},{step:2,emoji:'🌱',text:'Tunas tumbuh'},{step:3,emoji:'🪴',text:'Tanaman membesar'},{step:4,emoji:'🌼',text:'Bunga mekar'}]],
      C: [[{step:1,emoji:'🥚',text:'Telur di sarang'},{step:2,emoji:'🐣',text:'Telur menetas'},{step:3,emoji:'🐥',text:'Anak ayam makan'},{step:4,emoji:'🐓',text:'Ayam tumbuh besar'}],[{step:1,emoji:'🛒',text:'Memilih bahan makanan'},{step:2,emoji:'🥣',text:'Mencampur bahan'},{step:3,emoji:'🔥',text:'Memasak makanan'},{step:4,emoji:'🍽️',text:'Menyajikan makanan'}]]
    };
    Object.assign(c,{steps:pickRandom(bank[level]),prompt:'Susun urutan cerita dari awal sampai akhir!',hint1:'Pikirkan kejadian pertama, lalu apa yang terjadi sesudahnya.'});
  }
  if (mission.type === 'EMOTION_FACE') {
    const bank = {
      A: [{prompt:'Lala mendapat hadiah dari temannya. Bagaimana perasaannya?',hint1:'Hadiah yang menyenangkan bisa membuat kita senang.',answer:'senang',options:[{id:'senang',emoji:'😄',label:'Senang'},{id:'sedih',emoji:'😢',label:'Sedih'},{id:'marah',emoji:'😠',label:'Marah'}]},{prompt:'Bimo kehilangan balon kesayangannya. Bagaimana perasaannya?',hint1:'Kehilangan benda kesayangan bisa membuat sedih.',answer:'sedih',options:[{id:'senang',emoji:'😄',label:'Senang'},{id:'sedih',emoji:'😢',label:'Sedih'},{id:'marah',emoji:'😠',label:'Marah'}]}],
      B: [{prompt:'Menara balok Tiko roboh setelah disusun lama. Apa yang mungkin ia rasakan?',hint1:'Usaha yang gagal bisa membuat kecewa.',answer:'sedih',options:[{id:'sedih',emoji:'😞',label:'Kecewa'},{id:'senang',emoji:'😎',label:'Senang'},{id:'tenang',emoji:'😌',label:'Tenang'}]},{prompt:'Kiki mendengar suara keras tiba-tiba. Apa yang mungkin ia rasakan?',hint1:'Suara mendadak bisa membuat kaget.',answer:'kaget',options:[{id:'kaget',emoji:'😲',label:'Kaget'},{id:'senang',emoji:'😄',label:'Senang'},{id:'ngantuk',emoji:'😴',label:'Mengantuk'}]}],
      C: [{prompt:'Teman baru mengajak Lala bermain. Lala belum mengenalnya. Apa yang mungkin ia rasakan?',hint1:'Hal baru bisa membuat kita gugup.',answer:'gugup',options:[{id:'gugup',emoji:'😬',label:'Gugup'},{id:'bosan',emoji:'🥱',label:'Bosan'},{id:'marah',emoji:'😠',label:'Marah'},{id:'bangga',emoji:'😎',label:'Bangga'}]},{prompt:'Tiko berusaha berkali-kali dan akhirnya berhasil membuat menara. Apa yang mungkin ia rasakan?',hint1:'Ia berhasil setelah berusaha.',answer:'bangga',options:[{id:'bangga',emoji:'😎',label:'Bangga'},{id:'takut',emoji:'😨',label:'Takut'},{id:'sedih',emoji:'😢',label:'Sedih'},{id:'marah',emoji:'😠',label:'Marah'}]}]
    };
    Object.assign(c,pickRandom(bank[level]));
  }
  if (mission.type === 'OBJECT_FUNC') {
    const bank={A:[{prompt:'Benda apa yang dipakai agar tidak kehujanan?',hint1:'Dibuka di atas kepala saat hujan.',answer:'☂️',options:[{id:'☂️',label:'Payung'},{id:'🥄',label:'Sendok'},{id:'👟',label:'Sepatu'}]},{prompt:'Benda apa yang dipakai untuk menyisir rambut?',hint1:'Membantu merapikan rambut.',answer:'🪮',options:[{id:'🪮',label:'Sisir'},{id:'🍽️',label:'Piring'},{id:'🧸',label:'Boneka'}]}],B:[{prompt:'Benda apa yang digunakan untuk menyikat gigi?',hint1:'Dipakai bersama pasta gigi.',answer:'🪥',options:[{id:'🪥',label:'Sikat gigi'},{id:'🖍️',label:'Krayon'},{id:'🔑',label:'Kunci'},{id:'🧢',label:'Topi'}]},{prompt:'Benda apa yang digunakan untuk memotong kertas?',hint1:'Gunakan dengan hati-hati.',answer:'✂️',options:[{id:'✂️',label:'Gunting'},{id:'🥣',label:'Mangkuk'},{id:'🧤',label:'Sarung tangan'},{id:'🧸',label:'Boneka'}]}],C:[{prompt:'Benda apa yang membuat benda kecil tampak lebih besar?',hint1:'Penemu memakainya untuk mengamati benda kecil.',answer:'🔍',options:[{id:'🔍',label:'Kaca pembesar'},{id:'✂️',label:'Gunting'},{id:'🪣',label:'Ember'},{id:'🧸',label:'Boneka'}]},{prompt:'Alat apa yang digunakan untuk mengetahui suhu?',hint1:'Alat ini menunjukkan panas atau dingin.',answer:'🌡️',options:[{id:'🌡️',label:'Termometer'},{id:'📏',label:'Penggaris'},{id:'🥄',label:'Sendok'},{id:'🔦',label:'Senter'}]}]};
    Object.assign(c,pickRandom(bank[level]));
  }
  if (mission.type === 'STORY_COMP') {
    Object.assign(c,pickRandom([{prompt:'Cerita: "Kiki membawa bola merah ke taman." Apa warna bola Kiki?',answer:'merah',options:[{id:'merah',emoji:'🔴',label:'Bola merah'},{id:'biru',emoji:'🔵',label:'Bola biru'},{id:'hijau',emoji:'🟢',label:'Bola hijau'}],hint1:'Ingat warna bola yang dibawa Kiki.'},{prompt:'Cerita: "Lala makan pisang kuning saat piknik." Buah apa yang dimakan Lala?',answer:'pisang',options:[{id:'pisang',emoji:'🍌',label:'Pisang'},{id:'apel',emoji:'🍎',label:'Apel'},{id:'jeruk',emoji:'🍊',label:'Jeruk'}],hint1:'Ingat nama buah yang dimakan Lala.'},{prompt:'Cerita: "Tiko menyiram bunga dengan gembor." Alat apa yang digunakan?',answer:'gembor',options:[{id:'gembor',emoji:'🚿',label:'Gembor air'},{id:'sendok',emoji:'🥄',label:'Sendok'},{id:'ember',emoji:'🪣',label:'Ember'}],hint1:'Cari alat yang disebutkan dalam cerita.'}]));
  }
  if (mission.type === 'SINK_FLOAT') {
    const bank={A:[{emoji:'🦆',name:'bebek karet',expected:'float'},{emoji:'🍃',name:'daun kering',expected:'float'},{emoji:'🪵',name:'potongan kayu',expected:'float'}],B:[{emoji:'🪨',name:'batu kali',expected:'sink'},{emoji:'🔩',name:'baut besi',expected:'sink'},{emoji:'🥄',name:'sendok logam',expected:'sink'}],C:[{emoji:'🧽',name:'spons kering',expected:'float'},{emoji:'🪙',name:'koin',expected:'sink'},{emoji:'🥤',name:'gelas plastik kosong',expected:'float'}]}; const obj=pickRandom(bank[level]);
    Object.assign(c,{obj,prompt:`Menurutmu, jika ${obj.name} dimasukkan ke air, apakah akan MENGAPUNG di atas atau TENGGELAM ke bawah?`,hint1:'Pikirkan bahan dan bentuk benda tersebut.'});
  }
  if (mission.type === 'BUILD_BRIDGE') {
    const range=level==='A'?[2,3]:level==='B'?[3,5]:[4,6]; const targetLen=range[0]+Math.floor(Math.random()*(range[1]-range[0]+1)); const options=new Set([targetLen]); while(options.size<5) options.add(2+Math.floor(Math.random()*5));
    Object.assign(c,{targetLen,options:shuffleArray([...options]),prompt:`Sungai ini lebarnya ${targetLen} kotak. Pilih balok kayu dengan panjang ${targetLen} kotak agar temanmu bisa menyeberang!`,hint1:`Hitung kotak pada balok kayu dengan teliti.`});
  }
  return c;
};

// Setiap kali misi baru dibuka, pilihan jawaban dan benda tampil dalam urutan berbeda.
// Level A/B/C tetap menentukan kompleksitas tugas; pengacakan tidak mengubah kunci jawaban.
const generateMissionChallenge = (mission, level = 'A') => {
  const base = buildMissionChallenge(mission, level);
  const challenge = varyChallenge(mission, level, base);
  const randomized = { ...challenge };
  if (Array.isArray(randomized.options)) randomized.options = shuffleArray(randomized.options);
  if (Array.isArray(randomized.items)) randomized.items = shuffleArray(randomized.items);
  if (Array.isArray(randomized.needs)) randomized.needs = shuffleArray(randomized.needs);
  if (Array.isArray(randomized.colors)) randomized.colors = shuffleArray(randomized.colors);
  if (Array.isArray(randomized.windows)) randomized.windows = shuffleArray(randomized.windows);
  return randomized;
};

// ============================================================================
// 6. KOMPONEN INTERAKTIF UTAMA PER MEKANIK MISI
// ============================================================================

const MissionPlayfield = ({
  mission,
  level,
  hintStage,
  onSuccess,
  onMistake,
  speak,
  playTone,
  challenge: suppliedChallenge,
  attemptId
}) => {
  const challenge = suppliedChallenge || generateMissionChallenge(mission, level);

  // State internal untuk berbagai tipe mekanik
  const [selectedItem, setSelectedItem] = useState(null);
  const [sortedMap, setSortedMap] = useState({});
  const [countVal, setCountVal] = useState(0);
  const [multiCount, setMultiCount] = useState({ a: 0, b: 0 });
  const [memoryPhase, setMemoryPhase] = useState('SHOW'); // SHOW | INPUT
  const [memoryInput, setMemoryInput] = useState([]);
  const [ruleSelected, setRuleSelected] = useState([]);
  const [houseParts, setHouseParts] = useState({ roof: null, wall: null, window: null });
  const [activeShape, setActiveShape] = useState(null);
  const [orderList, setOrderList] = useState([]);
  const [waterResult, setWaterResult] = useState(null); // null | 'float' | 'sink'
  const [plantNeeds, setPlantNeeds] = useState([]);
  const [rocketSpec, setRocketSpec] = useState({ color: null, window: null, wings: false });

  // Reset state saat misi atau level berubah
  useEffect(() => {
    setSelectedItem(null);
    setSortedMap({});
    setCountVal(0);
    setMultiCount({ a: 0, b: 0 });
    setMemoryPhase('SHOW');
    setMemoryInput([]);
    setRuleSelected([]);
    setHouseParts({ roof: null, wall: null, window: null });
    setActiveShape(null);
    setOrderList([]);
    setWaterResult(null);
    setPlantNeeds([]);
    setRocketSpec({ color: null, window: null, wings: false });

    if (mission.type === 'MEMORY_SEQ') {
      const timer = setTimeout(() => {
        setMemoryPhase('INPUT');
        speak('Sekarang giliranmu menyusun urutannya!');
      }, 3200);
      return () => clearTimeout(timer);
    }
  }, [mission.id, level, attemptId]);

  // Bantu tahap 3: contoh sebagian otomatis
  useEffect(() => {
    if (hintStage >= 3) {
      if (mission.type === 'SORT_BASKET' && challenge.items?.length > 0) {
        const first = challenge.items[0];
        setSortedMap((prev) => ({ ...prev, [first.id]: first.group }));
      } else if (mission.type === 'SHAPE_HOUSE') {
        setHouseParts((prev) => ({ ...prev, roof: 'triangle' }));
      } else if (mission.type === 'STORY_ORDER' || mission.type === 'DAILY_ROUTINE') {
        setOrderList([1]);
      }
    }
  }, [hintStage]);

  // --- RENDER MEKANIK 1: SORT_BASKET (Klik-Pindah & Drag-Drop) ---
  if (mission.type === 'SORT_BASKET') {
    const remaining = challenge.items.filter((it) => !sortedMap[it.id]);

    const handleDropToBasket = (basketId, itemObj = selectedItem) => {
      if (!itemObj) {
        speak('Sentuh dulu salah satu buah di atas, lalu sentuh keranjangnya.');
        return;
      }
      if (itemObj.group === basketId) {
        playTone('tap');
        const nextMap = { ...sortedMap, [itemObj.id]: basketId };
        setSortedMap(nextMap);
        setSelectedItem(null);
        if (Object.keys(nextMap).length === challenge.items.length) {
          onSuccess();
        }
      } else {
        onMistake('Warnanya belum sama dengan keranjang ini. Coba keranjang yang lain ya!');
      }
    };

    return (
      <div className="space-y-6">
        <div className="fruit-source-panel bg-white/80 rounded-3xl p-4 border-2 border-dashed border-emerald-300 min-h-[120px] flex flex-wrap items-center justify-center gap-4">
          {remaining.length === 0 ? (
            <p className="text-emerald-700 font-bold text-lg">Semua buah sudah masuk keranjang!</p>
          ) : (
            remaining.map((it) => {
              const isSelected = selectedItem?.id === it.id;
              return (
                <button
                  key={it.id}
                  draggable
                  onDragStart={() => setSelectedItem(it)}
                  onClick={() => {
                    playTone('tap');
                    setSelectedItem(it);
                    speak(it.name);
                  }}
                  className={`fruit-source-card p-4 rounded-2xl border-4 transition-all transform active:scale-95 flex flex-col items-center ${
                    isSelected
                      ? 'bg-yellow-100 border-amber-500 scale-110 shadow-lg'
                      : 'bg-white border-slate-200 hover:border-emerald-400 shadow'
                  }`}
                >
                  <span className="text-5xl">{it.emoji}</span>
                  <span className="text-xs font-bold text-slate-600 mt-1">{it.name}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 basket-grid">
          {challenge.baskets.map((basket) => {
            const inside = challenge.items.filter((it) => sortedMap[it.id] === basket.id);
            const highlight = hintStage >= 2 && selectedItem && selectedItem.group === basket.id;
            return (
              <button
                type="button"
                key={basket.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDropToBasket(basket.id)}
                onClick={() => handleDropToBasket(basket.id)}
                aria-label={basket.label}
                className={`basket-target basket-${basket.id} ${highlight ? 'basket-highlight' : ''}`}
              >
                <span className="basket-name">{basket.label}</span>
                <span className="basket-handle" aria-hidden="true" />
                <span className="basket-body">
                  <span className="basket-rim" aria-hidden="true" />
                  <span className="basket-fruits">
                    {inside.length ? inside.map((it) => (
                      <span key={it.id} className="basket-fruit" aria-label={it.name}>{it.emoji}</span>
                    )) : <span className="basket-empty">+ masukkan buah</span>}
                  </span>
                  <span className="basket-weave" aria-hidden="true" />
                </span>
                <span className="basket-instruction">Sentuh / taruh di sini</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 2: PATTERN_PATH ---
  if (mission.type === 'PATTERN_PATH') {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-center gap-3 bg-emerald-900/10 p-6 rounded-3xl">
          {challenge.sequence.map((item, idx) => (
            <div
              key={idx}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border-4 border-emerald-400 shadow-md flex items-center justify-center text-4xl sm:text-5xl"
            >
              {item}
            </div>
          ))}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-100 border-4 border-dashed border-amber-500 flex items-center justify-center text-3xl font-black text-amber-600 animate-pulse">
            ?
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {challenge.options.map((opt) => {
            const isHinted = hintStage >= 2 && opt.id === challenge.answer;
            return (
              <button
                key={opt.id}
                onClick={() => {
                  if (opt.id === challenge.answer) {
                    onSuccess();
                  } else {
                    onMistake('Coba perhatikan lagi urutan gambar dari awal ya!');
                  }
                }}
                className={`p-5 rounded-3xl bg-white border-4 transition-all flex flex-col items-center gap-2 shadow-md active:scale-95 ${
                  isHinted
                    ? 'border-amber-400 ring-4 ring-amber-300 animate-bounce'
                    : 'border-slate-200 hover:border-emerald-400'
                }`}
              >
                <span className="text-5xl">{opt.id}</span>
                <span className="font-bold text-slate-700 text-sm">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 3: PILIHAN TUNGGAL BERBASIS GAMBAR / EMOJI ---
  if (
    ['ODD_ONE_OUT', 'OBJECT_FUNC', 'INITIAL_SOUND', 'STORY_COMP', 'EMOTION_FACE', 'CALM_DOWN', 'TAKE_TURNS', 'SHARE_TOY', 'RIGHT_TOOL'].includes(
      mission.type
    )
  ) {
    const visibleOptions =
      hintStage >= 3 && challenge.options.length > 2
        ? challenge.options.filter((o, i) => o.id === challenge.answer || i === 0)
        : challenge.options;

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {visibleOptions.map((opt) => {
          const isHinted = hintStage >= 2 && opt.id === challenge.answer;
          return (
            <button
              key={opt.id}
              onClick={() => {
                if (opt.id === challenge.answer) {
                  onSuccess();
                } else {
                  onMistake('Belum tepat, yuk coba perhatikan lagi petunjuknya!');
                }
              }}
              className={`p-5 rounded-3xl bg-white border-4 transition-all flex items-center gap-4 text-left shadow-md active:scale-95 ${
                isHinted
                  ? 'border-amber-400 ring-4 ring-amber-300 animate-pulse'
                  : 'border-slate-200 hover:border-sky-400'
              }`}
            >
              <span className="text-5xl shrink-0">{opt.emoji || opt.id}</span>
              <span className="font-extrabold text-slate-800 text-lg leading-snug">{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // --- RENDER MEKANIK 4: MEMORY_SEQ ---
  if (mission.type === 'MEMORY_SEQ') {
    const handlePickMemory = (emoji) => {
      if (memoryPhase !== 'INPUT') return;
      const expected = challenge.targetSeq[memoryInput.length];
      if (emoji === expected) {
        playTone('tap');
        const next = [...memoryInput, emoji];
        setMemoryInput(next);
        if (next.length === challenge.targetSeq.length) {
          onSuccess();
        }
      } else {
        onMistake('Urutannya sedikit berbeda. Yuk kita lihat lagi urutannya!');
        setMemoryInput([]);
        setMemoryPhase('SHOW');
        setTimeout(() => setMemoryPhase('INPUT'), 2800);
      }
    };

    return (
      <div className="space-y-6 text-center">
        {memoryPhase === 'SHOW' ? (
          <div className="bg-amber-50 border-4 border-amber-300 rounded-3xl p-6">
            <p className="font-bold text-amber-800 mb-4 text-lg">Perhatikan & Ingat Urutannya:</p>
            <div className="flex justify-center gap-4">
              {challenge.targetSeq.map((em, i) => (
                <div key={i} className="w-20 h-20 rounded-2xl bg-white shadow flex items-center justify-center text-5xl animate-bounce">
                  {em}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-center gap-3">
              {challenge.targetSeq.map((_, i) => (
                <div
                  key={i}
                  className="w-16 h-16 rounded-2xl border-4 border-dashed border-emerald-400 bg-white flex items-center justify-center text-4xl"
                >
                  {memoryInput[i] || '?'}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {challenge.choices.map((em) => {
                const isNextHint = hintStage >= 2 && em === challenge.targetSeq[memoryInput.length];
                return (
                  <button
                    key={em}
                    onClick={() => handlePickMemory(em)}
                    className={`w-20 h-20 rounded-3xl bg-white border-4 text-5xl shadow-md active:scale-95 ${
                      isNextHint ? 'border-amber-400 ring-4 ring-amber-300 animate-pulse' : 'border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {em}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- RENDER MEKANIK 5: RULE_SHIFT ---
  if (mission.type === 'RULE_SHIFT') {
    const targetIds = challenge.items.filter((i) => i.isTarget).map((i) => i.id);
    const toggleItem = (item) => {
      if (item.isTarget) {
        playTone('tap');
        const next = ruleSelected.includes(item.id) ? ruleSelected : [...ruleSelected, item.id];
        setRuleSelected(next);
        if (next.length === targetIds.length) {
          onSuccess();
        }
      } else {
        onMistake('Ingat aturan barunya ya! Perhatikan bentuk atau ukurannya.');
      }
    };

    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {challenge.items.map((item) => {
          const picked = ruleSelected.includes(item.id);
          const isHinted = hintStage >= 2 && item.isTarget && !picked;
          return (
            <button
              key={item.id}
              onClick={() => toggleItem(item)}
              className={`p-6 rounded-3xl border-4 transition-all flex flex-col items-center gap-2 ${
                picked
                  ? 'bg-emerald-100 border-emerald-500 scale-95'
                  : isHinted
                  ? 'bg-white border-amber-400 ring-4 ring-amber-300 animate-pulse'
                  : 'bg-white border-slate-200 hover:border-emerald-400 shadow'
              }`}
            >
              <span className={item.big ? 'text-6xl' : 'text-3xl my-3'}>{item.emoji}</span>
              <span className="font-bold text-slate-700">{item.label}</span>
              {picked && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
            </button>
          );
        })}
      </div>
    );
  }

  // --- RENDER MEKANIK 6: COUNT_ORDER ---
  if (mission.type === 'COUNT_ORDER') {
    return (
      <div className="space-y-6 text-center">
        <div className="bg-amber-50 border-4 border-amber-300 rounded-3xl p-6 min-h-[150px] flex flex-col items-center justify-center">
          <div className="flex flex-wrap justify-center gap-3 mb-3">
            {Array.from({ length: countVal }).map((_, idx) => (
              <span key={idx} className="text-5xl animate-bounce">
                {challenge.emoji}
              </span>
            ))}
            {countVal === 0 && <span className="text-slate-400 font-bold">Keranjang masih kosong</span>}
          </div>
          <div className="text-2xl font-black text-amber-800">
            Jumlah: {countVal} / {challenge.targetCount}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => {
              if (countVal > 0) {
                playTone('tap');
                setCountVal((c) => c - 1);
              }
            }}
            className="px-6 py-4 rounded-2xl bg-rose-100 border-2 border-rose-300 text-rose-800 font-extrabold text-lg active:scale-95"
          >
            - Kurangi 1
          </button>
          <button
            onClick={() => {
              playTone('tap');
              const next = countVal + 1;
              setCountVal(next);
              speak(String(next));
            }}
            className={`px-8 py-4 rounded-2xl bg-emerald-500 text-white font-extrabold text-xl shadow-lg active:scale-95 ${
              hintStage >= 2 && countVal < challenge.targetCount ? 'ring-4 ring-amber-300 animate-pulse' : ''
            }`}
          >
            + Tambah {challenge.itemName}
          </button>
          <button
            onClick={() => {
              if (countVal === challenge.targetCount) {
                onSuccess();
              } else {
                onMistake(
                  countVal < challenge.targetCount
                    ? `Masih kurang nih, baru ada ${countVal}. Ayo tambah lagi sampai ${challenge.targetCount}!`
                    : `Kelebihan sedikit, sekarang ada ${countVal}. Kurangi sampai ${challenge.targetCount} ya!`
                );
              }
            }}
            className="px-8 py-4 rounded-2xl bg-sky-600 text-white font-extrabold text-xl shadow-lg active:scale-95"
          >
            Selesai & Kirim ✓
          </button>
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 7: MATCH_NUMBER ---
  if (mission.type === 'MATCH_NUMBER') {
    return (
      <div className="space-y-6 text-center">
        <div className="bg-indigo-900 text-white rounded-3xl p-6 max-w-md mx-auto border-4 border-indigo-400 shadow-xl">
          <div className="text-sm font-bold text-indigo-200 mb-3">Hitung Bintang di Jendela Rumah:</div>
          <div className="flex flex-wrap justify-center gap-3">
            {Array.from({ length: challenge.targetNum }).map((_, i) => (
              <span key={i} className="text-4xl">
                ⭐
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {challenge.options.map((num) => {
            const isHinted = hintStage >= 2 && num === challenge.targetNum;
            return (
              <button
                key={num}
                onClick={() => {
                  if (num === challenge.targetNum) {
                    onSuccess();
                  } else {
                    onMistake('Yuk hitung lagi bintangnya satu per satu dengan jarimu!');
                  }
                }}
                className={`w-20 h-20 rounded-3xl bg-white border-4 text-3xl font-black text-sky-700 shadow-md active:scale-95 ${
                  isHinted ? 'border-amber-400 ring-4 ring-amber-300 animate-bounce' : 'border-sky-200 hover:border-sky-500'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 8: COMPARE_MORE ---
  if (mission.type === 'COMPARE_MORE') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {(['left', 'right']).map((side) => {
          const data = challenge[side];
          const isHinted = hintStage >= 2 && challenge.answer === side;
          return (
            <button
              key={side}
              onClick={() => {
                if (challenge.answer === side) {
                  onSuccess();
                } else {
                  onMistake('Lihat keranjang sebelahnya, isinya terlihat lebih banyak!');
                }
              }}
              className={`p-6 rounded-3xl bg-white border-4 transition-all flex flex-col items-center justify-between min-h-[180px] shadow-md active:scale-95 ${
                isHinted ? 'border-amber-400 ring-4 ring-amber-300 animate-pulse' : 'border-sky-200 hover:border-sky-500'
              }`}
            >
              <span className="font-bold text-slate-500 uppercase text-sm">
                Keranjang {side === 'left' ? 'Kiri' : 'Kanan'}
              </span>
              <div className="flex flex-wrap justify-center gap-2 my-3">
                {Array.from({ length: data.count }).map((_, i) => (
                  <span key={i} className="text-4xl">
                    {data.emoji}
                  </span>
                ))}
              </div>
              <span className="text-sky-700 font-extrabold">Pilih Ini</span>
            </button>
          );
        })}
      </div>
    );
  }

  // --- RENDER MEKANIK 9: SHAPE_HOUSE ---
  if (mission.type === 'SHAPE_HOUSE') {
    const handlePlacePart = (slot, expected) => {
      if (!activeShape) {
        speak('Pilih salah satu bentuk geometri di bawah dulu ya!');
        return;
      }
      if (activeShape === expected) {
        playTone('tap');
        const next = { ...houseParts, [slot]: activeShape };
        setHouseParts(next);
        setActiveShape(null);
        if (next.roof && next.wall && next.window) {
          onSuccess();
        }
      } else {
        onMistake('Bentuknya belum pas untuk bagian ini. Coba bentuk yang lain!');
      }
    };

    return (
      <div className="space-y-6 text-center">
        <div className="flex flex-col items-center justify-center bg-sky-50 p-6 rounded-3xl border-2 border-sky-200 max-w-sm mx-auto">
          {/* Atap */}
          <button
            onClick={() => handlePlacePart('roof', 'triangle')}
            className={`w-44 h-24 rounded-t-3xl border-4 border-dashed flex items-center justify-center font-bold mb-2 ${
              houseParts.roof ? 'bg-rose-400 border-rose-600 text-white' : 'bg-white border-slate-400 text-slate-500'
            }`}
          >
            {houseParts.roof ? '🔺 Atap Terpasang!' : 'Pasang Atap (Segitiga)'}
          </button>
          {/* Dinding & Jendela */}
          <div className="relative w-40 h-36">
            <button
              onClick={() => handlePlacePart('wall', 'square')}
              className={`w-full h-full rounded-b-2xl border-4 border-dashed flex items-end justify-center pb-2 font-bold ${
                houseParts.wall ? 'bg-sky-400 border-sky-600 text-white' : 'bg-white border-slate-400 text-slate-500'
              }`}
            >
              {houseParts.wall ? '🟦 Dinding' : 'Dinding (Persegi)'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePlacePart('window', 'circle');
              }}
              className={`absolute top-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-4 border-dashed flex items-center justify-center text-xs font-bold ${
                houseParts.window ? 'bg-amber-300 border-amber-600 text-amber-950' : 'bg-slate-100 border-slate-400 text-slate-600'
              }`}
            >
              {houseParts.window ? '🟡' : 'Jendela'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {challenge.shapes.map((sh) => (
            <button
              key={sh.id}
              onClick={() => {
                playTone('tap');
                setActiveShape(sh.id);
                speak(sh.name);
              }}
              className={`px-6 py-4 rounded-2xl bg-white border-4 font-extrabold flex items-center gap-2 shadow ${
                activeShape === sh.id ? 'border-amber-500 bg-amber-50 scale-105' : 'border-slate-200'
              }`}
            >
              <span className="text-2xl">
                {sh.id === 'triangle' ? '🔺' : sh.id === 'square' ? '🟦' : '🟡'}
              </span>
              <span>{sh.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 10: MULTI_ORDER ---
  if (mission.type === 'MULTI_ORDER') {
    return (
      <div className="space-y-6 text-center">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="bg-white p-5 rounded-3xl border-4 border-rose-200">
            <div className="text-5xl mb-2">🍎</div>
            <div className="font-extrabold text-slate-700">Apel: {multiCount.a} / {challenge.reqA}</div>
            <div className="flex justify-center gap-2 mt-3">
              <button
                onClick={() => setMultiCount((p) => ({ ...p, a: Math.max(0, p.a - 1) }))}
                className="w-10 h-10 rounded-xl bg-slate-100 font-bold"
              >
                -
              </button>
              <button
                onClick={() => {
                  playTone('tap');
                  setMultiCount((p) => ({ ...p, a: p.a + 1 }));
                }}
                className="w-10 h-10 rounded-xl bg-rose-500 text-white font-bold"
              >
                +
              </button>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border-4 border-amber-200">
            <div className="text-5xl mb-2">🍌</div>
            <div className="font-extrabold text-slate-700">Pisang: {multiCount.b} / {challenge.reqB}</div>
            <div className="flex justify-center gap-2 mt-3">
              <button
                onClick={() => setMultiCount((p) => ({ ...p, b: Math.max(0, p.b - 1) }))}
                className="w-10 h-10 rounded-xl bg-slate-100 font-bold"
              >
                -
              </button>
              <button
                onClick={() => {
                  playTone('tap');
                  setMultiCount((p) => ({ ...p, b: p.b + 1 }));
                }}
                className="w-10 h-10 rounded-xl bg-amber-500 text-white font-bold"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            if (multiCount.a === challenge.reqA && multiCount.b === challenge.reqB) {
              onSuccess();
            } else {
              onMistake(`Periksa lagi jumlahnya ya: perlu ${challenge.reqA} Apel dan ${challenge.reqB} Pisang.`);
            }
          }}
          className="px-8 py-4 rounded-2xl bg-emerald-600 text-white font-extrabold text-xl shadow-lg active:scale-95"
        >
          Antarkan Pesanan 🚚
        </button>
      </div>
    );
  }

  // --- RENDER MEKANIK 11: FIND_LETTER ---
  if (mission.type === 'FIND_LETTER') {
    return (
      <div className="flex flex-wrap justify-center gap-5 py-4">
        {challenge.options.map((ltr) => {
          const isHinted = hintStage >= 2 && ltr === challenge.target;
          return (
            <button
              key={ltr}
              onClick={() => {
                if (ltr === challenge.target) {
                  onSuccess();
                } else {
                  onMistake(`Itu huruf ${ltr}. Yuk cari huruf ${challenge.target}!`);
                }
              }}
              className={`w-24 h-28 rounded-full bg-gradient-to-b from-amber-200 to-amber-400 border-4 text-4xl font-black text-amber-950 shadow-lg flex items-center justify-center active:scale-95 ${
                isHinted ? 'border-rose-500 ring-4 ring-rose-300 animate-bounce' : 'border-amber-500'
              }`}
            >
              {ltr}
            </button>
          );
        })}
      </div>
    );
  }

  // --- RENDER MEKANIK 12: STORY_ORDER & DAILY_ROUTINE ---
  if (mission.type === 'STORY_ORDER' || mission.type === 'DAILY_ROUTINE') {
    const handlePickStep = (stepObj) => {
      const nextExpected = orderList.length + 1;
      if (stepObj.step === nextExpected) {
        playTone('tap');
        const nextList = [...orderList, stepObj.step];
        setOrderList(nextList);
        if (nextList.length === challenge.steps.length) {
          onSuccess();
        }
      } else {
        onMistake('Pikirkan apa yang dilakukan sebelum langkah ini ya!');
      }
    };

    const shuffled = useMemo(() => [...challenge.steps].reverse(), [challenge]);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap justify-center gap-3 bg-white/80 p-4 rounded-3xl border-2 border-amber-300">
          {challenge.steps.map((s) => {
            const done = orderList.includes(s.step);
            return (
              <div
                key={s.step}
                className={`w-28 p-3 rounded-2xl border-2 text-center ${
                  done ? 'bg-emerald-100 border-emerald-500' : 'bg-slate-50 border-dashed border-slate-300'
                }`}
              >
                <div className="text-xs font-black text-slate-400 mb-1">Langkah {s.step}</div>
                <div className="text-4xl">{done ? s.emoji : '❓'}</div>
                <div className="text-xs font-bold mt-1 text-slate-700">{done ? s.text : '...'}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {shuffled.map((s) => {
            const done = orderList.includes(s.step);
            const isNextHint = hintStage >= 2 && s.step === orderList.length + 1;
            return (
              <button
                key={s.step}
                disabled={done}
                onClick={() => handlePickStep(s)}
                className={`p-5 rounded-3xl border-4 flex flex-col items-center gap-2 transition-all ${
                  done
                    ? 'opacity-40 bg-slate-100 border-slate-200'
                    : isNextHint
                    ? 'bg-white border-amber-400 ring-4 ring-amber-300 animate-pulse'
                    : 'bg-white border-slate-200 hover:border-amber-400 shadow'
                }`}
              >
                <span className="text-5xl">{s.emoji}</span>
                <span className="font-extrabold text-slate-800">{s.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 13: SINK_FLOAT ---
  if (mission.type === 'SINK_FLOAT') {
    const handlePredict = (guess) => {
      setWaterResult(challenge.obj.expected);
      if (guess === challenge.obj.expected) {
        setTimeout(() => onSuccess(), 1100);
      } else {
        setTimeout(() => {
          setWaterResult(null);
          onMistake(
            challenge.obj.expected === 'float'
              ? 'Wah, ternyata bendanya ringan sehingga mengapung di atas air! Coba pilih Mengapung.'
              : 'Wah, ternyata bendanya berat sehingga tenggelam ke dasar! Coba pilih Tenggelam.'
          );
        }, 1200);
      }
    };

    return (
      <div className="space-y-6 text-center">
        <div className="relative w-64 h-44 mx-auto rounded-b-3xl border-x-4 border-b-4 border-sky-500 bg-sky-200/70 overflow-hidden flex items-center justify-center">
          <div className="absolute bottom-0 inset-x-0 h-28 bg-sky-400/50" />
          <div
            className={`text-6xl transition-all duration-700 z-10 ${
              waterResult === 'float'
                ? '-translate-y-6'
                : waterResult === 'sink'
                ? 'translate-y-12'
                : '-translate-y-10 animate-bounce'
            }`}
          >
            {challenge.obj.emoji}
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => handlePredict('float')}
            className={`px-6 py-4 rounded-3xl bg-white border-4 font-extrabold text-lg shadow active:scale-95 ${
              hintStage >= 2 && challenge.obj.expected === 'float' ? 'border-amber-400 ring-4 ring-amber-300' : 'border-sky-300'
            }`}
          >
            ⬆️ Mengapung di Atas
          </button>
          <button
            onClick={() => handlePredict('sink')}
            className={`px-6 py-4 rounded-3xl bg-white border-4 font-extrabold text-lg shadow active:scale-95 ${
              hintStage >= 2 && challenge.obj.expected === 'sink' ? 'border-amber-400 ring-4 ring-amber-300' : 'border-sky-300'
            }`}
          >
            ⬇️ Tenggelam ke Bawah
          </button>
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 14: BUILD_BRIDGE ---
  if (mission.type === 'BUILD_BRIDGE') {
    return (
      <div className="space-y-6 text-center">
        <div className="flex items-center justify-center gap-2 bg-emerald-100 p-6 rounded-3xl">
          <span className="text-4xl">🐻</span>
          <div className="flex gap-1 bg-sky-400/40 p-3 rounded-2xl border-2 border-dashed border-sky-600">
            {Array.from({ length: challenge.targetLen }).map((_, i) => (
              <div key={i} className="w-10 h-10 rounded bg-white/80 border border-sky-500" />
            ))}
          </div>
          <span className="text-4xl">🏁</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {challenge.options.map((len) => {
            const isHinted = hintStage >= 2 && len === challenge.targetLen;
            return (
              <button
                key={len}
                onClick={() => {
                  if (len === challenge.targetLen) {
                    onSuccess();
                  } else {
                    onMistake(`Balok ini panjangnya ${len} kotak. Sungai membutuhkan ${challenge.targetLen} kotak!`);
                  }
                }}
                className={`p-4 rounded-3xl bg-amber-100 border-4 flex flex-col items-center gap-2 shadow active:scale-95 ${
                  isHinted ? 'border-rose-500 ring-4 ring-rose-300 animate-bounce' : 'border-amber-500'
                }`}
              >
                <div className="flex gap-1">
                  {Array.from({ length: len }).map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded bg-amber-600 border border-amber-800" />
                  ))}
                </div>
                <span className="font-extrabold text-amber-950 text-sm">Balok {len} Kotak</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 15: PLANT_CARE ---
  if (mission.type === 'PLANT_CARE') {
    const toggleNeed = (id) => {
      playTone('tap');
      const next = plantNeeds.includes(id) ? plantNeeds : [...plantNeeds, id];
      setPlantNeeds(next);
      if (next.length === 3) {
        setTimeout(() => onSuccess(), 600);
      }
    };

    return (
      <div className="space-y-6 text-center">
        <div className="p-6 rounded-3xl bg-lime-50 border-4 border-lime-300 max-w-xs mx-auto">
          <div className="text-7xl transition-transform duration-500 transform scale-110">
            {plantNeeds.length === 0 ? '🥀' : plantNeeds.length < 3 ? '🌱' : '🌻'}
          </div>
          <p className="font-bold text-lime-900 mt-2">
            {plantNeeds.length === 3 ? 'Bunga tumbuh mekar!' : `Kebutuhan terpenuhi: ${plantNeeds.length} / 3`}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {challenge.needs.map((n) => {
            const done = plantNeeds.includes(n.id);
            return (
              <button
                key={n.id}
                onClick={() => toggleNeed(n.id)}
                className={`px-6 py-4 rounded-3xl border-4 font-extrabold flex items-center gap-2 shadow ${
                  done ? 'bg-emerald-100 border-emerald-500 text-emerald-900' : 'bg-white border-slate-200 hover:border-lime-500'
                }`}
              >
                <span className="text-3xl">{n.emoji}</span>
                <span>{n.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // --- RENDER MEKANIK 16: INVENTOR_ROCKET (PROYEK AKHIR) ---
  return (
    <div className="space-y-6 text-center">
      <div className="p-6 rounded-3xl bg-slate-900 text-white max-w-sm mx-auto border-4 border-teal-400">
        <div className="text-6xl mb-2">🚀</div>
        <div className="text-sm font-bold text-teal-300">
          Warna: {rocketSpec.color ? 'Sudah dipilih ✓' : 'Belum'} | Jendela: {rocketSpec.window ? 'Sudah dipilih ✓' : 'Belum'} | Sayap: {rocketSpec.wings ? 'Terpasang ✓' : 'Belum'}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
        <div className="bg-white p-4 rounded-2xl border-2 border-slate-200">
          <div className="font-bold text-slate-700 mb-2">1. Pilih Warna Roket:</div>
          <div className="flex flex-col gap-2">
            {challenge.colors.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  playTone('tap');
                  setRocketSpec((p) => ({ ...p, color: c.id }));
                }}
                className={`p-2 rounded-xl border-2 font-bold text-sm ${
                  rocketSpec.color === c.id ? 'border-teal-600 bg-teal-50' : 'border-slate-200'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border-2 border-slate-200">
          <div className="font-bold text-slate-700 mb-2">2. Pilih Bentuk Jendela:</div>
          <div className="flex flex-col gap-2">
            {challenge.windows.map((w) => (
              <button
                key={w.id}
                onClick={() => {
                  playTone('tap');
                  setRocketSpec((p) => ({ ...p, window: w.id }));
                }}
                className={`p-2 rounded-xl border-2 font-bold text-sm ${
                  rocketSpec.window === w.id ? 'border-teal-600 bg-teal-50' : 'border-slate-200'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border-2 border-slate-200 flex flex-col justify-between">
          <div className="font-bold text-slate-700 mb-2">3. Pasang Sayap:</div>
          <button
            onClick={() => {
              playTone('tap');
              setRocketSpec((p) => ({ ...p, wings: true }));
            }}
            className={`p-4 rounded-xl border-2 font-extrabold ${
              rocketSpec.wings ? 'bg-emerald-100 border-emerald-500 text-emerald-900' : 'bg-amber-100 border-amber-400'
            }`}
          >
            {rocketSpec.wings ? 'Sayap Terpasang ✓' : 'Pasang 2 Sayap'}
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          if (rocketSpec.color && rocketSpec.window && rocketSpec.wings) {
            onSuccess();
          } else {
            onMistake('Lengkapi warna, bentuk jendela, dan pasang sayap roketnya dulu ya!');
          }
        }}
        className="px-10 py-4 rounded-3xl bg-teal-600 text-white font-black text-xl shadow-lg active:scale-95"
      >
        Luncurkan Roket Penemu! 🚀
      </button>
    </div>
  );
};

// ============================================================================
// 7. APLIKASI UTAMA: PETUALANGAN PINTAR: MISI DUNIA KECIL
// ============================================================================

export default function App() {
  // State Persistensi Utama
  const [appData, setAppData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      profile: null, // { name, avatarId }
      stars: 0,
      completedMissions: {}, // { '1-1': { stars: 1, attempts: 1, hintUsed: 0 } }
      indicatorLevels: {
        KOGNITIF: 'A',
        NUMERASI: 'A',
        LITERASI: 'A',
        SOSEM: 'A',
        SAINS: 'A'
      },
      attemptHistory: [], // [{ id, missionId, missionTitle, indicator, level, independent, hintLevel, timestamp }]
      unlockedDecorations: [],
      placedDecorations: [],
      screenFreeDone: {},
      parentNotes: [],
      settings: {
        sessionMinutes: 15,
        muted: false
      }
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch (e) {}
  }, [appData]);

  const { speak, playTone } = useAudioSystem(appData.settings.muted);

  // Navigasi Layar: WELCOME | AVATAR | MAP | MISSION | HOUSE | PARENT_GATE | PARENT_DASHBOARD
  const [screen, setScreen] = useState('WELCOME');
  const [selectedWorldId, setSelectedWorldId] = useState(1);
  const [activeMission, setActiveMission] = useState(null);
  // Berubah setiap kali misi dimulai ulang agar soal dan posisi pilihan diacak lagi.
  const [missionAttempt, setMissionAttempt] = useState(0);
  const missionChallenge = useMemo(() => {
    if (!activeMission) return null;
    return generateMissionChallenge(activeMission, appData.indicatorLevels[activeMission.indicator] || 'A');
  }, [activeMission, missionAttempt, appData.indicatorLevels]);

  // State Misi Aktif
  const [hintStage, setHintStage] = useState(0); // 0, 1, 2, 3
  const [feedbackBanner, setFeedbackBanner] = useState(null);
  const [missionCelebration, setMissionCelebration] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [screenFreeModalWorld, setScreenFreeModalWorld] = useState(null);

  // Pengingat Lembut Durasi Bermain
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showTimeReminder, setShowTimeReminder] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next === appData.settings.sessionMinutes * 60) {
          setShowTimeReminder(true);
          speak('Waktu bermain sudah cukup untuk hari ini. Hebat sekali petualanganmu!');
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [appData.settings.sessionMinutes]);

  // Gerbang Orang Tua (Soal Matematika Sederhana)
  const [gateMath, setGateMath] = useState({ a: 7, b: 5, input: '', error: false });
  const openParentGate = () => {
    const a = Math.floor(Math.random() * 6) + 5;
    const b = Math.floor(Math.random() * 6) + 3;
    setGateMath({ a, b, input: '', error: false });
    setScreen('PARENT_GATE');
  };

  // Fungsi Mulai Misi
  const startMission = (mission) => {
    setMissionAttempt((attempt) => attempt + 1);
    setActiveMission(mission);
    setHintStage(0);
    setFeedbackBanner(null);
    setMissionCelebration(false);
    setIsPaused(false);
    setScreen('MISSION');
    const lvl = appData.indicatorLevels[mission.indicator] || 'A';
    const ch = generateMissionChallenge(mission, lvl);
    speak(`${mission.story} ${ch.prompt}`);
  };

  // Evaluasi Kesulitan Adaptif Berbasis 5 Percobaan Terakhir
  const evaluateAdaptiveLevel = (indicator, newHistory) => {
    const recent = newHistory.filter((h) => h.indicator === indicator).slice(-5);
    if (recent.length < 3) return appData.indicatorLevels[indicator] || 'A';
    const independentCount = recent.filter((r) => r.independent).length;
    const current = appData.indicatorLevels[indicator] || 'A';

    if (independentCount >= 4) {
      return current === 'A' ? 'B' : 'C';
    } else if (independentCount <= 1) {
      return current === 'C' ? 'B' : 'A';
    }
    return current;
  };

  // Handler Penyelesaian Misi
  const handleMissionSuccess = () => {
    playTone('success');
    const indicator = activeMission.indicator;
    const currentLevel = appData.indicatorLevels[indicator] || 'A';
    const isIndependent = hintStage === 0;

    const record = {
      id: Date.now(),
      missionId: activeMission.id,
      missionTitle: activeMission.title,
      indicator,
      level: currentLevel,
      independent: isIndependent,
      hintLevel: hintStage,
      timestamp: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updatedHistory = [...appData.attemptHistory, record];
    const nextLevel = evaluateAdaptiveLevel(indicator, updatedHistory);
    const alreadyDone = Boolean(appData.completedMissions[activeMission.id]);

    const updatedCompleted = {
      ...appData.completedMissions,
      [activeMission.id]: {
        stars: 1,
        hintUsed: hintStage,
        lastPlayed: record.timestamp
      }
    };

    // Cek apakah semua 5 misi di dunia ini baru saja selesai
    const worldObj = WORLDS.find((w) => w.id === activeMission.worldId);
    const allWorldDone = worldObj.missions.every((m) => updatedCompleted[m.id]);

    setAppData((prev) => ({
      ...prev,
      stars: alreadyDone ? prev.stars : prev.stars + 1,
      completedMissions: updatedCompleted,
      indicatorLevels: {
        ...prev.indicatorLevels,
        [indicator]: nextLevel
      },
      attemptHistory: updatedHistory
    }));

    setMissionCelebration(true);
    speak('Hebat sekali! Kamu berhasil menyelesaikan misi ini dengan penuh semangat!');

    if (allWorldDone && !alreadyDone) {
      setTimeout(() => {
        setScreenFreeModalWorld(worldObj);
      }, 1500);
    }
  };

  const handleMissionMistake = (msg) => {
    playTone('gentle');
    setFeedbackBanner(msg);
    speak(msg);
    if (hintStage === 0) {
      setHintStage(1);
    }
  };

  const triggerNextHint = () => {
    playTone('tap');
    const next = Math.min(3, hintStage + 1);
    setHintStage(next);
    const lvl = appData.indicatorLevels[activeMission.indicator] || 'A';
    const ch = generateMissionChallenge(activeMission, lvl);
    const text =
      next === 1
        ? ch.hint1
        : next === 2
        ? 'Perhatikan kotak yang bersinar berkedip ya!'
        : 'Aku sudah membantumu satu langkah awal, ayo lanjutkan sisanya!';
    setFeedbackBanner(text);
    speak(text);
  };

  // ============================================================================
  // RENDER LAYAR 1: LAYAR PEMBUKA (WELCOME)
  // ============================================================================
  if (screen === 'WELCOME') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-emerald-50 flex flex-col justify-between p-4 sm:p-8 select-none">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-2xl shadow-sm border border-amber-200">
            <Clock className="w-5 h-5 text-amber-600" />
            <span className="text-sm font-bold text-slate-700">Durasi Sesi:</span>
            {[5, 10, 15, 20].map((m) => (
              <button
                key={m}
                onClick={() =>
                  setAppData((p) => ({ ...p, settings: { ...p.settings, sessionMinutes: m } }))
                }
                className={`px-2.5 py-1 rounded-xl text-xs font-extrabold transition ${
                  appData.settings.sessionMinutes === m
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setAppData((p) => ({ ...p, settings: { ...p.settings, muted: !p.settings.muted } }))
              }
              className="p-3 rounded-2xl bg-white shadow-sm border border-slate-200 text-slate-700 hover:bg-slate-50"
              title="Suara"
            >
              {appData.settings.muted ? <VolumeX className="w-6 h-6 text-rose-500" /> : <Volume2 className="w-6 h-6 text-emerald-600" />}
            </button>

            <button
              onClick={openParentGate}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white shadow-sm border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50"
            >
              <Lock className="w-4 h-4 text-slate-500" />
              <span>Orang Tua</span>
            </button>
          </div>
        </div>

        {/* Hero Center */}
        <div className="max-w-3xl mx-auto text-center my-auto py-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Usia 4–5 Tahun • Bermain Sambil Belajar</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-800 tracking-tight leading-tight">
            Petualangan Pintar:
            <span className="block text-emerald-600 mt-1">Misi Dunia Kecil</span>
          </h1>

          {/* Parade Karakter */}
          <div className="flex justify-center items-center gap-3 sm:gap-6 py-4">
            {AVATARS.map((av) => (
              <div
                key={av.id}
                className="bg-white p-3 rounded-3xl shadow-md border-2 border-amber-200 transform hover:-translate-y-1 transition"
              >
                <AnimalAvatarSVG avatarId={av.id} size={76} />
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                playTone('success');
                if (appData.profile) {
                  setScreen('MAP');
                  speak(`Halo ${appData.profile.name}! Ayo pilih dunia petualanganmu.`);
                } else {
                  setScreen('AVATAR');
                  speak('Halo teman kecil! Pilih teman hewan petualangmu dulu ya.');
                }
              }}
              className="w-full sm:w-auto px-10 py-5 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-2xl shadow-xl hover:brightness-105 active:scale-95 transition flex items-center justify-center gap-3"
            >
              <Play className="w-8 h-8 fill-current" />
              <span>{appData.profile ? 'Lanjut Bermain' : 'Mulai Bermain'}</span>
            </button>

            {appData.profile && (
              <button
                onClick={() => setScreen('AVATAR')}
                className="px-6 py-4 rounded-3xl bg-white border-2 border-amber-300 text-amber-800 font-extrabold text-base hover:bg-amber-50"
              >
                Ganti Karakter ({appData.profile.name})
              </button>
            )}
          </div>
        </div>

        <div className="text-center text-xs text-slate-500 font-medium">
          Aman untuk anak • Tanpa iklan • Tanpa batas nyawa atau hukuman • Tersimpan otomatis di perangkat
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER LAYAR 2: PILIH AVATAR ANAK
  // ============================================================================
  if (screen === 'AVATAR') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-amber-50 p-4 sm:p-8 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto w-full space-y-6">
          <button
            onClick={() => setScreen('WELCOME')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 font-bold text-slate-700 shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>

          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800">Pilih Teman Petualangmu!</h2>
            <p className="text-slate-600 font-medium">Sentuh gambar karakter yang paling kamu sukai</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AVATARS.map((av) => (
              <button
                key={av.id}
                onClick={() => {
                  playTone('success');
                  setAppData((prev) => ({
                    ...prev,
                    profile: { name: av.name, avatarId: av.id }
                  }));
                  speak(`Yeay! Kamu memilih ${av.name}. Ayo mulai petualangan!`);
                  setScreen('MAP');
                }}
                className={`p-6 rounded-3xl border-4 ${av.color} bg-white shadow-lg hover:scale-105 active:scale-95 transition flex flex-col items-center text-center gap-3`}
              >
                <AnimalAvatarSVG avatarId={av.id} size={110} />
                <div className="text-xl font-black text-slate-800">{av.name}</div>
                <p className="text-xs font-semibold text-slate-600">{av.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER LAYAR 3: PETA 5 DUNIA & DAFTAR MISI
  // ============================================================================
  if (screen === 'MAP') {
    const activeWorld = WORLDS.find((w) => w.id === selectedWorldId) || WORLDS[0];

    return (
      <div className={`min-h-screen bg-gradient-to-br ${activeWorld.themeBg} p-4 sm:p-6 transition-colors duration-500`}>
        {/* Top Navigation Bar */}
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 bg-white/90 backdrop-blur p-3 sm:p-4 rounded-3xl shadow-md border border-white mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setScreen('WELCOME')}
              className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700"
              title="Beranda"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            {appData.profile && (
              <div className="flex items-center gap-2.5">
                <AnimalAvatarSVG avatarId={appData.profile.avatarId} size={48} />
                <div>
                  <div className="font-black text-slate-800 text-base sm:text-lg leading-none">
                    {appData.profile.name}
                  </div>
                  <div className="text-xs font-bold text-emerald-600 mt-1">
                    {Object.keys(appData.completedMissions).length} / 25 Misi Selesai
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Bintang Koleksi */}
            <div className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-900 font-black">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <span>{appData.stars}</span>
            </div>

            {/* Rumah Karakter */}
            <button
              onClick={() => {
                playTone('tap');
                setScreen('HOUSE');
                speak('Selamat datang di Rumah Karaktermu! Kamu bisa menghias rumah dengan bintang.');
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-rose-100 border-2 border-rose-300 text-rose-800 font-extrabold hover:bg-rose-200"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Rumahku</span>
            </button>

            {/* Mute / Unmute */}
            <button
              onClick={() =>
                setAppData((p) => ({ ...p, settings: { ...p.settings, muted: !p.settings.muted } }))
              }
              className="p-3 rounded-2xl bg-slate-100 text-slate-700"
            >
              {appData.settings.muted ? <VolumeX className="w-5 h-5 text-rose-500" /> : <Volume2 className="w-5 h-5 text-emerald-600" />}
            </button>

            {/* Gerbang Orang Tua */}
            <button
              onClick={openParentGate}
              className="p-3 rounded-2xl bg-slate-100 text-slate-600 hover:bg-slate-200"
              title="Dashboard Orang Tua"
            >
              <Lock className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Selector 5 Dunia */}
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {WORLDS.map((w) => {
              const doneCount = w.missions.filter((m) => appData.completedMissions[m.id]).length;
              const isSelected = w.id === selectedWorldId;
              return (
                <button
                  key={w.id}
                  onClick={() => {
                    playTone('tap');
                    setSelectedWorldId(w.id);
                    speak(`Dunia ${w.id}: ${w.title}`);
                  }}
                  className={`p-4 rounded-3xl border-4 transition-all text-left flex flex-col justify-between ${
                    isSelected
                      ? `bg-white ${w.cardBorder} shadow-xl scale-[1.03]`
                      : 'bg-white/70 border-transparent hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{w.icon}</span>
                    {doneCount === 5 && <Award className="w-6 h-6 text-amber-500" />}
                  </div>
                  <div className="mt-2">
                    <div className="text-xs font-extrabold text-slate-400">DUNIA {w.id}</div>
                    <div className="font-black text-slate-800 text-sm sm:text-base leading-tight">{w.title}</div>
                    <div className="text-xs font-bold text-emerald-600 mt-1">{doneCount}/5 Selesai</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel Dunia Terpilih & 5 Misinya */}
          <div className="bg-white/90 backdrop-blur rounded-3xl p-5 sm:p-8 shadow-xl border-2 border-white">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <span className="text-5xl">{activeWorld.icon}</span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
                    Dunia {activeWorld.id}: {activeWorld.title}
                  </h2>
                  <p className="text-slate-600 font-medium">{activeWorld.subtitle}</p>
                </div>
              </div>

              <button
                onClick={() => setScreenFreeModalWorld(activeWorld)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-sm hover:bg-amber-200"
              >
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>Aktivitas Bersama Orang Tua</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
              {activeWorld.missions.map((m) => {
                const isDone = Boolean(appData.completedMissions[m.id]);
                const currentLvl = appData.indicatorLevels[m.indicator] || 'A';
                return (
                  <button
                    key={m.id}
                    onClick={() => startMission(m)}
                    className={`p-5 rounded-3xl border-4 transition-all text-left flex flex-col justify-between min-h-[175px] shadow-md hover:-translate-y-1 active:scale-95 ${
                      isDone
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-white border-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-9 h-9 rounded-2xl bg-slate-800 text-white font-black flex items-center justify-center">
                        {m.num}
                      </span>
                      {isDone ? (
                        <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
                      ) : (
                        <span className="text-xs font-extrabold px-2 py-1 rounded-lg bg-slate-100 text-slate-600">
                          Level {currentLvl}
                        </span>
                      )}
                    </div>

                    <div className="my-3">
                      <div className="font-black text-slate-800 text-lg leading-snug">{m.title}</div>
                      <div className="text-xs font-semibold text-slate-500 mt-1">
                        {INDICATORS[m.indicator].name}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-extrabold text-emerald-700">
                      <span>{isDone ? 'Mainkan Lagi' : 'Mulai Misi'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Aktivitas Tanpa Layar */}
        {screenFreeModalWorld && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-300 space-y-4">
              <div className="flex items-center gap-3 text-amber-700 font-black text-sm uppercase">
                <Sun className="w-5 h-5" />
                <span>Aktivitas Tanpa Layar (Bersama Orang Tua)</span>
              </div>
              {(() => {
                const act = SCREEN_FREE_ACTIVITIES.find((a) => a.worldId === screenFreeModalWorld.id);
                return (
                  <>
                    <h3 className="text-2xl font-black text-slate-800">{act.title}</h3>
                    <p className="text-slate-600 leading-relaxed font-medium">{act.desc}</p>
                    <div className="inline-block px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                      Perkiraan Waktu: {act.duration} • Tanpa Alat Khusus
                    </div>
                  </>
                );
              })()}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setScreenFreeModalWorld(null)}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold"
                >
                  Mengerti, Tutup
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Pengingat Lembut Durasi Bermain */}
        {showTimeReminder && (
          <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 border-4 border-sky-300 shadow-2xl">
              <div className="text-5xl">⏰</div>
              <h3 className="text-2xl font-black text-slate-800">Waktunya Istirahat Mata!</h3>
              <p className="text-slate-600 font-medium">
                Kamu sudah bermain selama {appData.settings.sessionMinutes} menit dengan hebat. Yuk istirahat sejenak atau bermain bersama Ayah & Bunda!
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowTimeReminder(false);
                    setScreen('WELCOME');
                  }}
                  className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold"
                >
                  Selesai Bermain
                </button>
                <button
                  onClick={() => setShowTimeReminder(false)}
                  className="px-5 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold"
                >
                  Tambah 5 Menit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // RENDER LAYAR 4: LAYAR MISI INTERAKTIF
  // ============================================================================
  if (screen === 'MISSION' && activeMission) {
    const world = WORLDS.find((w) => w.id === activeMission.worldId);
    const currentLevel = appData.indicatorLevels[activeMission.indicator] || 'A';
    const challenge = missionChallenge;

    return (
      <div className={`min-h-screen bg-gradient-to-br ${world.themeBg} p-4 sm:p-6 flex flex-col justify-between`}>
        {/* Top Control Bar (Selalu tersedia: Kembali, Ulangi Suara, Petunjuk, Jeda) */}
        <div className="max-w-4xl mx-auto w-full flex flex-wrap items-center justify-between gap-2 bg-white/95 p-3 rounded-3xl shadow-md">
          <button
            onClick={() => setScreen('MAP')}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 font-extrabold text-slate-700"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Peta</span>
          </button>

          <div className="text-center">
            <div className="text-xs font-extrabold text-slate-400">
              Dunia {world.id} • Misi {activeMission.num} (Level {currentLevel})
            </div>
            <div className="font-black text-slate-800 text-base sm:text-lg">{activeMission.title}</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => speak(`${activeMission.story} ${challenge.prompt}`)}
              className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-sky-100 text-sky-800 font-extrabold hover:bg-sky-200"
              title="Ulangi Instruksi"
            >
              <Volume2 className="w-5 h-5" />
              <span className="hidden sm:inline">Ulangi</span>
            </button>

            <button
              onClick={triggerNextHint}
              className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-amber-100 text-amber-900 font-extrabold hover:bg-amber-200"
              title="Minta Petunjuk"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="hidden sm:inline">Petunjuk ({hintStage}/3)</span>
            </button>

            <button
              onClick={() => setIsPaused(true)}
              className="p-3 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200"
              title="Jeda"
            >
              <Pause className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Area Cerita & Instruksi Karakter */}
        <div className="max-w-4xl mx-auto w-full my-auto py-4 space-y-6">
          <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md border-2 border-white flex flex-col sm:flex-row items-center gap-4">
            <AnimalAvatarSVG avatarId={appData.profile?.avatarId || 'kiki'} size={76} className="shrink-0" />
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-xs font-bold text-emerald-700">{activeMission.story}</p>
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 leading-snug">
                {challenge.prompt}
              </h3>
            </div>
          </div>

          {/* Gelembung Umpan Balik Positif / Petunjuk */}
          {feedbackBanner && (
            <div className="bg-amber-50 border-2 border-amber-400 text-amber-950 px-5 py-3 rounded-2xl font-bold text-center shadow-sm animate-fade-in">
              💡 {feedbackBanner}
            </div>
          )}

          {/* Area Permainan Interaktif */}
          <div className="bg-white/70 backdrop-blur rounded-3xl p-4 sm:p-8 shadow-inner border border-white">
            <MissionPlayfield
              key={`${activeMission.id}-${missionAttempt}-${currentLevel}`}
              mission={activeMission}
              level={currentLevel}
              challenge={challenge}
              attemptId={missionAttempt}
              hintStage={hintStage}
              onSuccess={handleMissionSuccess}
              onMistake={handleMissionMistake}
              speak={speak}
              playTone={playTone}
            />
          </div>
        </div>

        <div className="text-center text-xs font-bold text-slate-600">
          Tidak perlu terburu-buru • Kamu bisa mencoba berkali-kali
        </div>

        {/* Overlay Jeda */}
        {isPaused && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-sm w-full p-8 text-center space-y-5 shadow-2xl">
              <div className="text-5xl">⏸️</div>
              <h3 className="text-2xl font-black text-slate-800">Permainan Dijeda</h3>
              <p className="text-slate-600 text-sm font-medium">Ambil napas sejenak, lanjutkan kapan pun kamu siap!</p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setIsPaused(false)}
                  className="w-full py-4 rounded-2xl bg-emerald-500 text-white font-black text-lg"
                >
                  Lanjutkan Misi
                </button>
                <button
                  onClick={() => setScreen('MAP')}
                  className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold"
                >
                  Kembali ke Peta Dunia
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Perayaan Penyelesaian Misi */}
        {missionCelebration && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center space-y-5 border-4 border-amber-400 shadow-2xl">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center animate-bounce">
                  <Star className="w-14 h-14 fill-amber-400 text-amber-500" />
                </div>
              </div>
              <h3 className="text-3xl font-black text-slate-800">Luar Biasa!</h3>
              <p className="text-slate-600 font-semibold">
                Kamu sudah berusaha dengan sangat baik dan menyelesaikan misi <strong>{activeMission.title}</strong>!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    const nextMission = world.missions.find((m) => m.num === activeMission.num + 1);
                    if (nextMission) {
                      startMission(nextMission);
                    } else {
                      setScreen('MAP');
                    }
                  }}
                  className="flex-1 py-4 rounded-2xl bg-emerald-600 text-white font-black text-lg shadow-lg"
                >
                  Misi Berikutnya ➡️
                </button>
                <button
                  onClick={() => setScreen('MAP')}
                  className="py-4 px-5 rounded-2xl bg-slate-100 text-slate-700 font-bold"
                >
                  Ke Peta
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // RENDER LAYAR 5: RUMAH KARAKTER & KOLEKSI DEKORASI BINTANG
  // ============================================================================
  if (screen === 'HOUSE') {
    const buyOrToggleDeco = (deco) => {
      const unlocked = appData.unlockedDecorations.includes(deco.id);
      if (unlocked) {
        playTone('tap');
        const isPlaced = appData.placedDecorations.includes(deco.id);
        setAppData((p) => ({
          ...p,
          placedDecorations: isPlaced
            ? p.placedDecorations.filter((id) => id !== deco.id)
            : [...p.placedDecorations, deco.id]
        }));
      } else if (appData.stars >= deco.cost) {
        playTone('success');
        setAppData((p) => ({
          ...p,
          stars: p.stars - deco.cost,
          unlockedDecorations: [...p.unlockedDecorations, deco.id],
          placedDecorations: [...p.placedDecorations, deco.id]
        }));
        speak(`Asyik! ${deco.name} sekarang menghiasi rumahmu!`);
      } else {
        playTone('gentle');
        speak(`Kumpulkan ${deco.cost - appData.stars} bintang lagi dari misi untuk membuka dekorasi ini.`);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 via-amber-50 to-orange-100 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setScreen('MAP')}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white font-extrabold text-slate-700 shadow"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Kembali ke Peta</span>
            </button>

            <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-100 border-2 border-amber-400 font-black text-amber-900">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              <span>Bintangmu: {appData.stars}</span>
            </div>
          </div>

          {/* Ruangan Rumah Karakter */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-4 border-rose-200 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
              Rumah {appData.profile?.name || 'Petualang Kecil'}
            </h2>
            <div className="relative h-64 rounded-3xl bg-gradient-to-b from-sky-100 to-amber-100 border-4 border-amber-200 flex flex-col items-center justify-end p-6 overflow-hidden">
              <div className="flex flex-wrap justify-center gap-6 mb-4">
                {HOME_DECORATIONS.filter((d) => appData.placedDecorations.includes(d.id)).map((d) => (
                  <div key={d.id} className="text-5xl animate-bounce" title={d.name}>
                    {d.emoji}
                  </div>
                ))}
              </div>
              <AnimalAvatarSVG avatarId={appData.profile?.avatarId || 'kiki'} size={100} />
            </div>
          </div>

          {/* Katalog Dekorasi */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {HOME_DECORATIONS.map((deco) => {
              const unlocked = appData.unlockedDecorations.includes(deco.id);
              const placed = appData.placedDecorations.includes(deco.id);
              return (
                <button
                  key={deco.id}
                  onClick={() => buyOrToggleDeco(deco)}
                  className={`p-5 rounded-3xl border-4 bg-white flex flex-col items-center gap-2 shadow transition ${
                    placed ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200'
                  }`}
                >
                  <span className="text-5xl">{deco.emoji}</span>
                  <div className="font-extrabold text-slate-800 text-sm">{deco.name}</div>
                  {unlocked ? (
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-200 text-emerald-900">
                      {placed ? 'Terpasang ✓' : 'Pasang di Rumah'}
                    </span>
                  ) : (
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-amber-100 text-amber-900 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      {deco.cost} Bintang
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER LAYAR 6: GERBANG ORANG TUA (PARENT GATE)
  // ============================================================================
  if (screen === 'PARENT_GATE') {
    const checkGate = (e) => {
      e.preventDefault();
      if (parseInt(gateMath.input, 10) === gateMath.a + gateMath.b) {
        setScreen('PARENT_DASHBOARD');
      } else {
        setGateMath((p) => ({ ...p, error: true, input: '' }));
      }
    };

    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-xl border border-slate-200 space-y-6">
          <div className="flex items-center gap-3 text-slate-800">
            <ShieldCheck className="w-8 h-8 text-emerald-600" />
            <div>
              <h2 className="text-xl font-black">Area Khusus Orang Tua</h2>
              <p className="text-xs text-slate-500">Jawab pertanyaan berikut untuk melanjutkan</p>
            </div>
          </div>

          <form onSubmit={checkGate} className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-50 text-center">
              <div className="text-sm font-bold text-slate-500 mb-1">Berapa hasil dari:</div>
              <div className="text-3xl font-black text-slate-800">
                {gateMath.a} + {gateMath.b} = ?
              </div>
            </div>

            <input
              type="number"
              value={gateMath.input}
              onChange={(e) => setGateMath((p) => ({ ...p, input: e.target.value, error: false }))}
              placeholder="Ketik jawaban angka..."
              className="w-full p-4 rounded-2xl border-2 border-slate-300 text-center text-2xl font-black focus:border-emerald-500 outline-none"
              autoFocus
            />

            {gateMath.error && (
              <p className="text-rose-600 text-sm font-bold text-center">Jawaban belum tepat, silakan coba lagi.</p>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setScreen('WELCOME')}
                className="flex-1 py-3 rounded-2xl bg-slate-100 font-bold text-slate-700"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold"
              >
                Masuk Dashboard
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER LAYAR 7: DASHBOARD ORANG TUA (LENGKAP & TERSTRUKTUR)
  // ============================================================================
  return <ParentDashboard appData={appData} setAppData={setAppData} onBack={() => setScreen('WELCOME')} />;
}

// ============================================================================
// KOMPONEN DASHBOARD ORANG TUA
// ============================================================================

const ParentDashboard = ({ appData, setAppData, onBack }) => {
  const [noteInput, setNoteInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Hitung Skala Observasi 0 - 3 Berbasis Data Nyata
  // 0 = belum teramati / belum ada data
  // 1 = memerlukan contoh / bantuan intensif (hintLevel >= 2)
  // 2 = berhasil dengan petunjuk ringan (hintLevel === 1)
  // 3 = berhasil mandiri (hintLevel === 0)
  const getIndicatorObservation = (indicatorId) => {
    const records = appData.attemptHistory.filter((r) => r.indicator === indicatorId);
    if (records.length === 0) {
      return {
        scale: 0,
        label: '0 — Belum teramati (Belum ada misi dimainkan pada area ini)',
        count: 0,
        independentRate: 0
      };
    }
    const recent = records.slice(-5);
    const independentCount = recent.filter((r) => r.independent).length;
    const avgHint = recent.reduce((acc, r) => acc + r.hintLevel, 0) / recent.length;

    let scale = 2;
    let label = '2 — Berhasil dengan petunjuk verbal/visual ringan';
    if (independentCount >= 3 && avgHint < 0.6) {
      scale = 3;
      label = '3 — Berhasil mandiri pada tugas yang diamati';
    } else if (avgHint >= 1.8) {
      scale = 1;
      label = '1 — Memerlukan contoh atau bantuan bertahap';
    }

    return {
      scale,
      label,
      count: records.length,
      independentRate: Math.round((independentCount / recent.length) * 100)
    };
  };

  const addParentNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setAppData((prev) => ({
      ...prev,
      parentNotes: [
        {
          id: Date.now(),
          text: noteInput.trim(),
          date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
        },
        ...prev.parentNotes
      ]
    }));
    setNoteInput('');
  };

  const handleResetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAppData({
      profile: null,
      stars: 0,
      completedMissions: {},
      indicatorLevels: { KOGNITIF: 'A', NUMERASI: 'A', LITERASI: 'A', SOSEM: 'A', SAINS: 'A' },
      attemptHistory: [],
      unlockedDecorations: [],
      placedDecorations: [],
      screenFreeDone: {},
      parentNotes: [],
      settings: { sessionMinutes: 15, muted: false }
    });
    setConfirmReset(false);
    onBack();
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">Dashboard Pendampingan Orang Tua</h1>
            <p className="text-sm text-slate-500 mt-1">
              Profil Anak: <strong>{appData.profile?.name || 'Belum dipilih'}</strong> • Total Bintang: <strong>{appData.stars}</strong>
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-5 py-3 rounded-2xl bg-slate-800 text-white font-bold flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Layar Utama</span>
          </button>
        </div>

        {/* Disclaimer Penting */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-2xl text-sm text-amber-950 space-y-1">
          <div className="font-extrabold">Catatan Penting untuk Orang Tua:</div>
          <p>
            Ringkasan di bawah ini merupakan catatan aktivitas bermain digital anak, <strong>bukan diagnosis perkembangan, tes IQ, maupun standar kesiapan sekolah</strong>. Perkembangan nyata anak—terutama motorik kasar, interaksi sosial langsung, dan kemandirian sehari-hari—paling baik diamati melalui aktivitas bersama di dunia nyata.
          </p>
        </div>

        {/* Ringkasan Skala Observasi 0-3 */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-xl font-black text-slate-800">Observasi Indikator Bermain (Skala 0–3)</h2>
            <span className="text-xs font-bold text-slate-500">
              0 = Belum teramati • 1 = Perlu contoh • 2 = Dengan petunjuk • 3 = Mandiri
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.values(INDICATORS).map((ind) => {
              const obs = getIndicatorObservation(ind.id);
              const currentLevel = appData.indicatorLevels[ind.id] || 'A';
              return (
                <div key={ind.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${ind.color}`}>
                      {ind.name}
                    </span>
                    <span className="text-xs font-bold text-slate-600">Level Adaptif: {currentLevel}</span>
                  </div>
                  <div className="text-base font-extrabold text-slate-800">{obs.label}</div>
                  <div className="text-xs text-slate-500">
                    {obs.count === 0
                      ? 'Belum ada percobaan tercatat pada indikator ini.'
                      : `Total percobaan: ${obs.count} kali • Kemandirian 5 sesi terakhir: ${obs.independentRate}%`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Aktivitas Tanpa Layar (Checklist) */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-xl font-black text-slate-800">Rekomendasi Aktivitas Tanpa Layar di Rumah</h2>
          <p className="text-sm text-slate-600">
            Centang aktivitas yang sudah dilakukan bersama anak untuk melatih keterampilan nyata di luar layar:
          </p>
          <div className="space-y-3">
            {SCREEN_FREE_ACTIVITIES.map((act) => {
              const checked = Boolean(appData.screenFreeDone[act.worldId]);
              return (
                <label
                  key={act.worldId}
                  className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition ${
                    checked ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setAppData((p) => ({
                        ...p,
                        screenFreeDone: { ...p.screenFreeDone, [act.worldId]: !checked }
                      }))
                    }
                    className="mt-1 w-5 h-5 accent-emerald-600"
                  />
                  <div>
                    <div className="font-extrabold text-slate-800">
                      Dunia {act.worldId}: {act.title}
                    </div>
                    <p className="text-sm text-slate-600 mt-0.5">{act.desc}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Riwayat Percobaan Nyata & Catatan Orang Tua */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Riwayat Bermain */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-xl font-black text-slate-800">Riwayat Misi yang Dimainkan</h2>
            {appData.attemptHistory.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                Belum ada riwayat misi yang tercatat. Ajak anak mencoba misi pertama di peta dunia!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {[...appData.attemptHistory].reverse().map((item) => (
                  <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-sm">
                    <div>
                      <div className="font-bold text-slate-800">{item.missionTitle}</div>
                      <div className="text-xs text-slate-500">
                        Level {item.level} • {item.independent ? 'Berhasil Mandiri' : `Dengan Petunjuk Tingkat ${item.hintLevel}`}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">{item.timestamp}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Catatan Observasi Orang Tua */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-xl font-black text-slate-800">Catatan Observasi Orang Tua</h2>
            <p className="text-xs text-slate-500">
              Catat perkembangan motorik kasar, cara anak berbagi mainan, atau cerita menarik hari ini:
            </p>
            <form onSubmit={addParentNote} className="flex gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Contoh: Hari ini mau berbagi balok dengan adik..."
                className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 text-sm focus:border-emerald-500 outline-none"
              />
              <button
                type="submit"
                className="px-4 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm"
              >
                Simpan
              </button>
            </form>

            <div className="space-y-2 max-h-52 overflow-y-auto">
              {appData.parentNotes.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">Belum ada catatan orang tua.</p>
              ) : (
                appData.parentNotes.map((n) => (
                  <div key={n.id} className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-sm">
                    <div className="text-slate-800 font-medium">{n.text}</div>
                    <div className="text-xs text-slate-400 mt-1">{n.date}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Penghapusan Data Lokal */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-rose-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-black text-rose-800">Privasi & Hapus Data Lokal</h3>
            <p className="text-xs text-slate-600">
              Seluruh data disimpan secara lokal di perangkat ini tanpa dikirim ke server mana pun.
            </p>
          </div>
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-5 py-3 rounded-2xl bg-rose-100 text-rose-700 font-extrabold text-sm flex items-center gap-2 hover:bg-rose-200"
            >
              <Trash2 className="w-4 h-4" />
              <span>Hapus Profil & Reset Progres</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleResetAllData}
                className="px-4 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs"
              >
                Ya, Hapus Semua Data
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};