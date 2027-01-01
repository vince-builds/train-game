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
$page = Swap $page '<script>/* The lettering comes' '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><meta name="theme-color" content="#7a1830"><meta name="robots" content="noindex"><script>/* The lettering comes'
$page = Swap $page "//ADDONS END" ("try{`n" + $offline.Trim() + "`n}catch(e){console.error('offline',e)}`n//ADDONS END")
$pics = @(Get-ChildItem (Join-Path (Split-Path $PSScriptRoot) 'pics') -File -ErrorAction SilentlyContinue | Sort-Object Name)
# The 3D games, Track puzzles and Rescue train are files of their own beside the page, and so are the music and the voices.
$ride = @('ride3d.js', 'puzzles.js', 'rescue.js', 'explorer.js', 'railway.js', 'builder.js', 'garage.js' | ForEach-Object { Get-Item (Join-Path (Split-Path $PSScriptRoot) $_) -ErrorAction SilentlyContinue })
$sounds = @('music', 'voices' | ForEach-Object { $d = $_; Get-ChildItem (Join-Path (Split-Path $PSScriptRoot) $d) -Filter *.mp3 -File -ErrorAction SilentlyContinue | Sort-Object Name | ForEach-Object { [pscustomobject]@{ Dir = $d; Name = $_.Name; FullName = $_.FullName } } })
$sw = Swap $sw '@@PICS@@' ((@($pics | ForEach-Object { './pics/' + $_.Name }) + @($ride | Where-Object { $_ } | ForEach-Object { './' + $_.Name }) + @($sounds | ForEach-Object { './' + $_.Dir + '/' + $_.Name })) -join ' ')
# The version is a fingerprint of everything in the folder, so any change is noticed.
$all = $page + $sw + (Get-ChildItem $PSScriptRoot -File | Where-Object { $_.Extension -in '.png', '.webmanifest' } | Sort-Object Name | ForEach-Object { (Get-FileHash $_.FullName).Hash }) + (@($pics) + @($ride) + @($sounds) | Where-Object { $_ } | ForEach-Object { (Get-FileHash $_.FullName).Hash }) -join ''
$v = -join ([Security.Cryptography.SHA256]::Create().ComputeHash($enc.GetBytes($all))[0..5] | ForEach-Object { $_.ToString('x2') })
$page = Swap $page '<html lang="en">' "<html lang=`"en`"><!-- ray-train-version $v -->"
New-Item -ItemType Directory -Force $Out | Out-Null
[IO.File]::WriteAllText((Join-Path $Out 'index.html'), $page, $enc)
[IO.File]::WriteAllText((Join-Path $Out 'sw.js'), (Swap $sw '@@VERSION@@' $v), $enc)
foreach ($f in 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png') { Copy-Item (Join-Path $PSScriptRoot $f) (Join-Path $Out $f) -Force }
if ($pics) { New-Item -ItemType Directory -Force (Join-Path $Out 'pics') | Out-Null; $pics | Copy-Item -Destination (Join-Path $Out 'pics') -Force }
# Sounds that are gone from the game must not stay behind. The voices used to be in voices2.js.
foreach ($d in 'music', 'voices') { $p = Join-Path $Out $d; if (Test-Path $p) { Get-ChildItem $p -Filter *.mp3 | Remove-Item -Force }; New-Item -ItemType Directory -Force $p | Out-Null }
$old = Join-Path $Out 'voices2.js'; if (Test-Path $old) { Remove-Item $old -Force }
foreach ($f in $sounds) { Copy-Item $f.FullName (Join-Path (Join-Path $Out $f.Dir) $f.Name) -Force }
foreach ($f in $ride) { Copy-Item $f.FullName (Join-Path $Out $f.Name) -Force }
"Made $Out, version $v"
