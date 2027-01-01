# Checks the Blood rules, compiles them to WebAssembly and puts the result inside index.html.
# Then puts every file in addons/ between the two ADDONS lines, in order of name. Delete a file there
# (and its rules, named at the top of each file) and build again to take that addition out for good.
$ErrorActionPreference = 'Stop'
$env:Path = "$env:LOCALAPPDATA\Programs\Blood\bin;$env:ProgramFiles\LLVM\bin;$env:Path"
$wasm = Join-Path $PSScriptRoot 'yard.wasm'
$page = Join-Path $PSScriptRoot 'index.html'
Push-Location (Join-Path $PSScriptRoot 'rules')
try {
    blood check; if ($LASTEXITCODE) { throw 'blood check failed' }
    blood test --engine vm; if ($LASTEXITCODE) { throw 'blood test failed' }
    # The output path must be absolute: blood 0.0.27 failed to link to a relative one on Windows.
    blood build yard --target wasm32-unknown-unknown --emit cdylib -o $wasm; if ($LASTEXITCODE) { throw 'blood build failed' }
} finally { Pop-Location }
$code = [Convert]::ToBase64String([IO.File]::ReadAllBytes($wasm))
$html = [IO.File]::ReadAllText($page)
$new = [regex]::Replace($html, "const RULES='[^']*';", "const RULES='$code';")
if ($new -notmatch "const RULES='.+';") { throw 'index.html has no RULES line' }

$start = $new.IndexOf('//ADDONS START'); $end = $new.IndexOf('//ADDONS END')
if ($start -lt 0 -or $end -lt $start) { throw 'index.html has no ADDONS lines' }
$start = $new.IndexOf("`n", $start) + 1
$parts = New-Object Text.StringBuilder
$files = @(Get-ChildItem (Join-Path $PSScriptRoot 'addons') -Filter *.js -ErrorAction SilentlyContinue | Sort-Object Name)
foreach ($f in $files) {
    $js = [IO.File]::ReadAllText($f.FullName).Trim()
    if ($js -match '(?i)</script') { throw "$($f.Name) contains a closing script tag" }
    # The base is shared. Each of the others is fenced off, so one that breaks cannot stop the game.
    if ($f.Name -like '00-*') { [void]$parts.Append("// ==== $($f.Name) ====`n$js`n") }
    else { [void]$parts.Append("// ==== $($f.Name) ====`ntry{`n$js`n}catch(e){console.error('$($f.BaseName)',e)}`n") }
}
$new = $new.Substring(0, $start) + $parts.ToString() + $new.Substring($end)
# Recordings for the narrator: voice/michael and voice/vince, each file named after its phrase. They go at the very
# end of the page, as plain text, so the game starts before they are looked at. Take files away to leave them out.
$new = [regex]::Replace($new, '(?s)\r?\n?<script type="text/plain" id="voices">.*?</script>\r?\n?', '')
# The recordings that are already in voices2.js, beside the page, stay out of the page.
$beside = @{}; $v2 = Join-Path $PSScriptRoot 'voices2.js'
if (Test-Path $v2) { [regex]::Matches([IO.File]::ReadAllText($v2), '(?m)^((?:michael|vince|hidden)/\S+) ') | ForEach-Object { $beside[$_.Groups[1].Value] = 1 } }
$known = @{}; $clips = New-Object Text.StringBuilder; $n = 0
if (Test-Path (Join-Path $PSScriptRoot 'addons\45-narrator.js')) {
    ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'voice\phrases.json')) | ConvertFrom-Json).pieces | ForEach-Object { $known[$_.id] = 1 }
    foreach ($who in 'michael', 'vince') {
        foreach ($c in @(Get-ChildItem (Join-Path $PSScriptRoot "voice\$who") -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -in '.mp3', '.m4a', '.ogg', '.wav' } | Sort-Object Name)) {
            if (-not $known[$c.BaseName]) { Write-Warning "Left out $who\$($c.Name): no phrase has that name"; continue }
            if ($beside["$who/$($c.BaseName)"]) { continue }
            [void]$clips.Append("$who/$($c.BaseName) $([Convert]::ToBase64String([IO.File]::ReadAllBytes($c.FullName)))`n"); $n++
        }
    }
}
# Recordings for the hidden whistles, in order of name. Any names will do. An empty folder means no whistles.
foreach ($c in @(Get-ChildItem (Join-Path $PSScriptRoot 'voice\hidden') -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -in '.mp3', '.m4a', '.ogg', '.wav' } | Sort-Object Name)) {
    if ($beside["hidden/$($c.BaseName -replace '\s', '-')"]) { continue }
    [void]$clips.Append("hidden/$($c.BaseName -replace '\s', '-') $([Convert]::ToBase64String([IO.File]::ReadAllBytes($c.FullName)))`n"); $n++
}
if ($n) { $at = $new.LastIndexOf('</body>'); $new = $new.Substring(0, $at) + "`n<script type=`"text/plain`" id=`"voices`">`n$clips</script>`n" + $new.Substring($at) }
[IO.File]::WriteAllText($page, $new)
"Put $((Get-Item $wasm).Length) bytes of rules and $($files.Count) additions into index.html, with $n recordings"
