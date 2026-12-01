import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Footer from '../components/Footer'
import Field from '../components/Field'
import { SUBJECTS, GRADES, DIFFICULTIES, GAME_MODE } from '../game/constants'

const updates = [
  {
    date: '2026-12-02',
    changes: [
      '첫 화면에서 최근 업데이트 날짜와 변경 내역을 볼 수 있어요.',
      '태블릿과 휴대폰에서도 스윙 버튼으로 공을 칠 수 있어요.',
      '타이밍 게이지의 색 칸과 실제 스윙 판정 시점을 맞췄어요.',
    ],
  },
  { date: '2026-05-21', changes: ['AI 연결 없이도 준비된 문제로 바로 경기할 수 있어요.'] },
]

export default function Home({ onStart }) {
  const [subject, setSubject] = useState('math')
  const [grade, setGrade] = useState(3)
  const [difficulty, setDifficulty] = useState('normal')
  const [mode, setMode] = useState(GAME_MODE.INNING)

  const Chip = ({ active, children, onClick }) => (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-button text-sm border transition ${
        active
          ? 'bg-coral text-white border-coral'
          : 'bg-white text-text border-black/10 hover:bg-black/5'
      }`}
    >
      {children}
    </button>
  )

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 max-w-md mx-auto w-full px-5 pt-6 pb-10">
        <header className="text-center mb-4">
          <h1 className="font-score text-4xl text-coral leading-none">뚝딱야구</h1>
          <p className="text-xs opacity-70 mt-1">타이밍 + 퀴즈로 안타를 노려라!</p>
        </header>

        <details className="mb-4 rounded-button border border-black/10 bg-white px-4 text-sm text-text">
          <summary className="cursor-pointer py-2.5 font-semibold">
            최근 업데이트: <time dateTime={updates[0].date}>{updates[0].date}</time>
          </summary>
          <ol className="space-y-2 pb-3">
            {updates.map(({ date, changes }) => (
              <li key={date}>
                <time dateTime={date} className="font-semibold">{date}</time>
                <ul className="ml-4 list-disc space-y-1 pt-1">
                  {changes.map(change => <li key={change}>{change}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </details>

        <div className="mb-4 rounded-card overflow-hidden bg-sky/30">
          <Field />
        </div>

        <Card className="mb-3">
          <p className="text-sm font-semibold mb-2">과목</p>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <Chip key={s.id} active={subject === s.id} onClick={() => setSubject(s.id)}>
                {s.label}
              </Chip>
            ))}
          </div>
        </Card>

        <Card className="mb-3">
          <p className="text-sm font-semibold mb-2">학년</p>
          <div className="flex flex-wrap gap-2">
            {GRADES.map((g) => (
              <Chip key={g} active={grade === g} onClick={() => setGrade(g)}>
                {g}학년
              </Chip>
            ))}
          </div>
        </Card>

        <Card className="mb-3">
          <p className="text-sm font-semibold mb-2">난이도</p>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTIES.map((d) => (
              <Chip key={d.id} active={difficulty === d.id} onClick={() => setDifficulty(d.id)}>
                {d.label}
              </Chip>
            ))}
          </div>
          <p className="text-xs text-text/60 mt-2">
            쉬움 = 1루타까지 · 보통 = 2루타까지 · 어려움 = 홈런 가능
          </p>
        </Card>

        <Card className="mb-5">
          <p className="text-sm font-semibold mb-2">게임 모드</p>
          <div className="flex gap-2">
            <Chip active={mode === GAME_MODE.INNING} onClick={() => setMode(GAME_MODE.INNING)}>
              3이닝 (수업용)
            </Chip>
            <Chip active={mode === GAME_MODE.AT_BAT} onClick={() => setMode(GAME_MODE.AT_BAT)}>
              10타석 (빠른 플레이)
            </Chip>
          </div>
        </Card>

        <Button
          className="w-full text-lg py-4"
          onClick={() => onStart({ subject, grade, difficulty, mode })}
        >
          ⚾ 경기 시작
        </Button>
      </main>
      <Footer />
    </div>
  )
}
