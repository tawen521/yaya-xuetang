import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { HeroAvatar } from './components/HeroAvatar'
import { RankCrest } from './components/RankCrest'
import { HANZI_BY_CHAR } from './data/chinese'
import { GAMES, SUBJECT_META, gameById, gamesFor } from './data/games'
import {
  HEROES,
  bossForBattle,
  calloutForStreak,
  heroById,
  rankForStars,
  type ComboCallout,
} from './data/heroes'
import { extraUnits, EXTRA_SUBJECTS } from './data/extraSubjects'
import { ENGLISH_BOOKS, GRADE_NAMES, chineseUnits, englishUnits, gradeLabel, mathUnits } from './data/textbook'
import { buildRound, parseHomeworkChars, parseHomeworkEnglish, subjectLabel } from './lib/questions'
import {
  playBattleStart,
  playCorrect,
  playHeroSelect,
  playRankUp,
  playTap,
  playVictory,
  playWrong,
  setBgmEnabled,
} from './lib/sound'
import { playAnnouncer, playHeroVoice, preloadSprites, speak, stopSpeak } from './lib/speech'
import {
  DEFAULT_PROGRESS,
  loadProgress,
  loadSettings,
  resetUnitsForBook,
  saveProgress,
  saveSettings,
  starsForScore,
} from './lib/storage'
import { extraUnitKey, textbookSummary } from './lib/sync'
import type { Grade, HeroId, PlayResult, Progress, Question, Settings, Subject, VoicePack } from './types'

function subjectSyncLine(sync: ReturnType<typeof textbookSummary>, subject: Subject) {
  if (subject === 'chinese') return sync.chinese
  if (subject === 'math') return sync.math
  if (subject === 'english') return sync.english
  return sync[subject]
}

type Screen =
  | { name: 'home' }
  | { name: 'subject'; subject: Subject }
  | { name: 'play'; gameId: string }
  | { name: 'result'; result: PlayResult }
  | { name: 'parent' }
  | { name: 'report' }

function greetingName(settings: Settings) {
  return settings.childName.trim() || '小勇士'
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings())
  const [progress, setProgress] = useState<Progress>(() => loadProgress())
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [audioModalOpen, setAudioModalOpen] = useState(false)

  useEffect(() => saveSettings(settings), [settings])
  useEffect(() => saveProgress(progress), [progress])
  useEffect(() => {
    setBgmEnabled(settings.bgmOn)
  }, [settings.bgmOn])
  useEffect(() => {
    preloadSprites([
      settings.voicePack === 'hype' ? 'announcer-hype' : 'announcer-classic',
      'heroes',
    ])
  }, [settings.voicePack])

  const hero = heroById(settings.heroId)
  const rank = rankForStars(progress.stars)

  function goHome() {
    stopSpeak()
    setScreen({ name: 'home' })
  }

  function startBattle(gameId: string) {
    if (settings.soundOn) playBattleStart()
    if (gameId !== 'listen') {
      playAnnouncer('start', settings.voicePack, settings.voiceOn)
    }
    setScreen({ name: 'play', gameId })
  }

  function finishRound(
    draft: Omit<PlayResult, 'rankBefore' | 'rankAfter' | 'rankedUp'>,
    questions: Question[],
    answers: string[],
  ) {
    const rankBefore = rankForStars(progress.stars)
    const nextStars = progress.stars + draft.stars
    const rankAfter = rankForStars(nextStars)
    const rankedUp = rankAfter.index > rankBefore.index

    const skills = { ...progress.skills }
    questions.forEach((question, index) => {
      const prev = skills[question.skill] ?? { correct: 0, total: 0 }
      skills[question.skill] = {
        correct: prev.correct + (answers[index] === question.answer ? 1 : 0),
        total: prev.total + 1,
      }
    })

    setProgress({
      stars: nextStars,
      bestCombo: Math.max(progress.bestCombo, draft.maxCombo),
      sessions: [
        {
          at: Date.now(),
          subject: draft.subject,
          gameId: draft.gameId,
          correct: draft.correct,
          total: draft.total,
          stars: draft.stars,
          maxCombo: draft.maxCombo,
        },
        ...progress.sessions,
      ].slice(0, 40),
      skills,
    })

    setScreen({
      name: 'result',
      result: {
        ...draft,
        rankBefore: rankBefore.name,
        rankAfter: rankAfter.name,
        rankedUp,
      },
    })
  }

  return (
    <div className="app-shell">
      <div className="arena-bg" aria-hidden="true">
        <div className="arena-orb arena-orb--gold" />
        <div className="arena-orb arena-orb--cyan" />
        <div className="arena-grid" />
      </div>

      <header className="topbar">
        <button className="brand" onClick={goHome} type="button">
          <HeroAvatar heroId={hero.id} size="sm" />
          <span>
            <strong>芽芽学堂</strong>
            <em>{rank.name} · 峡谷闯关</em>
          </span>
        </button>

        <div className="top-actions">
          <span className="star-pill" title={rank.name}>
            ⭐ {progress.stars}
          </span>
          <button
            className={`hud-btn ${settings.voiceOn ? 'hud-btn--active' : ''}`}
            type="button"
            onClick={() => {
              if (settings.soundOn) playTap()
              setAudioModalOpen(true)
            }}
          >
            🎙️ 语音
          </button>
          <button
            className="hud-btn"
            type="button"
            onClick={() => {
              if (settings.soundOn) playTap()
              setScreen({ name: 'report' })
            }}
          >
            战绩
          </button>
          <HoldButton label="家长" onHold={() => setScreen({ name: 'parent' })} />
        </div>
      </header>

      {screen.name === 'home' && (
        <HomeScreen
          settings={settings}
          progress={progress}
          onChangeSettings={setSettings}
          onDaily={() => startBattle('daily')}
          onUnit={() => startBattle('unit')}
          onSubject={(subject) => {
            if (settings.soundOn) playTap()
            setScreen({ name: 'subject', subject })
          }}
        />
      )}

      {screen.name === 'subject' && (
        <SubjectScreen
          subject={screen.subject}
          settings={settings}
          onBack={goHome}
          onPlay={startBattle}
        />
      )}

      {screen.name === 'play' && (
        <PlayScreen
          key={screen.gameId + String(progress.sessions.length)}
          gameId={screen.gameId}
          settings={settings}
          onExit={goHome}
          onFinish={finishRound}
        />
      )}

      {screen.name === 'result' && (
        <ResultScreen
          result={screen.result}
          settings={settings}
          starsTotal={progress.stars}
          onAgain={() => startBattle(screen.result.gameId)}
          onHome={goHome}
        />
      )}

      {screen.name === 'parent' && (
        <ParentScreen settings={settings} onChange={setSettings} onBack={goHome} />
      )}

      {screen.name === 'report' && (
        <ReportScreen
          progress={progress}
          onBack={goHome}
          onReset={() => setProgress(DEFAULT_PROGRESS)}
        />
      )}

      {audioModalOpen && (
        <AudioSheet
          settings={settings}
          onChange={setSettings}
          onClose={() => setAudioModalOpen(false)}
        />
      )}
    </div>
  )
}

function AudioSheet({
  settings,
  onChange,
  onClose,
}: {
  settings: Settings
  onChange: (next: Settings) => void
  onClose: () => void
}) {
  function pickVoicePack(pack: VoicePack) {
    if (settings.soundOn) playTap()
    onChange({ ...settings, voicePack: pack, voiceOn: true })
    playAnnouncer('welcome', pack, true)
  }

  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <section
        className="sheet panel"
        role="dialog"
        aria-label="语音与音效设置"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sheet-head">
          <h2>🎙️ 语音与音效</h2>
          <button className="hud-btn" type="button" onClick={onClose}>
            完成
          </button>
        </div>

        <p className="sheet-sub">支持真人质感播报与课本朗读，手机 H5 与微信内均可流畅播放。</p>

        <div className="pack-row">
          <button
            type="button"
            className={`pack-btn ${settings.voicePack === 'classic' ? 'is-selected' : ''}`}
            onClick={() => pickVoicePack('classic')}
          >
            <strong>✨ 经典女声播报</strong>
            <em>清脆温柔 · 峡谷原声感</em>
          </button>
          <button
            type="button"
            className={`pack-btn ${settings.voicePack === 'hype' ? 'is-selected' : ''}`}
            onClick={() => pickVoicePack('hype')}
          >
            <strong>🔥 热血解说播报</strong>
            <em>激昂带感 · 冲分超燃</em>
          </button>
        </div>

        <div className="toggle-list">
          <button
            type="button"
            className={`toggle-item ${settings.voiceOn ? 'is-on' : ''}`}
            onClick={() => {
              const next = !settings.voiceOn
              onChange({ ...settings, voiceOn: next })
              if (next) playAnnouncer('good_1', settings.voicePack, true)
              else stopSpeak()
            }}
          >
            <span>🗣️ 语音播报与真人读题</span>
            <b>{settings.voiceOn ? '已开启' : '已关闭'}</b>
          </button>
          <button
            type="button"
            className={`toggle-item ${settings.soundOn ? 'is-on' : ''}`}
            onClick={() => {
              const next = !settings.soundOn
              onChange({ ...settings, soundOn: next })
              if (next) playCorrect(3)
            }}
          >
            <span>⚔️ 技能打击与连击音效</span>
            <b>{settings.soundOn ? '已开启' : '已关闭'}</b>
          </button>
          <button
            type="button"
            className={`toggle-item ${settings.bgmOn ? 'is-on' : ''}`}
            onClick={() => onChange({ ...settings, bgmOn: !settings.bgmOn })}
          >
            <span>🎵 峡谷轻快背景音乐</span>
            <b>{settings.bgmOn ? '已开启' : '已关闭'}</b>
          </button>
        </div>
      </section>
    </div>
  )
}

function HoldButton({ label, onHold }: { label: string; onHold: () => void }) {
  const timer = useRef<number | null>(null)
  const [holding, setHolding] = useState(false)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  function start(event: PointerEvent<HTMLButtonElement>) {
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // ignore synthetic pointer events without active pointer
    }
    setHolding(true)
    timer.current = window.setTimeout(() => {
      setHolding(false)
      onHold()
    }, 1200)
  }

  function cancel() {
    setHolding(false)
    if (timer.current) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
  }

  return (
    <button
      className={`hud-btn hold ${holding ? 'holding' : ''}`}
      type="button"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerCancel={cancel}
      onContextMenu={(event) => event.preventDefault()}
    >
      {holding ? '继续按住' : label}
    </button>
  )
}

function HomeScreen({
  settings,
  progress,
  onChangeSettings,
  onDaily,
  onUnit,
  onSubject,
}: {
  settings: Settings
  progress: Progress
  onChangeSettings: (next: Settings) => void
  onDaily: () => void
  onUnit: () => void
  onSubject: (subject: Subject) => void
}) {
  const sync = textbookSummary(settings)
  const hero = heroById(settings.heroId)
  const rank = rankForStars(progress.stars)
  const [bubbleState, setBubbleState] = useState<{ heroId: HeroId; text: string }>({
    heroId: hero.id,
    text: hero.lineSelect,
  })
  const bubble = bubbleState.heroId === hero.id ? bubbleState.text : hero.lineSelect
  const [heroMood, setHeroMood] = useState<'idle' | 'cheer'>('idle')
  const moodTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (moodTimer.current) window.clearTimeout(moodTimer.current)
    }
  }, [])

  const todayCount = progress.sessions.filter((item) => {
    const date = new Date(item.at)
    const now = new Date()
    return date.toDateString() === now.toDateString()
  }).length

  function selectHero(id: HeroId) {
    const picked = heroById(id)
    onChangeSettings({ ...settings, heroId: id })
    setBubbleState({ heroId: picked.id, text: picked.lineSelect })
    setHeroMood('cheer')
    if (moodTimer.current) window.clearTimeout(moodTimer.current)
    moodTimer.current = window.setTimeout(() => setHeroMood('idle'), 1100)
    if (settings.soundOn) playHeroSelect()
    playHeroVoice(picked.id, 'select', picked.lineSelect, settings.voiceOn)
  }

  function tapHero() {
    setBubbleState({ heroId: hero.id, text: hero.lineCheer })
    setHeroMood('cheer')
    if (moodTimer.current) window.clearTimeout(moodTimer.current)
    moodTimer.current = window.setTimeout(() => setHeroMood('idle'), 1100)
    if (settings.soundOn) playTap()
    playHeroVoice(hero.id, 'cheer', hero.lineCheer, settings.voiceOn)
  }

  function togglePack() {
    const nextPack: VoicePack = settings.voicePack === 'classic' ? 'hype' : 'classic'
    onChangeSettings({ ...settings, voicePack: nextPack, voiceOn: true })
    if (settings.soundOn) playTap()
    playAnnouncer('welcome', nextPack, true)
  }

  return (
    <main className="page">
      <section className="lobby-hero panel" style={{ ['--hero-accent' as string]: hero.accent }}>
        <div className="lobby-hero-main">
          <div className="lobby-intro">
            <p className="season-tag">
              {gradeLabel(settings.grade, settings.semester)} · {sync.scope}
            </p>
            <h1>你好，{greetingName(settings)}！</h1>
            <div className="rank-strip">
              <RankCrest rank={rank} size="sm" />
              <div className="rank-strip-info">
                <div className="rank-strip-top">
                  <strong>{rank.name}</strong>
                  <span>
                    {rank.nextName ? `再得 ${rank.starsToNext} ⭐ 晋级${rank.nextName}` : '已达最高段位！'}
                  </span>
                </div>
                <div className="rank-bar">
                  <i style={{ width: `${Math.max(8, rank.progressPct)}%`, background: rank.color }} />
                </div>
              </div>
            </div>
            <button className="speech-bubble" type="button" onClick={tapHero}>
              <span className="bubble-tag">{hero.name}</span>
              <span className="bubble-text">“{bubble}”</span>
              <span className="bubble-play">🔊 点我说话</span>
            </button>
          </div>

          <button className="hero-stage" type="button" onClick={tapHero} aria-label="点击英雄听语音">
            <div className="hero-ring" />
            <HeroAvatar heroId={hero.id} mood={heroMood} size="lg" />
            <span className="hero-role-pill">{hero.title} · {hero.role}</span>
          </button>
        </div>

        <div className="grade-switch" role="group" aria-label="选择年级">
          {([1, 2, 3, 4, 5, 6] as Grade[]).map((grade) => (
            <button
              key={grade}
              type="button"
              className={`grade-chip ${settings.grade === grade ? 'is-active' : ''}`}
              onClick={() => {
                if (settings.grade === grade) return
                if (settings.soundOn) playTap()
                onChangeSettings(resetUnitsForBook({ ...settings, grade }))
              }}
            >
              {GRADE_NAMES[grade]}
            </button>
          ))}
        </div>

        <div className="hero-roster">
          <div className="roster-chips" role="group" aria-label="选择出战英雄">
            {HEROES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`roster-chip ${settings.heroId === item.id ? 'is-active' : ''}`}
                onClick={() => selectHero(item.id)}
              >
                <HeroAvatar heroId={item.id} size="sm" />
                <span>
                  <b>{item.name}</b>
                  <small>{item.title}</small>
                </span>
              </button>
            ))}
          </div>
          <button className="pack-pill" type="button" onClick={togglePack}>
            🎙️ {settings.voicePack === 'classic' ? '经典女声' : '热血解说'} · 切换
          </button>
        </div>
      </section>

      <section className="battle-deck">
        <button className="cta-ranked" type="button" onClick={onUnit}>
          <span className="cta-icon">⚔️</span>
          <span className="cta-body">
            <strong>开始本单元排位赛</strong>
            <em>全军出击！跟着当前课本单元冲分，触发连击语音播报</em>
          </span>
          <span className="cta-go">出击</span>
        </button>

        <button className="cta-daily panel" type="button" onClick={onDaily}>
          <span className="cta-icon">⚡</span>
          <span className="cta-body">
            <strong>每日赏金试炼</strong>
            <em>语数英各练几题，今天已完成 {todayCount} 局</em>
          </span>
          <span className="cta-go-sub">进入</span>
        </button>
      </section>

      <section className="sync-panel panel">
        <div className="sync-head">
          <strong>📘 课本同步进度</strong>
          <span className="sync-tip">长按右上角「家长」可切换教材与单元</span>
        </div>
        <div className="sync-rows">
          <p>
            <b>语文</b>
            <span>{sync.chinese}</span>
          </p>
          <p>
            <b>数学</b>
            <span>{sync.math}</span>
          </p>
          <p>
            <b>英语</b>
            <span>{sync.english}</span>
          </p>
          <p>
            <b>其他</b>
            <span>道德与法治、科学、音乐、美术、体育、劳动、信息科技已按年级接入</span>
          </p>
        </div>
      </section>

      <section className="island-grid">
        {(Object.keys(SUBJECT_META) as Subject[]).map((subject) => {
          const meta = SUBJECT_META[subject]
          const unitLine = subjectSyncLine(sync, subject)
          return (
            <button
              key={subject}
              className={`island panel island--${meta.color}`}
              type="button"
              onClick={() => onSubject(subject)}
            >
              <div className="island-top">
                <span className="island-emoji">{meta.emoji}</span>
                <span className="island-tag">{meta.arenaTag}</span>
              </div>
              <strong>{meta.title}</strong>
              <em>{meta.subtitle}</em>
              <small className="island-unit">{unitLine.split(' · ').slice(-1)[0]}</small>
            </button>
          )
        })}
      </section>

      <p className="footnote">
        历史最高 {progress.bestCombo} 连击 · 答对触发连击播报，答错也有讲解帮孩子学会。
      </p>
    </main>
  )
}

function SubjectScreen({
  subject,
  settings,
  onBack,
  onPlay,
}: {
  subject: Subject
  settings: Settings
  onBack: () => void
  onPlay: (gameId: string) => void
}) {
  const meta = SUBJECT_META[subject]
  const sync = textbookSummary(settings)
  const boss = bossForBattle(subject, subject)
  const unitText = subjectSyncLine(sync, subject)

  useEffect(() => {
    if (subject === 'chinese') preloadSprites(['chinese-chars', 'chinese-poems'])
    if (subject === 'english') preloadSprites(['english-words', 'english-sentences'])
  }, [subject])

  return (
    <main className="page">
      <button className="back" type="button" onClick={onBack}>
        ← 返回峡谷大厅
      </button>
      <section className={`subject-hero panel island--${meta.color}`}>
        <div className="subject-hero-left">
          <span className="subject-emoji">{meta.emoji}</span>
          <div>
            <p className="season-tag">{meta.arenaTag}</p>
            <h1>{meta.title}</h1>
            <p className="subject-unit">{unitText}</p>
            <p className="subject-sub">题目跟着这个单元走，每局 8 题，击败 {boss.name} 赢三星！</p>
          </div>
        </div>
        <div className="subject-boss-chip">
          <span>{boss.emoji}</span>
          <b>{boss.name}</b>
        </div>
      </section>
      <section className="game-grid">
        {gamesFor(subject, settings).map((game) => (
          <button key={game.id} className="game panel" type="button" onClick={() => onPlay(game.id)}>
            <span className="game-emoji">{game.emoji}</span>
            <strong>{game.title}</strong>
            <em>{game.blurb}</em>
          </button>
        ))}
      </section>
    </main>
  )
}

function PlayScreen({
  gameId,
  settings,
  onExit,
  onFinish,
}: {
  gameId: string
  settings: Settings
  onExit: () => void
  onFinish: (
    result: Omit<PlayResult, 'rankBefore' | 'rankAfter' | 'rankedUp'>,
    questions: Question[],
    answers: string[],
  ) => void
}) {
  const game = gameById(gameId) ?? GAMES[0]
  const hero = heroById(settings.heroId)
  const boss = bossForBattle(game.subject, gameId)
  const questions = useMemo(() => buildRound(gameId, settings), [gameId, settings])
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [usedLetters, setUsedLetters] = useState<number[]>([])
  const [locked, setLocked] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [hits, setHits] = useState(0)
  const [callout, setCallout] = useState<ComboCallout | null>(null)
  const [fx, setFx] = useState<'idle' | 'hit' | 'shield'>('idle')
  const lockRef = useRef(false)
  const advanceTimer = useRef<number | null>(null)
  const pendingNextRef = useRef<(() => void) | null>(null)

  const question = questions[index]
  const currentAnswer = question ? (question.input === 'spell' ? picked.join('') : typed) : ''

  useEffect(() => {
    preloadSprites([
      settings.voicePack === 'hype' ? 'announcer-hype' : 'announcer-classic',
      'chinese-chars',
      'chinese-poems',
      'english-words',
      'english-sentences',
    ])
  }, [settings.voicePack])

  useEffect(() => {
    return () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current)
    }
  }, [])

  useEffect(() => {
    if (question?.speak && question.skill === '听音选词') {
      const delay = index === 0 ? 550 : 120
      const timer = window.setTimeout(() => {
        speak(question.speak ?? '', question.speakLang, settings.voiceOn)
      }, delay)
      return () => window.clearTimeout(timer)
    }
  }, [question, index, settings.voiceOn])

  if (!question) {
    return (
      <main className="page">
        <button className="back" type="button" onClick={onExit}>
          ← 离开
        </button>
        <section className="panel parent">
          <h1>这一局还没准备好</h1>
          <p>请回到家长页，确认课本单元后再试一次。</p>
        </section>
      </main>
    )
  }

  function resetQuestionState() {
    lockRef.current = false
    pendingNextRef.current = null
    setTyped('')
    setPicked([])
    setUsedLetters([])
    setLocked(false)
    setFx('idle')
  }

  function advanceNow() {
    if (advanceTimer.current) {
      window.clearTimeout(advanceTimer.current)
      advanceTimer.current = null
    }
    const fn = pendingNextRef.current
    pendingNextRef.current = null
    if (fn) fn()
  }

  function submit(value: string) {
    if (lockRef.current || locked || !value) return
    lockRef.current = true
    const normalized = question.input === 'spell' ? value.toLowerCase() : value
    const correct = normalized === question.answer
    setLocked(true)
    setTyped(normalized)

    const nextAnswers = [...answers, normalized]
    setAnswers(nextAnswers)

    let nextMaxCombo = maxCombo
    if (correct) {
      const nextCombo = combo + 1
      const isFirstRight = hits === 0
      nextMaxCombo = Math.max(maxCombo, nextCombo)
      setCombo(nextCombo)
      setMaxCombo(nextMaxCombo)
      setHits((prev) => prev + 1)
      setFx('hit')

      if (settings.soundOn) playCorrect(nextCombo)
      const streak = calloutForStreak(nextCombo, isFirstRight)
      if (streak) {
        setCallout(streak)
        playAnnouncer(streak.key, settings.voicePack, settings.voiceOn)
      } else {
        setCallout(null)
        const key = ['good_1', 'good_2', 'good_3'][nextAnswers.length % 3]
        playAnnouncer(key, settings.voicePack, settings.voiceOn)
      }
    } else {
      setCombo(0)
      setCallout(null)
      setFx('shield')
      if (settings.soundOn) playWrong()
      const key = ['encourage_1', 'encourage_2', 'encourage_3'][nextAnswers.length % 3]
      playAnnouncer(key, settings.voicePack, settings.voiceOn)
    }

    const proceed = () => {
      if (index + 1 >= questions.length) {
        const correctCount = questions.filter((item, i) => nextAnswers[i] === item.answer).length
        const stars = starsForScore(correctCount, questions.length)
        const misses = questions
          .map((item, i) =>
            nextAnswers[i] === item.answer
              ? null
              : {
                  prompt: [item.visual, item.hint || item.prompt].filter(Boolean).join(' · '),
                  answer: item.answer,
                  explain: item.explain,
                },
          )
          .filter((item): item is { prompt: string; answer: string; explain: string } => Boolean(item))
        onFinish(
          {
            subject: game.subject,
            gameId,
            gameTitle: game.title,
            correct: correctCount,
            total: questions.length,
            stars,
            maxCombo: nextMaxCombo,
            isMvp: stars === 3,
            misses,
          },
          questions,
          nextAnswers,
        )
      } else {
        resetQuestionState()
        setIndex(index + 1)
      }
    }

    pendingNextRef.current = proceed
    advanceTimer.current = window.setTimeout(proceed, correct ? 1350 : 2800)
  }

  const bossHpLeft = Math.max(0, questions.length - hits)
  const bossHpPct = Math.round((bossHpLeft / questions.length) * 100)
  const feedback =
    locked && currentAnswer
      ? currentAnswer === question.answer
        ? '漂亮操作！命中目标！'
        : `稳住，我们能赢！正确答案是 ${question.answer}`
      : ''

  return (
    <main className="page play-page">
      <div className="play-top">
        <button className="back" type="button" onClick={onExit}>
          ← 离开
        </button>
        <strong className="play-title">
          {game.emoji} {game.title}
        </strong>
        <div className="play-meta">
          {combo >= 2 && <span className="combo-pill">🔥 {combo}连击</span>}
          <span className="progress-pill">
            {index + 1}/{questions.length}
          </span>
        </div>
      </div>

      <section className={`battle-strip panel battle-strip--${fx}`}>
        <div className="fighter fighter--hero">
          <HeroAvatar heroId={hero.id} mood={fx === 'hit' ? 'attack' : 'idle'} size="sm" />
          <div className="fighter-info">
            <b>{hero.name}</b>
            <small>{combo >= 2 ? `火力全开 ${combo}连击` : '蓄力出招中'}</small>
          </div>
        </div>

        <div className="battle-center">
          {fx === 'hit' ? (
            <span className="fx-badge fx-badge--hit">⚡ -100 暴击！</span>
          ) : fx === 'shield' ? (
            <span className="fx-badge fx-badge--shield">🛡️ 护盾格挡</span>
          ) : (
            <span className="vs-badge">VS</span>
          )}
        </div>

        <div className="fighter fighter--boss">
          <div className="fighter-info fighter-info--right">
            <b>{boss.name}</b>
            <div className="hp-bar" aria-label={`守卫剩余血量 ${bossHpLeft}/${questions.length}`}>
              <i style={{ width: `${bossHpPct}%` }} />
            </div>
          </div>
          <span className={`boss-avatar ${fx === 'hit' ? 'is-hit' : ''}`}>{boss.emoji}</span>
        </div>
      </section>

      {callout && fx === 'hit' && (
        <div className={`callout-banner callout-banner--${callout.tone}`} role="status">
          <span className="callout-en">{callout.en}</span>
          <strong>{callout.zh}</strong>
        </div>
      )}

      <div className="dots">
        {questions.map((item, i) => (
          <i key={item.id} className={i < index ? 'done' : i === index ? 'now' : ''} />
        ))}
      </div>

      <section className="question card">
        <p className="skill">{question.skill}</p>
        {question.visual && <div className="visual">{question.visual}</div>}
        <h2>{question.prompt}</h2>
        {question.hint && <p className="hint">{question.hint}</p>}
        {question.speak && (
          <button
            className="speak"
            type="button"
            onClick={() => speak(question.speak ?? '', question.speakLang, true)}
          >
            🔊 再听一遍
          </button>
        )}

        {question.input === 'choice' && (
          <div className={`choices ${question.choices && question.choices.length <= 3 ? 'three' : ''}`}>
            {question.choices?.map((choice) => {
              const state = !locked
                ? ''
                : choice === question.answer
                  ? 'right'
                  : choice === currentAnswer
                    ? 'wrong'
                    : ''
              return (
                <button
                  key={choice}
                  className={`choice ${state}`}
                  type="button"
                  onClick={() => {
                    if (settings.soundOn) playTap()
                    submit(choice)
                  }}
                >
                  {choice}
                </button>
              )
            })}
          </div>
        )}

        {question.input === 'number' && (
          <div className="number-pad">
            <div className="typed">{typed || '？'}</div>
            <div className="keys">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '清空', '0', '确定', '-', '.'].map((key) => (
                <button
                  key={key}
                  type="button"
                  className={key === '确定' ? 'key-ok' : key === '清空' ? 'key-clear' : ''}
                  onClick={() => {
                    if (locked) return
                    if (settings.soundOn) playTap()
                    if (key === '清空') setTyped('')
                    else if (key === '确定') submit(typed)
                    else if (key === '-') setTyped((prev) => (prev.startsWith('-') ? prev.slice(1) : `-${prev}`))
                    else if (key === '.') setTyped((prev) => (prev.includes('.') ? prev : `${prev || '0'}.`))
                    else setTyped((prev) => (prev + key).slice(0, 10))
                  }}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        )}

        {question.input === 'spell' && (
          <div className="spell">
            <div className="typed">{picked.join('') || '点字母来拼'}</div>
            <div className="letters">
              {question.letters?.map((letter, letterIndex) => (
                <button
                  key={`${letter}-${letterIndex}`}
                  type="button"
                  disabled={locked || usedLetters.includes(letterIndex)}
                  onClick={() => {
                    if (locked) return
                    if (settings.soundOn) playTap()
                    const nextUsed = [...usedLetters, letterIndex]
                    const next = nextUsed.map((idx) => question.letters?.[idx] ?? '')
                    setUsedLetters(nextUsed)
                    setPicked(next)
                    if (next.length === question.answer.length) submit(next.join(''))
                  }}
                >
                  {letter}
                </button>
              ))}
            </div>
            <button
              className="ghost-light"
              type="button"
              onClick={() => {
                setPicked([])
                setUsedLetters([])
              }}
            >
              重来
            </button>
          </div>
        )}

        {feedback && <p className={`feedback ${currentAnswer === question.answer ? 'ok' : 'no'}`}>{feedback}</p>}
        {locked && currentAnswer !== question.answer && (
          <div className="explain-box">
            <p className="explain">{question.explain}</p>
            <button className="next-btn" type="button" onClick={advanceNow}>
              我记住了，下一题 →
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

function ResultScreen({
  result,
  settings,
  starsTotal,
  onAgain,
  onHome,
}: {
  result: PlayResult
  settings: Settings
  starsTotal: number
  onAgain: () => void
  onHome: () => void
}) {
  const hero = heroById(settings.heroId)
  const rank = rankForStars(starsTotal)
  const isWin = result.stars >= 1

  useEffect(() => {
    if (settings.soundOn) {
      if (result.rankedUp) playRankUp()
      else playVictory(result.isMvp)
    }
    const line = result.isMvp ? 'mvp' : isWin ? 'victory' : 'finish_try'
    playAnnouncer(line, settings.voicePack, settings.voiceOn)
    const timer = window.setTimeout(() => {
      if (result.rankedUp) {
        playAnnouncer('rank_up', settings.voicePack, settings.voiceOn)
      } else if (isWin) {
        playHeroVoice(hero.id, 'win', hero.lineWin, settings.voiceOn)
      }
    }, 2400)
    return () => window.clearTimeout(timer)
  }, [result.isMvp, result.rankedUp, isWin, settings.soundOn, settings.voiceOn, settings.voicePack, hero.id, hero.lineWin])

  return (
    <main className="page">
      <section className="result panel">
        <div className={`victory-crest ${isWin ? 'is-win' : ''}`}>
          <span className="victory-en">{isWin ? 'VICTORY' : 'KEEP GOING'}</span>
          <h1>{isWin ? '胜利！' : '闯关完成'}</h1>
          {result.isMvp && <span className="mvp-ribbon">👑 本局 MVP</span>}
        </div>

        <div className="result-hero-row">
          <HeroAvatar heroId={hero.id} mood={isWin ? 'cheer' : 'think'} size="lg" />
          <div className="result-rank-card">
            <RankCrest rank={rank} size="md" />
            <div>
              <b>{rank.name}</b>
              <p>{result.rankedUp ? `🎉 恭喜从 ${result.rankBefore} 晋级！` : `累计 ⭐ ${starsTotal}`}</p>
            </div>
          </div>
        </div>

        <p className="eyebrow">
          {subjectLabel(result.subject)} · {result.gameTitle}
        </p>

        <div className="stars">{'⭐'.repeat(result.stars) || '🌱'}</div>

        <div className="stat-grid">
          <div>
            <b>
              {result.correct}/{result.total}
            </b>
            <span>答对题数</span>
          </div>
          <div>
            <b>{result.maxCombo} 连击</b>
            <span>本局最高</span>
          </div>
          <div>
            <b>+{result.stars} ⭐</b>
            <span>段位星星</span>
          </div>
        </div>

        {result.misses.length > 0 && (
          <div className="miss-list">
            <strong>📖 复盘宝典（记一记，下局拿 MVP）</strong>
            {result.misses.map((miss) => (
              <article key={miss.prompt + miss.answer}>
                <p>{miss.prompt}</p>
                <em>
                  答案：{miss.answer}。{miss.explain}
                </em>
              </article>
            ))}
          </div>
        )}

        <div className="result-actions">
          <button className="primary-gold" type="button" onClick={onAgain}>
            ⚔️ 再战一局
          </button>
          <button className="hud-btn hud-btn--lg" type="button" onClick={onHome}>
            🏠 返回大厅
          </button>
        </div>
      </section>
    </main>
  )
}

function ParentScreen({
  settings,
  onChange,
  onBack,
}: {
  settings: Settings
  onChange: (settings: Settings) => void
  onBack: () => void
}) {
  const [charText, setCharText] = useState(settings.homeworkChars.join(' '))
  const [enText, setEnText] = useState(
    settings.homeworkEnglish.map((item) => `${item.en} ${item.zh}`).join('\n'),
  )
  const recognized = parseHomeworkChars(charText).filter((char) => HANZI_BY_CHAR.has(char)).length
  const unknown = parseHomeworkChars(charText).filter((char) => !HANZI_BY_CHAR.has(char))

  return (
    <main className="page">
      <button className="back" type="button" onClick={onBack}>
        ← 返回
      </button>
      <section className="card parent">
        <h1>家长页</h1>
        <p>
          先选孩子正在学的课本单元，游戏就会跟着老师的进度走。如果老师另外布置了生字或单词，也可以再贴进来，系统会优先练这些内容。
        </p>
        <label>
          孩子的名字
          <input
            value={settings.childName}
            onChange={(event) => onChange({ ...settings, childName: event.target.value })}
            placeholder="例如：小雨"
          />
        </label>
        <label>
          年级
          <select
            value={settings.grade}
            onChange={(event) =>
              onChange(resetUnitsForBook({ ...settings, grade: Number(event.target.value) as Grade }))
            }
          >
            {([1, 2, 3, 4, 5, 6] as Grade[]).map((grade) => (
              <option key={grade} value={grade}>
                {GRADE_NAMES[grade]}
              </option>
            ))}
          </select>
        </label>
        <label>
          学期
          <select
            value={settings.semester}
            onChange={(event) =>
              onChange(
                resetUnitsForBook({
                  ...settings,
                  semester: event.target.value === 'down' ? 'down' : 'up',
                }),
              )
            }
          >
            <option value="up">{GRADE_NAMES[settings.grade]}上册</option>
            <option value="down">{GRADE_NAMES[settings.grade]}下册</option>
          </select>
        </label>
        <label>
          同步范围
          <select
            value={settings.syncScope}
            onChange={(event) =>
              onChange({ ...settings, syncScope: event.target.value === 'review' ? 'review' : 'unit' })
            }
          >
            <option value="unit">只练当前单元</option>
            <option value="review">复习到当前单元</option>
          </select>
        </label>
        <label>
          语文当前单元
          <select
            value={Math.min(settings.chineseUnit, chineseUnits(settings.grade, settings.semester).length)}
            onChange={(event) => onChange({ ...settings, chineseUnit: Number(event.target.value) })}
          >
            {chineseUnits(settings.grade, settings.semester).map((unit) => (
              <option key={unit.unit} value={unit.unit}>
                {unit.title}（{unit.lessons.join('、')}）
              </option>
            ))}
          </select>
        </label>
        <label>
          数学当前单元
          <select
            value={Math.min(settings.mathUnit, mathUnits(settings.grade, settings.semester).length)}
            onChange={(event) => onChange({ ...settings, mathUnit: Number(event.target.value) })}
          >
            {mathUnits(settings.grade, settings.semester).map((unit) => (
              <option key={unit.unit} value={unit.unit}>
                {unit.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          英语教材
          <select
            value={settings.englishBook}
            onChange={(event) =>
              onChange({
                ...settings,
                englishBook: event.target.value === 'pep' ? 'pep' : 'xinqidian',
                englishUnit: 1,
              })
            }
          >
            <option value="xinqidian">{ENGLISH_BOOKS.xinqidian.name}</option>
            <option value="pep">{ENGLISH_BOOKS.pep.name}</option>
          </select>
        </label>
        <label>
          英语当前单元
          <select
            value={Math.min(
              settings.englishUnit,
              englishUnits(settings.englishBook, settings.grade, settings.semester).length,
            )}
            onChange={(event) => onChange({ ...settings, englishUnit: Number(event.target.value) })}
          >
            {englishUnits(settings.englishBook, settings.grade, settings.semester).map((unit) => (
              <option key={unit.unit} value={unit.unit}>
                {unit.title}
              </option>
            ))}
          </select>
        </label>
        {EXTRA_SUBJECTS.map((subject) => {
          const key = extraUnitKey(subject)
          const units = extraUnits(subject, settings.grade, settings.semester)
          const current = Number(settings[key] ?? 1)
          return (
            <label key={subject}>
              {subject === 'morality'
                ? '道德与法治当前单元'
                : subject === 'science'
                  ? '科学当前单元'
                  : subject === 'music'
                    ? '音乐当前单元'
                    : subject === 'art'
                      ? '美术当前单元'
                      : subject === 'pe'
                        ? '体育当前单元'
                        : subject === 'labor'
                          ? '劳动当前单元'
                          : '信息科技当前单元'}
              <select
                value={Math.min(current, units.length)}
                onChange={(event) => onChange({ ...settings, [key]: Number(event.target.value) })}
              >
                {units.map((unit) => (
                  <option key={unit.unit} value={unit.unit}>
                    {unit.title}
                  </option>
                ))}
              </select>
            </label>
          )
        })}
        <label>
          播报语音包
          <select
            value={settings.voicePack}
            onChange={(event) =>
              onChange({ ...settings, voicePack: event.target.value === 'hype' ? 'hype' : 'classic' })
            }
          >
            <option value="classic">经典女声播报</option>
            <option value="hype">热血解说播报</option>
          </select>
        </label>
        <label>
          本周生字
          <textarea
            value={charText}
            onChange={(event) => setCharText(event.target.value)}
            placeholder="直接粘贴，例如：塘 脑 袋 灰 迎"
            rows={4}
          />
        </label>
        <p className="hint">
          已认出 {recognized} 个字，保存后会优先出现在识字游戏里
          {unknown.length > 0 ? `。这些字还没收进字库，会先跳过：${unknown.join(' ')}` : '。'}
        </p>
        <label>
          本周英语单词
          <textarea
            value={enText}
            onChange={(event) => setEnText(event.target.value)}
            placeholder={'一行一个，例如：\napple 苹果\npanda 熊猫'}
            rows={5}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={settings.voiceOn}
            onChange={(event) => onChange({ ...settings, voiceOn: event.target.checked })}
          />
          打开真人语音播报与读题
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={settings.soundOn}
            onChange={(event) => onChange({ ...settings, soundOn: event.target.checked })}
          />
          打开技能打击音效
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={settings.bgmOn}
            onChange={(event) => onChange({ ...settings, bgmOn: event.target.checked })}
          />
          打开轻快背景音乐
        </label>
        <button
          className="primary-gold"
          type="button"
          onClick={() => {
            onChange({
              ...settings,
              homeworkChars: parseHomeworkChars(charText),
              homeworkEnglish: parseHomeworkEnglish(enText),
            })
            onBack()
          }}
        >
          保存本周任务
        </button>
      </section>
    </main>
  )
}

function ReportScreen({
  progress,
  onBack,
  onReset,
}: {
  progress: Progress
  onBack: () => void
  onReset: () => void
}) {
  const rank = rankForStars(progress.stars)
  const skills = Object.entries(progress.skills).sort((a, b) => {
    const ar = a[1].total ? a[1].correct / a[1].total : 0
    const br = b[1].total ? b[1].correct / b[1].total : 0
    return ar - br
  })

  return (
    <main className="page">
      <button className="back" type="button" onClick={onBack}>
        ← 返回
      </button>
      <section className="panel report-card">
        <div className="report-head">
          <RankCrest rank={rank} size="md" />
          <div>
            <p className="season-tag">个人荣誉战绩</p>
            <h1>{rank.name}</h1>
            <p className="report-sub">
              累计 ⭐ {progress.stars} · 参战 {progress.sessions.length} 局 · 最高 {progress.bestCombo} 连击
            </p>
          </div>
        </div>

        {skills.length === 0 && (
          <p className="report-empty">先去打一局排位赛，这里就会记录语文、数学、英语的掌握情况。</p>
        )}
        <div className="skill-list">
          {skills.map(([name, stat]) => {
            const pct = Math.round((stat.correct / stat.total) * 100)
            return (
              <div key={name} className="skill-row">
                <span>{name}</span>
                <b>{pct}%</b>
                <i style={{ width: `${pct}%` }} />
              </div>
            )
          })}
        </div>
        <button className="hud-btn" type="button" onClick={onReset}>
          清空战绩
        </button>
      </section>
    </main>
  )
}
