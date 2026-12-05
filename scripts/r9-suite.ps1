# One test file at a time, with compact receipts and all temporary reads/writes local.
$ErrorActionPreference = 'Continue'
$r9Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location -LiteralPath $r9Root
$r9Temp = Join-Path $r9Root '.r9-tmp'
New-Item -ItemType Directory -Path $r9Temp -Force | Out-Null
$env:TEMP = $r9Temp
$env:TMP = $r9Temp
$env:HELIX_LOCAL_ONLY = '1'
$r9Files = @(Get-ChildItem -LiteralPath (Join-Path $r9Root 'tests') -Filter '*.test.mjs' -File | Sort-Object Name)
$r9Receipt = [ordered]@{ started = (Get-Date -Format o); files = $r9Files.Count; completedFiles = 0; tests = 0; passed = 0; failed = 0; skipped = 0; failures = @(); processErrors = @(); notRun = @(); results = @() }
foreach ($r9File in $r9Files) {
  if ((Get-Date) -ge [datetime]'2026-12-05T06:52:00') {
    $r9Receipt.notRun = @($r9Files | Select-Object -Skip $r9Receipt.completedFiles | ForEach-Object Name)
    break
  }
  $r9Before = $r9Receipt.tests
  $r9BeforeFailed = $r9Receipt.failed
  $r9Events = & node --import ./tests/setup-lookup-off.mjs --test --test-concurrency=1 --test-isolation=none --test-force-exit --test-timeout=30000 --test-reporter=./scripts/r9-reporter.mjs $r9File.FullName 2> R9-suite-stderr.log
  $r9Exit = $LASTEXITCODE
  foreach ($r9Line in $r9Events) {
    try { $r9Event = $r9Line | ConvertFrom-Json -ErrorAction Stop } catch { continue }
    if ($r9Event.type -notin @('test:pass', 'test:fail')) { continue }
    $r9Receipt.tests++
    if ($r9Event.skip) { $r9Receipt.skipped++ }
    elseif ($r9Event.type -eq 'test:pass') { $r9Receipt.passed++ }
    else { $r9Receipt.failed++; $r9Receipt.failures += ($r9File.Name + ': ' + $r9Event.name) }
  }
  if ($r9Exit -ne 0 -and $r9Receipt.failed -eq $r9BeforeFailed) {
    $r9Receipt.processErrors += @{ file = $r9File.Name; exit = $r9Exit; detail = ((Get-Content R9-suite-stderr.log -TotalCount 10) -join "`n") }
  }
  $r9Receipt.completedFiles++
  $r9Receipt.results += @{ file = $r9File.Name; tests = $r9Receipt.tests - $r9Before; failed = $r9Receipt.failed - $r9BeforeFailed; exit = $r9Exit }
  $r9Receipt | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath R9-suite.json -Encoding utf8
  if ($r9Receipt.completedFiles % 10 -eq 0) { Write-Output ('Completed {0}/{1} files; {2} passed; {3} failed' -f $r9Receipt.completedFiles, $r9Receipt.files, $r9Receipt.passed, $r9Receipt.failed) }
}
$r9Receipt.finished = Get-Date -Format o
$r9Receipt | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath R9-suite.json -Encoding utf8
Write-Output ('Finished: {0}/{1} files; {2} tests; {3} passed; {4} failed; {5} skipped; {6} process errors' -f $r9Receipt.completedFiles, $r9Receipt.files, $r9Receipt.tests, $r9Receipt.passed, $r9Receipt.failed, $r9Receipt.skipped, $r9Receipt.processErrors.Count)
if ($r9Receipt.failed -or $r9Receipt.processErrors.Count -or $r9Receipt.notRun.Count) { exit 1 }
