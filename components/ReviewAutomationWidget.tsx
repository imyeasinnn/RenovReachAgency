"use client";

import { useEffect, useState } from "react";

/**
 * ReviewAutomationWidget (v4) - phone only
 * Flow: job completed -> text goes out -> customer taps -> Google review posted.
 * No extra dependencies. React + TypeScript. Demo numbers are illustrative.
 */

type Props = {
  businessName?: string;
  customer?: string;
  job?: string;
  paused?: boolean;
  loop?: boolean;
};

// 0 job done, 1 text sent, 2 tap, 3 writing review, 4 posted (ms)
const STEP_MS = [2200, 2600, 1800, 5400, 3200];
const TYPE_MS = 55; // typing speed per character
const REVIEW = "Great crew, finished on time and the kitchen looks amazing. Highly recommend!";
const BASE = { count: 86, sum: 421 };

const STAR =
  "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8L12 2.5z";

export default function ReviewAutomationWidget({
  businessName = "Apex Remodeling",
  customer = "Dana",
  job = "Kitchen remodel",
  paused = false,
  loop = true,
}: Props) {
  const [reduced] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const [step, setStep] = useState(reduced ? 4 : 0);
  const [typed, setTyped] = useState(reduced ? REVIEW : "");
  const [posted, setPosted] = useState(reduced);

  // step machine
  useEffect(() => {
    if (reduced || paused) return;
    if (step === 4 && !loop) return;
    const t = setTimeout(() => {
      if (step === 4) {
        setPosted(false);
        setTyped("");
        setStep(0);
      } else {
        if (step === 3) setPosted(true);
        setStep(step + 1);
      }
    }, STEP_MS[step]);
    return () => clearTimeout(t);
  }, [step, reduced, paused, loop]);

  // typewriter
  useEffect(() => {
    if (reduced || paused || step !== 3) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(REVIEW.slice(0, i));
      if (i >= REVIEW.length) clearInterval(id);
    }, TYPE_MS);
    return () => clearInterval(id);
  }, [step, reduced, paused]);

  const count = BASE.count + (posted ? 1 : 0);
  const avg = ((BASE.sum + (posted ? 5 : 0)) / count).toFixed(1);

  return (
    <div
      className="rr-rev"
      role="img"
      aria-label={`Animated demo: when a job is completed, ${customer} gets a text and posts a Google review for ${businessName}.`}
    >
      <style>{CSS}</style>

      <div className="rr-phone">
        <div className="rr-phone__notch" />
        <div className="rr-phone__screen">
          {/* Step 0: job card */}
          <div className={`rr-panel rr-job ${step === 0 ? "is-show" : ""}`}>
            <small>Today</small>
            <div className="rr-job__card">
              <div>
                <b>{job}</b>
                <span>{customer} M.</span>
              </div>
              <span className="rr-status">✓ Job done</span>
            </div>
            <div className="rr-job__note">
              <i /> Review request will be sent automatically
            </div>
          </div>

          {/* Steps 1-2: text message */}
          <div className={`rr-panel rr-sms ${step === 1 || step === 2 ? "is-show" : ""}`}>
            <div className="rr-sms__top">
              <span className="rr-avatar">{businessName.charAt(0)}</span>
              <div>
                <b>{businessName}</b>
                <small>Text message</small>
              </div>
            </div>
            <div className="rr-bubble">
              Hi {customer}, thanks for choosing {businessName}! Got 30 seconds to share how we did?
              <div className="rr-link">
                <span className="rr-link__star">★</span>
                <div>
                  <b>Leave a quick review</b>
                  <small>google.com/review</small>
                </div>
                {step === 2 && <span className="rr-tap" />}
              </div>
            </div>
          </div>

          {/* Steps 3-4: Google review sheet */}
          <div className={`rr-panel rr-sheet ${step >= 3 ? "is-show" : ""}`}>
            <div className="rr-sheet__card">
              <div className="rr-sheet__head">
                <span className="rr-g rr-g--lg">G</span>
                <div>
                  <b>{businessName}</b>
                  <small>Posting publicly</small>
                </div>
              </div>
              <div className="rr-stars">
                {[0, 1, 2, 3, 4].map((n) => (
                  <svg
                    key={n}
                    viewBox="0 0 24 24"
                    width="26"
                    height="26"
                    className={`rr-star ${step >= 3 ? "is-on" : ""}`}
                    style={{ transitionDelay: step >= 3 ? `${n * 130}ms` : "0ms" }}
                  >
                    <path d={STAR} />
                  </svg>
                ))}
              </div>
              <div className="rr-sheet__text">
                {typed}
                {step === 3 && !reduced && <i className="rr-caret" />}
              </div>
              <div className={`rr-post ${step === 4 ? "is-done" : ""}`}>
                {step === 4 ? "✓ Review posted" : "Post"}
              </div>
            </div>
          </div>

          {/* Bottom banner: Google review */}
          {step >= 3 && (
            <div key={step === 3 ? "writing" : "posted"} className="rr-float rr-pop">
              <span className="rr-g">G</span>
              <div>
                <b>Google review</b>
                <small>
                  {step === 3 ? (
                    "Writing review…"
                  ) : (
                    <>
                      <span className="rr-float__stars">★★★★★</span> {avg} ·{" "}
                      <strong className="rr-bump">{count}</strong> reviews
                    </>
                  )}
                </small>
              </div>
              {step === 4 && <em className="rr-new">+1 new</em>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const CSS = `
.rr-rev{
  --card:#0b3326; --card2:#0e3d2d; --line:#1d6148;
  --text:#eafff5; --muted:#a6d9c0; --accent:#3ee08f; --gold:#ffc83d; --ink:#12201a;
  display:flex; justify-content:center; color:var(--text); font-family:inherit;
}
.rr-rev *{box-sizing:border-box}

/* Phone */
.rr-phone{width:min(280px,100%); height:520px; background:#02120c; border:1px solid var(--line); border-radius:40px; padding:10px; position:relative; box-shadow:0 30px 70px -20px rgba(0,0,0,.7), 0 0 0 6px rgba(62,224,143,.05)}
.rr-phone__notch{position:absolute; top:17px; left:50%; width:84px; height:20px; background:#02120c; border-radius:12px; transform:translateX(-50%); z-index:5}
.rr-phone__screen{position:relative; height:100%; border-radius:31px; background:linear-gradient(180deg,#0a2f23,#071c15); overflow:hidden}
.rr-panel{position:absolute; inset:0; padding:58px 16px 16px; opacity:0; transform:translateY(18px); pointer-events:none; transition:opacity .45s ease, transform .5s cubic-bezier(.2,.8,.2,1)}
.rr-panel.is-show{opacity:1; transform:none}

/* job card */
.rr-job small{color:var(--muted); font-size:12px}
.rr-job__card{margin-top:10px; background:var(--card2); border:1px solid var(--line); border-radius:16px; padding:14px; display:flex; justify-content:space-between; align-items:center; gap:10px}
.rr-job__card b{display:block; font-size:14.5px}
.rr-job__card span{font-size:12.5px; color:var(--muted)}
.rr-job__card .rr-status{background:rgba(62,224,143,.16); color:var(--accent); font-weight:700; padding:5px 10px; border-radius:999px; font-size:12px; white-space:nowrap}
.rr-job.is-show .rr-status{animation:rr-pop .5s .35s cubic-bezier(.2,.9,.3,1.3) both}
.rr-job__note{margin-top:14px; display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--muted)}
.rr-job__note i{width:8px; height:8px; border-radius:50%; background:var(--accent); animation:rr-pulse 1.4s infinite}
@keyframes rr-pulse{0%{box-shadow:0 0 0 0 rgba(62,224,143,.5)}100%{box-shadow:0 0 0 9px rgba(62,224,143,0)}}

/* sms */
.rr-sms__top{display:flex; align-items:center; gap:10px; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,.07); margin-bottom:16px}
.rr-sms__top b{display:block; font-size:13.5px}
.rr-sms__top small{color:var(--muted); font-size:11.5px}
.rr-avatar{width:32px; height:32px; border-radius:50%; background:var(--accent); color:#04281c; display:grid; place-items:center; font-weight:800}
.rr-bubble{max-width:92%; background:var(--card2); border:1px solid var(--line); border-radius:16px; border-top-left-radius:4px; padding:11px 12px; font-size:13px; line-height:1.45}
.rr-sms.is-show .rr-bubble{animation:rr-pop .5s .15s cubic-bezier(.2,.9,.3,1.2) both}
.rr-link{position:relative; margin-top:10px; display:flex; align-items:center; gap:10px; background:rgba(255,255,255,.06); border-radius:12px; padding:10px}
.rr-link b{display:block; font-size:13px}
.rr-link small{font-size:11px; color:var(--muted)}
.rr-link__star{width:30px; height:30px; border-radius:9px; background:var(--gold); color:#4a3200; display:grid; place-items:center; font-size:16px}
.rr-tap{position:absolute; right:22px; top:50%; width:22px; height:22px; margin-top:-11px; border-radius:50%; background:rgba(62,224,143,.55); animation:rr-ripple .9s .2s ease-out both}
@keyframes rr-ripple{0%{transform:scale(.4); opacity:1}100%{transform:scale(2.6); opacity:0}}

/* google sheet */
.rr-panel.rr-sheet{padding:58px 14px 14px}
.rr-sheet__card{width:100%; background:#fff; color:var(--ink); border-radius:20px; padding:16px; box-shadow:0 20px 40px -12px rgba(0,0,0,.5)}
.rr-sheet__head{display:flex; align-items:center; gap:10px; margin-bottom:14px}
.rr-sheet__head b{display:block; font-size:14px}
.rr-sheet__head small{font-size:11.5px; color:#5d6b64}
.rr-stars{display:flex; gap:5px; margin-bottom:12px}
.rr-star{fill:transparent; stroke:#b9c4be; stroke-width:1.5; transition:fill .25s, stroke .25s, transform .3s}
.rr-star.is-on{fill:var(--gold); stroke:#e5a900; transform:scale(1.12)}
.rr-sheet__text{min-height:110px; font-size:13.5px; line-height:1.5; border:1px solid #dbe3de; border-radius:12px; padding:10px 12px; background:#f7faf8}
.rr-caret{display:inline-block; width:2px; height:14px; background:var(--ink); margin-left:1px; vertical-align:-2px; animation:rr-blink 1s steps(1) infinite}
@keyframes rr-blink{50%{opacity:0}}
.rr-post{margin-top:12px; text-align:center; font-weight:700; font-size:14px; padding:11px; border-radius:999px; background:#1a73e8; color:#fff; transition:background .35s}
.rr-post.is-done{background:#16a05a; animation:rr-pop .45s cubic-bezier(.2,.9,.3,1.3)}

/* bottom Google review banner */
.rr-g{width:26px; height:26px; border-radius:8px; background:#fff; color:#2b6fe0; font-weight:800; display:grid; place-items:center; font-size:15px; flex:none}
.rr-g--lg{width:30px; height:30px; background:#eef3ff; font-size:17px}
.rr-float{position:absolute; left:12px; right:12px; bottom:16px; z-index:4; display:flex; align-items:center; gap:10px; background:rgba(14,61,45,.97); border:1px solid var(--line); border-radius:16px; padding:10px 12px; box-shadow:0 14px 30px -10px rgba(0,0,0,.65)}
.rr-float b{display:block; font-size:13.5px}
.rr-float small{display:block; font-size:11.5px; color:var(--muted); margin-top:1px}
.rr-float strong{color:var(--text)}
.rr-float__stars{color:var(--gold); letter-spacing:1px}
.rr-bump{display:inline-block; animation:rr-bump .5s ease}
@keyframes rr-bump{0%{transform:scale(1)}40%{transform:scale(1.3); color:var(--accent)}100%{transform:scale(1)}}
.rr-new{margin-left:auto; font-style:normal; font-size:11.5px; font-weight:700; color:#04281c; background:var(--accent); border-radius:999px; padding:3px 9px; animation:rr-pop .45s cubic-bezier(.2,.9,.3,1.3) both}

@keyframes rr-pop{from{opacity:0; transform:translateY(10px) scale(.94)}to{opacity:1; transform:none}}

@media (prefers-reduced-motion:reduce){
  .rr-rev *{animation:none !important; transition:none !important}
}
`;
