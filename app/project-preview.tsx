'use client';

import { useState } from 'react';
import { BookOpen, Sprout, MessageSquare, Check, RotateCcw } from 'lucide-react';

export default function ProjectPreview({ id }: { id: string }) {
  const [revealed, setRevealed] = useState(false);
  const [punjabi, setPunjabi] = useState(false);

  return <div className={'idea-preview idea-' + id}>
    <div className="idea-header"><span>{id === 'research' ? <BookOpen size={16}/> : id === 'agri' ? <Sprout size={16}/> : <MessageSquare size={16}/>} {id === 'research' ? 'Read between the findings' : id === 'agri' ? 'Designed to be understood' : 'Listen. Connect. Decide.'}</span><span className="sample-badge">Interactive example</span></div>
    {id === 'research' ? <>
      <div className="paper-example"><div className="example-label">A PAPER ENDS. A QUESTION BEGINS.</div><h4>Beyond the controlled environment</h4><p>Leaf-image classification shows promise in controlled conditions.</p><p className={'paper-highlight' + (revealed ? ' highlighted' : '')}>Future work could evaluate the approach under varied lighting and field conditions.</p><span className="example-footnote">Illustrative research excerpt</span></div>
      <div className="idea-connector" aria-hidden="true"/>
      <div className={'insight-result' + (revealed ? ' is-revealed' : '')} aria-live="polite"><span className="example-label">{revealed ? 'A POSSIBLE RESEARCH DIRECTION' : 'THE NEXT QUESTION IS IN THE DETAILS'}</span><p>{revealed ? 'How reliably does the model identify disease in real field photographs?' : 'What changes when a promising result leaves the lab?'}</p>{revealed && <span className="result-detail">Next step: evaluate images across lighting and field conditions.</span>}</div>
      <button className="idea-action" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>{revealed ? <RotateCcw size={15}/> : <BookOpen size={15}/>} {revealed ? 'Read the excerpt again' : 'Find the next question'}</button>
    </> : id === 'agri' ? <>
      <div className="farmer-context"><span className="example-label">START WITH THE PERSON</span><h4>A farmer in Punjab.</h4><p>Local conditions. Familiar language.<br/>A clearer next step.</p><div className="context-chips"><span>Region · Punjab</span><span>Soil · Loam</span></div></div>
      <div className="language-choice" role="group" aria-label="Example language"><button aria-pressed={!punjabi} onClick={() => setPunjabi(false)}>English</button><button lang="pa" aria-pressed={punjabi} onClick={() => setPunjabi(true)}>ਪੰਜਾਬੀ</button></div>
      <div className="farmer-message" aria-live="polite" lang={punjabi ? 'pa' : 'en'}><span className="message-marker"><Sprout size={19}/></span><div><h4>{punjabi ? 'ਤੁਹਾਡੀ ਮਿੱਟੀ, ਤੁਹਾਡੀ ਯੋਜਨਾ।' : 'Your soil. Your next step.'}</h4><p>{punjabi ? 'ਫ਼ਸਲ ਚੁਣਨ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੀ ਮਿੱਟੀ, ਮੀਂਹ ਅਤੇ ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਸ਼ਾਮਲ ਕਰੋ।' : 'Add your soil, rainfall, and weather details before exploring crop options.'}</p></div></div>
      <p className="idea-caption">Same meaning. A more accessible experience.<br/><span>Prepared language example · Not crop advice</span></p>
    </> : <>
      <div className="feedback-example"><span className="example-label">THREE COMMENTS. ONE RECURRING NEED.</span><div className={'feedback-quotes' + (revealed ? ' grouped' : '')}><p><span>“</span>I can’t find old reports.</p><p><span>“</span>We need report filters.</p><p><span>“</span>Searching takes too long.</p></div></div>
      <div className="idea-connector" aria-hidden="true"/>
      <div className={'insight-result' + (revealed ? ' is-revealed' : '')} aria-live="polite"><span className="example-label">{revealed ? 'FROM FEEDBACK TO A REQUIREMENT' : 'LOOK FOR THE NEED BEHIND THE REQUEST'}</span>{revealed ? <><h4>Report discoverability</h4><p>As a returning user, I want search and filters so I can quickly find a previous report.</p><span className="result-detail"><Check size={14}/> A clear starting point for a product requirement</span></> : <p>Different words can point to the same product problem.</p>}</div>
      <button className="idea-action" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>{revealed ? <RotateCcw size={15}/> : <MessageSquare size={15}/>} {revealed ? 'Return to the feedback' : 'Make sense of the feedback'}</button>
    </>}
    {id !== 'agri' && <div className="example-disclosure">Prepared example · No live AI</div>}
  </div>;
}
