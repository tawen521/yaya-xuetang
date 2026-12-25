import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { Mascot } from './components/Mascot'
import { GAMES, SUBJECT_META, gameById, gamesFor } from './data/games'
import { HANZI_BY_CHAR } from './data/chinese'
import { ENGLISH_BOOKS, chineseUnits, englishUnits, mathUnits } from './data/textbook'
import { buildRound, parseHomeworkChars, parseHomeworkEnglish, subjectLabel } from './lib/questions'
import { textbookSummary } from './lib/sync'
import { playCorrect, playTap, playWrong } from './lib/sound'
import { speak, stopSpeak } from './lib/speech'
import {
  DEFAULT_PROGRESS,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
  starsForScore,
} from './lib/storage'
import type { PlayResult, Progress, Question, Settings, Subject } from './types'

type Screen =
  | { name: 'home' }
  | { name: 'subject'; subject: Subject }
  | { name: 'play'; gameId: string }
  | { name: 'result'; result: PlayResult }
  | { name: 'parent' }
  | { name: 'report' }

function greetingName(settings: Settings) {
  return settings.childName.trim() || '小朋友'
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings())
  const [progress, setProgress] = useState<Progress>(() => loadProgress())
  const [screen, setScreen] = useState<Screen>({ name: 'home' })

  useEffect(() => saveSettings(settings), [settings])
  useEffect(() => saveProgress(progress), [progress])

  function goHome() {
    stopSpeak()
    setScreen({ name: 'home' })
  }

  function finishRound(result: PlayResult, questions: Question[], answers: string[]) {
    const skills = { ...progress.skills }
    questions.forEach((question, index) => {
      const prev = skills[question.skill] ?? { correct: 0, total: 0 }
      skills[question.skill] = {
        correct: prev.correct + (answers[index] === question.answer ? 1 : 0),
        total: prev.total + 1,
      }
    })
    setProgress({
      stars: progress.stars + result.stars,
      sessions: [
        {
          at: Date.now(),
          subject: result.subject,
          gameId: result.gameId,
          correct: result.correct,
          total: result.total,
          stars: result.stars,
        },
        ...progress.sessions,
      ].slice(0, 40),
      skills,
    })
    setScreen({ name: 'result', result })
  }

  return (
    <div className="app-shell">
      <div className="sky" />
      <header className="topbar">
        <button className="brand" onClick={goHome} type="button">
          <Mascot />
          <span>
            <strong>芽芽学堂</strong>
            <em>二年级边玩边学</em>
          </span>
        </button>
        <div className="top-actions">
          <span className="star-pill">⭐ {progress.stars}</span>
          <button className="ghost" type="button" onClick={() => setScreen({ name: 'report' })}>
            成长
          </button>
          <HoldButton label="家长" onHold={() => setScreen({ name: 'parent' })} />
        </div>
      </header>

      {screen.name === 'home' && (
        <HomeScreen
          settings={settings}
          progress={progress}
          onDaily={() => setScreen({ name: 'play', gameId: 'daily' })}
          onUnit={() => setScreen({ name: 'play', gameId: 'unit' })}
          onSubject={(subject) => setScreen({ name: 'subject', subject })}
        />
      )}
      {screen.name === 'subject' && (
        <SubjectScreen
          subject={screen.subject}
          settings={settings}
          onBack={goHome}
          onPlay={(gameId) => setScreen({ name: 'play', gameId })}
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
          onAgain={() => setScreen({ name: 'play', gameId: screen.result.gameId })}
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
    </div>
  )
}

function HoldButton({ label, onHold }: { label: string; onHold: () => void }) {
  const timer = useRef<number | null>(null)
  const [holding, setHolding] = useState(false)

  function start(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    setHolding(true)
    timer.current = window.setTimeout(() => {
      setHolding(false)
      onHold()
    }, 1200)
  }

  function cancel() {
    setHolding(false)
    if (timer.current) window.clearTimeout(timer.current)
  }

  return (
    <button
      className={`ghost hold ${holding ? 'holding' : ''}`}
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
  onDaily,
  onUnit,
  onSubject,
}: {
  settings: Settings
  progress: Progress
  onDaily: () => void
  onUnit: () => void
  onSubject: (subject: Subject) => void
}) {
  const sync = textbookSummary(settings)
  const todayCount = progress.sessions.filter((item) => {
    const date = new Date(item.at)
    const now = new Date()
    return date.toDateString() === now.toDateString()
  }).length

  return (
    <main className="page">
      <section className="hero card">
        <div>
          <p className="eyebrow">{settings.semester === 'up' ? '二年级上册' : '二年级下册'} · {sync.scope}</p>
          <h1>你好，{greetingName(settings)}！</h1>
          <p className="lead">练习会跟着课本当前单元走。老师这周教到哪一单元，请家长在“家长”页选好。</p>
        </div>
        <Mascot mood="cheer" />
      </section>

      <section className="sync card">
        <strong>课本同步</strong>
        <p>语文：{sync.chinese}</p>
        <p>数学：{sync.math}</p>
        <p>英语：{sync.english}</p>
        <button className="primary" type="button" onClick={onUnit}>
          开始本单元闯关
        </button>
      </section>

      <button className="daily card" type="button" onClick={onDaily}>
        <span className="daily-emoji">⭐</span>
        <span>
          <strong>今日闯关</strong>
          <em>按当前课本单元，语数英各练几题</em>
        </span>
        <span className="go">开始</span>
      </button>

      <section className="island-grid">
        {(Object.keys(SUBJECT_META) as Subject[]).map((subject) => {
          const meta = SUBJECT_META[subject]
          return (
            <button
              key={subject}
              className={`island card ${meta.color}`}
              type="button"
              onClick={() => onSubject(subject)}
            >
              <span className="island-emoji">{meta.emoji}</span>
              <strong>{meta.title}</strong>
              <em>{meta.subtitle}</em>
            </button>
          )
        })}
      </section>

      <p className="footnote">今天已经完成 {todayCount} 局。答对会得到星星，错了也能马上看到讲解。</p>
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
  const unitText = subject === 'chinese' ? sync.chinese : subject === 'math' ? sync.math : sync.english
  return (
    <main className="page">
      <button className="back" type="button" onClick={onBack}>
        ← 回到小岛地图
      </button>
      <section className={`subject-hero card ${meta.color}`}>
        <span>{meta.emoji}</span>
        <div>
          <h1>{meta.title}</h1>
          <p>{unitText}</p>
          <p>{meta.subtitle}。题目跟着这个单元走，每局 8 题。</p>
        </div>
      </section>
      <section className="game-grid">
        {gamesFor(subject).map((game) => (
          <button key={game.id} className="game card" type="button" onClick={() => onPlay(game.id)}>
            <span>{game.emoji}</span>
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
  onFinish: (result: PlayResult, questions: Question[], answers: string[]) => void
}) {
  const game = gameById(gameId) ?? GAMES[0]
  const questions = useMemo(() => buildRound(gameId, settings), [gameId, settings])
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [usedLetters, setUsedLetters] = useState<number[]>([])
  const [locked, setLocked] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])
  const lockRef = useRef(false)
  const question = questions[index]
  const currentAnswer = question ? (question.input === 'spell' ? picked.join('') : typed) : ''

  useEffect(() => {
    if (question?.speak && question.skill === '听音选词') {
      speak(question.speak, question.speakLang)
    }
  }, [question])

  if (!question) {
    return (
      <main className="page">
        <button className="back" type="button" onClick={onExit}>
          ← 离开
        </button>
        <section className="card parent">
          <h1>这一局还没准备好</h1>
          <p>请回到家长页，确认课本单元后再试一次。</p>
        </section>
      </main>
    )
  }

  function resetQuestionState() {
    lockRef.current = false
    setTyped('')
    setPicked([])
    setUsedLetters([])
    setLocked(false)
  }

  function submit(value: string) {
    if (lockRef.current || locked || !value) return
    lockRef.current = true
    const normalized = question.input === 'spell' ? value.toLowerCase() : value
    const correct = normalized === question.answer
    setLocked(true)
    setTyped(normalized)
    if (settings.soundOn) {
      if (correct) playCorrect()
      else playWrong()
    }
    const nextAnswers = [...answers, normalized]
    setAnswers(nextAnswers)
    window.setTimeout(() => {
      if (index + 1 >= questions.length) {
        const correctCount = questions.filter((item, i) => nextAnswers[i] === item.answer).length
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
            stars: starsForScore(correctCount, questions.length),
            misses,
          },
          questions,
          nextAnswers,
        )
      } else {
        resetQuestionState()
        setIndex(index + 1)
      }
    }, correct ? 1000 : 2600)
  }

  const feedback =
    locked && currentAnswer
      ? currentAnswer === question.answer
        ? '太棒了！'
        : `再看看：正确答案是 ${question.answer}`
      : ''

  return (
    <main className="page play-page">
      <div className="play-top">
        <button className="back" type="button" onClick={onExit}>
          ← 离开
        </button>
        <strong>
          {game.emoji} {game.title}
        </strong>
        <span>
          {index + 1}/{questions.length}
        </span>
      </div>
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
            onClick={() => speak(question.speak ?? '', question.speakLang)}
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
                    playTap()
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
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '清空', '0', '确定'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    if (locked) return
                    playTap()
                    if (key === '清空') setTyped('')
                    else if (key === '确定') submit(typed)
                    else setTyped((prev) => (prev + key).slice(0, 6))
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
                    playTap()
                    const nextUsed = [...usedLetters, letterIndex]
                    const next = nextUsed.map((index) => question.letters?.[index] ?? '')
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
              className="ghost"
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
        {locked && currentAnswer !== question.answer && <p className="explain">{question.explain}</p>}
      </section>
    </main>
  )
}

function ResultScreen({
  result,
  onAgain,
  onHome,
}: {
  result: PlayResult
  onAgain: () => void
  onHome: () => void
}) {
  return (
    <main className="page">
      <section className="result card">
        <Mascot mood={result.stars >= 2 ? 'cheer' : 'think'} />
        <p className="eyebrow">{subjectLabel(result.subject)}</p>
        <h1>{result.gameTitle}完成啦</h1>
        <p className="score">
          答对 {result.correct} / {result.total} 题
        </p>
        <div className="stars">{'⭐'.repeat(result.stars) || '🌱'}</div>
        <p>{result.stars >= 2 ? '你把今天的知识练扎实了！' : '没关系，看看讲解，再闯一次会更好。'}</p>
        {result.misses.length > 0 && (
          <div className="miss-list">
            <strong>这几题可以再记一记</strong>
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
          <button className="primary" type="button" onClick={onAgain}>
            再玩一局
          </button>
          <button className="ghost" type="button" onClick={onHome}>
            回到地图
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
        <p>先选孩子正在学的课本单元，游戏就会跟着老师的进度走。如果老师另外布置了生字或单词，也可以再贴进来，系统会优先练这些内容。</p>
        <label>
          孩子的名字
          <input
            value={settings.childName}
            onChange={(event) => onChange({ ...settings, childName: event.target.value })}
            placeholder="例如：小雨"
          />
        </label>
        <label>
          学期
          <select
            value={settings.semester}
            onChange={(event) =>
              onChange({
                ...settings,
                semester: event.target.value === 'down' ? 'down' : 'up',
                chineseUnit: 1,
                mathUnit: 1,
                englishUnit: 1,
              })
            }
          >
            <option value="up">二年级上册</option>
            <option value="down">二年级下册</option>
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
            value={Math.min(settings.chineseUnit, chineseUnits(settings.semester).length)}
            onChange={(event) => onChange({ ...settings, chineseUnit: Number(event.target.value) })}
          >
            {chineseUnits(settings.semester).map((unit) => (
              <option key={unit.unit} value={unit.unit}>
                {unit.title}（{unit.lessons.join('、')}）
              </option>
            ))}
          </select>
        </label>
        <label>
          数学当前单元
          <select
            value={Math.min(settings.mathUnit, mathUnits(settings.semester).length)}
            onChange={(event) => onChange({ ...settings, mathUnit: Number(event.target.value) })}
          >
            {mathUnits(settings.semester).map((unit) => (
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
            value={Math.min(settings.englishUnit, englishUnits(settings.englishBook, settings.semester).length)}
            onChange={(event) => onChange({ ...settings, englishUnit: Number(event.target.value) })}
          >
            {englishUnits(settings.englishBook, settings.semester).map((unit) => (
              <option key={unit.unit} value={unit.unit}>
                {unit.title}
              </option>
            ))}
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
            checked={settings.soundOn}
            onChange={(event) => onChange({ ...settings, soundOn: event.target.checked })}
          />
          打开音效和读题
        </label>
        <button
          className="primary"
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
      <section className="card parent">
        <h1>成长记录</h1>
        <p>一共得到 {progress.stars} 颗星，完成 {progress.sessions.length} 局。</p>
        {skills.length === 0 && <p>先去玩一局，这里就会出现语文、数学、英语的练习情况。</p>}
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
        <button className="ghost" type="button" onClick={onReset}>
          清空记录
        </button>
      </section>
    </main>
  )
}
