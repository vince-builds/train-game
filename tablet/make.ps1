# Makes the whole game in one file, for a tablet without internet, from the built game. Run build.ps1 in the folder above first.
param([string]$Out = (Join-Path (Split-Path (Split-Path $PSScriptRoot)) 'Rays-Train-Game.html'))
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot; $enc = New-Object Text.UTF8Encoding $false
$code = [IO.File]::ReadAllText((Join-Path $root 'index.html'))
function Swap([string]$text, [string]$from, [string]$to) {
  $i = $text.IndexOf($from); if ($i -lt 0 -or $text.IndexOf($from, $i + 1) -ge 0) { throw "Expected exactly one: $from" }
  $text.Substring(0, $i) + $to + $text.Substring($i + $from.Length)
}
# Everything that is fetched by name asks FILE for it instead.
$code = Swap $code '${new URL(''pics/floor.webp'',document.baseURI).href}' '${FILE(''pics/floor.webp'')}'
$code = [regex]::Replace($code, '\$\{PIC\}((?:[\w-]|\$\{\w+\})+\.(?:webp|mp4))', { param($m) '${FILE(`pics/' + $m.Groups[1].Value + '`)}' })
$code = [regex]::Replace($code, '(?<![`''/])\bpics/((?:[\w-]|\$\{\w+\})+\.(?:webp|mp4))', { param($m) '${FILE(`pics/' + $m.Groups[1].Value + '`)}' })
foreach ($p in @("s.src=k+'.js'", "s.src=FILE(k+'.js')"), @("s.src='ride3d.js'", "s.src=FILE('ride3d.js')"), @('s.src=file;', 's.src=FILE(file);'), @("s.src='explorer.js'", "s.src=FILE('explorer.js')")) { $code = Swap $code $p[0] $p[1] }
# The lettering goes inside too.
$font = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $PSScriptRoot 'baloo2.woff2')))
$a = $code.IndexOf('<script>/* The lettering comes from the internet'); if ($a -lt 0) { throw 'no lettering' }; $z = $code.IndexOf('</script>', $a)
$code = $code.Substring(0, $a) + "<style>@font-face{font-family:'Baloo 2';font-weight:600 800;src:url(data:font/woff2;base64,$font) format('woff2')}</style>" + $code.Substring($z + 9)
function Pack($files) { $s = New-Object Text.StringBuilder; foreach ($f in $files) { $n = $f.FullName.Substring($root.Length + 1).Replace('\', '/'); [void]$s.Append("<script type=`"text/plain`" id=`"file:$n`">$([Convert]::ToBase64String([IO.File]::ReadAllBytes($f.FullName)))</script>`n") }; $s.ToString() }
$early = @(Get-ChildItem (Join-Path $root 'pics') -File | Sort-Object Name) + @(Get-ChildItem $root -Filter *.js -File | Sort-Object Name)
$late = @(Get-ChildItem (Join-Path $root 'music'), (Join-Path $root 'voices') -Filter *.mp3 -File -ErrorAction SilentlyContinue)
# The pictures and the 3D parts must be in the page before the game's own code runs. The sounds come after it.
$j = $code.IndexOf("<script>`n"); $k = $code.LastIndexOf('<script type="text/plain" id="voices">'); if ($j -lt 0 -or $k -lt $j) { throw 'page' }
$keep = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'keep.js')); $load = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'file.js'))
$page = $code.Substring(0, $j) + "<script>`n$keep</script>`n" + (Pack $early) + "<script>`nwindow.RAYON=1;`n$load</script>`n" + $code.Substring($j, $k - $j) + (Pack $late) + $code.Substring($k)
[IO.File]::WriteAllText($Out, $page, $enc)
"Made $Out, $([Math]::Round((Get-Item $Out).Length / 1e6, 1)) MB, with $($early.Count + $late.Count) files inside"
