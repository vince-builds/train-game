# Makes the folder to upload to Netlify from the built game. Run ..\build.ps1 first.
param([string]$Out = (Join-Path (Split-Path (Split-Path $PSScriptRoot)) 'ray-train-netlify'))
$ErrorActionPreference = 'Stop'
$enc = New-Object Text.UTF8Encoding $false
$page = [IO.File]::ReadAllText((Join-Path (Split-Path $PSScriptRoot) 'index.html'))
$offline = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'offline.js'))
$sw = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'sw.js'))
function Swap([string]$text, [string]$from, [string]$to) {
  $i = $text.IndexOf($from); if ($i -lt 0 -or $text.IndexOf($from, $i + 1) -ge 0) { throw "Expected exactly one: $from" }
  $text.Substring(0, $i) + $to + $text.Substring($i + $from.Length)
}
$page = Swap $page 'name="claude:search"' 'name="description"'
# The lettering comes from the internet. It must never hold up the game when there is a poor connection or none.
$page = Swap $page '<link rel="stylesheet" href="https://fonts.googleapis.com' '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><meta name="theme-color" content="#7a1830"><meta name="robots" content="noindex"><link rel="stylesheet" media="print" onload="this.media=''all''" href="https://fonts.googleapis.com'
$page = Swap $page "//ADDONS END" ("try{`n" + $offline.Trim() + "`n}catch(e){console.error('offline',e)}`n//ADDONS END")
$pics = @(Get-ChildItem (Join-Path (Split-Path $PSScriptRoot) 'pics') -File -ErrorAction SilentlyContinue | Sort-Object Name)
# The 3D ride, Track puzzles, Rescue train, the 3D explorer, Ray's big railway and the track editor are files of their own beside the page.
$ride = @('ride3d.js', 'puzzles.js', 'rescue.js', 'explorer.js', 'railway.js', 'builder.js' | ForEach-Object { Get-Item (Join-Path (Split-Path $PSScriptRoot) $_) -ErrorAction SilentlyContinue })
$sw = Swap $sw '@@PICS@@' ((@($pics | ForEach-Object { './pics/' + $_.Name }) + @($ride | Where-Object { $_ } | ForEach-Object { './' + $_.Name })) -join ' ')
# The version is a fingerprint of everything in the folder, so any change is noticed.
$all = $page + $sw + (Get-ChildItem $PSScriptRoot -File | Where-Object { $_.Extension -in '.png', '.webmanifest' } | Sort-Object Name | ForEach-Object { (Get-FileHash $_.FullName).Hash }) + (@($pics) + @($ride) | Where-Object { $_ } | ForEach-Object { (Get-FileHash $_.FullName).Hash }) -join ''
$v = -join ([Security.Cryptography.SHA256]::Create().ComputeHash($enc.GetBytes($all))[0..5] | ForEach-Object { $_.ToString('x2') })
$page = Swap $page '<html lang="en">' "<html lang=`"en`"><!-- ray-train-version $v -->"
New-Item -ItemType Directory -Force $Out | Out-Null
[IO.File]::WriteAllText((Join-Path $Out 'index.html'), $page, $enc)
[IO.File]::WriteAllText((Join-Path $Out 'sw.js'), (Swap $sw '@@VERSION@@' $v), $enc)
foreach ($f in 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png') { Copy-Item (Join-Path $PSScriptRoot $f) (Join-Path $Out $f) -Force }
if ($pics) { New-Item -ItemType Directory -Force (Join-Path $Out 'pics') | Out-Null; $pics | Copy-Item -Destination (Join-Path $Out 'pics') -Force }
foreach ($f in $ride) { Copy-Item $f.FullName (Join-Path $Out $f.Name) -Force }
"Made $Out, version $v"
