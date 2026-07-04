import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase";

interface AudioPlayerProps {
  playRequested: boolean;
}

export const MUSIC_PRESETS = [
  {
    id: "canon_in_d",
    name: "Pachelbel's Canon in D (Klasik Pernikahan Agung)",
    url: "/canon_in_d.mp3"
  },
  {
    id: "clair_de_lune",
    name: "Debussy - Clair de Lune (Alunan Tenang & Damai)",
    url: "/clair_de_lune.mp3"
  },
  {
    id: "wedding_march",
    name: "Mendelssohn - Wedding March (Klasik Sakral & Agung)",
    url: "/wedding_march.mp3"
  },
  {
    id: "romantic_piano",
    name: "Romantic Piano - Instrumental (Lembut & Syahdu)",
    url: "/clair_de_lune.mp3"
  }
];

export function convertToDirectPlayableUrl(url: string): string {
  if (!url) return "";
  let cleanUrl = url.trim();

  // Intercept known invalid/unsupported Google Drive file IDs
  if (cleanUrl.includes("1PqAacT80qWQKkLxSO52wDQcNZ2N6r_ba")) {
    console.warn("Known invalid Google Drive file ID detected, using default preset instead.");
    return "/canon_in_d.mp3";
  }

  // 1. Google Drive Link Conversion
  if (cleanUrl.includes("drive.google.com") || cleanUrl.includes("docs.google.com")) {
    let fileId = "";
    // Format A: /file/d/FILE_ID/view...
    const regD = /\/file\/d\/([a-zA-Z0-9_-]+)/;
    const matchD = cleanUrl.match(regD);
    if (matchD && matchD[1]) {
      fileId = matchD[1];
    } else {
      // Format B: ?id=FILE_ID or &id=FILE_ID
      const regId = /[?&]id=([a-zA-Z0-9_-]+)/;
      const matchId = cleanUrl.match(regId);
      if (matchId && matchId[1]) {
        fileId = matchId[1];
      }
    }
    
    if (fileId) {
      if (fileId === "1PqAacT80qWQKkLxSO52wDQcNZ2N6r_ba") {
        return "/canon_in_d.mp3";
      }
      return `https://docs.google.com/uc?export=download&id=${fileId}`;
    }
  }

  // 2. Dropbox Link Conversion
  if (cleanUrl.includes("dropbox.com")) {
    let playable = cleanUrl.replace("www.dropbox.com", "dl.dropboxusercontent.com");
    playable = playable.replace(/dl=0/, "raw=1").replace(/dl=1/, "raw=1");
    if (!playable.includes("raw=1")) {
      playable += playable.includes("?") ? "&raw=1" : "?raw=1";
    }
    return playable;
  }

  return cleanUrl;
}

export default function AudioPlayer({ playRequested }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicUrl, setMusicUrl] = useState(convertToDirectPlayableUrl(MUSIC_PRESETS[0].url));
  const [musicName, setMusicName] = useState(MUSIC_PRESETS[0].name);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const prevMusicUrlRef = useRef<string>("");

  // 1. Fetch live wedding music url from Firestore database in real-time
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "settings", "music"), async (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data.url) {
          // If the URL is the problematic Google Drive ID, heal the Firestore doc permanently
          if (data.url.includes("1PqAacT80qWQKkLxSO52wDQcNZ2N6r_ba")) {
            console.warn("Self-healing invalid Google Drive music URL in Firestore...");
            try {
              await setDoc(doc(db, "settings", "music"), {
                url: "/canon_in_d.mp3",
                originalUrl: "/canon_in_d.mp3",
                presetId: "canon_in_d",
                fileName: "",
                updatedAt: new Date().toISOString()
              }, { merge: true });
            } catch (err) {
              console.error("Failed to self-heal invalid music settings:", err);
            }
            return;
          }

          const formattedUrl = convertToDirectPlayableUrl(data.url);
          setMusicUrl(formattedUrl);
          
          // Match name with preset or use "Musik Pilihan Pengantin"
          const preset = MUSIC_PRESETS.find(p => p.url === data.url || convertToDirectPlayableUrl(p.url) === formattedUrl);
          if (preset) {
            setMusicName(preset.name);
          } else {
            setMusicName("Musik Pilihan Pengantin (Custom)");
          }
          console.log("Loaded custom music URL from Firestore:", formattedUrl);
        }
      }
    }, (error) => {
      console.warn("Error reading live music settings from Firestore, using default:", error);
    });

    return () => unsub();
  }, []);

  // Helper to start playback safely with user interaction guidelines
  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.warn("Autoplay blocked or waiting for user interaction:", err);
        });
    }
  };

  // 2. React to playRequested prop change or musicUrl changes safely
  useEffect(() => {
    if (audioRef.current && musicUrl) {
      // If the URL has actually changed from what is currently loaded in the element
      if (prevMusicUrlRef.current !== musicUrl) {
        console.log("Audio source updated dynamically:", musicUrl);
        prevMusicUrlRef.current = musicUrl;
        
        const wasPlaying = isPlaying;
        audioRef.current.load();
        
        if (wasPlaying || playRequested) {
          playAudio();
        }
      } else if (playRequested && !isPlaying) {
        // If play is requested but we aren't playing yet
        playAudio();
      }
    }
  }, [playRequested, musicUrl, isPlaying]);

  // 3. Listen for window custom events (like Buka Undangan click)
  useEffect(() => {
    const handleEventPlay = () => {
      console.log("Received play-wedding-music custom event.");
      playAudio();
    };

    window.addEventListener("play-wedding-music", handleEventPlay);
    return () => {
      window.removeEventListener("play-wedding-music", handleEventPlay);
    };
  }, [musicUrl]);

  // 4. Handle audio load errors gracefully (e.g. invalid url, private Google Drive, wrong format)
  const handleAudioError = (e: any) => {
    const errorCode = e?.target?.error?.code || "unknown";
    const errorMessage = e?.target?.error?.message || "";
    console.error(`Audio playback error on source: ${musicUrl} (Code: ${errorCode}, Message: ${errorMessage})`);
    const defaultUrl = convertToDirectPlayableUrl(MUSIC_PRESETS[0].url);
    
    // Only fall back if the current URL is not already the default preset URL
    if (musicUrl !== defaultUrl) {
      console.warn("Falling back to default wedding preset music because the custom URL failed to load.");
      setMusicUrl(defaultUrl);
      setMusicName(`${MUSIC_PRESETS[0].name} (Alternatif Otomatis)`);
      
      // Let the element reload the fallback source
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          if (isPlaying || playRequested) {
            playAudio();
          }
        }
      }, 100);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.error("Manual play failed:", err?.message || err);
          // Try loading and playing again
          audioRef.current?.load();
          audioRef.current?.play()
            .then(() => setIsPlaying(true))
            .catch(e => console.error("Retry failed:", e?.message || e));
        });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group">
      
      {/* Current Song Title Badge - slides out on hover */}
      <div className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out">
        <div className="bg-[#150306]/90 border border-[#D8B87B]/30 text-[#FFF5E6] text-[10px] font-sans px-3.5 py-2 rounded-xl whitespace-nowrap shadow-lg flex items-center gap-1.5 backdrop-blur-md">
          <Music className="w-3 h-3 text-[#D8B87B] animate-spin" />
          <span className="tracking-wide">{musicName}</span>
        </div>
      </div>

      {/* Stable HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={musicUrl}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={handleAudioError}
      />

      <button
        onClick={togglePlay}
        id="toggle_music_button"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-[#7A1F36] text-[#F5E7EC] shadow-lg shadow-[#7A1F36]/20 hover:scale-105 transition-transform duration-300 border border-[#D8B87B]/40 focus:outline-none relative"
        aria-label="Toggle Music"
      >
        {isPlaying ? (
          <>
            <span className="absolute inset-0 rounded-full bg-[#7A1F36]/30 animate-ping" />
            <Volume2 className="w-5 h-5 text-[#EAD2B0]" />
          </>
        ) : (
          <VolumeX className="w-5 h-5 text-[#EAD2B0]/60" />
        )}
      </button>
    </div>
  );
}
