# Wild Bounty — 3D Slot Demo

এটি একটি **ব্রাউজারে চালানো যায় এমন 3D visual prototype**। এতে আছে:
- Three.js দিয়ে 3D cabinet, frame, lighting, temple backdrop
- ৫টি reel × ৩টি symbol face; spin animation
- procedural dragon model, wing flap, tail movement ও glow ring
- Web Audio API দিয়ে spin / win / button sound effects
- virtual credits, bet control ও demo win display

## চালানোর নিয়ম
1. Node.js 20 বা নতুন সংস্করণ ইনস্টল করুন।
2. এই ফোল্ডারে terminal খুলুন।
3. চালান:
   ```bash
   npm install
   npm run dev
   ```
4. terminal-এ দেখানো local URL ব্রাউজারে খুলুন।

Production build:
```bash
npm run build
```
`dist/` ফোল্ডার তৈরি হবে।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- এটি virtual-credit demonstration; real-money betting, deposit, withdrawal বা casino wallet নেই।
- 3D dragon এবং cabinet procedural geometry দিয়ে বানানো। এটি high-end scanned/artist-made AAA 3D asset নয়।
- Sound Web Audio synthesis; আলাদা studio sound files / voiceovers নেই।
- Symbol art emoji/glyph ব্যবহার করে; polished custom 3D symbol models এখনো যুক্ত হয়নি।
- RNG demo-level `Math.random()` ব্যবহার করে; এটি certified casino RNG নয়।
- কোনো provider/operator dashboard বা backend integration এই package-এ নেই।
- Production বা real-money ব্যবহারের জন্য আইনগত অনুমতি, audited RNG, security review, server-side game logic এবং responsible-gaming controls আলাদাভাবে লাগবে।

## মোবাইল
Android-এ GitHub Codespaces বা Node সমর্থিত hosting environment দিয়ে build করা যায়। শুধু GitHub Pages Node backend চালাতে পারে না; তবে build করা `dist/` static frontend deploy করা যায়।
