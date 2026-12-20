
export function renderTwitchPage() {
    const schedule = [
        { day: "MON", time: "20:00", title: "Just Chatting ♡" },
        { day: "WED", time: "21:00", title: "Cozy gaming night" },
        { day: "FRI", time: "20:30", title: "Late night with Hisae" },
        { day: "SUN", time: "18:00", title: "Community day" }
    ];

    const chat = [
        ["yuna__", "HELLOOOO"],
        ["moonlight", "finally you're live ♡"],
        ["sorachan", "the setup looks so cute"],
        ["minji.zip", "what are we playing today?"],
        ["yuna__", "HISAE LOOK AT CHAT 😭"],
        ["peachcloud", "missed you!!"],
        ["moonlight", "the playlist is so good"],
        ["sorachan", "cozy stream let's gooo"]
    ];

    return `
        <div class="twitch-page">
            <header class="twitch-topbar">
                <div class="twitch-logo">twitch<span>✦</span></div>
                <span>Browse</span>
                <span>Following</span>
                <div class="twitch-top-search">Search</div>
                <span class="twitch-top-avatar">H</span>
            </header>

            <div class="twitch-layout">
                <aside class="twitch-following">
                    <h3>FOR YOU</h3>
                    <p class="twitch-sidebar-heading">Following</p>
                    <div class="twitch-followed">
                        <span class="twitch-avatar">H</span>
                        <span>HisaeKitagawa</span>
                        <i class="twitch-live-dot"></i>
                    </div>
                    <div class="twitch-followed">
                        <span class="twitch-avatar">Y</span>
                        <span>yuna__</span>
                        <small>Offline</small>
                    </div>
                    <div class="twitch-followed">
                        <span class="twitch-avatar">M</span>
                        <span>minji.zip</span>
                        <small>Offline</small>
                    </div>
                </aside>

                <main class="twitch-main">
                    <section class="twitch-channel-banner">
                        <div class="twitch-banner-content">
                            <span>♡ WELCOME TO MY LITTLE CORNER</span>
                            <h1>HisaeKitagawa</h1>
                            <p>little streams, big feelings.</p>
                        </div>
                    </section>

                    <section class="twitch-channel-profile">
                        <div class="twitch-profile-avatar">H</div>
                        <div class="twitch-profile-info">
                            <h2>HisaeKitagawa</h2>
                            <p>Fashion · Just Chatting · Cozy Games</p>
                        </div>
                        <span class="twitch-offline-label">● OFFLINE</span>
                    </section>

                    <section class="twitch-stream-area">
                        <div class="twitch-player">
                            <div class="twitch-offline-screen">
                                <div class="twitch-offline-icon">♡</div>
                                <h2>Hisae is offline</h2>
                                <p>Thank you for stopping by!</p>
                                <small>Next stream: check the schedule below.</small>
                            </div>
                            <div class="twitch-player-controls">
                                <span>▶</span>
                                <span>LIVE</span>
                                <span>♡</span>
                            </div>
                        </div>

                        <aside class="twitch-chat">
                            <div class="twitch-chat-header">STREAM CHAT</div>
                            <div class="twitch-chat-messages">
                                ${chat.map(([user, message]) => `
                                    <p>
                                        <strong>${user}</strong>
                                        <span>${message}</span>
                                    </p>
                                `).join("")}
                            </div>
                            <div class="twitch-chat-input">
                                Chat is currently unavailable
                            </div>
                        </aside>
                    </section>

                    <section class="twitch-about">
                        <div class="twitch-about-main">
                            <h2>About Hisae ♡</h2>
                            <p>
                                Hi, I'm Hisae! A content creator who likes
                                fashion, games, late night conversations and
                                making little memories with this community.
                            </p>
                            <p>
                                Mostly here for cozy streams, chaotic moments
                                and good company.
                            </p>
                            <div class="twitch-tags">
                                <span>JUST CHATTING</span>
                                <span>COZY GAMES</span>
                                <span>VARIETY</span>
                            </div>
                        </div>

                        <div class="twitch-about-stats">
                            <div><strong>12.8K</strong><small>Followers</small></div>
                            <div><strong>248</strong><small>Following</small></div>
                            <div><strong>2022</strong><small>Joined</small></div>
                        </div>
                    </section>

                    <section class="twitch-schedule">
                        <h2>Weekly schedule</h2>
                        <div class="twitch-schedule-grid">
                            ${schedule.map(item => `
                                <div class="twitch-schedule-card">
                                    <span>${item.day}</span>
                                    <strong>${item.time}</strong>
                                    <p>${item.title}</p>
                                </div>
                            `).join("")}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    `;
}
