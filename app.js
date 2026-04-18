/* ══════════════════════════════
   HELPHUB AI — app.js
   Minimal JS: routing + 4 utils
══════════════════════════════ */
 
/* ── 1. PAGE NAVIGATION ── */
function go(pageId) {
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.remove('active');
  });
  var target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
}
 
/* ── 2. LOGIN ── */
function doLogin() {
  var name = document.getElementById('sel-user').value;
  var role = document.getElementById('sel-role').value;
  // Update dashboard greeting
  var greet = document.getElementById('dash-greet');
  if (greet) greet.textContent = 'Welcome back, ' + name;
  // Update profile name
  var profName = document.getElementById('prof-name');
  if (profName) profName.textContent = name;
  // Update edit-name
  var editName = document.getElementById('edit-name');
  if (editName) editName.value = name;
  // Store in localStorage
  localStorage.setItem('hh_user', name);
  localStorage.setItem('hh_role', role);
  showToast('Welcome, ' + name + '! 🎉');
  go('pg-dashboard');
}
 
/* ── 3. LIVE AI SUGGESTIONS (Create Request) ── */
function liveAI() {
  var title = document.getElementById('req-title') ? document.getElementById('req-title').value : '';
  var desc  = document.getElementById('req-desc')  ? document.getElementById('req-desc').value  : '';
  var text  = (title + ' ' + desc).toLowerCase();
 
  var cat = 'Community', urg = 'Low', tags = 'Add more detail for smarter tags';
  var rewrite = 'Start describing the challenge to generate a stronger version.';
 
  if (text.includes('css') || text.includes('html') || text.includes('javascript') || text.includes('react') || text.includes('portfolio') || text.includes('web')) {
    cat = 'Web Development'; tags = 'HTML/CSS, JavaScript, Frontend';
  } else if (text.includes('figma') || text.includes('design') || text.includes('ui') || text.includes('poster')) {
    cat = 'Design'; tags = 'Figma, UI/UX, Design Review';
  } else if (text.includes('interview') || text.includes('career') || text.includes('internship')) {
    cat = 'Career'; tags = 'Interview Prep, Career, Frontend';
  }
 
  if (text.includes('urgent') || text.includes('deadline') || text.includes('tomorrow') || text.includes('demo day') || text.includes('asap')) {
    urg = 'High';
  } else if (text.includes('week') || text.includes('soon')) {
    urg = 'Medium';
  }
 
  if (desc.length > 20) {
    rewrite = 'Clear structure detected. AI can sharpen your description for better visibility.';
  }
 
  if (document.getElementById('ai-cat'))     document.getElementById('ai-cat').textContent     = cat;
  if (document.getElementById('ai-urg'))     document.getElementById('ai-urg').textContent     = urg;
  if (document.getElementById('ai-tags'))    document.getElementById('ai-tags').textContent    = tags;
  if (document.getElementById('ai-rewrite')) document.getElementById('ai-rewrite').textContent = rewrite;
}
 
/* ── 4. APPLY AI SUGGESTIONS ── */
function applyAI() {
  var cat = document.getElementById('ai-cat')  ? document.getElementById('ai-cat').textContent  : '';
  var urg = document.getElementById('ai-urg')  ? document.getElementById('ai-urg').textContent  : '';
  var tgs = document.getElementById('ai-tags') ? document.getElementById('ai-tags').textContent : '';
 
  var catSel = document.getElementById('req-cat');
  var urgSel = document.getElementById('req-urg');
  var tagInp = document.getElementById('req-tags');
 
  if (catSel) {
    for (var i = 0; i < catSel.options.length; i++) {
      if (catSel.options[i].value === cat) { catSel.selectedIndex = i; break; }
    }
  }
  if (urgSel) {
    for (var j = 0; j < urgSel.options.length; j++) {
      if (urgSel.options[j].value === urg) { urgSel.selectedIndex = j; break; }
    }
  }
  if (tagInp && tgs !== 'Add more detail for smarter tags') tagInp.value = tgs;
  showToast('AI suggestions applied ✨');
}
 
/* ── 5. PUBLISH REQUEST ── */
function publishReq() {
  var title = document.getElementById('req-title') ? document.getElementById('req-title').value.trim() : '';
  var desc  = document.getElementById('req-desc')  ? document.getElementById('req-desc').value.trim()  : '';
  if (!title) { showToast('Please add a title.'); return; }
  if (!desc)  { showToast('Please add a description.'); return; }
  showToast('Request published! 🚀');
  // Clear form
  document.getElementById('req-title').value = '';
  document.getElementById('req-desc').value  = '';
  document.getElementById('req-tags').value  = '';
  liveAI();
  setTimeout(function() { go('pg-explore'); }, 1200);
}
 
/* ── 6. SEND MESSAGE ── */
function sendMsg() {
  var to   = document.getElementById('msg-to')       ? document.getElementById('msg-to').value         : '';
  var body = document.getElementById('msg-body-inp') ? document.getElementById('msg-body-inp').value.trim() : '';
  if (!body) { showToast('Please write a message.'); return; }
 
  var list = document.getElementById('msg-list');
  if (list) {
    var now  = new Date();
    var time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    var user = localStorage.getItem('hh_user') || 'You';
    var item = document.createElement('div');
    item.className = 'msg-item';
    item.innerHTML =
      '<div class="msg-body">' +
        '<strong>' + user + ' → ' + to + '</strong>' +
        '<p>' + body + '</p>' +
      '</div>' +
      '<div class="msg-time">' + time + '</div>';
    list.insertBefore(item, list.firstChild);
  }
  document.getElementById('msg-body-inp').value = '';
  showToast('Message sent ✉️');
}
 
/* ── 7. TOAST NOTIFICATION ── */
function showToast(msg) {
  var toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 2800);
}
 
/* ── 8. INIT on load ── */
document.addEventListener('DOMContentLoaded', function() {
  var saved = localStorage.getItem('hh_user');
  if (saved) {
    var greet = document.getElementById('dash-greet');
    if (greet) greet.textContent = 'Welcome back, ' + saved;
    var profName = document.getElementById('prof-name');
    if (profName) profName.textContent = saved;
    var editName = document.getElementById('edit-name');
    if (editName) editName.value = saved;
    go('pg-dashboard');
  } else {
    go('pg-login');
  }
});