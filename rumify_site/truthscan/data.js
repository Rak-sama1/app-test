// ── SHARED MOCK DATA — matches thesis definitions exactly ──────────────────
const POSTS = [
  {
    id:1,
    title:'Did 5G towers cause the spread of COVID-19?',
    verdict:'false',          // True | False | Partially True | Unverified
    certainty:'assertive',    // assertive | speculative | opinion
    category:'Health & Medicine',
    platform:'Twitter/X',
    sourceUrl:'https://twitter.com/example/status/123',
    date:'May 12, 2025', author:'anon_reporter',
    claim:'Viral posts claimed that the rollout of 5G mobile networks was directly responsible for the COVID-19 pandemic, alleging radiation from the towers weakened immunity or transmitted the virus itself.',
    summary:'No credible scientific evidence links 5G infrastructure to viral transmission. Multiple peer-reviewed studies confirm no biological mechanism exists.',
    info:'WHO · Reuters Fact Check · 8 citations · Verified by 3 independent labs',
    // Thesis §3.5 — three score components
    scores:{ C:8, T:1, Q:6, S:3 },   // Certainty, Trueness, Quality, Aggregate
    expertVerdict:{ label:'False', note:'Claim is physically impossible — radio waves in 5G bands cannot interact with viral particles. Multiple independent replication studies confirm this. Debunked.', expert:'Dr. Sarah K.', date:'May 15 2025' },
    nlp:{ sentiment:'Highly Negative', confidence:'97%', toxicity:'Medium', assertiveness:'High' },
    comments:[
      {id:1,name:'Dr. Sarah K.',initials:'SK',expert:true,rating:5,date:'May 13 2025',text:'Classic technophobia merged with pandemic fear. The physics alone disprove this — radio waves in the 5G range cannot interact with virus particles. WHO has issued multiple rebuttals.',likes:34,liked:false,quality:{correctness:0.95,thoroughness:0.88,reasoning:0.91,score:0.91}},
      {id:2,name:'user_4821',initials:'U4',expert:false,rating:2,date:'May 14 2025',text:'I still have questions. Why did 5G rollout and COVID spread happen at the same time?',likes:3,liked:false,quality:{correctness:0.7,thoroughness:0.2,reasoning:0.1,score:0.3}},
      {id:3,name:'FactCheckBot',initials:'FB',expert:true,rating:5,date:'May 15 2025',text:'Correlation is not causation. 5G deployment began years before 2020, and many COVID-affected areas had no 5G at all. Countries without 5G like Iran were severely hit in early 2020.',likes:61,liked:false,quality:{correctness:0.97,thoroughness:0.9,reasoning:0.95,score:0.94}},
    ]
  },
  {
    id:2,
    title:'Election results were altered by voting machines',
    verdict:'false',
    certainty:'assertive',
    category:'Politics & Elections',
    platform:'Facebook',
    sourceUrl:'https://facebook.com/posts/456',
    date:'Apr 5, 2025', author:'concerned_citizen',
    claim:'Multiple social media posts alleged that electronic voting machines used in the election were hacked or programmed to flip votes, citing unexplained discrepancies in reported turnout figures.',
    summary:'Security audits across multiple states found no evidence of machine tampering. Paper trail audits confirmed reported results in every contested county.',
    info:'CISA · AP Fact Check · 12 citations · Government certified',
    scores:{ C:9, T:2, Q:5, S:4 },
    expertVerdict:{ label:'False', note:'Paper trail audits across all contested districts confirmed machine-reported results. No credible forensic evidence of tampering was found in any post-election audit.', expert:'Prof. James R.', date:'Apr 9 2025' },
    nlp:{ sentiment:'Negative', confidence:'89%', toxicity:'High', assertiveness:'High' },
    comments:[
      {id:1,name:'ElectionWatcher',initials:'EW',expert:false,rating:3,date:'Apr 6 2025',text:'The audits happened, but were they fully independent? I have doubts about who funded the review process.',likes:7,liked:false,quality:{correctness:0.82,thoroughness:0.45,reasoning:0.38,score:0.52}},
      {id:2,name:'Prof. James R.',initials:'JR',expert:true,rating:5,date:'Apr 7 2025',text:'Having studied election security for 15 years: the paper trail audit methodology used is extremely robust. Discrepancies of the alleged scale would be statistically impossible to hide across thousands of machines.',likes:89,liked:false,quality:{correctness:0.98,thoroughness:0.92,reasoning:0.96,score:0.95}},
    ]
  },
  {
    id:3,
    title:'New mRNA vaccines permanently alter human DNA',
    verdict:'unverified',
    certainty:'assertive',
    category:'Health & Medicine',
    platform:'WhatsApp',
    sourceUrl:null,
    date:'Mar 18, 2025', author:'health_researcher',
    claim:'Circulating claims suggest mRNA-based vaccines contain instructions that permanently integrate into the human genome, fundamentally altering DNA of vaccinated individuals.',
    summary:'mRNA technology does not interact with the cell nucleus where DNA is stored. However long-term studies beyond 3 years remain limited in scope.',
    info:'NIH · Nature Journal · 9 citations · Partially verified',
    scores:{ C:7, T:4, Q:7, S:5 },
    expertVerdict:{ label:'Partially True', note:'The core claim (permanent DNA alteration) is false based on current biology. However, long-term immunological effects beyond 5 years remain an active research area. Verdict: Partially True with strong caveats.', expert:'Dr. Maria L.', date:'Mar 22 2025' },
    nlp:{ sentiment:'Neutral', confidence:'74%', toxicity:'Low', assertiveness:'High' },
    comments:[
      {id:1,name:'BiologyGrad',initials:'BG',expert:false,rating:4,date:'Mar 19 2025',text:'mRNA degrades quickly — it cannot reach the nucleus. Basic cell biology. The claim conflates mRNA with DNA retroviruses, which is a fundamental misunderstanding of molecular biology.',likes:22,liked:false,quality:{correctness:0.92,thoroughness:0.78,reasoning:0.85,score:0.84}},
    ]
  },
  {
    id:4,
    title:'Drinking bleach eliminates viruses from the bloodstream',
    verdict:'false',
    certainty:'assertive',
    category:'Health & Medicine',
    platform:'Telegram',
    sourceUrl:'https://t.me/channel/789',
    date:'Feb 2, 2025', author:'anon_tipster',
    claim:'A Telegram channel promoted the claim that drinking diluted bleach or chlorine dioxide solution kills viruses in the bloodstream and acts as a universal cure for viral infections.',
    summary:'Ingesting bleach is acutely toxic and causes severe chemical burns. No evidence supports any therapeutic effect. This claim is life-threatening misinformation.',
    info:'CDC · WHO · FDA · 15 citations · Dangerous misinformation',
    scores:{ C:10, T:1, Q:4, S:2 },
    expertVerdict:{ label:'False', note:'Medically dangerous. Chlorine dioxide is a registered pesticide. Ingestion causes acute chemical burns to the gastrointestinal tract. No therapeutic mechanism exists. Report and remove immediately.', expert:'Dr. Ana P.', date:'Feb 5 2025' },
    nlp:{ sentiment:'Highly Negative', confidence:'99%', toxicity:'Very High', assertiveness:'High' },
    comments:[
      {id:1,name:'Dr. Maria L.',initials:'ML',expert:true,rating:5,date:'Feb 3 2025',text:'As an ER physician I have treated patients who acted on this advice. This is life-threatening misinformation. If you see someone promoting this, report it immediately to platform authorities.',likes:210,liked:false,quality:{correctness:0.97,thoroughness:0.88,reasoning:0.93,score:0.92}},
    ]
  },
  {
    id:5,
    title:'Climate models may overestimate warming by up to 50%',
    verdict:'unverified',
    certainty:'speculative',
    category:'Science & Technology',
    platform:'News website',
    sourceUrl:'https://example-news.com/climate-article',
    date:'Jan 9, 2025', author:'climate_skeptic_99',
    claim:'A blog post, later picked up by news aggregators, claimed a meta-analysis showed mainstream climate models consistently overpredicted global temperature increases by 50% compared to observed data.',
    summary:'Some regional models have shown overestimates, but the global average trend remains robust across independent methodologies and is confirmed by satellite data.',
    info:'IPCC · Nature Climate Change · 7 citations · Disputed by experts',
    scores:{ C:4, T:5, Q:6, S:5 },
    expertVerdict:{ label:'Unverified', note:'The original paper was a non-peer-reviewed preprint. Regional model variance is real but the 50% global figure is not supported by the cited sources. Unverified pending peer review.', expert:'Dr. Ana P.', date:'Jan 15 2025' },
    nlp:{ sentiment:'Negative', confidence:'68%', toxicity:'Low', assertiveness:'Medium' },
    comments:[
      {id:1,name:'ClimateNerd',initials:'CN',expert:false,rating:3,date:'Jan 10 2025',text:'The original paper was a preprint, not peer reviewed. The methodology cherry-picked specific model runs from a non-representative subset of CMIP6 models.',likes:17,liked:false,quality:{correctness:0.88,thoroughness:0.75,reasoning:0.72,score:0.77}},
      {id:2,name:'Dr. Ana P.',initials:'AP',expert:true,rating:4,date:'Jan 11 2025',text:'There is genuine scientific debate about model precision at regional scales. But the 50% global claim misrepresents the literature — global mean surface temperature trends have been well-calibrated by independent satellite datasets.',likes:45,liked:false,quality:{correctness:0.96,thoroughness:0.91,reasoning:0.94,score:0.93}},
    ]
  },
  {
    id:6,
    title:'Mediterranean diet reduces dementia risk by 23%',
    verdict:'true',
    certainty:'assertive',
    category:'Health & Medicine',
    platform:'News website',
    sourceUrl:'https://pubmed.ncbi.nlm.nih.gov/example',
    date:'Dec 3, 2024', author:'science_digest',
    claim:'A widely shared article reported that adherence to a Mediterranean-style diet was associated with a 23% reduction in dementia risk over a 10-year longitudinal follow-up study.',
    summary:'A 10-year longitudinal study found significant correlation between Mediterranean diet adherence and reduced cognitive decline markers, consistent with multiple prior smaller trials.',
    info:'Lancet Neurology · PubMed · 11 citations · Peer reviewed',
    scores:{ C:9, T:8, Q:9, S:9 },
    expertVerdict:{ label:'True', note:'Study design is robust — prospective longitudinal with 60,000 participants, pre-registered methodology, and results consistent with 3 prior meta-analyses. The 23% relative risk reduction is well-supported.', expert:'Dr. Sarah K.', date:'Dec 7 2024' },
    nlp:{ sentiment:'Positive', confidence:'92%', toxicity:'None', assertiveness:'High' },
    comments:[
      {id:1,name:'NutritionMD',initials:'NM',expert:true,rating:5,date:'Dec 4 2024',text:'The study is well-designed. The effect size is consistent with earlier smaller trials. The 23% figure is a relative risk reduction — important context for lay readers who may interpret it as absolute risk.',likes:38,liked:false,quality:{correctness:0.97,thoroughness:0.93,reasoning:0.95,score:0.95}},
      {id:2,name:'reader_102',initials:'R1',expert:false,rating:5,date:'Dec 5 2024',text:'Finally something positive and well sourced! Good to see credible health research being shared rather than panic-inducing claims.',likes:12,liked:false,quality:{correctness:0.88,thoroughness:0.5,reasoning:0.4,score:0.58}},
    ]
  },
];

// ── HELPERS ────────────────────────────────────────────────────────────────
function verdictColor(v){
  return{true:'#1F6B3A',false:'#C8281A','partially true':'#8A6D00',unverified:'#555'}[v.toLowerCase()]||'#555';
}
function verdictBg(v){
  return{true:'#EDF7F0',false:'#FDE8E7','partially true':'#FFF8E1',unverified:'#F2F2F2'}[v.toLowerCase()]||'#F2F2F2';
}
function certaintyColor(c){
  return{assertive:'#1F6B3A',speculative:'#8A6D00',opinion:'#555'}[c]||'#555';
}
function certaintyBg(c){
  return{assertive:'#EDF7F0',speculative:'#FFF8E1',opinion:'#F2F2F2'}[c]||'#F2F2F2';
}
function scoreColor(s){
  if(s>=7)return'#1F6B3A';
  if(s>=4)return'#8A6D00';
  return'#C8281A';
}
function qualityLabel(q){
  if(q>=0.85)return{l:'High quality',c:'#1F6B3A',bg:'#EDF7F0'};
  if(q>=0.6) return{l:'Moderate',   c:'#8A6D00',bg:'#FFF8E1'};
  return          {l:'Low quality', c:'#C8281A',bg:'#FDE8E7'};
}
function hostLabel(url){
  try{
    const h=new URL(url).hostname.replace('www.','');
    if(h.includes('twitter')||h.includes('x.com'))return'Twitter/X';
    if(h.includes('facebook'))return'Facebook';
    if(h.includes('t.me'))return'Telegram';
    if(h.includes('pubmed'))return'PubMed';
    return h.split('.').slice(-2).join('.');
  }catch{return'Source'}
}
function avgRating(comments){
  if(!comments.length)return'—';
  return(comments.reduce((a,c)=>a+c.rating,0)/comments.length).toFixed(1);
}
function starHTML(n){
  return Array.from({length:5},(_,i)=>`<span style="opacity:${i<Math.round(n)?1:.2}">★</span>`).join('');
}

// shared nav
function NAV(active){
  return`<nav>
  <a class="logo" href="index.html">Rumi<span>fy</span></a>
  <a class="nl${active==='home'?' active':''}" href="index.html">Home</a>
  <a class="nl${active==='browse'?' active':''}" href="results.html">Browse</a>
  <a class="nl${active==='how'?' active':''}" href="how.html">How It Works</a>
  <a class="nl${active==='about'?' active':''}" href="about.html">About</a>
  <a class="nl${active==='contact'?' active':''}" href="contact.html">Contact</a>
  <a class="gh" href="https://github.com" target="_blank">GitHub</a>
</nav>`;
}
