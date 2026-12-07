
:root {
  --bg: #07111f;
  --panel: #101e31;
  --panel2: #14263d;
  --blue: #3185ff;
  --cyan: #36d5ed;
  --text: #f4f7fc;
  --muted: #a5b4c9;
  --border: rgba(255,255,255,.1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.7;
}

a {
  text-decoration: none;
  color: inherit;
}

button, input {
  font: inherit;
}

.header {
  padding: 18px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  background: rgba(9,21,37,.96);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(15px);
}

.logo {
  font-size: 21px;
  font-weight: bold;
  white-space: nowrap;
}

.logo span, .avatar {
  background: linear-gradient(135deg,var(--blue),var(--cyan));
  color: #07111f;
  padding: 8px 11px;
  border-radius: 9px;
  margin-right: 7px;
}

nav {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

nav a {
  color: var(--muted);
  font-size: 12px;
  transition: .2s;
}

nav a:hover {
  color: var(--cyan);
}

.hero {
  min-height: 540px;
  padding: 90px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 45px;
  background:
    radial-gradient(circle at 80% 50%,#15345a 0%,transparent 38%),
    var(--bg);
}

.hero > div:first-child {
  max-width: 650px;
}

.tag {
  color: var(--cyan);
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 2px;
}

h1 {
  font-size: clamp(38px,5vw,62px);
  line-height: 1.12;
  margin: 20px 0;
}

h1 strong {
  color: var(--cyan);
}

.hero p, .heading p {
  color: var(--muted);
}

.button {
  display: inline-block;
  border: 0;
  margin-top: 25px;
  padding: 13px 22px;
  background: linear-gradient(135deg,var(--blue),#226bd6);
  color: white;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: .2s;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px #3185ff44;
}

.hero-art {
  text-align: center;
}

.orb {
  width: 230px;
  height: 230px;
  border: 2px solid var(--cyan);
  box-shadow: 0 0 55px #36d5ed44;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--cyan);
  font-size: 85px;
  font-weight: 900;
}

.hero-art p {
  font-size: 9px;
  margin-top: 20px;
  letter-spacing: 2px;
}

.section {
  padding: 85px 9%;
  scroll-margin-top: 100px;
}

.alternate {
  background: #0b192b;
}

.heading {
  max-width: 750px;
  text-align: center;
  margin: 0 auto 45px;
}

.heading h2 {
  font-size: clamp(27px,4vw,38px);
  margin: 12px 0;
  line-height: 1.2;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 22px;
}

.card {
  background: linear-gradient(145deg,var(--panel),#0d1929);
  border: 1px solid var(--border);
  padding: 27px;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0,0,0,.12);
}

.grid .card {
  transition: transform .25s, border-color .25s, box-shadow .25s;
}

.grid .card:hover {
  transform: translateY(-6px);
  border-color: var(--cyan);
  box-shadow: 0 12px 30px #0003;
}

.card h3 {
  margin: 12px 0;
  font-size: 18px;
}

.card p {
  color: var(--muted);
  font-size: 14px;
}

.card a {
  display: inline-block;
  color: var(--cyan);
  margin-top: 15px;
  font-size: 13px;
  font-weight: bold;
}

.symbol {
  font-size: 30px;
  color: var(--cyan);
}

.lab {
  max-width: 750px;
  margin: auto;
}

.lab > p {
  color: var(--muted);
  margin: 10px 0;
}

.example {
  background: var(--panel2);
  border-left: 3px solid var(--cyan);
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
}

.example small {
  color: var(--cyan);
  font-weight: bold;
}

.example p {
  color: var(--text);
  margin-top: 8px;
}

.muted {
  font-size: 13px !important;
}

/* ASSISTENTE */

.chat {
  max-width: 750px;
  padding: 0;
  margin: auto;
  overflow: hidden;
}

.chat-header {
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--border);
  background: #13243a;
}

.avatar {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  font-weight: bold;
  margin: 0;
}

.chat-header h3 {
  font-size: 15px;
  margin: 0;
}

.chat-header span {
  color: var(--muted);
  font-size: 11px;
}

.chat-header .online {
  margin-left: auto;
  color: #55d99a;
}

.messages {
  min-height: 250px;
  max-height: 390px;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message {
  max-width: 85%;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 14px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.bot {
  background: var(--panel2);
  align-self: flex-start;
  border: 1px solid var(--border);
}

.user {
  background: var(--blue);
  align-self: flex-end;
}

.chat-form {
  display: flex;
  padding: 15px;
  gap: 10px;
  border-top: 1px solid var(--border);
}

.chat-form input {
  flex: 1;
  min-width: 0;
  background: #07111f;
  color: white;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 13px;
  outline: none;
}

.chat-form input:focus {
  border-color: var(--cyan);
}

.chat-form button {
  border: 0;
  border-radius: 8px;
  padding: 12px 20px;
  background: var(--blue);
  color: white;
  cursor: pointer;
  font-weight: bold;
}

.chat-form button:hover {
  background: #226bd6;
}

.note {
  padding: 0 15px 15px;
  color: var(--muted);
  font-size: 11px;
}

/* QUIZ */

.quiz {
  max-width: 650px;
  margin: auto;
}

#questionNumber {
  color: var(--cyan);
  font-size: 12px;
  font-weight: bold;
}

.quiz h3 {
  margin: 17px 0;
  font-size: 19px;
}

.options {
  display: grid;
  gap: 12px;
}

.options button {
  background: var(--panel2);
  border: 1px solid var(--border);
  color: white;
  padding: 14px;
  border-radius: 9px;
  cursor: pointer;
  text-align: left;
  transition: .2s;
}

.options button:hover:not(:disabled) {
  border-color: var(--cyan);
  transform: translateX(3px);
}

.options button:disabled {
  cursor: default;
  opacity: .9;
}

#quizResult {
  margin-top: 17px;
  font-weight: bold;
  font-size: 14px;
}

#nextQuestion {
  margin-top: 18px;
}

/* SOBRE E RODAPÉ */

.about {
  max-width: 650px;
  margin: auto;
  text-align: center;
}

.about h3 {
  color: var(--cyan);
  font-size: 25px;
}

.about p {
  margin-top: 10px;
}

footer {
  padding: 35px 15px;
  text-align: center;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 13px;
}

footer strong {
  color: white;
}

/* RESPONSIVIDADE */

@media(max-width:1050px) {
  .header {
    justify-content: center;
  }

  nav {
    justify-content: center;
  }

  .grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }
}

@media(max-width:700px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 70px 7%;
  }

  .section {
    padding: 65px 6%;
  }

  .orb {
    width: 190px;
    height: 190px;
    font-size: 65px;
  }

  nav {
    gap: 10px;
  }

  nav a {
    font-size: 11px;
  }
}

@media(max-width:500px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .chat-form {
    flex-wrap: wrap;
  }

  .chat-form input {
    width: 100%;
  }

  .chat-form button {
    width: 100%;
  }

  .message {
    max-width: 95%;
  }
}
