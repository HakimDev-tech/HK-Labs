export function ProjectArt({kind,large=false}:{kind:string;large?:boolean}){
 return <div className={`project-art art-${kind} ${large?"art-large":""}`} aria-label="Abstract visual identity preview" role="img">
  {kind==="ember"&&<><div className="ember-sun"/><div className="ember-lines"/><div className="art-label">HEATING / COOLING<br/>BUILT AROUND YOU</div><div className="ember-word">EMBER<br/>LINE<span>®</span></div><div className="ember-block">COMFORT<br/>ENGINEERED.</div></>}
  {kind==="slate"&&<><div className="slate-roof"/><div className="slate-sky"/><div className="slate-copy">BUILT TO<br/>WEATHER<br/><i>TIME.</i></div><div className="slate-index">S&amp;S — 024 / FIELD NOTES</div></>}
  {kind==="ledger"&&<><div className="ledger-grid"/><div className="ledger-seal">L<span>&</span>L</div><div className="ledger-name">LEDGER<br/><i>& LOOM</i></div><div className="ledger-caption">FINANCIAL CLARITY<br/>FOR INDEPENDENT WORK</div></>}
  {kind==="neat"&&<><div className="neat-shape one"/><div className="neat-shape two"/><div className="neat-word">neatline<span>®</span></div><div className="neat-caption">SPACE, IN ORDER.</div><div className="neat-grid-label">COMMERCIAL CARE / 001</div></>}
  {kind==="alder"&&<><div className="alder-orb"/><div className="alder-name">alder<span> dental studio</span></div><div className="alder-line"/><div className="alder-caption">A MORE CONSIDERED<br/>KIND OF CARE.</div><div className="alder-number">EST. CONCEPT / 05</div></>}
 </div>
}
