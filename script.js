// assets/script.js
// Updated mapping: uses ALL playlist IDs you provided (multiple per subject supported).
// YouTube API key (keep as-is or move to env). If you want to change the key, edit here.
const YOUTUBE_API_KEY = "AIzaSyDhHZg-Tc54TL1n68yR3_sbe0Lous63azc";

// ===== Vocational mapping (English playlist + MS Office single video) =====
const VOCATIONAL_MAP = {
  english: {
    title: "English Spoken Course",
    // provided playlist (ID only)
    playlistId: ["PLAX41TUzaphC09B9HFfEqOkwBqCk1yE9v"]
  },
  msoffice: {
    title: "MS Office (Beginner → Advanced)",
    singleVideoId: "SH4oyV5AJ6A"
  }
};

// ===== Grade -> Subject -> playlistId array (all IDs you provided) =====
const PLAYLIST_MAP = {
  "9": {
    "English": ["PLXT7MpSAa829yGoKPyhm4qd8RoUybKngp"],
    "Math": ["PLPH7GpQi8xASzYgb-mdGQopgs4gR2OAuI"],
    "General Maths": ["PL7SCzx9Bq55lGtMzGT_kHLXoDqLsBT-uW"],
    "Urdu": ["PLulfOS5MNrJxzId0hvarT3OvRod2vWoK_"],
    "Biology": ["PLzMwaU_BWW0rQJ6l5NQxr1OUYEIjrOdIB"],
    "Chemistry": ["PLzMwaU_BWW0oTeQEBhya7r2GHb19voCFB"],
    "Physics": ["PLPH7GpQi8xAQk8a-X7WdzMkP63efjRnUy"],
    "Computer Science": [
      "PLPH7GpQi8xASjXNDJolMSSAWlgMLCHUbp",
      "PLPH7GpQi8xASDvD5HSmEl3fAyE82hBMsj",
      "PLPH7GpQi8xATWRCs0uJn0gstY93aYIx35",
      "PLPH7GpQi8xAS7_CBt69y9I5MTQGRDCKem",
      "PLPH7GpQi8xATYKWDIPvDyeaWG9nNCM7Gf",
      "PLPH7GpQi8xATTVgLj3BZZ7xFxOHhV6_ej",
      "PLPH7GpQi8xASwQf_UI5BJqhGxF26250g5",
      "PLPH7GpQi8xARk3fYu4Yuau8W2VpMhvGH8",
      "PLPH7GpQi8xASQZ89x-qmG1OpV9P4Jzqgd",
      "PLPH7GpQi8xAQbrjWOLl5KAzhzO64LNqvJ"
    ]
  },
  "10": {
    "English": ["PLiEd8C5XHVY5R2nOML8ZdgC0_XN5j7lBv"],
    "Math": ["PL8nFkAarFvdTXyDlh5c9eMiU34EoDEhXd"],
    "General Maths": ["PLPH7GpQi8xATrLkM_OcSrS4MSsioly-U7"],
    "Urdu": ["PLZy2vTiqUbUg_HxF8qpTtWVoM020Ig4gt"],
    "Biology": ["PLPH7GpQi8xATF8Wno1UCWtAN0Oj584DSX"],
    "Chemistry": ["PLPH7GpQi8xASBYU-bk19Ql3XjdwTq84lG"],
    "Physics": ["PLIt_q9LcM-9VTotDIeMenTnWLnRCIIlLX"],
    "Computer Science": [
      "PLPH7GpQi8xAQxusNEVWx8LUNjLQFyHzu9",
      "PLPH7GpQi8xATH2rWL9EXVj9WplqrJNo8A",
      "PLPH7GpQi8xASbQUDUJaP2dV5mb9gPlEya",
      "PLPH7GpQi8xASI-nqijDqo49ye7R3aNSbR"
    ]
  },
  "11": {
    "English": ["PLc_wLLc8Qe8SKDl4eyQdinviPs7etTb1J"],
    "Math": ["PLw-UVdmTDbsR_5HiGoLzCA-o4hodXUYdz"],
    "Urdu": [
      "PLFCdqs3nFY9K_dnO-ud7BlpPy2ci8F9uc",
      "PLw-UVdmTDbsTvG4tFUfY8FC2XudRAHibL"
    ],
    "Biology": ["PLU4bnJegRcxOHgw_JAlZ8cLDAozOJZdF1"],
    "Chemistry": ["PLUXt8wwMrTmlcoWtP2gN7LYFPzhCutS3u"],
    "Physics": ["PLYj8wd8ywKhYdeeO5W6Z8JUnBWAZ_8yGf"],
    "Computer Science": [
      "PLPH7GpQi8xARraji0jm37-zqXjp-x0szb",
      "PLPH7GpQi8xATP1DmH9-eYze3KdCBGvCjq",
      "PLPH7GpQi8xARn8Z3hmamp5VF2CMwzI2B1",
      "PLPH7GpQi8xATClq-1YftzX-YESIhHlvkE",
      "PLPH7GpQi8xAS887KCQNAY5D_FLkG9daKP",
      "PLPH7GpQi8xARIUXPPHJv6WnKEwQy5tdUN",
      "PLPH7GpQi8xATp7QuReGYuua2ZdjtihQZ2",
      "PLPH7GpQi8xASkGkDDasji-IHCvL8N5KVt",
      "PLPH7GpQi8xARqRihrykc5Hdtx6bHus_WP"
    ]
  },
  "12": {
    "English": ["PLc_wLLc8Qe8Q-lCL-Wn1stQ03MD1K3DuZ"],
    "Math": ["PLw-UVdmTDbsSU7eQBgAxJoz5kjWYz0iDk"],
    "Urdu": ["PLs3m97Aktebg-t7VXLUVfC5CZ4_r6viR0"],
    "Biology": ["PLPH7GpQi8xATI01GmIrAqI0DPuU7e-CAk"],
    "Chemistry": ["PLU4bnJegRcxOdD92_opVYTsdhO0hIRJnS"],
    "Physics": [
      "PLCfcL9yx6dwMDf1RoLsTQDQ3mc-J74bNJ",
      "PLCfcL9yx6dwPaSQGZyLHqwKU0RxO8Dy7P",
      "PLCfcL9yx6dwPw_-h2Ek7_2-q2cBsW5mAC",
      "PLCfcL9yx6dwMzOyji9MOkBcsthPjxmaei",
      "PLCfcL9yx6dwNTLVwxVjLgkKlqLrCgO0wK",
      "PLCfcL9yx6dwOFAY8BHdOlmDL9EVcLO6ln",
      "PLCfcL9yx6dwPRSKOam62l3kOwUUuosJLU"
    ],
    "Computer Science": [
      "PLPH7GpQi8xARBxwEkMN8mh2dp1fMs4dYB",
      "PLPH7GpQi8xAT1KX99ngW3hKa34k36xsKf",
      "PLPH7GpQi8xASYMWvpDLsmsT8GzOWiAiww",
      "PLPH7GpQi8xAR-boJKa7HFcuLE5tKN7iby",
      "PLPH7GpQi8xASX2cDOXRTw9UAXY_W2cxpm",
      "PLPH7GpQi8xAQgAsmDDUIqBFk-oOieqJNx",
      "PLPH7GpQi8xARrUceV3lKN4u-gFlb7aIvF",
      "PLPH7GpQi8xATEwjsaLebJ0Vy-n09FchsP",
      "PLPH7GpQi8xATWtSjFmp3dL4cxT0B5W7ba"
    ]
  }
};

// ===== helpers =====

// Get subject list for a grade (ensures General Maths present for 9 & 10)
function getSubjectsForGrade(grade) {
  const g = PLAYLIST_MAP[grade];
  if (!g) return ["English","Math","Physics","Chemistry","Biology","Computer Science","Urdu","General Maths"];
  const keys = Object.keys(g);
  if ((grade === '9' || grade === '10') && !keys.includes('General Maths')) keys.push('General Maths');
  return keys;
}

// Get playlist IDs array for a subject
function getPlaylistIds(grade, subject) {
  if (!grade || !subject) return null;
  const g = PLAYLIST_MAP[grade];
  if (!g) return null;
  const v = g[subject];
  if (!v) return null;
  return Array.isArray(v) ? v.slice() : [v];
}

// Fetch & merge videos from one or many playlists (dedupe by videoId)
async function fetchAllVideosFromPlaylists(playlistIds) {
  if (!playlistIds || (Array.isArray(playlistIds) && playlistIds.length === 0)) throw new Error('No playlistId provided');
  const ids = Array.isArray(playlistIds) ? playlistIds : [playlistIds];
  const all = [];
  const seen = new Set();

  // sequentially fetch each playlist to preserve order (you can change to parallel if desired)
  for (const pid of ids) {
    let pageToken = '';
    do {
      const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
      url.search = new URLSearchParams({
        part: 'snippet,contentDetails',
        playlistId: pid,
        maxResults: '50',
        pageToken,
        key: YOUTUBE_API_KEY
      });
      const res = await fetch(url.toString());
      const data = await res.json();
      if (data.error) throw new Error(data.error.message || 'YouTube API error');
      if (data.items && data.items.length) {
        for (const it of data.items) {
          const vid = it.contentDetails && it.contentDetails.videoId ? it.contentDetails.videoId : (it.snippet && it.snippet.resourceId && it.snippet.resourceId.videoId);
          if (!vid) continue;
          if (seen.has(vid)) continue;
          seen.add(vid);
          const thumb = (it.snippet && it.snippet.thumbnails && (it.snippet.thumbnails.medium || it.snippet.thumbnails.default)) ? (it.snippet.thumbnails.medium ? it.snippet.thumbnails.medium.url : it.snippet.thumbnails.default.url) : '';
          all.push({
            videoId: vid,
            title: it.snippet ? it.snippet.title : 'Untitled',
            description: it.snippet ? it.snippet.description : '',
            thumb
          });
        }
      }
      pageToken = data.nextPageToken || '';
    } while (pageToken);
  }
  return all;
}

// Export for pages
window.getSubjectsForGrade = getSubjectsForGrade;
window.getPlaylistIds = getPlaylistIds;
window.fetchAllPlaylistVideos = fetchAllVideosFromPlaylists;
window.PLAYLIST_MAP = PLAYLIST_MAP;
window.VOCATIONAL_MAP = VOCATIONAL_MAP;
