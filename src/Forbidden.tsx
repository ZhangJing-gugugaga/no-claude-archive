import { ArrowRight, LockKeyhole } from 'lucide-react'

export function Forbidden() {
  return (
    <main className="wrap forbidden-page" aria-labelledby="forbidden-title">
      <section className="forbidden-file">
        <div className="forbidden-meta">
          <span>NC ARCHIVE / ACCESS CONTROL</span>
          <span>RECORD No. 403</span>
        </div>
        <div className="forbidden-layout">
          <div className="forbidden-copy">
            <span className="eyebrow"><LockKeyhole size={15} /> RESTRICTED ENTRY</span>
            <h1 id="forbidden-title">档案入口已封存</h1>
            <p>这条路径不在当前档案索引中。即使是档案管理员的寄居蟹，也不能从已经封存的抽屉里取出它。</p>
            <a className="solid" href="#archive">返回图鉴 <ArrowRight size={17} /></a>
          </div>
          <div className="forbidden-exhibit" aria-hidden="true">
            <span className="forbidden-number">403</span>
            <div className="forbidden-label">ACCESS<br />DENIED<span>封存 · RESTRICTED</span></div>
            <img src="/archivist.webp" alt="" width="1774" height="887" />
          </div>
        </div>
        <div className="forbidden-bottom">
          <span>STATUS: CLOSED / 不予调阅</span>
          <span className="forbidden-barcode" aria-hidden="true" />
          <span>NO CLAUDE ARCHIVE</span>
        </div>
      </section>
    </main>
  )
}
