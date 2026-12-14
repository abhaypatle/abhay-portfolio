# 1. Code ko .\app\page.tsx mein write karo
Get-Clipboard | Set-Content -Path ".\app\page.tsx" -Encoding UTF8

# 2. Local build check karo taaki koi TypeScript/Next.js error na ho
npm run build

# 3. GitHub par push karo (Vercel automatically deploy kar dega)
git status
git add .
git commit -m "Update Next.js portfolio with 9 event/lab photos, 4D field transforms, and ATS resume switcher"
git push origin main
