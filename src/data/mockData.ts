import { Track, Playlist, Artist, UserProfile } from '../types';

export const CURRENT_USER: UserProfile = {
  name: "Alex Rivera",
  role: "Premium listener",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHfIpPoMSZa8I-rcIK4ouuQjKo1xJiXVGIvYUVZEJwFCe94rh4yssc8W3ho2g3kGemykGmUBqPAaUj3dwRreMXMyC-vbU6r-otHXFbxYmK40SUW5whVOMRJS_mrBQg5rRsl2ZaKZ55vOXQfgCyXywkOfkF5k5Y6310mSQMClE8OH8LIec0kojDMTMTyHZwebb_6RoY1ZSvPwH8zKSUtShukLWLDB4rupHwS0tQuyPoGzF0lA2x0kz-Xl9QCOaTduq1xj5GpJKX5Jco",
  joinedDate: "Joined Dec 2021",
  isPro: true,
  followers: "1.2k",
  following: "450",
  playlistCount: 38,
};

export const MOCK_TRACKS: Track[] = [
  {
    id: "track-1",
    title: "Starboy",
    artist: "The Weeknd",
    album: "Starboy",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCii806AQ3HTXpSsbdcT7lmhkttuUVkSo0geO6aVq7E2Cmm7XirqME7nveW_V3sdDp7hWIJ-vckkalMkvsuldlGGncP796u_EXhOW0YJBekDtEGZ54qb6nZNqLY0662J12YpNUH1mS7JKwgs9D6jfS8Sc1wuJJ_jIDjVIckPZNyyG0yfubJUV_KXnljfJMV48b3VpJE9bNO3jF-zRKVIhaxREBWn0f_pOruBO1Scj8tAxhvXvzmfdAqNHA91aX2mOUFoxW0unDZcucT",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=synthwave-80s-110045.mp3",
    duration: 230,
    genre: "R&B / Electronic",
    lyrics: [
      { id: "l1", time: 0, text: "I'm tryna put you in the worst mood, ah" },
      { id: "l2", time: 4, text: "P1 cleaner than your church shoes, ah" },
      { id: "l3", time: 8, text: "Milli point two on the dashboard, ah" },
      { id: "l4", time: 13, text: "No vacant lot, it's a lot, ah" },
      { id: "l5", time: 18, text: "Coming for the king, that's a far shot, ah" },
      { id: "l6", time: 22, text: "Main bitch out your league, too, ah" },
      { id: "l7", time: 27, text: "Side bitch out of your league, too, ah" },
      { id: "l8", time: 31, text: "House so empty, need a center piece" },
      { id: "l9", time: 36, text: "20 tables cut from Ebony" },
      { id: "l10", time: 40, text: "Cut that ivory into skinny pieces" },
      { id: "l11", time: 45, text: "Then she clean it with her face, man I love my baby" },
      { id: "l12", time: 50, text: "Look what you've done, I'm a motherfuckin' starboy" }
    ]
  },
  {
    id: "track-2",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCeCWOIcl87s3grDBx9poL7iyREmnprDz53bovFdw6M8V4b6t6QHDn7R92UuvzfLIFMT3YQAUNEnJsq_MdN9L_0M7AEb7tXp8ThN2GzaTRLyjch3a37B19GX7bqCba4mC3K5SFG_DVF5GbDH5CTck4FNPxswAN0WkGLegdmSNcVNKMk4BVddtp4ymBFL2hRtzgfCWrifOOOx1yYKhTbag2lVUkhaDy97CO5vAWPLPFFbpQ1WuvOMPIkSSIovDH2YXGGgZ5RMl1XqLV",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73223.mp3?filename=ambient-piano-amp-strings-10711.mp3",
    duration: 243, // 4:03
    genre: "Electronic",
    lyrics: [
      { id: "m1", time: 0, text: "Waiting in a car" },
      { id: "m2", time: 5, text: "Waiting for a ride in the dark" },
      { id: "m3", time: 10, text: "The night city grows" },
      { id: "m4", time: 16, text: "Look and see her eyes, they glow" },
      { id: "m5", time: 22, text: "Waiting in a car" },
      { id: "m6", time: 28, text: "Waiting for a ride in the dark" },
      { id: "m7", time: 34, text: "Seeing in the dark" },
      { id: "m8", time: 40, text: "Seeing how the city glows" },
      { id: "m9", time: 46, text: "The city is my church" },
      { id: "m10", time: 52, text: "It wraps me in the sparkling twilight" }
    ]
  },
  {
    id: "track-3",
    title: "Currents",
    artist: "Tame Impala",
    album: "Currents",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRxsr5BA9fXtRxQKJ4eySLEhxZPFpixH-RdEjsiVlxtPyk6iduTcyTIgd5t3H1Hfmldr7IKUKHgrynVzhcE_D9pufUaPloq5AE8Dqn3rJAixVllMvCtvmKBxAr11vgNlG2u9PuktxW1pGz-Bw742L8rzmd0LGF1674-zpLiIIV7kzm0xgJMsbSwjNEYy2joUO8KHqNodfAE36pBE8vy0I-ZUmOoorT886Sx9rwOCIlUBccqKcEGPeT20usyZdJzLC-7mBI_oicUj3a",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cyberpunk-2099-10701.mp3",
    duration: 215,
    genre: "Indie Psychedelic",
    lyrics: [
      { id: "c1", time: 0, text: "There is a world out there, waiting for us" },
      { id: "c2", time: 6, text: "Drifting on neon waves into the night" },
      { id: "c3", time: 12, text: "Let the currents carry us away" }
    ]
  },
  {
    id: "track-4",
    title: "Digital Dreams",
    artist: "Solaris",
    album: "Neon Echoes",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY6gKZOGlRQaUhENrLgV_njfhD2Ln3eKEtpdpbDC3UIg9CAwSYqSttW_h2Iv7cALGZ9g2_hoEq0CbSaekc-5D1jfWZaX_IbjWY4PQ-UZnL_GEb_3FypOO8q3Htf7sHzQXGeZVEJMCE9l9OkUzlbIrFu2IF0OUHoDmNLXLOFvbkbYhNMdC3Il0eLo08B-iVWfPzNB5eeDRRqMzfywnI4SNu1VmRTLCQ7RO4-iW9Z2GYH_UeM6k485TzNjbKWz1IpKdeQXkIjCKHwU4K",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f15900.mp3?filename=chill-synthwave-123491.mp3",
    duration: 222, // 3:42
    genre: "Synthwave",
    lyrics: [
      { id: "d1", time: 0, text: "Digital horizons softly fade" },
      { id: "d2", time: 5, text: "Walking through neon shadows" },
      { id: "d3", time: 10, text: "Lost in a digital dream world" }
    ]
  },
  {
    id: "track-5",
    title: "Neon Horizons",
    artist: "The Glitch",
    album: "Future City",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNoq8RS2vS9npASZMO7WpjTfs8fDr9kF3LIV4ruzw2T7Hjt2aMMfn-viXdHW4VvlBTJIzm-Mjm3QhaqWpODtTLXxxrHHmEHkbL6feXC0g3jvEswxHIyIPcFR2-KDWoE15Ixk7z07f_LJQ-eTM_9Czn7V-0f-b_A7F-FhtIpDu4HT4ysggg_S9HfjYoVdB_Pg7VYWBXungmitl7IixjQI8W0Wkqb3EhHhKbtJjxSd7UpAMOPgLup8R2pLjxkMMQG0YYYZgJHqFzFgYw",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_c35f299f2b.mp3?filename=synthwave-cyberpunk-10283.mp3",
    duration: 255, // 4:15
    genre: "Cyberpunk"
  },
  {
    id: "track-6",
    title: "Velvet Sky",
    artist: "Luna Ray",
    album: "Cosmic Twilight",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjLLGlGyYBfyR-tYWI4flG9JY2qeV_ENMh0anVbF4xAnPgoay7NSJvGZRNjieTI7o7wm1jBH_aBtTcbcXkooyocNr9pyJWVqUXU5fQsDM305aJtsgStfCED4aZMPaqkZLfWJHUbuiFYnbQVplBZYZZVOQ5nZV2Q6hVkaImlw2njySw7XP0fQhYsqzNNlXU4Sbwf_qBPN_uSJypr9xCXLUVY7wlYzv7j69KegW_2h5suUp8XEAr3gry9ZdX8EjT3gHPEjVshM8cmn2B",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/02/07/audio_d07a111a43.mp3?filename=slow-lofi-chill-10821.mp3",
    duration: 178, // 2:58
    genre: "Lofi Beats"
  },
  {
    id: "track-7",
    title: "Lofi Nights",
    artist: "Chill Beats",
    album: "Study Session",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7rP5Q0-LtiGB2svNjqrXvxUUa1msMW35QYTvP6geDh5mdCOBe4fNGHN_q8JLEZK8jmTG78wX-oBsufXm10DA87f6oddDNUJxGBXsq-QzhPfXrfZ2omjB2mP_S1akyIH2_Ls6B5i4dKwiVyMtHwtTtJ1eZholqO4R_jnsS7ayk4jGQVdtQAHrwbEowG2mcy4WKIuR0y59-Zdffh6Y5MwkYUOCcWZ8JkUGxuHNTYZpqx7uhXl1wZ-ZtHu4O9FhH_dXUM_kkO5Q1D-dO",
    audioUrl: "https://cdn.pixabay.com/download/audio/2022/05/16/audio_c824c96827.mp3?filename=lofi-chill-medium-version-110852.mp3",
    duration: 195,
    genre: "Lofi"
  },
  {
    id: "track-8",
    title: "Synth Waves",
    artist: "Retrowave",
    album: "Retro 80s",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPpYdUsIr972q0QN8xQMVc9FQUU63z3cOkkljUKPQ8o2CdbNQZEbKonu8pRE6Zgu79W7qOnfywKtKZKKCHb-kO9Jf-XUdU2ORHD9o-HEWoDlmV3mMNCCn86KtExLadppLxpavEfFN4GgDdEqNn3Aqgq3X6CXbD5ZQEgu_ZyhuAkPBCNiGfWtU5yBRqFKxGyoqrL2xiviDEsUp2V81lSepYwdSpzuxpsQKOEIVYFK1r0MOvuGasPABIlNxgM0DmZQyIsehlMZjBAYgO",
    audioUrl: "https://cdn.pixabay.com/download/audio/2021/09/06/audio_03d2780775.mp3?filename=synthwave-background-music-80s-9371.mp3",
    duration: 210,
    genre: "Synthwave"
  }
];

export const MOCK_GENRES = [
  {
    id: "electronic",
    name: "Electronic",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-ciBCc9SdBUQwo4qe-U46zQSDdbOO4QRdmmrc9_xk6liv32jFLuWvoHvs7X_d7HnlYB5Zc4ppWFmAIfWIQODRxrjpJaD9yEa-jq0XQRQyJgvO41y7Jev5nZrB9LOh7r698yN2IffwJbZbPKYL9a2tBCbmCvzd_AeS1iOTRhETS88-DN0u_ngP-73tUchJguKDKIDY_j_WiRmlG5PHLEKsMDM7dY9Q191nVhwouQUVAnuB3GkHcTmuHtZSR91Gh45-uNKSWnm8OzbL",
    color: "from-[#005c99]/80 to-[#101a28]"
  },
  {
    id: "deep-house",
    name: "Deep House",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5J6L9rgXrp4Mb1QwbNqCgxXHZxGLH_-F_ozgI3hFLhrajUTro8SPFXfVuS6xbji-VnQrQMrWrIHB2mQt4uhz0ua3Mex9hvZpBVEuKhGtLgq5ioEjxtFe22-3q3apo9GneqxdVOz9WcrdVhy0-E7r2qMfu1Dg3O_3bVgIlw1zkHR1r9zTba09jmHovAiuUZ5zZJdygjrwkqTGyMZeo9LAQ5wsmo-mkiGl3q4yISYqiswEz9oJQcL7iJgEWsOrnENbfvrng3eyczh93",
    color: "from-[#0ea5e9]/80 to-[#101a28]"
  },
  {
    id: "indie-blue",
    name: "Indie Blue",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFxQoULyCeVC9Nt8aM_ako964Z2zxFdXy8qhCwnnK69i7gEcuAytBij9IS9dv2gpd_pY1f7WdYco16xFASyD_LiJglgQFhWE9eed6yeqMdr_TPElxdcS7_jNjWZ1h7wn9duEEFyOBdjrHUZdqDr_pilkMJkzUJkAu1NHdM2FdQuZOwqqMBTtIxjgj_Mh8zmTyYUaH0PshdPRojs7MuRCxv8GsJ266OachiHN_rQGJxgkb7AhyR6GBIhiCPqESkAQBNQt6T2Gsjs7Bg",
    color: "from-slate-900/80 to-[#101a28]"
  },
  {
    id: "techno",
    name: "Techno",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuARDGMVDqeAUG6WZuVyVWf6K8XsjTqYMGorAtKRIlu5dDCq5D6Ki36sGTqVKb0rCujQQ0Lj98OpSosiq1n3li4-fyradZpSMrVVq0OMMiQwUTnMSBiWKDpat-vMNtvItrgIbuRUX1A1O7RA-BIgTF8xxpj_cCpicYoxOsUapvFUfj0Kt95mlKzaUrKkag6p2QF4-1_jyhBeYa3a0bSJaDRIXF9Nn7CaGaYN0JAiqSwQWXL7LLC6jRVqZlE5J5Ym0nIJJP4nBvV4XfnY",
    color: "from-blue-800/80 to-[#101a28]"
  }
];

export const RECOMMENDED_ARTISTS: Artist[] = [
  {
    id: "daft-punk",
    name: "Daft Punk",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMsWorZSJ-bGUQlPU6NOAyjAyzHnNSTvNIrGfXSMhJuFGWE5VwfJ5CzuSBMACcJ6RGROdo6Yze_QeodHS8DQmw1BMChY4IJ-CYyIe1U5Mo6S7DC3CT-L-5TAQu-ucOzHZfGX786ENmK1S9avL-UwL9T_DWm3Mq9fHha0LjlqDoVr5StvGoo9uYbq8H1v7KV55ZIkZMnNWtfyhcYlglKthdc2wCI-ro-jOqh2h9lNKCsgMy25k7L17WCRNLHF-KLr39a6BJ_kQqhLYo"
  },
  {
    id: "lykke-li",
    name: "Lykke Li",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFwNX1Rn22JoLV5ZZDOvvwwu7gLhWslTTI7PPFwz1saOE1aYHb0DKHSskS122UrSdwDIkHbbcN7W2wqA_h1xPPLk-SWkVMoiCaGR7wI-thNF1GZRdPXFnv75qDMa_BeF7ju_z8myPT4uAJ02eA_lgGuz34CnpvEsZGyKYSuG8ILMayOBitMvYubpUsGnhY4EsNcFP6M-wftjIQ0aB61vgaXGStzF6UHy1kYdVcoxBdArGGMEQP1L3lMuDXMB6n6Pzc8bGWl9IiubQb"
  },
  {
    id: "flume",
    name: "Flume",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkaHSasgIQZ6BoqBy01RQ5fS36J2fWPkEV6GDcUN2L6XLgx_yfwl17dp8WBOac8BSY2eqdd-21ivqx6g2LMzQjEs0u2lIk48qMuvi-yHERm9ow394SO37AEu4Ac4j9L9LlE9SV7Iv1cDyUoVhm8ySTvxYK4dapjmYzVEhxd6f-Fyra8GI9js7Mp-H6q69XLYRwkqksiXeaeT6YQu3Wszgmopq0Oi5lAUCFfuuDNTyP23krgP9-M4ndgTnsmjmLp-JXO2-zAqU6p351"
  },
  {
    id: "grimes",
    name: "Grimes",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXfEQr-wCWFK6bYsdV8mpKxZ5Tet9bDEBVcLGh6JMRGIjl04cwsDuSHp7KgMhG3CYjd9hk6-tTEZLaEkPhwoIxrt6M1yr0CDitEdA4-LiNBeDceFgFRx0Iw4c7pgYr_htC6RbyNc5gmgZmTJEpUjI6hhA6UXMxWuAi4EPZy4XMtZe26-cm23lA8BZWHIdlJjZaYJkf5leNeGkMjdm4pe0ie0FypksJ0fpf-VjPYkU87uuo5lfNMdPGZNehgiK3qs1DrT8NIqBi2YBc"
  },
  {
    id: "solaris",
    name: "Solaris",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZse-xJKhcGPRL5_3Mj2okT1GGE7BERym_KfmTsExolP2U5RohsGvEHnkakf83ctLFHzQLrZlG0ERy9ArEJW0XOznOOcJZIu3aJwIvnlPVdUWSRkMWOlnLH_9CeGMqjUTgFblwxllAp5Du-W5OgTrw5dKvDoAspVPO4pyNTEIpsxqSAm_-J-lQtJlNDO8ANMWNZf0UkYdugFgdP_nYg0TLg7JrElfShTW7tThJgSEboJVz0Wmg2cIQca8dPOFEggxBSHTpZM1zJXTb"
  },
  {
    id: "echo-boy",
    name: "Echo Boy",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkmlCr2eSip7hqWbwVsLJR4MtvZ9vqX4o94y9b-xvPdw2O_hbTMVhOG2XiQHImaX6ZkIRyx09Vo0BJ6drFhhUeFEAVmfjIbPaNJBdPTDjuMJohIcIFzQiGebEsV7w7ytga5Jqt1D_5Mh9Hh8Yr8mfgsdp00I713bnJXd_lM-9fQOfZfCfSkRdN3m7Ts3qe-92qbIPk6cG55GiJgx9WN_G3mLg0EvDOGeyFZqthY5KwZCjuLFhuhUAGBObX3E9GmlWrjBPKbC1Mmg0Z"
  }
];

export const TOP_ARTISTS_MONTH: Artist[] = [
  {
    id: "luna-solis",
    name: "Luna Solis",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOquBT01l4nw7WNOdZ2L6IONNsel9hNmz4KTLoGq7wP4i5mzHcVvR11B6eX9Udaj6ZvgAdlRWrBpYMKU8ZzgS6qxZwwszzZWrYpkYCE8dHb3x280_3kPBdBtbRuoF0N410djmlXKTxzlzOTyTW4SNN_9RoNiq9ugeFRbi1Tf4OE4sXHFnW0WpFsFACPWNhc_XxWMpBFMUS-R8V5nTkhVvqkV3P9qftkJbpIhKS4x-r5U0UmfN0vCNlXisc4vPPgBQ7qtLH58nnCskg",
    playsThisWeek: 424
  },
  {
    id: "the-echoes",
    name: "The Echoes",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAmxdDbgK0mmms2Ks7Nm9K-CJ0EOthyHbVr9aAenHfzrHNPpGT4mQA5jIy3kd1xlz8JxAT8WmbYg96ferqNM2QtI5z7RXZyC80t6cYLfjbe6L0q5NfL7MySUpiexKXnRDX1JxhtfC2m4_YKjEq6yfgwHATaw8Pa_5jMnnFZCrSVfHm-ZtsQBfsZ-m6sBapSJSVbMpzmJf_VY-2QLmqaQfy6SriSoRqtHomPWaivfLUE99vR-3nrmsgz5J5P2gTxyhX60D9y_-YntEJ",
    playsThisWeek: 312
  }
];

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: "pl-1",
    title: "Late Night Beats",
    description: "Deep electronic rhythms and nocturnal synthwaves",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYFxHFMe7Rb7j7lbuuCKSWkBNfWlu75l93D4rEzyFOVRCH9VG7CmNbaM1kyR-42JcO7xu7tMydGW-mjxIOrdB_NUBko-9bDvLfR-KUzQL0Y8T8ihN4mYI5OhSQTMPdode3EkoHLIlP9qi_w4RCaEUds0bgRFlK57-fEUSzBovlOdVZlyIo0Kwfy1ylhplRlPFOxh6gZhgzZD0uYPByAhyuBlfYvCqIc5jIAMYWmeJJdCvB0BQWJGkmYJFjmmd_npZtnPs6zgXRgHqn",
    trackCount: 124,
    tracks: [MOCK_TRACKS[1], MOCK_TRACKS[0], MOCK_TRACKS[3]]
  },
  {
    id: "pl-2",
    title: "Cyberpunk Essentials",
    description: "High-octane synth lines for neon metropolis nights",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvFAVuXWEAExiI0KUk-JL4rAmhau6h0YBLhNMi7c_JlpwcOgrpVAAMPIG4zOlfmdRLWyzN46cFAUG-LToSbP1A2zyusW5PxMkjPhLLKRY_C51GnEvBR3RYaGybBJDd0MqLBhxh9RywT6_citihWwX0eT_P6HwOWax0HXRLcf1QYsd1Gl8A1exi750F2tC59lH2c6acxtploeLTUB34h7aq4pRbsxgDGdvqnSeqqnPV3-brDJp_L2S_tb0nv9BdRT_kNlDyrAAoUP1L",
    trackCount: 88,
    tracks: [MOCK_TRACKS[4], MOCK_TRACKS[1], MOCK_TRACKS[7]]
  },
  {
    id: "pl-3",
    title: "Deep Focus",
    description: "Calm instrumental beats for concentration and flow",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV7vE6tBxfHlP8dDdzB4Ud4NoqEkjZYtkCVNiGVdSyHgP6F11sNtlcrZiV7cf3ZbmPNUvCB64ECNZR3dmc_86Z6WvRlNMi0kOvxHymYHzEfKhivj5w_MDq61SZF7zrht-B6H0-8V0xx7uQUCw7M_Bhm-kG07BJTZBsVQiUmfEPurRzn5XxICMtrHkwCaUu5uE4jRm4nF4MyaipJptcV2nTyccb3GVqxNGEUSpWPFIcAvKMyZ5gPqY2_E2DbPhB7WLNf_8ITy-VWbxs",
    trackCount: 45,
    tracks: [MOCK_TRACKS[6], MOCK_TRACKS[5]]
  },
  {
    id: "pl-4",
    title: "Neon Horizon",
    description: "Expansive ambient electronic soundscapes",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxG9R8iub7LNxVJR06slDef1_bEKFPBM1oHi28KM3s0_IRbc7KF7yFrQQunbOvpXK-aGEmf88hFlWddyunF2QL_T51eLnxTucIk3kNDTS4DrOw7n8wzty0JcJdP3C8kSaSeMoOlKTjZdFaDb9aSM8I-rga8tagIvrAggN7xgHyEmiR56HTI9RKBFVKUC2BPD6owpdit9WnGNrAHecllz-7BKszsxQbtDgoRvFR9Ee6kl8potKtaToJ5t2pYXT5hQrnU_PkslvtYVev",
    trackCount: 210,
    tracks: [MOCK_TRACKS[3], MOCK_TRACKS[4], MOCK_TRACKS[2]]
  },
  {
    id: "pl-5",
    title: "Galactic Drifting",
    description: "Deep space melodies and drifting atmospheric pads",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLwp3OlV68c1n1hKsoVk0ygvHOEfdnZQYXrioPVvNrF0Nxn8ZyLj2GcD-DbtXUfDAuRlzkVB86NbS8SIaYJ5E29lDZrGsPDKYW6-UeF-KS7IaqPAUjCQeCNVHodCg3P7BnjgG4kuA25fRZziscGwGt-yGLzjyP1jjaskNbqsrvPOmRAM3ixTbNyHUd4gaj6gQrSlAhcoQhixWgibpAovlwfCkpqLe5DtFX_Z0VdilLj0cT2dzcvLDf5Bbt88fTfSUS_9EeGV87Z8yO",
    trackCount: 12,
    tracks: [MOCK_TRACKS[2], MOCK_TRACKS[5]]
  },
  {
    id: "pl-6",
    title: "Podcast Queue",
    description: "Saved episodes, technology & music production talks",
    coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCq5xpGCsCMq0Yv6OU-3FKjTkE5KTL6nVaaOFM7jJy7QVTrxzlcVRX91MAwEDCNV4-Gm_n0fBRB-cKAu4YMzt2IS4UQnB1hpe-Et_1tg-UYe5rFD8jQXDQDNRHa96yvT_e-lZ6HC2qZNgmtlS2ZFrGE8VQE_ogJYtu18637LtRzBE_C9KcknKPL4-dVeRzlBDB385P3S7wVF_VTU4gmVF_1iXqtHHXSPMng2wFxXAcjQNPFMJQEOaITnEp2U5wO7K_SvfJtxRRlSI6J",
    trackCount: 32,
    tracks: []
  }
];

export const TRENDING_SEARCHES = [
  "Synthwave 2024",
  "Late Night Jazz",
  "Chill Vibes",
  "Summer Hits",
  "Indie Pop"
];
