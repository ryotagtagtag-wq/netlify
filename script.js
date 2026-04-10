const startBtn = document.getElementById('start-btn');
const msg = document.getElementById('msg');

async function updateStatus() {
    try {
        const res = await fetch('/.netlify/functions/server?action=status');
        const data = await res.json();
        
        document.getElementById('server-name').innerText = data.name;
        document.getElementById('status-text').innerText = data.state.toUpperCase();
        document.getElementById('player-count').innerText = `${data.players.current} / ${data.players.max}`;
        document.getElementById('status-dot').className = `dot ${data.state}`;
        
        const list = document.getElementById('player-list');
        list.innerHTML = data.players.list.length > 0 
            ? data.players.list.map(p => `<span class="player-tag">${p}</span>`).join('')
            : 'No players online';
            
        startBtn.disabled = (data.state === 'running' || data.state === 'starting');
    } catch (e) { msg.innerText = "Connection lost"; }
}

startBtn.addEventListener('click', async () => {
    msg.innerText = "Launching...";
    const res = await fetch('/.netlify/functions/server?action=start', { method: 'POST' });
    msg.innerText = res.ok ? "✅ Request Sent" : "❌ Error";
    setTimeout(updateStatus, 2000);
});

setInterval(updateStatus, 10000); // 10秒おきに自動更新
updateStatus();
