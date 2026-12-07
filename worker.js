// ============================================================================
// 異手同指 (That's Totally You) — Mode C Single Cloudflare Worker + Durable Object
// Serves Static Assets ([assets] -> ./public) + WebSocket GameRoom Durable Object
// ============================================================================

export const GAME_CONFIG = {
  ROOM_CODE_LEN: 4,
  ROOM_CODE_CHARS: "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
  MIN_PLAYERS_ORIGINAL: 3,
  MAX_PLAYERS_ORIGINAL: 12,
  MIN_PLAYERS_FELLOWSHIP: 4,
  MAX_PLAYERS_FELLOWSHIP: 20,
  COOP_TARGET_MATCHES: 9,
  COOP_DEFAULT_LIVES: 3,
  DEFAULT_FELLOWSHIP_LIVES: 2,
  DEFAULT_FELLOWSHIP_ROUNDS: 3,
  PROMPT_VOTE_SECONDS: 20,
  POINTING_SECONDS: 15,
  MAX_SWAPS_PER_TURN: 1,
  MAX_PLAYER_NAME_LEN: 14,
  POINTS_PER_MATCH: 100,
  STREAK_BONUS_PER_LEVEL: 25,
};

export const DEFAULT_PROMPTS = [
  // 日常吐槽 (everyday)
  { id: "e01", pack: "everyday", text: "邊個最有可能為咗免費食物而加入奇怪組織？" },
  { id: "e02", pack: "everyday", text: "邊個唱卡拉OK最認真，好似開緊紅館演唱會？" },
  { id: "e03", pack: "everyday", text: "邊個去旅行一定會帶漏牙刷或者差電線？" },
  { id: "e04", pack: "everyday", text: "邊個最有可能行街行到唔記得自己泊咗車喺邊？" },
  { id: "e05", pack: "everyday", text: "邊個最有可能撳咗鬧鐘五次都仲未起身？" },
  { id: "e06", pack: "everyday", text: "邊個最容易喺戲院睇感人電影喊到收唔到聲？" },
  { id: "e07", pack: "everyday", text: "邊個最有可能網購完唔記得自己買過乜？" },
  { id: "e08", pack: "everyday", text: "邊個開派對開到一半會突然好想返屋企瞓覺？" },
  { id: "e09", pack: "everyday", text: "邊個最有可能同陌生人傾計傾到變咗好朋友？" },
  { id: "e10", pack: "everyday", text: "邊個睇地圖導航都可以行錯反方向？" },
  { id: "e11", pack: "everyday", text: "邊個食自助餐最識回本、戰鬥力最高？" },
  { id: "e12", pack: "everyday", text: "邊個最有可能手機永遠得返 5% 電？" },
  { id: "e13", pack: "everyday", text: "邊個最容易喺餐廳望住餐牌十五分鐘都揀唔到？" },
  { id: "e14", pack: "everyday", text: "邊個最有可能幫自己啲植物或者電器改名？" },
  { id: "e15", pack: "everyday", text: "邊個最有可能喺咖啡店坐足成日但只係飲咗半杯？" },
  { id: "e16", pack: "everyday", text: "邊個最容易比街邊得意貓狗吸引到行唔郁？" },
  { id: "e17", pack: "everyday", text: "邊個最有可能煮公仔麵都會煮到燶？" },
  { id: "e18", pack: "everyday", text: "邊個影大合照永遠係表情最浮誇嗰個？" },
  { id: "e19", pack: "everyday", text: "邊個最有可能買咗健身會籍但一年去唔夠三次？" },
  { id: "e20", pack: "everyday", text: "邊個喺 WhatsApp 群組最鍾意「已讀唔回」或者淨係俾個 Emoji？" },
  { id: "e21", pack: "everyday", text: "邊個最有可能出街著錯左右兩隻唔同色嘅襪？" },
  { id: "e22", pack: "everyday", text: "邊個最鍾意食辣但食完又滿頭大汗？" },
  { id: "e23", pack: "everyday", text: "邊個最有可能記錯好朋友嘅生日？" },
  { id: "e24", pack: "everyday", text: "邊個講爛笑話自己會笑得最大聲？" },
  { id: "e25", pack: "everyday", text: "邊個最有可能去超級市場買支水，結果推咗成車零食出嚟？" },
  { id: "e26", pack: "everyday", text: "邊個最容易喺重要場合突然忍唔住笑？" },
  { id: "e27", pack: "everyday", text: "邊個最有可能一邊行路一邊睇電話差啲撞到燈柱？" },
  { id: "e28", pack: "everyday", text: "邊個最鍾意囤積紙袋同外賣餐具，覺得「遲早有用」？" },
  { id: "e29", pack: "everyday", text: "邊個最有可能睇鬼片全程遮住對眼但又話好睇？" },
  { id: "e30", pack: "everyday", text: "邊個係最快幫朋友解決電腦或手機問題嘅 IT 救星？" },
  // 團契生活 (fellowship)
  { id: "f01", pack: "fellowship", text: "邊個最有可能聚會遲到但手上拎住杯珍珠奶茶？" },
  { id: "f02", pack: "fellowship", text: "邊個最有可能喺退修營半夜偷食杯麵？" },
  { id: "f03", pack: "fellowship", text: "邊個玩破冰遊戲最容易笑到講唔出嘢？" },
  { id: "f04", pack: "fellowship", text: "邊個最有可能查經查到一半突然問一個勁哲學嘅問題？" },
  { id: "f05", pack: "fellowship", text: "邊個係最快主動同新朋友傾計、破冰零尷尬嘅人？" },
  { id: "f06", pack: "fellowship", text: "邊個最有可能帶齊紙巾、消毒搓手液同膠布出街？" },
  { id: "f07", pack: "fellowship", text: "邊個喺聚會食飯時間最主動幫大家夾餸同斟茶？" },
  { id: "f08", pack: "fellowship", text: "邊個最有可能記晒大家嘅飲食禁忌同唔食乜？" },
  { id: "f09", pack: "fellowship", text: "邊個唱詩歌最容易投入到閉起雙眼高舉雙手？" },
  { id: "f10", pack: "fellowship", text: "邊個最有可能喺小組分享講講下變咗棟篤笑？" },
  { id: "f11", pack: "fellowship", text: "邊個最有可能做司儀或者活動主持都完全唔怯場？" },
  { id: "f12", pack: "fellowship", text: "邊個喺退修營最容易早起睇日出？" },
  { id: "f13", pack: "fellowship", text: "邊個最有可能喺團契影相嗰陣負責揸機兼指導 Pose？" },
  { id: "f14", pack: "fellowship", text: "邊個最有可能記住晒上年團契去邊度燒烤同食過乜？" },
  { id: "f15", pack: "fellowship", text: "邊個係最可靠、叫佢幫手搬嘢一定第一時間出現嘅人？" },
  { id: "f16", pack: "fellowship", text: "邊個最有可能喺小組祈禱嗰陣講得好長好詳細？" },
  { id: "f17", pack: "fellowship", text: "邊個玩桌遊最容易激動到企起身拍枱？" },
  { id: "f18", pack: "fellowship", text: "邊個最有可能主動提議「陣間聚會完一齊去食糖水」？" },
  { id: "f19", pack: "fellowship", text: "邊個最有可能每次活動都帶相機或者腳架？" },
  { id: "f20", pack: "fellowship", text: "邊個係最快喺群組覆「+1」報名參加活動嘅人？" },
  { id: "f21", pack: "fellowship", text: "邊個最有可能喺營會玩集體遊戲玩到最認真、想拎冠軍？" },
  { id: "f22", pack: "fellowship", text: "邊個最有可能默默幫大家執好啲櫈同收好垃圾？" },
  { id: "f23", pack: "fellowship", text: "邊個最有可能喺分享環節帶頭令全場氣氛溫馨起來？" },
  { id: "f24", pack: "fellowship", text: "邊個最有可能帶一大袋零食嚟聚會請大家食？" },
  { id: "f25", pack: "fellowship", text: "邊個最有可能去行山團契行到一半話「不如搵間茶記坐下」？" },
  // 腦洞大開 (wild)
  { id: "w01", pack: "wild", text: "邊個最有可能喺荒島生存到最後？" },
  { id: "w02", pack: "wild", text: "邊個最有可能被外星人捉走，但傾計傾到同佢哋變咗朋友？" },
  { id: "w03", pack: "wild", text: "邊個最有可能中六合彩頭獎之後第二日照常返工？" },
  { id: "w04", pack: "wild", text: "如果穿越去古代，邊個最有可能靠現代知識做到大官？" },
  { id: "w05", pack: "wild", text: "如果喪屍爆發，邊個會係隊伍入面嘅戰術指揮官？" },
  { id: "w06", pack: "wild", text: "邊個最有可能唔小心撳錯掣而拯救咗世界？" },
  { id: "w07", pack: "wild", text: "如果可以有一種超能力，邊個最有可能揀「瞬間移動」只係為咗唔使返工遲到？" },
  { id: "w08", pack: "wild", text: "邊個最有可能參加野外求生真人騷但第一個問「有冇 Wi-Fi」？" },
  { id: "w09", pack: "wild", text: "邊個最有可能喺十年後成為知名 YouTuber 或 Podcast 主持？" },
  { id: "w10", pack: "wild", text: "如果世界末日只可以帶三樣嘢，邊個會帶零食多過工具？" },
  { id: "w11", pack: "wild", text: "邊個最有可能寫一本關於自己日常搞笑經歷嘅暢銷書？" },
  { id: "w12", pack: "wild", text: "邊個最有可能喺太空站入面最快適應無重力生活？" },
  { id: "w13", pack: "wild", text: "邊個最有可能因為好奇而打開神秘寶箱觸發機關？" },
  { id: "w14", pack: "wild", text: "如果開一間主題咖啡店，邊個最有可能係幕後大老闆？" },
  { id: "w15", pack: "wild", text: "邊個最有可能喺偵探電影入面一眼睇穿誰是真兇？" },
  { id: "w16", pack: "wild", text: "如果動物突然識講人話，邊個會第一時間搵隔離屋隻狗傾計？" },
  { id: "w17", pack: "wild", text: "邊個最有可能喺電視問答比賽贏到一百萬獎金？" },
  { id: "w18", pack: "wild", text: "邊個最有可能發明一樣好搞笑但又真係賣到斷市嘅產品？" },
  { id: "w19", pack: "wild", text: "邊個最有可能喺奇幻世界入面係專職補血嘅治癒師？" },
  { id: "w20", pack: "wild", text: "邊個最有可能誤打誤撞成為咗某個冷門比賽嘅世界冠軍？" },
];

export function shuffleArray(arr, rng = Math.random) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function sanitizeText(str, maxLen = 120) {
  if (typeof str !== "string") return "";
  return str.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
}

export function generateRoomCode(rng = Math.random) {
  const chars = GAME_CONFIG.ROOM_CODE_CHARS;
  let out = "";
  for (let i = 0; i < GAME_CONFIG.ROOM_CODE_LEN; i++) {
    out += chars[Math.floor(rng() * chars.length)];
  }
  return out;
}

export function generateId(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

// ============================================================================
// Pure Authoritative Game Engine (Shared by Durable Object & Headless QA)
// ============================================================================
export class GameEngine {
  constructor(roomCode, hostToken, rng = Math.random) {
    this.rng = rng;
    this.state = {
      roomCode,
      hostToken,
      phase: "LOBBY", // LOBBY | PAIRING | PICK_PROMPT | POINTING | REVEAL | SETTLEMENT
      settings: {
        gameMode: "original", // original | fellowship | coop2p
        fellowshipRule: "lives", // lives | points
        fellowshipLives: GAME_CONFIG.DEFAULT_FELLOWSHIP_LIVES,
        totalRounds: GAME_CONFIG.DEFAULT_FELLOWSHIP_ROUNDS,
        coopTarget: GAME_CONFIG.COOP_TARGET_MATCHES,
        coopLives: GAME_CONFIG.COOP_DEFAULT_LIVES,
        coopHardMode: false,
        enabledPacks: ["everyday", "fellowship", "wild"],
      },
      players: [], // { id, name, avatar, isOffline, connected }
      teams: [],   // { id, number, playerAId, playerBId, alive, lives, score, matches, streak, maxStreak }
      prompts: DEFAULT_PROMPTS.map((p) => ({ ...p })),
      usedPromptIds: [],
      deckRecycledCount: 0,
      roundNumber: 1,
      currentRoundTeamIds: [],
      turnIndex: 0,
      replayNotice: false,
      turn: null, // { teamId, candidates: [prompt, prompt?], votes: { [playerId]: 0|1 }, swapUsed: false, chosenPrompt: null, choices: { A: null|'A'|'B', B: null|'A'|'B' }, result: null }
      history: [],
      coopOutcome: null, // 'victory' | 'defeat' | null
      updatedAt: Date.now(),
    };
  }

  static fromJSON(data, rng = Math.random) {
    const engine = new GameEngine(data.roomCode, data.hostToken, rng);
    engine.state = data;
    return engine;
  }

  addPlayer({ id, name, avatar = "😊", isOffline = false }) {
    const cleanName = sanitizeText(name, GAME_CONFIG.MAX_PLAYER_NAME_LEN);
    if (!cleanName) return { ok: false, error: "請輸入團友暱稱" };

    // Reconnect existing player by ID
    if (id) {
      const existing = this.state.players.find((p) => p.id === id);
      if (existing) {
        existing.connected = !isOffline;
        existing.avatar = sanitizeText(avatar, 8) || existing.avatar;
        this.touch();
        return { ok: true, player: existing, reconnected: true };
      }
    }

    if (this.state.phase !== "LOBBY") {
      return { ok: false, error: "遊戲已經開始，請等下一局再加入，或喺旁觀畫面一齊睇！" };
    }

    const maxP =
      this.state.settings.gameMode === "original"
        ? GAME_CONFIG.MAX_PLAYERS_ORIGINAL
        : this.state.settings.gameMode === "coop2p"
        ? 2
        : GAME_CONFIG.MAX_PLAYERS_FELLOWSHIP;

    if (this.state.players.length >= maxP) {
      return { ok: false, error: `呢個模式最多支援 ${maxP} 位玩家` };
    }

    // Deduplicate name cleanly
    let finalName = cleanName;
    let suffix = 2;
    while (this.state.players.some((p) => p.name.toLowerCase() === finalName.toLowerCase())) {
      finalName = `${cleanName.slice(0, GAME_CONFIG.MAX_PLAYER_NAME_LEN - 2)}#${suffix++}`;
    }

    const player = {
      id: id || generateId("p"),
      name: finalName,
      avatar: sanitizeText(avatar, 8) || "😊",
      isOffline: Boolean(isOffline),
      connected: !isOffline,
    };
    this.state.players.push(player);
    this.touch();
    return { ok: true, player, reconnected: false };
  }

  removePlayer(playerId) {
    if (this.state.phase !== "LOBBY") {
      return { ok: false, error: "遊戲進行中未能移除玩家，請先返回大堂" };
    }
    const idx = this.state.players.findIndex((p) => p.id === playerId);
    if (idx === -1) return { ok: false, error: "搵唔到該玩家" };
    this.state.players.splice(idx, 1);
    this.touch();
    return { ok: true };
  }

  setPlayerConnected(playerId, connected) {
    const p = this.state.players.find((x) => x.id === playerId);
    if (p && !p.isOffline) {
      p.connected = Boolean(connected);
      this.touch();
    }
  }

  updateSettings(patch) {
    if (!patch || typeof patch !== "object") return { ok: false, error: "設定格式錯誤" };
    const s = this.state.settings;
    if (["original", "fellowship", "coop2p"].includes(patch.gameMode)) s.gameMode = patch.gameMode;
    if (["lives", "points"].includes(patch.fellowshipRule)) s.fellowshipRule = patch.fellowshipRule;
    if (Number.isInteger(patch.fellowshipLives) && patch.fellowshipLives >= 1 && patch.fellowshipLives <= 5) {
      s.fellowshipLives = patch.fellowshipLives;
    }
    if (Number.isInteger(patch.totalRounds) && patch.totalRounds >= 1 && patch.totalRounds <= 10) {
      s.totalRounds = patch.totalRounds;
    }
    if (Number.isInteger(patch.coopTarget) && patch.coopTarget >= 3 && patch.coopTarget <= 20) {
      s.coopTarget = patch.coopTarget;
    }
    if (Number.isInteger(patch.coopLives) && patch.coopLives >= 1 && patch.coopLives <= 5) {
      s.coopLives = patch.coopLives;
    }
    if (typeof patch.coopHardMode === "boolean") s.coopHardMode = patch.coopHardMode;
    if (Array.isArray(patch.enabledPacks) && patch.enabledPacks.length > 0) {
      s.enabledPacks = patch.enabledPacks.filter((k) => typeof k === "string" && k.length > 0);
    }
    this.touch();
    return { ok: true };
  }

  updatePrompts(newPrompts) {
    if (!Array.isArray(newPrompts) || newPrompts.length < 4) {
      return { ok: false, error: "題庫最少需要 4 條題目" };
    }
    const cleaned = [];
    const seen = new Set();
    for (let i = 0; i < newPrompts.length; i++) {
      const item = newPrompts[i];
      const text = sanitizeText(typeof item === "string" ? item : item?.text, 140);
      if (!text || seen.has(text)) continue;
      seen.add(text);
      const pack = sanitizeText(typeof item === "object" && item?.pack ? item.pack : "custom", 24) || "custom";
      const id = sanitizeText(typeof item === "object" && item?.id ? item.id : `c${i + 1}`, 32) || `c${i + 1}`;
      cleaned.push({ id, pack, text });
    }
    if (cleaned.length < 4) {
      return { ok: false, error: "有效不重複題目不足 4 條" };
    }
    this.state.prompts = cleaned;
    this.state.usedPromptIds = [];
    const availablePacks = [...new Set(cleaned.map((p) => p.pack))];
    if (!this.state.settings.enabledPacks.some((p) => availablePacks.includes(p))) {
      this.state.settings.enabledPacks = availablePacks;
    }
    this.touch();
    return { ok: true, count: cleaned.length };
  }

  generateTeams() {
    const mode = this.state.settings.gameMode;
    const players = this.state.players;

    if (mode === "coop2p") {
      if (players.length !== 2) {
        return { ok: false, error: "2人合作模式需要剛好 2 位玩家" };
      }
      this.state.teams = [
        {
          id: "team_1",
          number: 1,
          playerAId: players[0].id,
          playerBId: players[1].id,
          alive: true,
          lives: this.state.settings.coopLives,
          score: 0,
          matches: 0,
          streak: 0,
          maxStreak: 0,
        },
      ];
    } else if (mode === "original") {
      if (players.length < GAME_CONFIG.MIN_PLAYERS_ORIGINAL) {
        return { ok: false, error: `原版雙重配對最少需要 ${GAME_CONFIG.MIN_PLAYERS_ORIGINAL} 位玩家` };
      }
      // Circular pairing on shuffled players guarantees every player gets 2 distinct partners, no self/duplicate pairs
      const shuffled = shuffleArray(players, this.rng);
      const rawPairs = [];
      for (let i = 0; i < shuffled.length; i++) {
        const a = shuffled[i];
        const b = shuffled[(i + 1) % shuffled.length];
        rawPairs.push([a.id, b.id]);
      }
      const orderedPairs = shuffleArray(rawPairs, this.rng);
      this.state.teams = orderedPairs.map((pair, idx) => ({
        id: `team_${idx + 1}`,
        number: idx + 1,
        playerAId: pair[0],
        playerBId: pair[1],
        alive: true,
        lives: 1,
        score: 0,
        matches: 0,
        streak: 0,
        maxStreak: 0,
      }));
    } else {
      // fellowship fixed pairs
      if (players.length < GAME_CONFIG.MIN_PLAYERS_FELLOWSHIP) {
        return { ok: false, error: `團契固定拍檔賽最少需要 ${GAME_CONFIG.MIN_PLAYERS_FELLOWSHIP} 位玩家` };
      }
      if (players.length % 2 !== 0) {
        return { ok: false, error: "固定拍檔賽需要雙數玩家（可加入一位現場團友，或轉用「原版雙重配對」支援單數人！）" };
      }
      const shuffled = shuffleArray(players, this.rng);
      const lives = this.state.settings.fellowshipRule === "lives" ? this.state.settings.fellowshipLives : 99;
      const teams = [];
      for (let i = 0; i < shuffled.length; i += 2) {
        teams.push({
          id: `team_${teams.length + 1}`,
          number: teams.length + 1,
          playerAId: shuffled[i].id,
          playerBId: shuffled[i + 1].id,
          alive: true,
          lives,
          score: 0,
          matches: 0,
          streak: 0,
          maxStreak: 0,
        });
      }
      this.state.teams = teams;
    }

    this.state.phase = "PAIRING";
    this.state.roundNumber = 1;
    this.state.history = [];
    this.state.usedPromptIds = [];
    this.state.deckRecycledCount = 0;
    this.state.coopOutcome = null;
    this.state.replayNotice = false;
    this.touch();
    return { ok: true, teams: this.state.teams };
  }

  startMatch() {
    if (this.state.teams.length === 0) {
      const res = this.generateTeams();
      if (!res.ok) return res;
    }
    this.state.roundNumber = 1;
    this.state.currentRoundTeamIds = this.state.teams.filter((t) => t.alive).map((t) => t.id);
    this.state.turnIndex = 0;
    this.state.replayNotice = false;
    return this.prepareTurn();
  }

  drawUnusedPrompts(count) {
    const enabled = new Set(this.state.settings.enabledPacks);
    let pool = this.state.prompts.filter((p) => enabled.has(p.pack));
    if (pool.length < count) {
      pool = this.state.prompts.slice();
    }
    const usedSet = new Set(this.state.usedPromptIds);
    let available = pool.filter((p) => !usedSet.has(p.id));

    if (available.length < count) {
      // Deck exhausted -> recycle cleanly
      this.state.usedPromptIds = [];
      this.state.deckRecycledCount += 1;
      available = pool.slice();
    }

    const picked = shuffleArray(available, this.rng).slice(0, count);
    for (const p of picked) {
      this.state.usedPromptIds.push(p.id);
    }
    return picked;
  }

  prepareTurn() {
    const teamId = this.state.currentRoundTeamIds[this.state.turnIndex];
    const team = this.state.teams.find((t) => t.id === teamId);
    if (!team) {
      this.state.phase = "SETTLEMENT";
      this.touch();
      return { ok: true };
    }

    const isCoopHard = this.state.settings.gameMode === "coop2p" && this.state.settings.coopHardMode;
    const candidates = this.drawUnusedPrompts(isCoopHard ? 1 : 2);

    if (isCoopHard) {
      this.state.phase = "POINTING";
      this.state.turn = {
        teamId: team.id,
        candidates,
        votes: {},
        swapUsed: true,
        chosenPrompt: candidates[0],
        choices: { A: null, B: null },
        result: null,
      };
    } else {
      this.state.phase = "PICK_PROMPT";
      this.state.turn = {
        teamId: team.id,
        candidates,
        votes: {},
        swapUsed: false,
        chosenPrompt: null,
        choices: { A: null, B: null },
        result: null,
      };
    }
    this.touch();
    return { ok: true };
  }

  votePrompt(playerId, index) {
    if (this.state.phase !== "PICK_PROMPT" || !this.state.turn) {
      return { ok: false, error: "而家唔係揀題目階段" };
    }
    if (index !== 0 && index !== 1) return { ok: false, error: "無效題目選項" };
    const team = this.state.teams.find((t) => t.id === this.state.turn.teamId);
    // In multi-player modes, Hot Seat pair shouldn't vote on their own prompt; in 2p coop they DO pick!
    if (
      this.state.settings.gameMode !== "coop2p" &&
      team &&
      (playerId === team.playerAId || playerId === team.playerBId)
    ) {
      return { ok: false, error: "答題位拍檔唔可以自己投票揀題，交俾台下決定！" };
    }
    this.state.turn.votes[playerId] = index;
    this.touch();
    return { ok: true };
  }

  swapPrompt(index) {
    if (this.state.phase !== "PICK_PROMPT" || !this.state.turn) {
      return { ok: false, error: "而家唔係揀題目階段" };
    }
    if (this.state.turn.swapUsed) {
      return { ok: false, error: "今個回合已經換過一次題目" };
    }
    if (index !== 0 && index !== 1) return { ok: false, error: "無效題目索引" };
    const [replacement] = this.drawUnusedPrompts(1);
    this.state.turn.candidates[index] = replacement;
    this.state.turn.swapUsed = true;
    // Official rule: if you swap a card, you MUST play the newly drawn prompt!
    this.state.turn.chosenPrompt = replacement;
    this.state.phase = "POINTING";
    this.touch();
    return { ok: true, chosenPrompt: replacement };
  }

  selectPrompt(index) {
    if (this.state.phase !== "PICK_PROMPT" || !this.state.turn) {
      return { ok: false, error: "而家唔係揀題目階段" };
    }
    if (index !== 0 && index !== 1) return { ok: false, error: "無效題目選項" };
    const chosen = this.state.turn.candidates[index];
    if (!chosen) return { ok: false, error: "題目不存在" };
    this.state.turn.chosenPrompt = chosen;
    this.state.phase = "POINTING";
    this.touch();
    return { ok: true, chosenPrompt: chosen };
  }

  submitChoice(playerId, target, isHostOverride = false) {
    if (this.state.phase !== "POINTING" || !this.state.turn) {
      return { ok: false, error: "而家唔係指認階段" };
    }
    if (target !== "A" && target !== "B") {
      return { ok: false, error: "無效指認目標" };
    }
    const team = this.state.teams.find((t) => t.id === this.state.turn.teamId);
    if (!team) return { ok: false, error: "搵唔到當前隊伍" };

    let slot = null;
    if (playerId === team.playerAId || (isHostOverride && playerId === "A")) slot = "A";
    else if (playerId === team.playerBId || (isHostOverride && playerId === "B")) slot = "B";
    else return { ok: false, error: "只有答題位嘅兩位拍檔可以作答" };

    // Atomic lock: non-host cannot overwrite once locked
    if (this.state.turn.choices[slot] !== null && !isHostOverride) {
      return { ok: false, error: "你已經鎖定咗答案，唔可以更改！" };
    }

    this.state.turn.choices[slot] = target;

    // Check if both locked -> atomic transition to REVEAL
    if (this.state.turn.choices.A !== null && this.state.turn.choices.B !== null) {
      this.resolveTurn();
    } else {
      this.touch();
    }
    return { ok: true, phase: this.state.phase };
  }

  resolveTurn() {
    const turn = this.state.turn;
    const team = this.state.teams.find((t) => t.id === turn.teamId);
    const choiceA = turn.choices.A;
    const choiceB = turn.choices.B;
    const matched = choiceA === choiceB;
    const pointedAtPlayerId = matched ? (choiceA === "A" ? team.playerAId : team.playerBId) : null;

    if (matched) {
      team.matches += 1;
      team.streak += 1;
      if (team.streak > team.maxStreak) team.maxStreak = team.streak;
      const bonus = Math.max(0, team.streak - 1) * GAME_CONFIG.STREAK_BONUS_PER_LEVEL;
      team.score += GAME_CONFIG.POINTS_PER_MATCH + bonus;
    } else {
      team.streak = 0;
      const mode = this.state.settings.gameMode;
      const isPointsMode = mode === "fellowship" && this.state.settings.fellowshipRule === "points";
      if (!isPointsMode) {
        team.lives = Math.max(0, team.lives - 1);
        if (team.lives <= 0) {
          team.alive = false;
        }
      }
    }

    turn.result = {
      matched,
      choiceA,
      choiceB,
      pointedAtPlayerId,
      teamAliveAfter: team.alive,
      teamLivesAfter: team.lives,
      teamScoreAfter: team.score,
    };

    this.state.history.push({
      round: this.state.roundNumber,
      teamId: team.id,
      teamNumber: team.number,
      playerAId: team.playerAId,
      playerBId: team.playerBId,
      promptText: turn.chosenPrompt?.text || "",
      choiceA,
      choiceB,
      matched,
    });

    this.state.phase = "REVEAL";
    this.touch();
  }

  nextTurn() {
    if (this.state.phase !== "REVEAL") {
      return { ok: false, error: "請先完成本局揭曉" };
    }

    const mode = this.state.settings.gameMode;
    this.state.replayNotice = false;

    // Mode 1: 2-Player Co-op
    if (mode === "coop2p") {
      const team = this.state.teams[0];
      if (team.matches >= this.state.settings.coopTarget) {
        this.state.coopOutcome = "victory";
        this.state.phase = "SETTLEMENT";
        this.touch();
        return { ok: true };
      }
      if (team.lives <= 0) {
        this.state.coopOutcome = "defeat";
        this.state.phase = "SETTLEMENT";
        this.touch();
        return { ok: true };
      }
      this.state.roundNumber += 1;
      this.state.turnIndex = 0;
      return this.prepareTurn();
    }

    // Advance within current round
    this.state.turnIndex += 1;
    if (this.state.turnIndex < this.state.currentRoundTeamIds.length) {
      return this.prepareTurn();
    }

    // End of round evaluation
    const isPointsMode = mode === "fellowship" && this.state.settings.fellowshipRule === "points";
    if (isPointsMode) {
      if (this.state.roundNumber >= this.state.settings.totalRounds) {
        this.state.phase = "SETTLEMENT";
        this.touch();
        return { ok: true };
      }
      this.state.roundNumber += 1;
      this.state.currentRoundTeamIds = this.state.teams.map((t) => t.id);
      this.state.turnIndex = 0;
      return this.prepareTurn();
    }

    // Elimination / Lives Mode
    const surviving = this.state.teams.filter((t) => t.alive);
    if (surviving.length === 1) {
      this.state.phase = "SETTLEMENT";
      this.touch();
      return { ok: true };
    }
    if (surviving.length === 0) {
      // Official All-Out Replay rule: revive all teams that participated in THIS round
      for (const tid of this.state.currentRoundTeamIds) {
        const t = this.state.teams.find((x) => x.id === tid);
        if (t) {
          t.alive = true;
          t.lives = 1;
        }
      }
      this.state.replayNotice = true;
      this.state.turnIndex = 0;
      return this.prepareTurn();
    }

    // 2+ teams survive -> Next Round
    this.state.roundNumber += 1;
    this.state.currentRoundTeamIds = surviving.map((t) => t.id);
    this.state.turnIndex = 0;
    return this.prepareTurn();
  }

  // Host Overrides
  hostSkipTurn() {
    if (!["PICK_PROMPT", "POINTING", "REVEAL"].includes(this.state.phase)) {
      return { ok: false, error: "目前階段無法跳過回合" };
    }
    if (this.state.phase === "REVEAL") return this.nextTurn();
    // Skip without penalizing current team
    this.state.turnIndex += 1;
    if (this.state.turnIndex < this.state.currentRoundTeamIds.length) {
      return this.prepareTurn();
    }
    // End of round check
    const mode = this.state.settings.gameMode;
    if (mode === "coop2p") {
      this.state.turnIndex = 0;
      return this.prepareTurn();
    }
    const isPointsMode = mode === "fellowship" && this.state.settings.fellowshipRule === "points";
    if (isPointsMode) {
      if (this.state.roundNumber >= this.state.settings.totalRounds) {
        this.state.phase = "SETTLEMENT";
        this.touch();
        return { ok: true };
      }
      this.state.roundNumber += 1;
      this.state.turnIndex = 0;
      return this.prepareTurn();
    }
    const surviving = this.state.teams.filter((t) => t.alive);
    if (surviving.length <= 1) {
      this.state.phase = "SETTLEMENT";
      this.touch();
      return { ok: true };
    }
    this.state.roundNumber += 1;
    this.state.currentRoundTeamIds = surviving.map((t) => t.id);
    this.state.turnIndex = 0;
    return this.prepareTurn();
  }

  hostEditTeam(teamId, patch) {
    const t = this.state.teams.find((x) => x.id === teamId);
    if (!t) return { ok: false, error: "搵唔到隊伍" };
    if (typeof patch.score === "number" && Number.isFinite(patch.score)) {
      t.score = Math.max(0, Math.round(patch.score));
    }
    if (typeof patch.lives === "number" && Number.isFinite(patch.lives)) {
      t.lives = Math.max(0, Math.round(patch.lives));
      t.alive = t.lives > 0;
    }
    if (typeof patch.alive === "boolean") {
      t.alive = patch.alive;
      if (t.alive && t.lives <= 0) t.lives = 1;
      if (!t.alive) t.lives = 0;
    }
    this.touch();
    return { ok: true };
  }

  hostJumpSettlement() {
    this.state.phase = "SETTLEMENT";
    this.touch();
    return { ok: true };
  }

  hostResetToLobby() {
    this.state.phase = "LOBBY";
    this.state.teams = [];
    this.state.turn = null;
    this.state.currentRoundTeamIds = [];
    this.state.turnIndex = 0;
    this.state.roundNumber = 1;
    this.state.history = [];
    this.state.replayNotice = false;
    this.state.coopOutcome = null;
    this.touch();
    return { ok: true };
  }

  // Public sanitized view (redacts hostToken and hidden choices during POINTING)
  getPublicState(viewerPlayerId = null) {
    const s = this.state;
    let safeTurn = null;
    if (s.turn) {
      const team = s.teams.find((t) => t.id === s.turn.teamId);
      const isReveal = s.phase === "REVEAL";
      const mySlot =
        team && viewerPlayerId === team.playerAId
          ? "A"
          : team && viewerPlayerId === team.playerBId
          ? "B"
          : null;

      safeTurn = {
        teamId: s.turn.teamId,
        candidates: s.turn.candidates,
        votes: s.turn.votes,
        swapUsed: s.turn.swapUsed,
        chosenPrompt: s.turn.chosenPrompt,
        lockedA: s.turn.choices.A !== null,
        lockedB: s.turn.choices.B !== null,
        myChoice: mySlot ? s.turn.choices[mySlot] : null,
        choices: isReveal ? s.turn.choices : null,
        result: isReveal ? s.turn.result : null,
      };
    }

    return {
      roomCode: s.roomCode,
      phase: s.phase,
      settings: s.settings,
      players: s.players,
      teams: s.teams,
      promptCount: s.prompts.length,
      usedPromptCount: s.usedPromptIds.length,
      deckRecycledCount: s.deckRecycledCount,
      roundNumber: s.roundNumber,
      currentRoundTeamIds: s.currentRoundTeamIds,
      turnIndex: s.turnIndex,
      replayNotice: s.replayNotice,
      turn: safeTurn,
      history: s.history.slice(-12),
      coopOutcome: s.coopOutcome,
      updatedAt: s.updatedAt,
    };
  }

  touch() {
    this.state.updatedAt = Date.now();
  }
}

// ============================================================================
// Cloudflare Durable Object: GameRoom
// ============================================================================
export class GameRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.sessions = new Map(); // ws -> { role: 'host'|'player', playerId: string|null }
    this.engine = null;
    this._loadPromise = null;
    this._writeQueue = Promise.resolve();
  }

  async ensureLoaded(roomCode = "ROOM") {
    if (this.engine) return this.engine;
    if (!this._loadPromise) {
      this._loadPromise = (async () => {
        const saved = await this.state.storage.get("room_state");
        if (saved) {
          this.engine = GameEngine.fromJSON(saved);
        } else {
          this.engine = new GameEngine(roomCode, generateId("host"));
          await this.persist();
        }
        return this.engine;
      })().finally(() => {
        this._loadPromise = null;
      });
    }
    return this._loadPromise;
  }

  persist() {
    if (!this.engine) return Promise.resolve();
    const snapshot = JSON.parse(JSON.stringify(this.engine.state));
    this._writeQueue = this._writeQueue
      .then(() => this.state.storage.put("room_state", snapshot))
      .catch(() => {});
    return this._writeQueue;
  }

  cleanupSession(ws, meta, shouldBroadcast = true) {
    if (!this.sessions.has(ws)) return;
    this.sessions.delete(ws);
    if (meta && meta.playerId && this.engine) {
      let stillConnected = false;
      for (const otherMeta of this.sessions.values()) {
        if (otherMeta.playerId === meta.playerId) {
          stillConnected = true;
          break;
        }
      }
      if (!stillConnected) {
        this.engine.setPlayerConnected(meta.playerId, false);
        if (shouldBroadcast) this.broadcast();
      }
    }
  }

  broadcast() {
    if (!this.engine) return;
    for (const [ws, meta] of [...this.sessions.entries()]) {
      try {
        const payload = {
          type: "state",
          state: this.engine.getPublicState(meta.playerId),
        };
        if (meta.role === "host") {
          payload.prompts = this.engine.state.prompts;
        }
        ws.send(JSON.stringify(payload));
      } catch (_err) {
        this.cleanupSession(ws, meta, false);
      }
    }
  }

  sendTo(ws, obj) {
    try {
      ws.send(JSON.stringify(obj));
    } catch (_err) {
      const meta = this.sessions.get(ws);
      this.cleanupSession(ws, meta, false);
    }
  }

  async fetch(request) {
    const url = new URL(request.url);

    // Internal init endpoint called by Worker on room creation
    if (url.pathname === "/init" && request.method === "POST") {
      const { roomCode } = await request.json();
      const hostToken = generateId("host");
      this.engine = new GameEngine(roomCode, hostToken);
      await this.persist();
      return Response.json({ roomCode, hostToken });
    }

    // WebSocket upgrade
    if (request.headers.get("Upgrade")?.toLowerCase() === "websocket") {
      const roomCode = (url.searchParams.get("room") || "ROOM").toUpperCase();
      await this.ensureLoaded(roomCode);

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();

      const roleParam = url.searchParams.get("role");
      const tokenParam = url.searchParams.get("token");
      const isHost = roleParam === "host" && tokenParam && tokenParam === this.engine.state.hostToken;

      const meta = {
        role: isHost ? "host" : "player",
        playerId: null,
      };
      this.sessions.set(server, meta);

      server.addEventListener("message", async (event) => {
        try {
          const msg = JSON.parse(event.data);
          await this.handleMessage(server, meta, msg);
        } catch (_err) {
          this.sendTo(server, { type: "error", message: "訊息格式無效" });
        }
      });

      const cleanup = () => this.cleanupSession(server, meta, true);

      server.addEventListener("close", cleanup);
      server.addEventListener("error", cleanup);

      // Send initial snapshot immediately
      this.sendTo(server, {
        type: "welcome",
        role: meta.role,
        state: this.engine.getPublicState(null),
        prompts: meta.role === "host" ? this.engine.state.prompts : undefined,
      });

      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response("Not Found", { status: 404 });
  }

  async handleMessage(ws, meta, msg) {
    if (!msg || typeof msg.type !== "string") return;

    if (msg.type === "ping") {
      this.sendTo(ws, { type: "pong", ts: Date.now() });
      return;
    }

    const isHost = meta.role === "host";
    let res = { ok: false, error: "未知指令" };

    switch (msg.type) {
      case "join": {
        res = this.engine.addPlayer({
          id: msg.playerId,
          name: msg.name,
          avatar: msg.avatar,
          isOffline: false,
        });
        if (res.ok) {
          meta.playerId = res.player.id;
          this.sendTo(ws, { type: "joined", player: res.player });
        }
        break;
      }
      case "vote_prompt": {
        if (!meta.playerId) {
          res = { ok: false, error: "請先輸入暱稱加入房間" };
        } else {
          res = this.engine.votePrompt(meta.playerId, msg.index);
        }
        break;
      }
      case "submit_choice": {
        if (!meta.playerId) {
          res = { ok: false, error: "請先輸入暱稱加入房間" };
        } else {
          res = this.engine.submitChoice(meta.playerId, msg.target, false);
        }
        break;
      }
      // Host-only commands
      case "host_add_offline_player": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.addPlayer({ name: msg.name, avatar: msg.avatar || "🧑", isOffline: true });
        break;
      }
      case "host_remove_player": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.removePlayer(msg.playerId);
        break;
      }
      case "host_update_settings": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.updateSettings(msg.settings);
        break;
      }
      case "host_update_prompts": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.updatePrompts(msg.prompts);
        break;
      }
      case "host_generate_teams": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.generateTeams();
        break;
      }
      case "host_start_match": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.startMatch();
        break;
      }
      case "host_select_prompt": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.selectPrompt(msg.index);
        break;
      }
      case "host_swap_prompt": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.swapPrompt(msg.index);
        break;
      }
      case "host_force_choice": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.submitChoice(msg.slot, msg.target, true);
        break;
      }
      case "host_next_turn": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.nextTurn();
        break;
      }
      case "host_skip_turn": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.hostSkipTurn();
        break;
      }
      case "host_edit_team": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.hostEditTeam(msg.teamId, msg.patch || {});
        break;
      }
      case "host_jump_settlement": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.hostJumpSettlement();
        break;
      }
      case "host_reset_lobby": {
        if (!isHost) return this.sendTo(ws, { type: "error", message: "需要主持權限" });
        res = this.engine.hostResetToLobby();
        break;
      }
      default:
        res = { ok: false, error: `不支援嘅操作：${msg.type}` };
    }

    if (!res.ok) {
      this.sendTo(ws, { type: "error", message: res.error || "操作失敗" });
      return;
    }

    await this.persist();
    this.broadcast();
  }
}

// ============================================================================
// Worker Entrypoint
// ============================================================================
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check endpoint (used by frontend to detect live Mode C Worker vs Offline preview)
    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "thats-totally-you", mode: "worker-do" });
    }

    // Create a new room
    if (url.pathname === "/api/room/create" && request.method === "POST") {
      const roomCode = generateRoomCode();
      const id = env.GAME_ROOM.idFromName(roomCode);
      const stub = env.GAME_ROOM.get(id);
      const initRes = await stub.fetch("https://do.internal/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomCode }),
      });
      const data = await initRes.json();
      return Response.json(data);
    }

    // WebSocket room connection
    const wsMatch = url.pathname.match(/^\/api\/room\/([A-Za-z0-9]{4})\/ws$/);
    if (wsMatch) {
      const roomCode = wsMatch[1].toUpperCase();
      const id = env.GAME_ROOM.idFromName(roomCode);
      const stub = env.GAME_ROOM.get(id);
      const forwardUrl = new URL(request.url);
      forwardUrl.searchParams.set("room", roomCode);
      return stub.fetch(new Request(forwardUrl.toString(), request));
    }

    // Static assets (public/index.html)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Static assets binding not configured.", { status: 500 });
  },
};
