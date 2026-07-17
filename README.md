========================================================================
             Personalized Love Sanctuary - Easy Setup & Hosting Guide
========================================================================
This guide will show you exactly how to download, run, upload to GitHub,
and host your romantic website for free so anyone can open your custom link!

Mubarak ho! Aapka application fully dynamic ban chuka hai. Is guide ko
follow karke aap is website ka public link generate kar sakte hain.

------------------------------------------------------------------------
STEP 1: Kya Kya Download Karna Hai? (Prerequisites)
------------------------------------------------------------------------
Sabsay pehlay aapko apnay computer par ye tools download aur install karne hain:

1. Node.js (Version 18 or higher):
   - Kyun chaiye? Ye backend runtime aur development environment chalata hai.
   - Link: https://nodejs.org/ (Standard LTS version download karein)

2. Git:
   - Kyun chaiye? Code ko GitHub par upload karne aur version manage karne ke liye.
   - Link: https://git-scm.com/downloads

3. VS Code (Visual Studio Code):
   - Kyun chaiye? Code files ko open aur edit karne ke liye sabsay behtareen editor.
   - Link: https://code.visualstudio.com/


------------------------------------------------------------------------
STEP 2: Local Computer Par Code Kaise Run Karein? (Running Locally)
------------------------------------------------------------------------
Jab aap is project ka ZIP folder download karleinge to usey unzip karein:

1. VS Code open karein.
2. File -> Open Folder par click karke is project ka main folder select karein.
3. VS Code ke andar Terminal open karein (Ctrl + ` or Terminal -> New Terminal).
4. Terminal mein ye command run karein dependencies install karne ke liye:
   
   npm install

5. Ab local developmental server start karne ke liye ye command run karein:

   npm run dev

6. Terminal me aapko ek address dikhega (jaise http://localhost:3000 ya http://localhost:5173).
7. Is link ko browser me open karein, aapka website chal jayega!


------------------------------------------------------------------------
STEP 3: Code Ko GitHub Par Kaise Upload Karein? (Git Upload Guide)
------------------------------------------------------------------------
Public link banane ke liye code ko GitHub par rakhna zaroori hai. Ye karein:

1. GitHub (https://github.com/) par apna free account banayein aur log in karein.
2. GitHub dashboard par click karein "New" button (Create a new repository).
3. Repository ko koi cute sa naam dein (e.g., "my-love-sanctuary").
4. Isko "Public" ya "Private" rakkhein (Public is easier for hosting), aur baki settings check kiye bagair "Create repository" par click karein.
5. GitHub aapko commands dikhayega. Aap apnay VS Code ke Terminal mein ja kar ye commands chalyien:

   # Git initialize karein (agar pehle se nahi hai)
   git init

   # Saari files ko commit stage pe layein
   git add .

   # First message ke sath commit karein
   git commit -m "Initial commit for Love Sanctuary"

   # Main branch select karein
   git branch -M main

   # GitHub repository ka URL connect karein (is link ko replace karein apnay GitHub repository link se)
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

   # Code ko GitHub par upload karein
   git push -u origin main


------------------------------------------------------------------------
STEP 4: Bilkul Free Live Link Kaise Banayein? (Hosting Guide)
------------------------------------------------------------------------
Code jab GitHub par chala jaye, to usse online live link banane ke liye
subsay asaan aur free platform hai "Vercel" ya "Netlify".

=== OPTION A: Using Vercel (Recomended & Easiest) ===
1. Vercel website (https://vercel.com/) par jayein aur "Sign Up" karein.
2. Sign up ke waqt "Continue with GitHub" select karein taake aapka account connect ho jaye.
3. Login honay ke baad, "Add New" -> "Project" par click karein.
4. Aapko apni GitHub repositories ki list dikhayi degi. Apni repository "my-love-sanctuary" ke samnay walay "Import" button par click karein.
5. Project Configuration mein kuch tabdeel karne ki zarooriat nahi hai, direct "Deploy" button par click karein.
6. 1 minute ke andar website deploy ho jayeggi aur aapko ek professional, free live link mil jayega (e.g., https://my-love-sanctuary.vercel.app/).
7. Is link ko copy karein aur jisko bhi send kareinge, wo open karke apnay naam ke sath aapki beautifully animated website dekh sakega!

=== OPTION B: Using Netlify ===
1. Netlify (https://www.netlify.com/) par account banayein "Sign Up with GitHub".
2. "Add new site" -> "Import from Git" -> "GitHub" select karein.
3. Apni repository choose karein aur default "Deploy site" press karein.
4. Netlify automatically free link ready kar dega!


------------------------------------------------------------------------
TIPS: Updates Kaise Karein?
------------------------------------------------------------------------
Agar aap bad mein local computer par koi behtari ya changes karte hain, to 
nayay code ko GitHub pe upload karne ke liye sirf ye teen basic terminal commands chalani hain:

git add .
git commit -m "updated code"
git push origin main

Jaise hi aap push karein ge, Vercel/Netlify automatic live link ko 1 minute me update kar dega!

========================================================================
Enjoy sending this beautiful, magical space to your loved ones! 💖✨
========================================================================
