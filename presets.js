// Complete Soulsborne & Non-FromSoft text style presets
// Replicating all text macro categories & styles from rezuaq.be/new-area/image-creator/

export const FONT_OPTIONS = [
  { id: "garamond", label: "魂系衬线 (Cormorant / 宋体)", value: "'Cormorant Garamond', 'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif" },
  { id: "cinzel", label: "史诗碑文 (Cinzel / 宋体)", value: "'Cinzel', 'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif" },
  { id: "bloodborne", label: "血源细衬线 (Noto Serif / Georgia)", value: "'Noto Serif SC', 'Cormorant Garamond', Georgia, 'Times New Roman', serif" },
  { id: "sekiro_brush", label: "只狼毛笔 (简繁自动匹配)", value: "'Yuji Boku', 'Ma Shan Zheng', 'Kaiti SC', 'STKaiti', serif" },
  { id: "sekiro_jp", label: "毛笔·日/繁 (Yuji Boku)", value: "'Yuji Boku', 'Kaiti SC', 'STKaiti', serif" },
  { id: "sekiro_sc", label: "毛笔·简中 (马善政楷书)", value: "'Ma Shan Zheng', 'Kaiti SC', 'STKaiti', serif" },
  { id: "impact", label: "粗体冲击 (Anton / 黑体)", value: "'Anton', Impact, 'PingFang SC', 'Microsoft YaHei', sans-serif" },
  { id: "gtav", label: "GTA 窄黑 (Oswald / 黑体)", value: "'Oswald', 'Arial Narrow', 'PingFang SC', 'Microsoft YaHei', sans-serif" },
  { id: "mono", label: "终端等宽 (Share Tech Mono)", value: "'Share Tech Mono', 'Courier New', monospace" }
];

export const CATEGORIES = [
  { id: "noun_verbed", label: "击杀 / 成就" },
  { id: "death", label: "死亡提示" },
  { id: "area", label: "区域名称" },
  { id: "non_fromsoft", label: "非魂系彩蛋" }
];

export const DEFAULT_STYLE = {
  category: "noun_verbed",
  game: "bloodborne",
  layout: "banner",
  caption: "PREY SLAUGHTERED",
  subCaption: "",
  kanjiText: "",
  fontId: "bloodborne",
  fontSize: 64,
  fontWeight: 500,
  letterSpacing: 0.14,
  verticalScale: 1.0,
  uppercase: true,
  color: "#7dd8c2",
  glowColor: "#38b89b",
  glowSize: 22,
  glowOpacity: 0.85,
  echoOpacity: 0.32,
  echoSpread: 1.06,
  barOpacity: 0.72,
  barHeight: 170,
  outlineWidth: 0,
  outlineColor: "#000000",
  decorationLine: false,
  lineColor: "#d8d2c5",
  gradient: "",
  fadeIn: 0.8,
  hold: 2.8,
  fadeOut: 1.2
};

export const PRESET_TREE = {
  noun_verbed: [
    {
      gameId: "bloodborne",
      gameName: "血源诅咒 (Bloodborne)",
      presets: [
        {
          id: "bb_prey_en",
          name: "PREY SLAUGHTERED (英文)",
          config: {
            layout: "banner",
            caption: "PREY SLAUGHTERED",
            fontId: "bloodborne",
            fontSize: 68,
            letterSpacing: 0.12,
            color: "#7edac4",
            glowColor: "#2eb89a",
            glowSize: 26,
            glowOpacity: 0.9,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 185
          }
        },
        {
          id: "bb_prey_zh",
          name: "已屠杀猎物 (中文)",
          config: {
            layout: "banner",
            caption: "已屠杀猎物",
            fontId: "bloodborne",
            fontSize: 74,
            letterSpacing: 0.18,
            uppercase: false,
            color: "#7edac4",
            glowColor: "#2eb89a",
            glowSize: 28,
            glowOpacity: 0.92,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 185
          }
        },
        {
          id: "bb_nightmare_en",
          name: "NIGHTMARE SLAIN (英文)",
          config: {
            layout: "banner",
            caption: "NIGHTMARE SLAIN",
            fontId: "bloodborne",
            fontSize: 68,
            letterSpacing: 0.14,
            color: "#d43535",
            glowColor: "#a81010",
            glowSize: 28,
            glowOpacity: 0.95,
            echoOpacity: 0.38,
            barOpacity: 0.8,
            barHeight: 190
          }
        },
        {
          id: "bb_nightmare_zh",
          name: "已屠杀梦魇 (中文)",
          config: {
            layout: "banner",
            caption: "已屠杀梦魇",
            fontId: "bloodborne",
            fontSize: 74,
            letterSpacing: 0.18,
            uppercase: false,
            color: "#d43535",
            glowColor: "#a81010",
            glowSize: 30,
            glowOpacity: 0.95,
            echoOpacity: 0.38,
            barOpacity: 0.8,
            barHeight: 190
          }
        },
        {
          id: "bb_hunted",
          name: "YOU HUNTED (日版)",
          config: {
            layout: "banner",
            caption: "YOU HUNTED",
            fontId: "bloodborne",
            fontSize: 70,
            letterSpacing: 0.14,
            color: "#7edac4",
            glowColor: "#2eb89a",
            glowSize: 26,
            glowOpacity: 0.9,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 185
          }
        }
      ]
    },
    {
      gameId: "elden_ring",
      gameName: "艾尔登法环 (Elden Ring)",
      presets: [
        {
          id: "er_great_enemy",
          name: "GREAT ENEMY FELLED (大敌已伐)",
          config: {
            layout: "banner",
            caption: "GREAT ENEMY FELLED",
            fontId: "cinzel",
            fontSize: 66,
            letterSpacing: 0.13,
            color: "#dfba54",
            glowColor: "#c79628",
            glowSize: 24,
            glowOpacity: 0.82,
            echoOpacity: 0.38,
            echoSpread: 1.09,
            barOpacity: 0.78,
            barHeight: 190
          }
        },
        {
          id: "er_demigod",
          name: "DEMIGOD FELLED (半神已伐)",
          config: {
            layout: "banner",
            caption: "DEMIGOD FELLED",
            fontId: "cinzel",
            fontSize: 68,
            letterSpacing: 0.14,
            color: "#e6c35c",
            glowColor: "#cfa02e",
            glowSize: 26,
            glowOpacity: 0.85,
            echoOpacity: 0.4,
            echoSpread: 1.09,
            barOpacity: 0.78,
            barHeight: 190
          }
        },
        {
          id: "er_god_slain",
          name: "GOD SLAIN (弑神)",
          config: {
            layout: "banner",
            caption: "GOD SLAIN",
            fontId: "cinzel",
            fontSize: 74,
            letterSpacing: 0.18,
            color: "#f0d27a",
            glowColor: "#d9a938",
            glowSize: 30,
            glowOpacity: 0.92,
            echoOpacity: 0.42,
            echoSpread: 1.1,
            barOpacity: 0.82,
            barHeight: 200
          }
        },
        {
          id: "er_grace",
          name: "LOST GRACE DISCOVERED (发现赐福)",
          config: {
            layout: "banner",
            caption: "LOST GRACE DISCOVERED",
            fontId: "cinzel",
            fontSize: 60,
            letterSpacing: 0.12,
            color: "#f2dc94",
            glowColor: "#e3bc52",
            glowSize: 28,
            glowOpacity: 0.9,
            echoOpacity: 0.32,
            barOpacity: 0.7,
            barHeight: 175
          }
        },
        {
          id: "er_host",
          name: "HOST VANQUISHED (击败勾指主人)",
          config: {
            layout: "banner",
            caption: "HOST VANQUISHED",
            fontId: "cinzel",
            fontSize: 66,
            letterSpacing: 0.13,
            color: "#e6c35c",
            glowColor: "#c79628",
            glowSize: 22,
            glowOpacity: 0.8,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 185
          }
        }
      ]
    },
    {
      gameId: "sekiro",
      gameName: "只狼 (Sekiro)",
      presets: [
        {
          id: "sk_shinobi",
          name: "忍殺 / SHINOBI EXECUTION (原版日文)",
          config: {
            layout: "sekiro",
            kanjiText: "忍殺",
            caption: "SHINOBI EXECUTION",
            fontId: "garamond",
            fontSize: 38,
            letterSpacing: 0.22,
            color: "#e8e2d5",
            glowColor: "#b81d1d",
            glowSize: 22,
            glowOpacity: 0.9,
            barOpacity: 0.65,
            barHeight: 245
          }
        },
        {
          id: "sk_shinobi_sc",
          name: "忍杀 / SHINOBI EXECUTION (简中)",
          config: {
            layout: "sekiro",
            kanjiText: "忍杀",
            caption: "SHINOBI EXECUTION",
            fontId: "garamond",
            fontSize: 38,
            letterSpacing: 0.22,
            color: "#e8e2d5",
            glowColor: "#b81d1d",
            glowSize: 22,
            glowOpacity: 0.9,
            barOpacity: 0.65,
            barHeight: 245
          }
        },
        {
          id: "sk_immortality",
          name: "不死斬り / IMMORTALITY SEVERED",
          config: {
            layout: "sekiro",
            kanjiText: "不死斬り",
            caption: "IMMORTALITY SEVERED",
            fontId: "garamond",
            fontSize: 36,
            letterSpacing: 0.2,
            color: "#f0e6d8",
            glowColor: "#c91e1e",
            glowSize: 26,
            glowOpacity: 0.95,
            barOpacity: 0.7,
            barHeight: 250
          }
        },
        {
          id: "sk_idol",
          name: "鬼仏見出 / SCULPTOR'S IDOL FOUND",
          config: {
            layout: "sekiro",
            kanjiText: "鬼仏見出",
            caption: "SCULPTOR'S IDOL FOUND",
            fontId: "garamond",
            fontSize: 34,
            letterSpacing: 0.18,
            color: "#dcecf5",
            glowColor: "#6fb3d2",
            glowSize: 22,
            glowOpacity: 0.85,
            barOpacity: 0.6,
            barHeight: 235
          }
        },
        {
          id: "sk_unseen_aid",
          name: "冥助あり / UNSEEN AID",
          config: {
            layout: "sekiro",
            kanjiText: "冥助あり",
            caption: "UNSEEN AID",
            fontId: "garamond",
            fontSize: 36,
            letterSpacing: 0.22,
            color: "#e2dff5",
            glowColor: "#8a82c8",
            glowSize: 22,
            glowOpacity: 0.85,
            barOpacity: 0.6,
            barHeight: 235
          }
        },
        {
          id: "sk_dragonrot",
          name: "竜咳快復 / DRAGONROT HEALED",
          config: {
            layout: "sekiro",
            kanjiText: "竜咳快復",
            caption: "DRAGONROT HEALED",
            fontId: "garamond",
            fontSize: 36,
            letterSpacing: 0.2,
            color: "#f5ebd2",
            glowColor: "#d6b05c",
            glowSize: 22,
            glowOpacity: 0.85,
            barOpacity: 0.6,
            barHeight: 235
          }
        },
        {
          id: "sk_tears",
          name: "拝涙 / GRACIOUS GIFT OF TEARS",
          config: {
            layout: "sekiro",
            kanjiText: "拝涙",
            caption: "GRACIOUS GIFT OF TEARS",
            fontId: "garamond",
            fontSize: 34,
            letterSpacing: 0.18,
            color: "#e6f2f5",
            glowColor: "#78b9cc",
            glowSize: 24,
            glowOpacity: 0.88,
            barOpacity: 0.62,
            barHeight: 235
          }
        },
        {
          id: "sk_sinister",
          name: "厄憑 / SINISTER BURDEN",
          config: {
            layout: "sekiro",
            kanjiText: "厄憑",
            caption: "SINISTER BURDEN",
            fontId: "garamond",
            fontSize: 36,
            letterSpacing: 0.2,
            color: "#d9b8c4",
            glowColor: "#7d1c3d",
            glowSize: 26,
            glowOpacity: 0.92,
            barOpacity: 0.72,
            barHeight: 235
          }
        },
        {
          id: "sk_dispelled",
          name: "厄払 / BURDEN DISPELLED",
          config: {
            layout: "sekiro",
            kanjiText: "厄払",
            caption: "BURDEN DISPELLED",
            fontId: "garamond",
            fontSize: 36,
            letterSpacing: 0.2,
            color: "#f2ebd9",
            glowColor: "#cbb782",
            glowSize: 22,
            glowOpacity: 0.85,
            barOpacity: 0.62,
            barHeight: 235
          }
        }
      ]
    },
    {
      gameId: "ds3",
      gameName: "黑暗之魂 III (Dark Souls III)",
      presets: [
        {
          id: "ds3_heir",
          name: "HEIR OF FIRE DESTROYED",
          config: {
            layout: "banner",
            caption: "HEIR OF FIRE DESTROYED",
            fontId: "garamond",
            fontSize: 62,
            letterSpacing: 0.14,
            color: "#e6c367",
            glowColor: "#c9962c",
            glowSize: 22,
            glowOpacity: 0.85,
            echoOpacity: 0.36,
            barOpacity: 0.78,
            barHeight: 185
          }
        },
        {
          id: "ds3_cinder",
          name: "LORD OF CINDER FALLEN",
          config: {
            layout: "banner",
            caption: "LORD OF CINDER FALLEN",
            fontId: "garamond",
            fontSize: 64,
            letterSpacing: 0.14,
            color: "#f0b956",
            glowColor: "#d97b1e",
            glowSize: 26,
            glowOpacity: 0.9,
            echoOpacity: 0.38,
            barOpacity: 0.8,
            barHeight: 190
          }
        },
        {
          id: "ds3_ember",
          name: "EMBER RESTORED",
          config: {
            layout: "banner",
            caption: "EMBER RESTORED",
            fontId: "garamond",
            fontSize: 66,
            letterSpacing: 0.15,
            color: "#f2a44b",
            glowColor: "#d96518",
            glowSize: 26,
            glowOpacity: 0.9,
            echoOpacity: 0.35,
            barOpacity: 0.75,
            barHeight: 180
          }
        },
        {
          id: "ds3_hollow",
          name: "HOLLOWING REVERSED",
          config: {
            layout: "banner",
            caption: "HOLLOWING REVERSED",
            fontId: "garamond",
            fontSize: 64,
            letterSpacing: 0.14,
            color: "#a8d2e6",
            glowColor: "#4f92b5",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.32,
            barOpacity: 0.75,
            barHeight: 180
          }
        },
        {
          id: "ds3_bonfire",
          name: "BONFIRE LIT",
          config: {
            layout: "banner",
            caption: "BONFIRE LIT",
            fontId: "garamond",
            fontSize: 68,
            letterSpacing: 0.16,
            color: "#f0b854",
            glowColor: "#d97a1c",
            glowSize: 26,
            glowOpacity: 0.88,
            echoOpacity: 0.34,
            barOpacity: 0.74,
            barHeight: 180
          }
        },
        {
          id: "ds3_host",
          name: "HOST OF EMBERS DESTROYED",
          config: {
            layout: "banner",
            caption: "HOST OF EMBERS DESTROYED",
            fontId: "garamond",
            fontSize: 58,
            letterSpacing: 0.13,
            color: "#e6c367",
            glowColor: "#c9962c",
            glowSize: 22,
            glowOpacity: 0.85,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 180
          }
        },
        {
          id: "ds3_spirit",
          name: "DARK SPIRIT DESTROYED",
          config: {
            layout: "banner",
            caption: "DARK SPIRIT DESTROYED",
            fontId: "garamond",
            fontSize: 60,
            letterSpacing: 0.13,
            color: "#e6c367",
            glowColor: "#c9962c",
            glowSize: 22,
            glowOpacity: 0.85,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 180
          }
        }
      ]
    },
    {
      gameId: "ds2",
      gameName: "黑暗之魂 II (Dark Souls II)",
      presets: [
        {
          id: "ds2_great_soul",
          name: "GREAT SOUL EMBRACED",
          config: {
            layout: "banner",
            caption: "GREAT SOUL EMBRACED",
            fontId: "garamond",
            fontSize: 64,
            letterSpacing: 0.15,
            color: "#e8ca74",
            glowColor: "#c79b32",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.32,
            barOpacity: 0.75,
            barHeight: 180
          }
        },
        {
          id: "ds2_bonfire",
          name: "BONFIRE LIT",
          config: {
            layout: "banner",
            caption: "BONFIRE LIT",
            fontId: "garamond",
            fontSize: 68,
            letterSpacing: 0.16,
            color: "#f0b956",
            glowColor: "#d67a1e",
            glowSize: 24,
            glowOpacity: 0.86,
            echoOpacity: 0.32,
            barOpacity: 0.74,
            barHeight: 180
          }
        },
        {
          id: "ds2_primal",
          name: "PRIMAL BONFIRE LIT",
          config: {
            layout: "banner",
            caption: "PRIMAL BONFIRE LIT",
            fontId: "garamond",
            fontSize: 64,
            letterSpacing: 0.15,
            color: "#f2aa49",
            glowColor: "#d96518",
            glowSize: 26,
            glowOpacity: 0.9,
            echoOpacity: 0.35,
            barOpacity: 0.76,
            barHeight: 185
          }
        },
        {
          id: "ds2_humanity",
          name: "HUMANITY RESTORED",
          config: {
            layout: "banner",
            caption: "HUMANITY RESTORED",
            fontId: "garamond",
            fontSize: 64,
            letterSpacing: 0.15,
            color: "#8dd9c8",
            glowColor: "#3ca691",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.3,
            barOpacity: 0.74,
            barHeight: 180
          }
        },
        {
          id: "ds2_retrieval",
          name: "RETRIEVAL",
          config: {
            layout: "banner",
            caption: "RETRIEVAL",
            fontId: "garamond",
            fontSize: 70,
            letterSpacing: 0.18,
            color: "#99d6c2",
            glowColor: "#46a388",
            glowSize: 20,
            glowOpacity: 0.8,
            echoOpacity: 0.3,
            barOpacity: 0.72,
            barHeight: 175
          }
        },
        {
          id: "ds2_target",
          name: "TARGET WAS DESTROYED",
          config: {
            layout: "banner",
            caption: "TARGET WAS DESTROYED",
            fontId: "garamond",
            fontSize: 62,
            letterSpacing: 0.14,
            color: "#e8ca74",
            glowColor: "#c79b32",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.32,
            barOpacity: 0.75,
            barHeight: 180
          }
        },
        {
          id: "ds2_invader",
          name: "INVADER BANISHED",
          config: {
            layout: "banner",
            caption: "INVADER BANISHED",
            fontId: "garamond",
            fontSize: 64,
            letterSpacing: 0.15,
            color: "#e8ca74",
            glowColor: "#c79b32",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.32,
            barOpacity: 0.75,
            barHeight: 180
          }
        }
      ]
    },
    {
      gameId: "ds1",
      gameName: "黑暗之魂 (Dark Souls)",
      presets: [
        {
          id: "ds1_victory",
          name: "VICTORY ACHIEVED",
          config: {
            layout: "banner",
            caption: "VICTORY ACHIEVED",
            fontId: "garamond",
            fontSize: 68,
            letterSpacing: 0.14,
            color: "#e8cb68",
            glowColor: "#c99b26",
            glowSize: 24,
            glowOpacity: 0.85,
            echoOpacity: 0.34,
            barOpacity: 0.76,
            barHeight: 180
          }
        },
        {
          id: "ds1_humanity",
          name: "HUMANITY RESTORED",
          config: {
            layout: "banner",
            caption: "HUMANITY RESTORED",
            fontId: "garamond",
            fontSize: 66,
            letterSpacing: 0.14,
            color: "#8bd4c9",
            glowColor: "#3ca193",
            glowSize: 22,
            glowOpacity: 0.84,
            echoOpacity: 0.3,
            barOpacity: 0.74,
            barHeight: 180
          }
        },
        {
          id: "ds1_bonfire",
          name: "BONFIRE LIT",
          config: {
            layout: "banner",
            caption: "BONFIRE LIT",
            fontId: "garamond",
            fontSize: 70,
            letterSpacing: 0.16,
            color: "#f2b852",
            glowColor: "#d97a1a",
            glowSize: 26,
            glowOpacity: 0.88,
            echoOpacity: 0.34,
            barOpacity: 0.74,
            barHeight: 180
          }
        },
        {
          id: "ds1_retrieval",
          name: "RETRIEVAL",
          config: {
            layout: "banner",
            caption: "RETRIEVAL",
            fontId: "garamond",
            fontSize: 72,
            letterSpacing: 0.18,
            color: "#98d4c0",
            glowColor: "#46a388",
            glowSize: 20,
            glowOpacity: 0.8,
            echoOpacity: 0.3,
            barOpacity: 0.72,
            barHeight: 175
          }
        },
        {
          id: "ds1_target",
          name: "TARGET DESTROYED",
          config: {
            layout: "banner",
            caption: "TARGET DESTROYED",
            fontId: "garamond",
            fontSize: 66,
            letterSpacing: 0.14,
            color: "#e8cb68",
            glowColor: "#c99b26",
            glowSize: 24,
            glowOpacity: 0.85,
            echoOpacity: 0.32,
            barOpacity: 0.76,
            barHeight: 180
          }
        }
      ]
    },
    {
      gameId: "des",
      gameName: "恶魔之魂 (Demon's Souls)",
      presets: [
        {
          id: "des_demon",
          name: "THE DEMON WAS DESTROYED",
          config: {
            layout: "banner",
            caption: "THE DEMON WAS DESTROYED",
            subCaption: "You will obtain the Demon's Soul. And a power that is beyond human imagination.",
            fontId: "garamond",
            fontSize: 60,
            letterSpacing: 0.12,
            color: "#b7c7d6",
            glowColor: "#6384a6",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.28,
            barOpacity: 0.78,
            barHeight: 205
          }
        },
        {
          id: "des_soul",
          name: "YOU REGAINED LOST SOUL",
          config: {
            layout: "banner",
            caption: "YOU REGAINED LOST SOUL",
            fontId: "garamond",
            fontSize: 60,
            letterSpacing: 0.12,
            color: "#a8d6cf",
            glowColor: "#4f9e92",
            glowSize: 20,
            glowOpacity: 0.8,
            echoOpacity: 0.28,
            barOpacity: 0.76,
            barHeight: 180
          }
        },
        {
          id: "des_revived",
          name: "YOU REVIVED",
          config: {
            layout: "banner",
            caption: "YOU REVIVED",
            fontId: "garamond",
            fontSize: 68,
            letterSpacing: 0.15,
            color: "#d9e3eb",
            glowColor: "#7ea1bf",
            glowSize: 22,
            glowOpacity: 0.82,
            echoOpacity: 0.28,
            barOpacity: 0.74,
            barHeight: 180
          }
        },
        {
          id: "des_target",
          name: "TARGET WAS DESTROYED",
          config: {
            layout: "banner",
            caption: "TARGET WAS DESTROYED",
            fontId: "garamond",
            fontSize: 60,
            letterSpacing: 0.12,
            color: "#c8d6e3",
            glowColor: "#6e8eab",
            glowSize: 20,
            glowOpacity: 0.8,
            echoOpacity: 0.28,
            barOpacity: 0.76,
            barHeight: 180
          }
        }
      ]
    }
  ],

  death: [
    {
      gameId: "bloodborne",
      gameName: "血源诅咒 (Bloodborne)",
      presets: [
        {
          id: "death_bb_en",
          name: "YOU DIED (英文)",
          config: {
            layout: "banner",
            caption: "YOU DIED",
            fontId: "bloodborne",
            fontSize: 82,
            letterSpacing: 0.16,
            color: "#a81e1e",
            glowColor: "#6e0a0a",
            glowSize: 22,
            glowOpacity: 0.88,
            echoOpacity: 0.34,
            barOpacity: 0.82,
            barHeight: 195
          }
        },
        {
          id: "death_bb_zh",
          name: "你死了 (中文)",
          config: {
            layout: "banner",
            caption: "你死了",
            fontId: "bloodborne",
            fontSize: 86,
            letterSpacing: 0.22,
            uppercase: false,
            color: "#a81e1e",
            glowColor: "#6e0a0a",
            glowSize: 24,
            glowOpacity: 0.9,
            echoOpacity: 0.34,
            barOpacity: 0.82,
            barHeight: 195
          }
        }
      ]
    },
    {
      gameId: "sekiro",
      gameName: "只狼 (Sekiro)",
      presets: [
        {
          id: "death_sk",
          name: "死 / DEATH",
          config: {
            layout: "sekiro",
            kanjiText: "死",
            caption: "DEATH",
            fontId: "garamond",
            fontSize: 40,
            letterSpacing: 0.28,
            color: "#e6dcd5",
            glowColor: "#b81414",
            glowSize: 26,
            glowOpacity: 0.95,
            barOpacity: 0.72,
            barHeight: 260
          }
        },
        {
          id: "death_sk_fake",
          name: "死 / DEATH (虚影)",
          config: {
            layout: "sekiro",
            kanjiText: "死",
            caption: "DEATH",
            fontId: "garamond",
            fontSize: 40,
            letterSpacing: 0.28,
            color: "#d4c8c8",
            glowColor: "#752222",
            glowSize: 32,
            glowOpacity: 0.7,
            barOpacity: 0.55,
            barHeight: 260
          }
        }
      ]
    },
    {
      gameId: "dark_souls",
      gameName: "黑魂 / 法环 (DS1-3 / Elden Ring)",
      presets: [
        {
          id: "death_ds",
          name: "YOU DIED (经典黑魂/法环)",
          config: {
            layout: "banner",
            caption: "YOU DIED",
            fontId: "garamond",
            fontSize: 86,
            letterSpacing: 0.14,
            color: "#9e1c1c",
            glowColor: "#5c0808",
            glowSize: 18,
            glowOpacity: 0.82,
            echoOpacity: 0.3,
            barOpacity: 0.84,
            barHeight: 200
          }
        }
      ]
    },
    {
      gameId: "des",
      gameName: "恶魔之魂 (Demon's Souls)",
      presets: [
        {
          id: "death_des_human",
          name: "YOU DIED (肉身形态)",
          config: {
            layout: "banner",
            caption: "YOU DIED",
            fontId: "garamond",
            fontSize: 82,
            letterSpacing: 0.14,
            color: "#a82424",
            glowColor: "#6b0d0d",
            glowSize: 20,
            glowOpacity: 0.85,
            echoOpacity: 0.28,
            barOpacity: 0.82,
            barHeight: 195
          }
        },
        {
          id: "death_des_phantom",
          name: "YOU DIED (灵魂形态)",
          config: {
            layout: "banner",
            caption: "YOU DIED",
            fontId: "garamond",
            fontSize: 82,
            letterSpacing: 0.14,
            color: "#8fa8bf",
            glowColor: "#466380",
            glowSize: 22,
            glowOpacity: 0.85,
            echoOpacity: 0.28,
            barOpacity: 0.8,
            barHeight: 195
          }
        }
      ]
    }
  ],

  area: [
    {
      gameId: "bloodborne",
      gameName: "血源诅咒 (Bloodborne)",
      presets: [
        {
          id: "area_bb",
          name: "区域名称 (雅楠风格)",
          config: {
            layout: "area",
            caption: "CENTRAL YHARNAM",
            fontId: "bloodborne",
            fontSize: 56,
            letterSpacing: 0.12,
            uppercase: false,
            color: "#e6e1d6",
            glowColor: "#000000",
            glowSize: 16,
            glowOpacity: 0.9,
            echoOpacity: 0.15,
            barOpacity: 0.45,
            barHeight: 150,
            decorationLine: true,
            lineColor: "#cfc6b4"
          }
        }
      ]
    },
    {
      gameId: "elden_ring",
      gameName: "艾尔登法环 (Elden Ring)",
      presets: [
        {
          id: "area_er",
          name: "主区域 + 子区域 (交界地风格)",
          config: {
            layout: "area",
            caption: "LIMGRAVE",
            subCaption: "Stormveil Castle",
            fontId: "cinzel",
            fontSize: 60,
            letterSpacing: 0.14,
            uppercase: false,
            color: "#f2ece1",
            glowColor: "#c9ab66",
            glowSize: 16,
            glowOpacity: 0.5,
            echoOpacity: 0.12,
            barOpacity: 0.35,
            barHeight: 165,
            decorationLine: false
          }
        }
      ]
    },
    {
      gameId: "sekiro",
      gameName: "只狼 (Sekiro)",
      presets: [
        {
          id: "area_sk",
          name: "苇名水墨区域名",
          config: {
            layout: "area_sekiro",
            caption: "苇名城 主城",
            subCaption: "ASHINA CASTLE",
            fontId: "sekiro_brush",
            fontSize: 62,
            letterSpacing: 0.16,
            uppercase: false,
            color: "#f2ece4",
            glowColor: "#000000",
            glowSize: 14,
            glowOpacity: 0.85,
            barOpacity: 0.68,
            barHeight: 160,
            decorationLine: false
          }
        }
      ]
    },
    {
      gameId: "dark_souls",
      gameName: "黑暗之魂 / 恶魔之魂 (DS / DeS)",
      presets: [
        {
          id: "area_ds",
          name: "经典下划线区域名",
          config: {
            layout: "area",
            caption: "ANOR LONDO",
            fontId: "garamond",
            fontSize: 58,
            letterSpacing: 0.12,
            uppercase: false,
            color: "#ebe6dc",
            glowColor: "#000000",
            glowSize: 14,
            glowOpacity: 0.85,
            echoOpacity: 0.1,
            barOpacity: 0.32,
            barHeight: 145,
            decorationLine: true,
            lineColor: "#d6cfc0"
          }
        }
      ]
    }
  ],

  non_fromsoft: [
    {
      gameId: "gtav",
      gameName: "GTA V",
      presets: [
        {
          id: "gta_passed",
          name: "MISSION PASSED!",
          config: {
            layout: "gta_passed",
            caption: "MISSION PASSED!",
            subCaption: "RESPECT +",
            fontId: "gtav",
            fontSize: 78,
            fontWeight: 700,
            letterSpacing: 0.06,
            uppercase: true,
            color: "#f5b83d",
            glowColor: "#b87a14",
            glowSize: 18,
            glowOpacity: 0.75,
            outlineWidth: 3,
            outlineColor: "#141008",
            barOpacity: 0.68,
            barHeight: 205
          }
        },
        {
          id: "gta_wasted",
          name: "WASTED",
          config: {
            layout: "gta_wasted",
            caption: "WASTED",
            fontId: "gtav",
            fontSize: 86,
            fontWeight: 700,
            letterSpacing: 0.08,
            uppercase: true,
            color: "#e63c3c",
            glowColor: "#7a0c0c",
            glowSize: 20,
            glowOpacity: 0.8,
            outlineWidth: 3,
            outlineColor: "#1a0505",
            barOpacity: 0.72,
            barHeight: 195
          }
        }
      ]
    },
    {
      gameId: "melee",
      gameName: "任天堂大乱斗 (Smash Bros. Melee)",
      presets: [
        {
          id: "melee_game",
          name: "GAME!",
          config: {
            layout: "melee",
            caption: "GAME!",
            fontId: "impact",
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: 0.06,
            uppercase: true,
            color: "#ffffff",
            gradient: "linear-gradient(180deg, #ffffff 0%, #ffe678 48%, #f09524 100%)",
            glowColor: "#ff9900",
            glowSize: 22,
            glowOpacity: 0.85,
            outlineWidth: 4,
            outlineColor: "#12121a",
            barOpacity: 0.0,
            barHeight: 180
          }
        }
      ]
    },
    {
      gameId: "lethal",
      gameName: "致命公司 (Lethal Company)",
      presets: [
        {
          id: "lc_loot",
          name: "LOOT 扫描框",
          config: {
            layout: "lethal",
            caption: "APPARATUS",
            subCaption: "VALUE: $80",
            fontId: "mono",
            fontSize: 42,
            fontWeight: 600,
            letterSpacing: 0.1,
            uppercase: true,
            color: "#63ff85",
            glowColor: "#1fcc45",
            glowSize: 16,
            glowOpacity: 0.8,
            barOpacity: 0.0,
            barHeight: 160
          }
        },
        {
          id: "lc_enemy",
          name: "ENEMY 警告框",
          config: {
            layout: "lethal",
            caption: "BRACKEN",
            subCaption: "DANGER LEVEL: HIGH",
            fontId: "mono",
            fontSize: 42,
            fontWeight: 600,
            letterSpacing: 0.1,
            uppercase: true,
            color: "#ff4f4f",
            glowColor: "#cc1414",
            glowSize: 18,
            glowOpacity: 0.85,
            barOpacity: 0.0,
            barHeight: 160
          }
        }
      ]
    },
    {
      gameId: "impact",
      gameName: "经典表情包 (Impact Macro)",
      presets: [
        {
          id: "impact_macro",
          name: "粗体白字黑边",
          config: {
            layout: "impact",
            caption: "CRITICAL HIT",
            subCaption: "",
            fontId: "impact",
            fontSize: 80,
            fontWeight: 700,
            letterSpacing: 0.04,
            uppercase: true,
            color: "#ffffff",
            glowColor: "#000000",
            glowSize: 10,
            glowOpacity: 0.7,
            outlineWidth: 4,
            outlineColor: "#000000",
            barOpacity: 0.0,
            barHeight: 180
          }
        }
      ]
    }
  ]
};

export function getFontFamily(fontId) {
  const found = FONT_OPTIONS.find((f) => f.id === fontId);
  return found ? found.value : FONT_OPTIONS[0].value;
}

export function buildConfigFromPreset(categoryId, gameId, presetId) {
  const games = PRESET_TREE[categoryId] || [];
  const game = games.find((g) => g.gameId === gameId) || games[0];
  const preset = game?.presets.find((p) => p.id === presetId) || game?.presets[0];
  return {
    ...DEFAULT_STYLE,
    category: categoryId,
    game: game ? game.gameId : "bloodborne",
    ...(preset ? preset.config : {})
  };
}
