import { useEffect, useState } from 'react'
import type { AppStatus } from '@shared/ipc'

const navigation = [
  { id: 'overview', label: 'Обзор', icon: '⌂' },
  { id: 'discord', label: 'Discord', icon: '◉' },
  { id: 'persona', label: 'Личность', icon: '✧' },
  { id: 'model', label: 'Модель ИИ', icon: '◇' },
  { id: 'memory', label: 'Память', icon: '▤' },
  { id: 'channels', label: 'Каналы', icon: '#' },
  { id: 'commands', label: 'Команды', icon: '/' },
  { id: 'voice', label: 'Голос', icon: '♫' },
  { id: 'logs', label: 'Журнал', icon: '≡' }
] as const

function App() {
  const [status, setStatus] = useState<AppStatus | null>(null)
  const [activePage, setActivePage] = useState('overview')

  useEffect(() => {
    let active = true
    window.aiFriend.getStatus()
      .then((result) => {
        if (active) setStatus(result)
      })
      .catch(() => {
        if (active) setStatus(null)
      })
    return () => { active = false }
  }, [])

  const activeLabel = navigation.find((item) => item.id === activePage)?.label ?? 'Обзор'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">✦</div>
          <div>
            <div className="brand-name">AI Friend</div>
            <div className="brand-caption">YOUR LOCAL COMPANION</div>
          </div>
        </div>

        <div className="sidebar-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
        <nav className="navigation" aria-label="Главная навигация">
          {navigation.map((item) => (
            <button
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              key={item.id}
              onClick={() => setActivePage(item.id)}
              type="button"
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.id === 'overview' && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="local-card">
            <div className="local-icon">⌘</div>
            <div>
              <div className="local-title">Локальный режим</div>
              <div className="local-subtitle">Данные остаются на ПК</div>
            </div>
            <span className="online-dot" />
          </div>
          <div className="sidebar-version">EARLY DEVELOPMENT · {status?.version ?? '0.1.0'}</div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">AI FRIEND <span>/</span> {activeLabel.toUpperCase()}</div>
          <div className="topbar-right">
            <span className="platform-label">WINDOWS DESKTOP</span>
            <div className="avatar">S</div>
          </div>
        </header>

        <div className="page-content">
          {activePage === 'overview' ? (
            <>
              <section className="welcome">
                <div>
                  <div className="eyebrow"><span className="sparkle">✦</span> ТВОЙ ИИ-КОМПАНЬОН</div>
                  <h1>Привет! Давай познакомимся.</h1>
                  <p>Настрой персонажа, подключи Discord и выбери локальную модель.<br />Твой компаньон будет жить на твоём компьютере.</p>
                </div>
                <div className="hero-orbit" aria-hidden="true">
                  <div className="orbit orbit-one" />
                  <div className="orbit orbit-two" />
                  <div className="hero-core">✦</div>
                  <span className="orbit-spark spark-one">✧</span>
                  <span className="orbit-spark spark-two">✦</span>
                </div>
              </section>

              <div className="section-heading">
                <div>
                  <h2>Состояние системы</h2>
                  <p>Основные компоненты твоего компаньона</p>
                </div>
                <span className="refresh-note">ЛОКАЛЬНОЕ УПРАВЛЕНИЕ</span>
              </div>

              <section className="status-grid">
                <StatusCard
                  icon="◉"
                  title="Discord"
                  value="Не подключён"
                  detail="Добавим подключение на следующем этапе"
                  state="idle"
                />
                <StatusCard
                  icon="◇"
                  title="Локальная модель"
                  value="Не настроена"
                  detail="Первым провайдером будет Ollama"
                  state="idle"
                />
                <StatusCard
                  icon="▤"
                  title="Память"
                  value="Ожидает настройки"
                  detail="Локальная база SQLite"
                  state="idle"
                />
              </section>

              <div className="section-heading setup-heading">
                <div>
                  <h2>Начало работы</h2>
                  <p>Три шага до первого разговора</p>
                </div>
                <span className="progress-label">0 / 3 ЗАВЕРШЕНО</span>
              </div>

              <section className="setup-list">
                <SetupStep number="01" title="Подключи Discord" text="Укажи токен своего Discord-приложения и проверь подключение." tag="ПОДКЛЮЧЕНИЕ" />
                <SetupStep number="02" title="Выбери модель ИИ" text="Подключи Ollama и выбери модель, которая будет отвечать на сообщения." tag="ЛОКАЛЬНЫЙ ИИ" />
                <SetupStep number="03" title="Создай личность" text="Придумай имя, характер и манеру общения своего компаньона." tag="ПЕРСОНАЖ" />
              </section>

              <div className="notice">
                <span className="notice-icon">i</span>
                <span>Это ранний каркас приложения. Подключение Discord, Ollama и сохранение настроек ещё не реализованы.</span>
              </div>
            </>
          ) : (
            <section className="placeholder-page">
              <div className="placeholder-icon">{navigation.find((item) => item.id === activePage)?.icon}</div>
              <div className="eyebrow">РАЗДЕЛ В РАЗРАБОТКЕ</div>
              <h1>{activeLabel}</h1>
              <p>Этот раздел предусмотрен архитектурой проекта. Его функциональность будет добавлена по мере разработки.</p>
              <button className="back-button" onClick={() => setActivePage('overview')} type="button">Вернуться к обзору</button>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

function StatusCard({ icon, title, value, detail, state }: {
  icon: string
  title: string
  value: string
  detail: string
  state: 'idle' | 'ready'
}) {
  return (
    <article className="status-card">
      <div className="card-top">
        <span className="card-icon">{icon}</span>
        <span className={`state-pill ${state}`}><i />{state === 'ready' ? 'ГОТОВО' : 'НЕ НАСТРОЕНО'}</span>
      </div>
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
      <div className="card-detail">{detail}</div>
    </article>
  )
}

function SetupStep({ number, title, text, tag }: {
  number: string
  title: string
  text: string
  tag: string
}) {
  return (
    <article className="setup-step">
      <div className="step-number">{number}</div>
      <div className="step-copy">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <span className="step-tag">{tag}</span>
      <span className="step-arrow">↗</span>
    </article>
  )
}

export default App
