# Checks the Blood rules, compiles them to WebAssembly and puts the result inside index.html.
# Then puts every file in addons/ between the two ADDONS lines, in order of name. Delete a file there
# (and its rules, named at the top of each file) and build again to take that addition out for good.
# -NoRules: use the rules as they were last compiled (yard.wasm), on a computer without Blood. Only when nothing in rules/ has changed.
param([switch]$NoRules)
$ErrorActionPreference = 'Stop'
$env:Path = "$env:LOCALAPPDATA\Programs\Blood\bin;$env:ProgramFiles\LLVM\bin;$env:Path"
$wasm = Join-Path $PSScriptRoot 'yard.wasm'
$page = Join-Path $PSScriptRoot 'index.html'
if (-not $NoRules) {
Push-Location (Join-Path $PSScriptRoot 'rules')
try {
    blood check; if ($LASTEXITCODE) { throw 'blood check failed' }
    blood test --engine vm; if ($LASTEXITCODE) { throw 'blood test failed' }
    # The output path must be absolute: blood 0.0.27 failed to link to a relative one on Windows.
    blood build yard --target wasm32-unknown-unknown --emit cdylib -o $wasm; if ($LASTEXITCODE) { throw 'blood build failed' }
} finally { Pop-Location }
}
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
# Recordings for the narrator and the hidden whistles: voices.ps1 joins them into voices/, beside the page. Only the list of them goes
# at the very end of the page, so the game opens without waiting for them. Take files out of voice/ to leave them out.
$new = [regex]::Replace($new, '(?s)\r?\n?<script type="text/plain" id="voices">.*?</script>\r?\n?', '')
$list = ''; if (Test-Path (Join-Path $PSScriptRoot 'addons\45-narrator.js')) { $list = [string](& (Join-Path $PSScriptRoot 'voices.ps1')) }
$n = [regex]::Matches($list, '(?m)^[a-z]').Count
if ($n) { $at = $new.LastIndexOf('</body>'); if ($at -lt 0) { $at = $new.Length }; $new = $new.Substring(0, $at) + "`n<script type=`"text/plain`" id=`"voices`">`n$list</script>`n" + $new.Substring($at) }
[IO.File]::WriteAllText($page, $new)
"Put $((Get-Item $wasm).Length) bytes of rules and $($files.Count) additions into index.html, and $n recordings into voices/"
