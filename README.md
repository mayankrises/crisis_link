
# 🚨 CrisisLink

> **Local-first communication when it matters most.**  
> No internet. No cloud. Just your network, your team, your voice.

---

## What is CrisisLink?

**CrisisLink** is a lightweight, real-time local communication platform designed for teams who need to stay connected within the same network — fast, offline-capable, and zero-setup for end users. Whether you're coordinating during an emergency, running a local LAN event, or working in a restricted network environment, CrisisLink keeps your team in sync.

---

## ⚙️ Getting Started (Host Setup)

Only **one person** needs to set up the server — everyone else just connects via browser.

### Prerequisites

- [Node.js](https://nodejs.org/) installed on the host machine
- All devices must be connected to the **same local network (Wi-Fi or LAN)**

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/crisislink.git
cd crisislink
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
node server.js
```

You should see something like:

```
✅ CrisisLink server running on port 3000
```

---

## 🌐 Accessing CrisisLink

### For the Host

Open your browser and visit:

```
http://localhost:3000
```

### For Everyone Else on the Network

Find the **host machine's local IP address** (e.g., `192.168.1.x`) and open:

```
http://<HOST_IP_ADDRESS>:3000
```

> **How to find your local IP:**
> - **Windows:** Open CMD → type `ipconfig` → look for `IPv4 Address`
> - **Mac/Linux:** Open Terminal → type `ifconfig` or `ip a` → look for `inet` address

---

## 💬 Joining a Room

Once you land on the CrisisLink page:

1. **Enter your name** — so your teammates know who's talking
2. **Enter the Room Code** — share this code with your team beforehand
3. Hit **Join** — and you're in!

Everyone who enters the same room code will be connected to each other in real time.

---

## 🗂️ Project Structure

```
crisislink/
├── server.js         # Main server entry point
├── package.json      # Project metadata and dependencies
├── public/           # Frontend assets (HTML, CSS, JS)
└── README.md         # You're reading this!
```

---

## 🔒 Privacy & Security

- CrisisLink operates **entirely on your local network**
- **No data is sent to the internet**
- No accounts, no tracking, no cloud storage
- When the server stops, all session data is cleared

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---|---|
| Can't connect to host IP | Make sure all devices are on the **same network** |
| Port 3000 already in use | Change the port in `server.js` and reconnect |
| Page not loading | Check that `node server.js` is still running |
| Others can't find host IP | Disable firewall temporarily or allow port 3000 |

---

## 📋 Quick Reference Card

```
HOST SETUP          →  git clone → npm install → node server.js
HOST ACCESS         →  http://localhost:3000
CLIENT ACCESS       →  http://<HOST_IP>:3000
JOIN STEPS          →  Enter Name → Enter Room Code → Join
```

---

## 📄 License

This project is open source. Feel free to fork, modify, and distribute.

---

<div align="center">

**CrisisLink** — Built for the moments that count.

*✦ Generated with the assistance of AI ✦*

</div>
