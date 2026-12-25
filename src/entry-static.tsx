import { renderToStaticMarkup } from 'react-dom/server'
import { Card, Header, Hero } from './App'
import { Adopters } from './Adoption'
import { Elements } from './Elements'
import { Forbidden } from './Forbidden'
import { About, AgentGuide, Community, Timeline } from './Atlas'
import { archive, groups, number, owner } from './catalog'

// Hashes stay in the browser. Native anchors and :target keep the edition browsable before React loads.
export function render() {
  return renderToStaticMarkup(
    <div className="print-edition">
      <Header />
      <div id="adopters"><Adopters /></div>
      <div id="403"><Forbidden /></div>
      <div id="periodic-table"><Elements /></div>
      <div id="tree" className="wrap subpage">
        <div className="intro">
          <span className="eyebrow">FAMILY TREE</span>
          <h1>协议家族树</h1>
          <p>展开家族，按作者查找不同版本。</p>
        </div>
        {Object.entries(groups).map(([name, entries]) => (
          <details key={name}>
            <summary>{name} · {entries.length}</summary>
            <div className="references">
              {entries.map((e) => (
                <a key={e.id} href={'#archive/' + number(e)}>{e.name} · {owner(e)}</a>
              ))}
            </div>
          </details>
        ))}
      </div>
      <div id="timeline"><Timeline /></div>
      <div id="community"><Community /></div>
      <div id="agent"><AgentGuide /></div>
      <div id="archive/about" className="wrap"><About /></div>
      <main className="wrap">
        <Hero />
        <section id="browse" className="collection" aria-label="协议目录">
          <div className="toolbar">
            <div>
              <strong>协议图鉴 · {archive.length}</strong>
              <p>点开插画，查看条款与原文</p>
            </div>
            <a className="subtle" href="#tree">按家族浏览</a>
          </div>
          <div className="cards">
            {archive.map((entry) => <Card key={entry.id} entry={entry} />)}
          </div>
        </section>
      </main>
    </div>,
  )
}
