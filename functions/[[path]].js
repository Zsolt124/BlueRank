
const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>Site Temporarily Offline - BlueRank</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{
font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;
background:linear-gradient(135deg,#32fc8d 0%,#6757f5 100%);
min-height:100vh;display:flex;justify-content:center;align-items:center;
padding:40px 20px;position:relative;overflow-x:hidden
}
body::before{
content:'';position:fixed;inset:0;
background-image:radial-gradient(circle at 20% 50%,rgba(255,255,255,.1) 0%,transparent 50%),
radial-gradient(circle at 80% 80%,rgba(255,255,255,.1) 0%,transparent 50%);
animation:pulse 8s ease-in-out infinite;pointer-events:none
}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
.offline-container{
background:rgba(255,255,255,.96);border-radius:20px;
padding:50px 35px;max-width:600px;width:100%;text-align:center;
box-shadow:0 20px 60px rgba(0,0,0,.3);position:relative;z-index:1;
animation:slideIn .6s ease
}
@keyframes slideIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
.offline-icon{font-size:85px;display:inline-block;animation:bounce 2s ease-in-out infinite}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
h1{
font-size:clamp(28px,6vw,40px);margin:20px 0;
background:linear-gradient(135deg,#32c978,#6757f5);
-webkit-background-clip:text;-webkit-text-fill-color:transparent
}
.subtitle{color:#666;font-size:19px;margin-bottom:25px;font-weight:500}
p{color:#777;font-size:15px;line-height:1.8;margin-bottom:20px}
.status-badge{
display:inline-block;background:linear-gradient(135deg,#32c978,#6757f5);
color:white;padding:11px 25px;border-radius:50px;font-weight:600;margin:10px 0 25px
}
.info-grid{display:grid;grid-template-columns:1fr;gap:12px;margin:25px 0}
.info-card{background:#f8f9fa;padding:17px;border-radius:12px;border-left:4px solid #6757f5;text-align:left}
.info-card h3{color:#333;font-size:15px;margin-bottom:7px}
.info-card p{color:#666;font-size:14px;margin:0}
.action-buttons{display:flex;gap:12px;justify-content:center;margin-top:25px;flex-wrap:wrap}
.btn{padding:12px 22px;border-radius:8px;font-size:15px;font-weight:600;text-decoration:none;cursor:pointer;border:0}
.btn-primary{background:linear-gradient(135deg,#32c978,#6757f5);color:white}
.btn-secondary{background:white;color:#6757f5;border:2px solid #6757f5}
.btn:hover{transform:translateY(-2px)}
.footer{margin-top:30px;padding-top:22px;border-top:2px solid #f0f0f0}
.footer p{font-size:13px;color:#999;margin:5px 0}
.footer a{color:#6757f5;text-decoration:none;font-weight:600}
@media(max-width:600px){
.offline-container{padding:35px 22px}
.offline-icon{font-size:70px}
.action-buttons{flex-direction:column}
.btn{width:100%}
}
</style>
</head>
<body>
<main class="offline-container">
<div class="offline-icon" aria-hidden="true">🔴</div>
<h1>Site Temporarily Offline</h1>
<p class="subtitle">We're currently not available</p>
<div class="status-badge">⚠️ Service Unavailable</div>
<p>Our website is temporarily offline because the server is unavailable.
Your data has not necessarily been lost. Please check back shortly.</p>
<div class="info-grid">
<div class="info-card">
<h3>📋 What Happened?</h3>
<p>The website's local server may be stopped or temporarily disconnected.</p>
</div>
<div class="info-card">
<h3>⏰ When Will It Be Back?</h3>
<p>The website should return when the server and connection are running again.</p>
</div>
<div class="info-card">
<h3>💬 Need Help?</h3>
<p>For urgent inquiries, contact our support team using the email below.</p>
</div>
</div>
<div class="action-buttons">
<button class="btn btn-primary" id="retryBtn">🔄 Try Again</button>
<a href="mailto:tjuepos@gmail.com" class="btn btn-secondary">📧 Contact Support</a>
</div>
<div class="footer">
<p><strong>Support Contact</strong></p>
<p>Email: <a href="mailto:tjuepos@gmail.com">tjuepos@gmail.com</a></p>
<p style="margin-top:18px;color:#aaa">Thank you for your patience.</p>
<p id="refreshStatus">We'll automatically check again in 30 seconds.</p>
</div>
</main>
<script>
document.getElementById("retryBtn").addEventListener("click",()=>location.reload());
setTimeout(()=>location.reload(),30000);
</script>
</body>
</html>`;

const REPORT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#090d18">

<title>Report a Problem | BlueRank Services</title>

<meta name="description" content="Report website downtime, service interruptions, API errors and technical problems to BlueRank Services.">

<link rel="canonical" href="https://tjuepost.pages.dev/report">
<link rel="icon" href="/static/favicon.ico">
<link rel="apple-touch-icon" href="/static/apple-touch-icon.png">

<meta property="og:site_name" content="BlueRank">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="Report a Problem | BlueRank">
<meta property="og:description" content="Submit a report to the BlueRank Services support team.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://tjuepost.pages.dev/report">
<meta property="og:image" content="https://tjuepost.pages.dev/static/og-image.png">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Report a Problem | BlueRank">
<meta name="twitter:description" content="Report downtime, errors and technical issues.">
<meta name="twitter:image" content="https://tjuepost.pages.dev/static/og-image.png">

<style>

:root{
  --green:#32fc8d;
  --purple:#6757f5;
  --bg:#090d18;
  --panel:#111827;
  --field:#172236;
  --border:#263449;
  --muted:#8995aa;
  --white:#f7f9ff;
}

*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  min-width:0;
}

html{
  width:100%;
  min-height:100%;
  overflow-x:hidden;
  scroll-behavior:smooth;
  -webkit-text-size-adjust:100%;
  text-size-adjust:100%;
}

body{
  width:100%;
  min-width:320px;
  min-height:100vh;
  min-height:100dvh;

  font-family:Inter,'Segoe UI',Arial,sans-serif;

  background:
    radial-gradient(ellipse at 10% 10%,#32fc8d15,transparent 35%),
    radial-gradient(ellipse at 90% 80%,#6757f525,transparent 40%),
    var(--bg);

  color:var(--white);

  padding-top:max(40px,env(safe-area-inset-top));
  padding-bottom:max(40px,env(safe-area-inset-bottom));
  padding-left:max(18px,env(safe-area-inset-left));
  padding-right:max(18px,env(safe-area-inset-right));

  overflow-x:hidden;
  -webkit-tap-highlight-color:transparent;
}

body::before{
  content:"";
  position:fixed;
  inset:0;
  pointer-events:none;
  background-image:radial-gradient(#ffffff09 1px,transparent 1px);
  background-size:28px 28px;
}

.container{
  width:100%;
  max-width:760px;
  margin:auto;
  position:relative;
  z-index:1;
}

/* HEADER */

.header{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  margin-bottom:40px;
  width:100%;
}

.brand{
  display:flex;
  align-items:center;
  gap:12px;
}

.logo{
  width:43px;
  height:43px;
  flex-shrink:0;
  border-radius:13px;
  display:grid;
  place-items:center;
  background:linear-gradient(135deg,#32fc8d,#6757f5);
  color:#07130d;
  font-size:23px;
  font-weight:900;
}

.brand-name{
  font-size:17px;
  font-weight:850;
  letter-spacing:2px;
}

.brand-sub{
  color:var(--muted);
  font-size:10px;
  letter-spacing:2px;
  margin-top:3px;
}

.header-badge{
  padding:9px 13px;
  border:1px solid #32fc8d45;
  background:#32fc8d10;
  color:var(--green);
  border-radius:50px;
  font-size:11px;
  font-weight:750;
  letter-spacing:1px;
  white-space:nowrap;
  flex-shrink:0;
}

/* MAIN CARD */

.card{
  width:100%;
  background:linear-gradient(145deg,#141d2e,#101624);
  border:1px solid #ffffff12;
  border-radius:23px;
  padding:38px;
  box-shadow:0 25px 90px #0007;
  animation:appear .6s ease;
  overflow:hidden;
}

@keyframes appear{
  from{
    opacity:0;
    transform:translateY(15px);
  }
  to{
    opacity:1;
    transform:translateY(0);
  }
}

.eyebrow{
  display:inline-flex;
  align-items:center;
  gap:8px;
  color:var(--green);
  font-size:11px;
  font-weight:800;
  letter-spacing:2px;
  margin-bottom:17px;
}

.dot{
  width:7px;
  height:7px;
  border-radius:50%;
  background:var(--green);
  box-shadow:0 0 12px var(--green);
}

h1{
  font-size:clamp(29px,6vw,43px);
  font-weight:850;
  letter-spacing:-1.5px;
  line-height:1.15;
  margin-bottom:13px;
  overflow-wrap:break-word;
}

.gradient-text{
  background:linear-gradient(100deg,var(--green),#9c8cff);
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}

.intro{
  color:#9ba8bd;
  font-size:14px;
  line-height:1.8;
  max-width:540px;
}

.notice{
  display:flex;
  align-items:flex-start;
  gap:13px;
  background:#32fc8d09;
  border:1px solid #32fc8d25;
  border-radius:13px;
  padding:16px;
  margin:28px 0;
  width:100%;
}

.notice-icon{
  font-size:21px;
  flex-shrink:0;
}

.notice strong{
  display:block;
  font-size:13px;
  margin-bottom:5px;
  color:var(--green);
}

.notice p{
  font-size:12px;
  color:#9ba8bd;
  line-height:1.7;
}

.section-title{
  font-size:15px;
  font-weight:800;
  margin-bottom:23px;
  display:flex;
  align-items:center;
  gap:10px;
}

.section-number{
  width:27px;
  height:27px;
  flex-shrink:0;
  display:grid;
  place-items:center;
  background:#6757f525;
  color:#a99eff;
  border-radius:8px;
  font-size:12px;
}


/* FORM */

.field{
  margin-bottom:23px;
}

label{
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  gap:8px;
  font-size:13px;
  font-weight:750;
  margin-bottom:10px;
}

.required{
  color:#ff8585;
  font-size:10px;
  font-weight:800;
  letter-spacing:.5px;
}

.optional{
  color:var(--green);
  font-size:10px;
  font-weight:800;
  letter-spacing:.5px;
}

input,
select,
textarea{
  display:block;
  width:100%;
  max-width:100%;
  min-height:48px;
  background:var(--field);
  border:1px solid var(--border);
  color:var(--white);
  padding:14px 15px;
  border-radius:11px;
  font-family:inherit;
  font-size:16px;
  outline:none;
  transition:border .2s,box-shadow .2s;
  touch-action:manipulation;
}

input:focus,
select:focus,
textarea:focus{
  border-color:var(--purple);
  box-shadow:0 0 0 3px #6757f522;
}

input::placeholder,
textarea::placeholder{
  color:#69778e;
}

select{
  cursor:pointer;
}

select option{
  background:#172236;
  color:white;
}

textarea{
  min-height:120px;
  resize:vertical;
  line-height:1.7;
}

input[type="datetime-local"]{
  color-scheme:dark;
  -webkit-appearance:auto;
  appearance:auto;
}

.hint{
  color:#748198;
  font-size:11px;
  margin-top:9px;
  line-height:1.6;
}

.divider{
  height:1px;
  background:#ffffff12;
  margin:30px 0;
}

/* SUBMIT */

.submit-btn{
  display:block;
  width:100%;
  min-height:54px;
  padding:16px 20px;
  border:0;
  border-radius:12px;
  background:linear-gradient(110deg,var(--green),#8d79ff);
  color:#07130d;
  font-size:15px;
  font-weight:850;
  cursor:pointer;
  transition:transform .2s,filter .2s;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
}

.submit-btn:hover{
  transform:translateY(-2px);
  filter:brightness(1.08);
}

.submit-btn:active{
  transform:scale(.985);
}

.submit-btn:disabled{
  opacity:.6;
  cursor:wait;
  transform:none;
}

.privacy{
  text-align:center;
  color:#718097;
  font-size:11px;
  line-height:1.7;
  margin-top:17px;
}

/* SUCCESS */

#success{
  display:none;
  padding:35px 20px;
  text-align:center;
  background:#32fc8d0b;
  border:1px solid #32fc8d30;
  border-radius:16px;
}

.success-icon{
  width:65px;
  height:65px;
  display:grid;
  place-items:center;
  border-radius:50%;
  background:#32fc8d18;
  color:var(--green);
  font-size:30px;
  margin:0 auto 20px;
}

#success h2{
  font-size:23px;
  margin-bottom:12px;
}

#success p{
  color:#9ba8bd;
  font-size:13px;
  line-height:1.8;
}

/* FOOTER */

.footer{
  text-align:center;
  padding:25px 10px;
  color:#68758b;
  font-size:11px;
  line-height:2;
}

.footer strong{
  color:#a6b0c1;
}

.back-link{
  display:inline-block;
  margin-top:10px;
  color:var(--green);
  text-decoration:none;
  font-weight:700;
}

.back-link:hover{
  text-decoration:underline;
}


/* MOBILE */

@media screen and (max-width:600px){

  body{
    padding-top:max(18px,env(safe-area-inset-top));
    padding-bottom:max(22px,env(safe-area-inset-bottom));
    padding-left:max(12px,env(safe-area-inset-left));
    padding-right:max(12px,env(safe-area-inset-right));
  }

  .container{
    max-width:100%;
  }

  .header{
    margin-bottom:27px;
    gap:8px;
  }

  .brand{
    gap:9px;
  }

  .logo{
    width:39px;
    height:39px;
    font-size:21px;
  }

  .brand-name{
    font-size:13px;
    letter-spacing:1.5px;
  }

  .brand-sub{
    font-size:9px;
    letter-spacing:1.5px;
  }

  .header-badge{
    font-size:9px;
    padding:8px 9px;
    letter-spacing:.5px;
  }

  .card{
    padding:25px 19px;
    border-radius:17px;
  }

  h1{
    font-size:clamp(29px,8vw,35px);
    letter-spacing:-1px;
  }

  .intro{
    font-size:13px;
    line-height:1.8;
  }

  .notice{
    padding:13px;
    gap:10px;
    margin:23px 0;
  }

  .notice p{
    font-size:12px;
  }

  .section-title{
    font-size:14px;
    margin-bottom:20px;
  }

  .field{
    margin-bottom:21px;
  }

  label{
    font-size:12px;
  }

  input,
  select,
  textarea{
    padding:14px 12px;
    font-size:16px;
    border-radius:11px;
  }

  textarea{
    min-height:115px;
  }

  .divider{
    margin:25px 0;
  }

  .submit-btn{
    min-height:55px;
    font-size:14px;
  }

  .privacy{
    font-size:10px;
  }

  .footer{
    font-size:10px;
    padding:22px 5px;
  }
}

/* EXTRA SMALL PHONES */

@media screen and (max-width:360px){

  body{
    padding-left:9px;
    padding-right:9px;
  }

  .card{
    padding:22px 14px;
  }

  .header-badge{
    font-size:8px;
    padding:7px;
  }

  .brand-name{
    font-size:12px;
  }

  h1{
    font-size:28px;
  }

  .section-title{
    font-size:13px;
  }
}

/* TABLETS */

@media screen and (min-width:601px) and (max-width:1024px){

  body{
    padding:35px 24px;
  }

  .container{
    max-width:760px;
  }

  .card{
    padding:32px;
  }
}

/* LANDSCAPE MOBILE */

@media screen and (max-height:500px) and (orientation:landscape){

  body{
    padding-top:15px;
    padding-bottom:15px;
  }

  .header{
    margin-bottom:18px;
  }

  .card{
    padding:22px;
  }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion:reduce){

  *,
  *::before,
  *::after{
    scroll-behavior:auto !important;
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
  }
}


</style>
</head>

<body>

<div class="container">

<header class="header">

  <div class="brand">
    <div class="logo">B</div>

    <div>
      <div class="brand-name">BLUERANK</div>
      <div class="brand-sub">SERVICES</div>
    </div>
  </div>

  <div class="header-badge">✦ SUPPORT CENTER</div>

</header>

<main class="card">

<div class="eyebrow">
  <span class="dot"></span>
  CUSTOMER SUPPORT
</div>

<h1>
  Report a <span class="gradient-text">Problem.</span>
</h1>

<p class="intro">
  Experiencing unexpected errors, downtime or connection
  problems? Submit a report and our team will investigate.
</p>

<div class="notice">

  <div class="notice-icon">🛡️</div>

  <div>
    <strong>Your report matters</strong>

    <p>
      Every report is reviewed by the BlueRank team.
      Please provide accurate information to help us
      investigate your issue.
    </p>
  </div>

</div>

<form
  id="reportForm"
  action="https://docs.google.com/forms/d/e/1FAIpQLSfe4JujWDLEiWgdrZ8CZ2Mk2q8_jindh7FWfI1rJafbEFR63Q/formResponse"
  method="POST"
  target="googleResponse"
>

<div class="section-title">
  <span class="section-number">01</span>
  Incident details
</div>

<div class="field">

<label for="service">
  Which service is affected?
  <span class="required">* REQUIRED</span>
</label>

<select id="service" name="entry.465529477" required>
  <option value="">Select a service</option>
  <option value="BlueRank Website">BlueRank Website</option>
  <option value="BlueRank Primary API">BlueRank Primary API</option>
  <option value="BlueRank Discord Bot">BlueRank Discord Bot</option>
</select>

<p class="hint">
  Select the service where you experienced the problem.
</p>

</div>

<div class="field">

<label for="description">
  What is happening?
  <span class="required">* REQUIRED</span>
</label>

<textarea
  id="description"
  name="entry.1310934930"
  placeholder="Describe the issue in detail..."
  required
></textarea>

<p class="hint">
  Explain what happened, what you expected and
  what actually happened.
</p>

</div>

<div class="field">

<label for="start">
  When did the issue start?
  <span class="required">* REQUIRED</span>
</label>

<input
  type="datetime-local"
  id="start"
  required
>

<input
  type="hidden"
  id="startValue"
  name="entry.136306760"
>

<p class="hint">
  Provide the approximate date and time when
  you first noticed the problem.
</p>

</div>

<div class="field">

<label for="ongoing">
  Is the issue still happening?
  <span class="required">* REQUIRED</span>
</label>

<select id="ongoing" name="entry.1706770384" required>
  <option value="">Select an option</option>
  <option value="Yes">Yes, the issue is ongoing</option>
  <option value="No">No, it has been resolved</option>
</select>

<p class="hint">
  Let us know whether the service is still affected.
</p>

</div>

<div class="divider"></div>

<div class="section-title">
  <span class="section-number">02</span>
  Additional information
</div>

<div class="field">

<label for="error">
  Error message
  <span class="optional">OPTIONAL</span>
</label>

<textarea
  id="error"
  name="entry.1659802960"
  placeholder="Paste any error message here..."
></textarea>

<p class="hint">
  If you received an error message, include it here.
</p>

</div>

<div class="field">

<label for="discord">
  Discord username
  <span class="optional">OPTIONAL</span>
</label>

<input
  id="discord"
  name="entry.780460499"
  type="text"
  autocomplete="off"
  placeholder="Your Discord username"
>

<p class="hint">
  We can use this to contact you if necessary.
</p>

</div>

<div class="field">

<label for="email">
  Email address
  <span class="optional">OPTIONAL</span>
</label>

<input
  id="email"
  name="entry.1950477931"
  type="email"
  autocomplete="email"
  placeholder="you@example.com"
>

<p class="hint">
  Provide an email address if you would like us
  to receive follow-up questions.
</p>

</div>

<div class="field">

<label for="additional">
  Additional information
  <span class="optional">OPTIONAL</span>
</label>

<textarea
  id="additional"
  name="entry.416164103"
  placeholder="Anything else we should know?"
></textarea>

<p class="hint">
  Any other details that might help your investigation.
</p>

</div>

<div class="divider"></div>

<button class="submit-btn" type="submit" id="submitBtn">
  Submit Report &nbsp; →
</button>

<p class="privacy">
  By submitting this form, you agree to provide
  accurate information about the reported issue.
  Submissions are reviewed by BlueRank staff.
</p>

</form>


<div id="success" role="status" aria-live="polite">

  <div class="success-icon">✓</div>

  <h2>Report submitted!</h2>

  <p>
    Thank you for helping us improve BlueRank.
    Your report has been sent to our reporting form.
    Our team will review the information.
  </p>

  <a class="back-link" href="/report">
    Submit another report →
  </a>

</div>

</main>

<footer class="footer">

  <strong>BLUERANK SERVICES</strong><br>
  Customer Support & Incident Reporting<br>
  © BlueRank Services

  <br>

  <a
    class="back-link"
    href="https://bluerankservices.statuspage.io/"
  >
    View Service Status →
  </a>

</footer>

</div>

<iframe
  name="googleResponse"
  id="googleResponse"
  title="Google Forms response"
  style="display:none"
></iframe>

<script>
const form = document.getElementById("reportForm");
const iframe = document.getElementById("googleResponse");
const button = document.getElementById("submitBtn");

let submitted = false;

form.addEventListener("submit",function(event){

  const date = document.getElementById("start").value;

  if(!date){
    event.preventDefault();
    alert("Please select when the issue started.");
    return;
  }

  document.getElementById("startValue").value =
    date.replace("T"," ");

  submitted = true;

  button.disabled = true;
  button.textContent = "Submitting report...";

});

iframe.addEventListener("load",function(){

  if(!submitted)return;

  submitted = false;

  form.style.display = "none";

  document.getElementById("success").style.display = "block";

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});

</script>

</body>
</html>`;


const BACKEND_ORIGIN =
  "https://shrill-base-ea73.mrzsolt.workers.dev";

const OFFLINE_STATUSES = new Set([
  502, 504, 520, 521, 522, 523, 524, 530
]);

function offlineResponse(request) {
  const isApi = new URL(request.url).pathname.startsWith("/api/");

  const headers = {
    "Cache-Control": "no-store, no-cache, must-revalidate",
    "Retry-After": "30"
  };

  if (isApi) {
    headers["Content-Type"] = "application/json; charset=utf-8";

    return new Response(
      request.method === "HEAD"
        ? null
        : JSON.stringify({
            success: false,
            error: "service_unavailable",
            message: "BlueRank is temporarily offline. Please try again later."
          }),
      { status: 503, headers }
    );
  }

  headers["Content-Type"] = "text/html; charset=utf-8";

  return new Response(
    request.method === "HEAD" ? null : OFFLINE_HTML,
    { status: 503, headers }
  );
}


async function isApplication503(response) {
  if (response.status !== 503) {
    return false;
  }

  try {
    const contentType =
      response.headers.get("content-type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return false;
    }

    const body = await response.clone().json();

    return (
      body &&
      body.status_code === 503 &&
      typeof body.detail === "string"
    );

  } catch {
    return false;
  }
}


export async function onRequest(context) {

  const request = context.request;

  try {

    const incoming = new URL(request.url);

    console.log("BlueRank incoming request:", {
      environment: "production",
      hostname: incoming.hostname,
      path: incoming.pathname,
      method: request.method
    });


    // 1. HOSTNAME PROTECTION

    if (
      incoming.protocol !== "https:" ||
      incoming.hostname !== "tjuepost.pages.dev"
    ) {
      return new Response("Forbidden", {
        status: 403
      });
    }


    // 2. REPORT PAGE

    if (
      incoming.pathname === "/report" ||
      incoming.pathname === "/report/"
    ) {

      if (
        request.method !== "GET" &&
        request.method !== "HEAD"
      ) {
        return new Response("Method Not Allowed", {
          status: 405,
          headers: {
            "Allow": "GET, HEAD",
            "Cache-Control": "no-store"
          }
        });
      }

      return new Response(
        request.method === "HEAD" ? null : REPORT_HTML,
        {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store"
          }
        }
      );
    }


    // 3. VERIFY PROXY SECRET

    const proxySecret =
      context.env.PROXY_SECRET_KEY ||
      context.env.BLUERANK_PROXY_SECRET;

    if (
      typeof proxySecret !== "string" ||
      proxySecret.length < 32
    ) {

      console.error("Proxy secret missing or invalid.");

      return new Response("Proxy configuration error", {
        status: 500,
        headers: {
          "Cache-Control": "no-store"
        }
      });
    }


    // 4. BUILD BACKEND REQUEST

    const target = new URL(
      incoming.pathname + incoming.search,
      BACKEND_ORIGIN
    );

    const upstreamRequest = new Request(
      target.toString(),
      request
    );

    const headers = new Headers(
      upstreamRequest.headers
    );


    // 5. REMOVE UNTRUSTED HEADERS

    for (const name of [
      "x-forwarded-for",
      "x-real-ip",
      "x-blue-rank-visitor-ip",
      "x-bluerank-visitor-ip",
      "x-bluerank-proxy-key",
      "x-bluerank-environment"
    ]) {
      headers.delete(name);
    }


    // 6. ADD TRUSTED HEADERS

    const visitorIP = request.headers.get(
      "CF-Connecting-IP"
    );

    if (visitorIP) {
      headers.set(
        "X-BlueRank-Visitor-IP",
        visitorIP
      );
    }

    headers.set(
      "X-BlueRank-Proxy-Key",
      proxySecret
    );

    headers.set(
      "X-BlueRank-Environment",
      "production"
    );

    headers.set(
      "x-tunnel-skip-anti-phishing-page",
      "true"
    );


    // 7. SEND REQUEST TO BACKEND

    const finalRequest = new Request(
      upstreamRequest,
      {
        headers,
        redirect: "manual"
      }
    );

    const response = await fetch(finalRequest);


    // 8. LOG RESPONSE

    console.log("BlueRank backend response:", {
      environment: "production",
      status: response.status,
      path: incoming.pathname,
      contentType: response.headers.get("content-type")
    });


    // 9. DETECT APPLICATION-LEVEL HTTP 503

    const application503 =
      await isApplication503(response);


    // 10. DETECT INFRASTRUCTURE FAILURES

    if (
      OFFLINE_STATUSES.has(response.status) ||
      (
        response.status === 503 &&
        !application503
      )
    ) {

      console.error("BlueRank infrastructure unavailable:", {
        status: response.status,
        path: incoming.pathname
      });

      return offlineResponse(request);
    }


    // 11. FORWARD ORIGINAL BACKEND RESPONSE

    const outHeaders = new Headers(
      response.headers
    );

    outHeaders.delete("content-encoding");
    outHeaders.delete("content-length");

    outHeaders.delete("x-bluerank-proxy-key");
    outHeaders.delete("x-blue-rank-visitor-ip");
    outHeaders.delete("x-bluerank-visitor-ip");

    outHeaders.set(
      "Cache-Control",
      "no-store"
    );

    return new Response(
      request.method === "HEAD"
        ? null
        : response.body,
      {
        status: response.status,
        statusText: response.statusText,
        headers: outHeaders
      }
    );


  } catch (error) {

    // 12. CONNECTION FAILURE

    console.error("BlueRank backend connection failed:", {
      message: error.message,
      name: error.name
    });

    return offlineResponse(request);

  }

}
