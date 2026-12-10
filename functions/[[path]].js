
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

const OFFLINE_STATUSES = new Set([
  502, 503, 504, 520, 521, 522, 523, 524, 530
]);


const REPORT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Report a Problem - BlueRank</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{
font-family:'Segoe UI',Arial,sans-serif;
min-height:100vh;
background:linear-gradient(135deg,#32fc8d,#6757f5);
display:flex;align-items:center;justify-content:center;
padding:25px 15px;color:#222
}
.container{
max-width:650px;width:100%;background:#fff;
border-radius:20px;padding:38px;
box-shadow:0 20px 60px #0003
}
.brand{font-weight:800;color:#6757f5;letter-spacing:2px;margin-bottom:25px}
h1{
font-size:32px;margin-bottom:10px;
background:linear-gradient(135deg,#32c978,#6757f5);
-webkit-background-clip:text;-webkit-text-fill-color:transparent
}
.subtitle{color:#777;line-height:1.6;margin-bottom:28px}
.field{margin-bottom:20px}
label{display:block;font-weight:650;font-size:14px;margin-bottom:9px}
input,select,textarea{
width:100%;padding:13px;border:1px solid #ddd;
border-radius:9px;font:inherit;font-size:14px;background:white
}
input:focus,select:focus,textarea:focus{
outline:2px solid #6757f555;border-color:#6757f5
}
textarea{min-height:110px;resize:vertical}
button{
width:100%;padding:15px;border:0;border-radius:10px;
background:linear-gradient(135deg,#32c978,#6757f5);
color:white;font-size:15px;font-weight:700;cursor:pointer
}
button:disabled{opacity:.6;cursor:wait}
#success{
display:none;background:#e9fff2;color:#168348;
padding:22px;border-radius:12px;text-align:center;line-height:1.7
}
.footer{
margin-top:25px;padding-top:20px;border-top:1px solid #eee;
text-align:center;color:#999;font-size:12px
}
@media(max-width:500px){.container{padding:25px 20px}h1{font-size:27px}}
</style>
</head>
<body>
<main class="container">
<div class="brand">BLUERANK SERVICES</div>
<h1>Report a Problem</h1>
<p class="subtitle">
Experiencing issues with one of our services?
Tell us what happened and our team will investigate.
</p>

<form id="reportForm"
action="https://docs.google.com/forms/d/e/1FAIpQLSfe4JujWDLEiWgdrZ8CZ2Mk2q8_jindh7FWfI1rJafbEFR63Q/formResponse"
method="POST" target="googleResponse">

<div class="field">
<label for="service">Which service? *</label>
<select id="service" name="entry.465529477" required>
<option value="">Select a service</option>
<option>BlueRank Website</option>
<option>BlueRank Primary API</option>
<option>BlueRank Discord Bot</option>
</select>
</div>

<div class="field">
<label for="description">What is happening? *</label>
<textarea id="description" name="entry.1310934930"
placeholder="Describe the problem..." required></textarea>
</div>

<div class="field">
<label for="start">When did the issue start? *</label>
<input type="datetime-local" id="start" required>
<input type="hidden" id="startValue" name="entry.136306760">
</div>

<div class="field">
<label for="ongoing">Are you still experiencing this issue? *</label>
<select id="ongoing" name="entry.1706770384" required>
<option value="">Select an option</option>
<option value="Yes">Yes</option>
<option value="No">No</option>
</select>
</div>

<div class="field">
<label for="error">What error message are you receiving?</label>
<textarea id="error" name="entry.1659802960"
placeholder="Paste the error message here..."></textarea>
</div>

<div class="field">
<label for="discord">Your Discord username</label>
<input id="discord" name="entry.780460499" placeholder="Username">
</div>

<div class="field">
<label for="email">Your email address</label>
<input id="email" name="entry.1950477931"
type="email" placeholder="you@example.com">
</div>

<div class="field">
<label for="additional">Additional information</label>
<textarea id="additional" name="entry.416164103"
placeholder="Anything else we should know?"></textarea>
</div>

<button type="submit" id="submitBtn">Submit Report</button>
</form>

<div id="success">
<h2>✓ Report submitted!</h2>
<p>Thank you for helping us improve BlueRank.
Our team will review your report.</p>
</div>

<div class="footer">BlueRank Services · Customer Support</div>
</main>

<iframe name="googleResponse" id="googleResponse"
title="Google Forms response" style="display:none"></iframe>

<script>
const form = document.getElementById("reportForm");
const iframe = document.getElementById("googleResponse");
const button = document.getElementById("submitBtn");
let submitted = false;

form.addEventListener("submit", function(event) {
  const date = document.getElementById("start").value;

  if (!date) {
    event.preventDefault();
    alert("Please select when the issue started.");
    return;
  }

  document.getElementById("startValue").value =
    date.replace("T", " ");

  submitted = true;
  button.disabled = true;
  button.textContent = "Submitting...";
});

iframe.addEventListener("load", function() {
  if (!submitted) return;

  submitted = false;
  form.style.display = "none";
  document.getElementById("success").style.display = "block";
  window.scrollTo({top:0,behavior:"smooth"});
});
</script>
</body>
</html>`;


const BACKEND_ORIGIN =
  "https://shrill-base-ea73.mrzsolt.workers.dev";

function offlineResponse(request) {
  const isApi = new URL(request.url).pathname.startsWith("/api/");

  const headers = {
    "cache-control": "no-store, no-cache, must-revalidate",
    "retry-after": "30"
  };

  if (isApi) {
    headers["content-type"] = "application/json; charset=utf-8";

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

  headers["content-type"] = "text/html; charset=utf-8";

  return new Response(
    request.method === "HEAD" ? null : OFFLINE_HTML,
    { status: 503, headers }
  );
}



export async function onRequest(context) {
  const request = context.request;

  try {
    const incoming = new URL(request.url);

    console.log("BlueRank incoming request:", {
      environment: "production",
      hostname: incoming.hostname,
      path: incoming.pathname,
      method: request.method,
      userAgent: request.headers.get("user-agent")
    });

    // Production hostname protection.
    if (
      incoming.protocol !== "https:" ||
      incoming.hostname !== "tjuepost.pages.dev"
    ) {
      return new Response("Forbidden", { status: 403 });
    }

    
    // BlueRank customer outage reporting page.
    if (
      incoming.pathname === "/report" ||
      incoming.pathname === "/report/"
    ) {
      if (request.method !== "GET" && request.method !== "HEAD") {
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


    // Get the server-side proxy secret.
    const proxySecret =
      context.env.PROXY_SECRET_KEY ||
      context.env.BLUERANK_PROXY_SECRET;

    if (
      typeof proxySecret !== "string" ||
      proxySecret.length < 32
    ) {
      console.error("BlueRank proxy secret is missing or invalid.");
      return offlineResponse(request);
    }

    // Production backend.
    const target = new URL(
      incoming.pathname + incoming.search,
      BACKEND_ORIGIN
    );

    // Preserve original request.
    const upstreamRequest = new Request(target.toString(), request);
    const headers = new Headers(upstreamRequest.headers);

    // Remove untrusted forwarding and authentication headers.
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

    // Forward verified visitor IP from Cloudflare.
    const visitorIP = request.headers.get("CF-Connecting-IP");

    if (visitorIP) {
      headers.set("X-BlueRank-Visitor-IP", visitorIP);
    }

    // IMPORTANT: Authenticate and select production.
    headers.set("X-BlueRank-Proxy-Key", proxySecret);
    headers.set("X-BlueRank-Environment", "production");

    // Dev Tunnel compatibility.
    headers.set(
      "x-tunnel-skip-anti-phishing-page",
      "true"
    );

    const finalRequest = new Request(upstreamRequest, {
      headers,
      redirect: "manual"
    });

    // Forward request to backend.
    const response = await fetch(finalRequest);

    console.log("BlueRank backend response:", {
      environment: "production",
      status: response.status,
      path: incoming.pathname,
      contentType: response.headers.get("content-type")
    });

    // Backend unavailable.
    if (OFFLINE_STATUSES.has(response.status)) {
      return offlineResponse(request);
    }

    // Check for empty HTML responses.
    const acceptsHtml = (
      request.headers.get("accept") || ""
    ).includes("text/html");

    if (acceptsHtml && response.ok) {
      const body = await response.clone().text();

      if (!body.trim()) {
        console.error("Production backend returned empty HTML.");
        return offlineResponse(request);
      }
    }

    // Prepare response headers.
    const outHeaders = new Headers(response.headers);

    outHeaders.delete("content-encoding");
    outHeaders.delete("content-length");

    // Prevent sensitive headers from reaching the client.
    outHeaders.delete("x-bluerank-proxy-key");
    outHeaders.delete("x-blue-rank-visitor-ip");

    outHeaders.set("cache-control", "no-store");

    // Return original backend response.
    return new Response(
      request.method === "HEAD" ? null : response.body,
      {
        status: response.status,
        statusText: response.statusText,
        headers: outHeaders
      }
    );

  } catch (error) {
    console.error("BlueRank backend connection failed:", {
      message: error.message,
      name: error.name
    });

    return offlineResponse(request);
  }
}

