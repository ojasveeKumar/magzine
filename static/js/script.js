@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');
:root{--bg:#e9e6de;--paper:#fbfaf6;--ink:#18251f;--muted:#65736a;--line:#d7d8ce;--accent:#b78b43;--deep:#000000;--shadow:0 22px 65px #14231d20}
[data-theme="dark"]{--bg:#101915;--paper:#18241e;--ink:#f4f1e8;--muted:#aeecb4;--line:#35443b;--accent:#d6ae69;--deep:#0e1713}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:'DM Sans',sans-serif}a{color:inherit;text-decoration:none}button{font:inherit}
.topbar{height:72px;padding:0 4vw;display:flex;align-items:center;justify-content:space-between;background:var(--paper);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}.brand{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.12em;font-size:12px}.brand img{width:38px;height:38px;object-fit:contain}.brand small{font-size:9px;color:var(--muted);letter-spacing:.18em;margin-left:-4px}.top-actions{display:flex;align-items:center;gap:9px}.icon-btn{height:36px;min-width:38px;border:1px solid var(--line);border-radius:50%;background:transparent;color:var(--ink);cursor:pointer}.home-link{font-size:10px;letter-spacing:.15em;margin-left:8px}
.landing{width:min(1240px,90vw);min-height:calc(100vh - 72px);margin:auto;display:grid;grid-template-columns:1fr .9fr;align-items:center;gap:7vw;padding:7vh 0}.eyebrow{font-size:10px;letter-spacing:.2em;font-weight:700;color:var(--accent)}.landing h1{font:600 clamp(52px,7vw,92px)/.98 'Playfair Display',serif;letter-spacing:-.04em;margin:26px 0}.landing h1 em{color:var(--accent);font-weight:500}.lead{font-size:clamp(11px,1.2vw,15px);line-height:1.75;color:var(--muted);max-width:530px}.landing-actions{display:flex;align-items:center;gap:22px;margin-top:36px;flex-wrap:wrap}.enter-btn{display:inline-flex;gap:24px;align-items:center;background:var(--deep);color:#fff;padding:17px 22px;font-size:10px;letter-spacing:.14em;font-weight:700}.edition-note{font-size:9px;letter-spacing:.13em;color:var(--muted)}.landing-values{display:flex;gap:22px;flex-wrap:wrap;margin-top:75px;padding-top:20px;border-top:1px solid var(--line);font-size:8px;letter-spacing:.14em;color:var(--muted)}.landing-cover{position:relative;min-height:580px;height:min(70vh,760px);overflow:hidden;box-shadow:var(--shadow);background:var(--deep)}.landing-cover>img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}.landing-cover:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,#0a1714d9)}.cover-label{position:absolute;z-index:2;bottom:26px;left:26px;right:20px;display:flex;align-items:center;gap:14px;color:#fff;font-size:12px;letter-spacing:.15em;font-weight:700}.cover-label img{width:55px;height:55px;object-fit:contain}.cover-label small{font-size:9px;letter-spacing:.12em;font-weight:400;line-height:2}
.reader{width:min(1500px,96vw);margin:28px auto 60px;display:grid;grid-template-columns:190px minmax(0,1fr);gap:28px}.side-index{position:sticky;top:96px;align-self:start;max-height:calc(100vh - 120px);overflow:auto}.index-label{font-size:9px;letter-spacing:.2em;color:var(--muted);margin:8px 0 14px 10px}.side-index nav{display:flex;flex-direction:column;gap:3px}.index-link{border:0;border-left:2px solid transparent;background:transparent;color:var(--muted);text-align:left;padding:8px 10px;font-size:10px;cursor:pointer}.index-link:hover,.index-link.active{color:var(--ink);border-left-color:var(--accent);background:var(--paper)}.stage{min-width:0}.magazine{display:flex;flex-direction:column;gap:26px}
.page{position:relative;width:min(100%,760px);aspect-ratio:210/297;background:var(--paper);border:1px solid var(--line);box-shadow:var(--shadow);margin:0 auto;padding:5.2% 6%;display:flex;flex-direction:column;overflow:hidden;scroll-margin-top:90px;gap:3%}.page-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding-bottom:10px;color:var(--muted);font-size:8px;letter-spacing:.18em;font-weight:700}.page-intro{margin-top:2%}.page-intro h2,.editorial-copy h2{font:500 clamp(32px,4.8vw,58px)/1.02 'Playfair Display',serif;letter-spacing:-.035em;margin:12px 0 10px}.page-intro h2 em,.editorial-copy h2 em{color:var(--accent);font-weight:500}.page-intro .lead{max-width:480px}.editorial-copy{max-width:90%;margin:2% 0 1%}.editorial-copy h2{font-size:clamp(34px,5vw,62px)}.editorial-copy .lead{max-width:530px;font-size:clamp(10px,1.1vw,14px);line-height:1.65}
.photo-grid{flex:1;min-height:0;display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}.photo-grid.count-2{grid-template-rows:1fr;grid-template-columns:1fr 1fr}.photo-grid.count-3{grid-template-rows:1fr 1fr;grid-template-columns:1.2fr .8fr}.photo-grid.count-3 .photo-card:first-child{grid-row:span 2}.photo-grid.count-4{grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}.photo-card{position:relative;min-height:0;margin:0;overflow:hidden;background:#d6d8cf}.photo-card img,.single-photo img{width:100%;height:100%;object-fit:cover;display:block}.photo-card figcaption{position:absolute;bottom:0;left:0;right:0;padding:8px 10px;background:linear-gradient(transparent,#0b1713bd);color:white;font-size:7px;letter-spacing:.17em}.single-photo{flex:1;min-height:0;overflow:hidden;background:#d6d8cf}.contents-layout{display:grid;grid-template-columns:.78fr 1.22fr;gap:5%;flex:1;min-height:0;margin-top:2%}.contents-photo{overflow:hidden}.contents-photo img{width:100%;height:100%;object-fit:cover}.contents-list{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:0 15px}.contents-list li{font-size:clamp(8px,.85vw,11px);padding:11px 0;border-bottom:1px solid var(--line);color:var(--muted)}.page-foot{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:9px;color:var(--muted);font-size:8px;letter-spacing:.18em;font-weight:700;margin-top:auto}
.cover-page{padding:0;display:block;background:#14251f;color:#fff}.cover-image,.back-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cover-overlay{position:absolute;inset:0;background:linear-gradient(90deg,#0a1713c9 0%,#0a171380 48%,#0a17131c 100%),linear-gradient(0deg,#0a1713d9,transparent 60%)}.cover-content{position:absolute;inset:0;padding:8%;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start}.cover-emblem{width:76px;height:76px;object-fit:contain;margin-bottom:auto}.cover-content .eyebrow{color:#f1d39c}.cover-content h1{font:600 clamp(42px,6.8vw,82px)/.98 'Playfair Display',serif;letter-spacing:-.04em;margin:15px 0 18px;max-width:650px}.cover-content h1 em{color:#f1d39c;font-weight:500}.cover-sub{font-size:10px;letter-spacing:.17em;color:#f1eee6}.cover-bottom{display:flex;justify-content:space-between;width:100%;font-size:8px;letter-spacing:.17em;margin-top:42px;color:#e6e5dd}
.back-page{padding:0;display:block;background:#13241e;color:#fff}.back-shade{position:absolute;inset:0;background:linear-gradient(90deg,#101e19ed,#101e1990 65%,#101e1940)}.back-content{position:absolute;inset:0;padding:9%;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}.back-emblem{width:86px;height:86px;object-fit:contain;margin-bottom:32px}.back-content .eyebrow{color:#f1d39c}.back-content h2{font:500 clamp(48px,7vw,82px)/.98 'Playfair Display',serif;margin:18px 0;color:white}.back-content h2 em{color:#f1d39c}.back-content p{font-size:11px;letter-spacing:.12em;line-height:1.8;max-width:420px}.back-content>span{font-size:8px;letter-spacing:.2em;margin-top:55px}
.reader-controls{display:flex;align-items:center;justify-content:center;gap:20px;margin:20px auto 0}.control-btn{border:1px solid var(--line);background:var(--paper);color:var(--ink);padding:12px 18px;font-size:9px;letter-spacing:.15em;cursor:pointer}.control-btn:disabled{opacity:.35;cursor:not-allowed}.progress-wrap{width:min(220px,35vw);display:flex;flex-direction:column;gap:7px}.progress-wrap>span{text-align:center;font-size:9px;letter-spacing:.16em;color:var(--muted)}.progress{height:2px;background:var(--line)}.progress span{display:block;height:100%;width:5%;background:var(--accent);transition:width .25s}.keyboard-hint{text-align:center;color:var(--muted);font-size:9px;letter-spacing:.08em;margin:12px}
@media(max-width:900px){.landing{gap:4vw}.landing-cover{min-height:480px}.reader{grid-template-columns:1fr;width:94%;margin-top:18px}.side-index{position:static;max-height:none}.side-index nav{flex-direction:row;overflow:auto;padding-bottom:8px}.index-label{display:none}.index-link{white-space:nowrap;border-left:0;border-bottom:2px solid transparent;padding:8px}.index-link.active{border-bottom-color:var(--accent);background:transparent}.page{width:min(100%,680px)}}
@media(max-width:620px){.topbar{height:60px;padding:0 4vw}.brand{font-size:10px}.brand img{width:32px;height:32px}.landing{grid-template-columns:1fr;padding:7vh 0;gap:35px}.landing h1{font-size:56px}.landing-cover{height:55vh;min-height:360px}.landing-values{margin-top:42px;gap:12px}.reader{width:96%;gap:12px}.page{padding:5%;aspect-ratio:210/297;gap:2.3%}.page.cover-page,.page.back-page{padding:0}.page-head,.page-foot{font-size:6px}.editorial-copy h2,.page-intro h2{font-size:clamp(28px,8vw,42px)}.editorial-copy .lead,.page-intro .lead{font-size:9px;line-height:1.5}.photo-grid{gap:6px}.photo-card figcaption{font-size:5px;padding:5px}.contents-layout{grid-template-columns:.65fr 1.35fr;gap:4%}.contents-list{grid-template-columns:1fr}.contents-list li{font-size:7px;padding:6px 0}.reader-controls{gap:8px}.control-btn{padding:10px 11px;font-size:8px}.progress-wrap{width:90px}.cover-content h1{font-size:clamp(42px,12vw,64px)}.cover-emblem{width:60px;height:60px}.cover-sub{font-size:7px}.cover-bottom{font-size:6px}.back-content h2{font-size:48px}}
@media print{@page{size:A4;margin:0}body{background:#fff}.topbar,.side-index,.reader-controls,.keyboard-hint{display:none!important}.reader{display:block;width:100%;margin:0}.magazine{gap:0}.page{width:210mm!important;height:297mm!important;aspect-ratio:210/297;max-width:none;margin:0;border:0;box-shadow:none;break-after:page;page-break-after:always;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page:last-child{break-after:auto;page-break-after:auto}}

/* Refined front cover: the supplied Page 1 photograph is the full-bleed hero image. */
.cover-page{isolation:isolate}
.cover-image{object-position:center 42%;filter:saturate(.92) contrast(1.04)}
.cover-overlay{background:linear-gradient(180deg,rgba(8,20,16,.58) 0%,rgba(8,20,16,.08) 34%,rgba(8,20,16,.12) 48%,rgba(8,20,16,.88) 100%)}
.cover-content{padding:7.5%;justify-content:space-between}
.cover-content:after{content:"";position:absolute;inset:18px;border:1px solid rgba(241,211,156,.62);pointer-events:none}
.cover-masthead{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;width:100%;gap:16px}
.cover-school-lockup{display:flex;align-items:center;gap:13px;color:#fff;font-size:11px;line-height:1.45;letter-spacing:.16em}
.cover-school-lockup strong{font-size:15px;letter-spacing:.2em;color:#f1d39c}
.cover-emblem{width:66px;height:66px;object-fit:contain;margin:0}
.cover-edition{text-align:right;color:#f5ead7;font-size:9px;line-height:1.7;letter-spacing:.2em;border-top:1px solid #f1d39c;border-bottom:1px solid #f1d39c;padding:7px 0}
.cover-title-block{position:relative;z-index:1;max-width:680px;margin-top:auto;padding:12% 0 5%}
.cover-content .eyebrow{font-size:10px;letter-spacing:.24em;margin:0 0 14px}
.cover-content h1{font-size:clamp(43px,6.5vw,78px);line-height:.99;text-shadow:0 3px 24px #07120fc9;margin:0 0 18px}
.cover-sub{font-size:9px;letter-spacing:.2em;line-height:1.8}
.cover-bottom{position:relative;z-index:1;border-top:1px solid #f1d39c88;padding-top:13px;margin-top:0;font-size:8px}
@media(max-width:620px){
 .cover-content{padding:8%}
 .cover-content:after{inset:12px}
 .cover-emblem{width:48px;height:48px}
 .cover-school-lockup{font-size:8px;gap:8px}
 .cover-school-lockup strong{font-size:11px}
 .cover-edition{font-size:7px}
 .cover-title-block{padding:10% 0 7%}
 .cover-content .eyebrow{font-size:7px}
 .cover-content h1{font-size:clamp(37px,10vw,56px)}
 .cover-sub{font-size:6px;letter-spacing:.13em}
 .cover-bottom{font-size:5px}
}

/* Classroom activities page: balanced five-photo collage. */
.classroom-page .editorial-copy { margin-top: 1%; margin-bottom: 0; }
.classroom-page .editorial-copy h2 { font-size: clamp(31px, 4.4vw, 54px); }
.classroom-page .classroom-grid { flex:1; min-height:0; display:grid; grid-template-columns:1.12fr 1fr; grid-template-rows:repeat(3,minmax(0,1fr)); gap:9px; }
.classroom-page .classroom-grid .photo-card:first-child { grid-row:span 2; }
.classroom-page .classroom-grid .photo-card:last-child { grid-column:2; }
@media(max-width:620px){.classroom-page .classroom-grid{gap:5px}.classroom-page .editorial-copy h2{font-size:clamp(27px,7.4vw,39px)}}
/* =================================
   MAGAZINE EDITORS PAGE
================================= */

.editors-page {
    background: var(--paper);
    color: var(--ink);
}

.editors-heading {
    margin-top: 4%;
    margin-bottom: 5%;
}

.editors-heading .eyebrow {
    color: var(--accent);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 3px;
}

.editors-heading h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(38px, 5vw, 60px);
    font-weight: 500;
    margin: 12px 0;
}

.editors-heading h2 em {
    color: var(--accent);
}

.editors-heading .lead {
    max-width: 450px;
    font-size: 12px;
    line-height: 1.7;
    color: var(--muted);
}

.editors-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    flex: 1;
    min-height: 0;
    align-items: center;
}

.editor-card {
    text-align: center;
    min-width: 0;
}

.editor-photo {
    width: 100%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: #deded6;
    border: 1px solid var(--line);
}

.editor-photo img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    object-position: center;
}

.editor-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(13px, 1.5vw, 19px);
    margin: 14px 0 6px;
    color: var(--ink);
}

.editor-card p {
    font-size: 8px;
    letter-spacing: 2px;
    color: var(--accent);
    font-weight: 700;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 620px) {
    .editors-grid {
        gap: 8px;
    }

    .editors-heading {
        margin-top: 2%;
        margin-bottom: 3%;
    }

    .editors-heading h2 {
        font-size: 32px;
    }

    .editors-heading .lead {
        font-size: 9px;
    }

    .editor-card h3 {
        font-size: 11px;
        line-height: 1.3;
    }

    .editor-card p {
        font-size: 6px;
        letter-spacing: 1px;
    }
}


/* PowerPoint-derived pages rebuilt as responsive, selectable HTML content. */
.school-profile-page,.greetings-page{gap:2.1%}
.school-profile-hero{height:27%;min-height:0;display:grid;grid-template-columns:1fr auto;gap:3%;overflow:hidden}
.school-profile-photo{width:100%;height:100%;object-fit:cover}
.school-profile-logos{display:flex;flex-direction:column;justify-content:space-around;align-items:center;gap:8px}
.school-profile-logos img{width:clamp(42px,7vw,76px);height:45%;object-fit:contain}
.school-profile-title h2,.greetings-heading h2{font:500 clamp(30px,4vw,49px)/.98 'Playfair Display',serif;margin:5px 0;color:var(--ink)}
.school-profile-title h2 em,.greetings-heading h2 em{color:var(--accent)}
.school-profile-title .eyebrow,.greetings-heading .eyebrow{margin:0;font-size:8px}
.school-profile-columns{display:grid;grid-template-columns:1.2fr .8fr;gap:5%;min-height:0}
.school-profile-columns h3,.school-profile-bottom h3{font-size:9px;letter-spacing:.16em;color:var(--accent);margin:0 0 7px}
.school-profile-columns p,.school-profile-bottom p{font-size:clamp(7px,.82vw,10px);line-height:1.55;color:var(--muted);margin:0 0 8px}
.school-profile-columns .motto-quote{font:italic 18px 'Playfair Display',serif;color:var(--ink);margin:8px 0}
.school-profile-bottom{display:grid;grid-template-columns:.62fr 1fr;gap:4%;align-items:center;border-top:1px solid var(--line);padding-top:2%}
.school-profile-bottom img{width:100%;height:100%;max-height:105px;object-fit:cover}
.greetings-heading{margin:1% 0 2%}
.greetings-grid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2.2%;flex:1;min-height:0}
.greeting-card{display:grid;grid-template-columns:30% 1fr;gap:4%;align-items:start;min-height:0;padding:3%;background:color-mix(in srgb,var(--paper),var(--accent) 5%);border:1px solid var(--line);overflow:hidden}
.greeting-card img{width:100%;height:100%;max-height:145px;object-fit:cover;object-position:center top}
.greeting-card h3{font:600 clamp(12px,1.5vw,17px) 'Playfair Display',serif;margin:0 0 5px;color:var(--ink)}
.greeting-card p{font-size:clamp(6px,.72vw,8.5px);line-height:1.42;color:var(--muted);margin:0 0 6px}
.greeting-card strong,.greeting-card small{display:block;font-size:7px;line-height:1.35;color:var(--ink)}
.greeting-card small{color:var(--muted);margin-top:2px}
@media(max-width:620px){
 .school-profile-hero{height:23%}.school-profile-columns{gap:3%}
 .school-profile-columns p,.school-profile-bottom p{font-size:6px}
 .school-profile-columns h3,.school-profile-bottom h3{font-size:7px}
 .school-profile-title h2,.greetings-heading h2{font-size:clamp(23px,6vw,34px)}
 .school-profile-bottom img{max-height:70px}
 .greetings-grid{gap:1.4%}
 .greeting-card{grid-template-columns:26% 1fr;gap:3%;padding:2%}
 .greeting-card h3{font-size:9px}.greeting-card p{font-size:5.3px;line-height:1.3}
 .greeting-card strong,.greeting-card small{font-size:5px}
}


/* PowerPoint pages: retain the original 3:4 slide proportions and complete composition. */
.pptx-page{
  width:min(100%,760px);
  aspect-ratio:3/4;
  padding:0;
  display:block;
  gap:0;
  background:#fff;
}
.pptx-slide-image{
  display:block;
  width:100%;
  height:100%;
  object-fit:contain;
  object-position:center;
}
@media(max-width:620px){
  .pptx-page{aspect-ratio:3/4;padding:0}
}
@media print{
  .page.pptx-page{width:210mm!important;height:280mm!important;aspect-ratio:3/4;margin:8.5mm auto!important;padding:0!important;break-after:page;page-break-after:always}
  .pptx-slide-image{width:100%;height:100%;object-fit:contain}
}
