# Joins the recordings into a few files in voices/, beside the page, and returns the list of them that goes at the end of the page.
# build.ps1 runs this. The sound itself is not touched: only the labels inside each mp3 (ID3) are left out, and a line that Vince has
# recorded leaves out the computer voice's copy, which is never played. Take a file out of voice/vince and build, and it is back.
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot; $out = Join-Path $root 'voices'
$pieces = ([IO.File]::ReadAllText((Join-Path $root 'voice\phrases.json')) | ConvertFrom-Json).pieces
# Which file a phrase goes in: the first of these that fits any of the places where it is said. The first one is fetched at once.
$groups = @(
    @('1-start', '^(Start page|Main menu|Settings|Tapping Ray|Vince|Day and night|Pause|After the game|A map or game is finished|A train gets home|Finished with|Drive the train: the two|Train maps)|Train maps: choosing'),
    @('2-maps', '^(Maps|Expert|A new sticker, anywhere|A delivery|Sticker book)'),
    @('3-drive', '^(Drive the train|Explore the world|Jobs on foot|Ray.s big railway)'),
    @('4-build', '^(Build a track|Railway jobs)'),
    @('5-workshop', '^(Garage|Workshop|Rewards|Special trains|Outfits)'),
    @('7-stories', '^Story books'),
    @('8-secret-words', '^Secret words'),
    @('6-games', '')
)
$where = @{}
foreach ($p in $pieces) { foreach ($g in $groups) { if (@($p.where | Where-Object { $_ -match $g[1] }).Count) { $where[$p.id] = $g[0]; break } }; if (-not $where[$p.id]) { $where[$p.id] = '6-games' } }
function Get-Sound([string]$file) {
    $b = [IO.File]::ReadAllBytes($file); $at = 0
    while ($b.Length -gt $at + 10 -and $b[$at] -eq 0x49 -and $b[$at + 1] -eq 0x44 -and $b[$at + 2] -eq 0x33) {
        $n = (($b[$at + 6] -band 127) -shl 21) -bor (($b[$at + 7] -band 127) -shl 14) -bor (($b[$at + 8] -band 127) -shl 7) -bor ($b[$at + 9] -band 127)
        $at += 10 + $n; if ($b[3 + $at - $n - 10 + 2] -band 16) { $at += 10 }
    }
    if ($at -ge $b.Length) { throw "$file has no sound in it" }
    if (-not $at) { return , $b }
    $c = New-Object byte[] ($b.Length - $at); [Array]::Copy($b, $at, $c, 0, $c.Length); return , $c
}
$take = @(); $vince = @{}
foreach ($who in 'vince', 'michael') {
    foreach ($c in @(Get-ChildItem (Join-Path $root "voice\$who") -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -in '.mp3', '.m4a', '.ogg', '.wav' } | Sort-Object Name)) {
        $id = $c.BaseName
        if (-not $where[$id]) { Write-Warning "Left out $who\$($c.Name): no phrase has that name"; continue }
        if ($who -eq 'vince') { $vince[$id] = 1 } elseif ($vince[$id]) { continue }
        $take += , @($where[$id], "$who/$id", $c.FullName)
    }
}
# Recordings for the hidden whistles, in order of name. Any names will do. An empty folder means no whistles.
foreach ($c in @(Get-ChildItem (Join-Path $root 'voice\hidden') -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -in '.mp3', '.m4a', '.ogg', '.wav' } | Sort-Object Name)) { $take += , @('2-maps', "hidden/$($c.BaseName -replace '\s', '-')", $c.FullName) }
if (Test-Path $out) { Get-ChildItem $out -Filter *.mp3 | Remove-Item -Force }
if (-not $take.Count) { return '' }
New-Item -ItemType Directory -Force $out | Out-Null
$list = New-Object Text.StringBuilder
foreach ($g in $groups) {
    $mine = @($take | Where-Object { $_[0] -eq $g[0] }); if (-not $mine.Count) { continue }
    $file = New-Object IO.MemoryStream; $lines = New-Object Text.StringBuilder
    foreach ($m in $mine) { $b = Get-Sound $m[2]; $file.Write($b, 0, $b.Length); [void]$lines.Append("$($m[1]) $($b.Length)`n") }
    [IO.File]::WriteAllBytes((Join-Path $out "$($g[0]).mp3"), $file.ToArray())
    [void]$list.Append(">voices/$($g[0]).mp3 $($file.Length)`n").Append($lines)
}
$list.ToString()