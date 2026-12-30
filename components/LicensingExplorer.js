"use client";

import { useState } from "react";
import { cbs, pathways, residentialScope } from "../lib/licensing";
import { Arrow } from "./SiteChrome";
import styles from "./LicensingPage.module.css";

export default function LicensingExplorer() {
  const [scope, setScope] = useState("");
  const [background, setBackground] = useState("");
  const selected = pathways.find(p => p.id === background);
  const example = scope === "residential" && selected;
  const ready = scope && background;
  return <div className={styles.explorer} data-reveal>
    <div className={styles.explorerForm}>
      <div><p className="eyebrow">Interactive pathway explorer</p><h3>Where are you starting from?</h3><p>Choose the scope you are considering and your existing background to see an example from the CBS standard registration conditions.</p></div>
      <fieldset>
        <legend>1. What kind of work are you aiming to supervise?</legend>
        <div className={styles.choiceGroup}>{[["residential",residentialScope],["other","Another type or scope of building work"],["unknown","I'm not sure yet"]].map(([value,label]) => <label className={styles.choice} key={value}><input type="radio" name="licensing-scope" value={value} checked={scope === value} onChange={() => setScope(value)}/><span>{label}</span></label>)}</div>
      </fieldset>
      <fieldset>
        <legend>2. Which background best describes you?</legend>
        <div className={styles.choiceGroup}>{[...pathways.map(p=>[p.id,p.title]),["unsure","I'm not sure / still exploring"]].map(([value,label]) => <label className={styles.choice} key={value}><input type="radio" name="licensing-background" value={value} checked={background === value} onChange={() => setBackground(value)}/><span>{label}</span></label>)}</div>
      </fieldset>
      <button type="button" className={styles.reset} onClick={()=>{setScope("");setBackground("");}} disabled={!scope&&!background}>Reset choices</button>
    </div>
    <div className={styles.resultPanel} aria-live="polite" aria-atomic="true">
      <p className="eyebrow">Your example pathway</p>
      {!ready ? <div className={styles.resultBody}><span className={styles.resultMark} aria-hidden="true">&#8599;</span><h3>Start with your circumstances.</h3><p>Choose an answer to each question. Your example will appear here.</p></div> : example ? <div key={selected.id} className={styles.resultBody}>{selected.years ? <div className={styles.resultYears}><strong>{selected.years}</strong><span>years minimum<br/>relevant experience</span></div> : <span className={styles.resultMark}>12 months</span>}<h3>{selected.title}</h3><p>{selected.extra}</p><p>{selected.experience}</p>{selected.years&&<p>Record your work history and provide evidence of your relevant projects.</p>}</div> : <div className={styles.resultBody}><span className={styles.resultMark} aria-hidden="true">&#8599;</span><h3>Confirm your scope with CBS.</h3><p>The examples below only apply to the specified residential scope. Check the standard conditions or speak with CBS to identify the registration that matches your circumstances.</p></div>}
      <div className={styles.resultFoot}><a href={cbs.conditions}>Check official CBS conditions <Arrow/></a><p>This is an information tool, not an eligibility assessment or a guarantee of registration.</p></div>
    </div>
  </div>;
}