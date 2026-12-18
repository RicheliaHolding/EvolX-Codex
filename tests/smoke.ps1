$ErrorActionPreference='Stop'
$root=(Resolve-Path "$PSScriptRoot/..").Path
$previous=$env:CODEX_HOME
$env:CODEX_HOME=(New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))).FullName
Push-Location $env:CODEX_HOME
try {
  codex plugin marketplace add $root
  if ($LASTEXITCODE) {throw 'marketplace'}
  codex plugin add evolx-codex@evolx
  if ($LASTEXITCODE) {throw 'install'}
  $items=Get-ChildItem plugins/cache -Filter SKILL.md -Recurse
  $items.Count
  if ($items.Count -ne 87) { throw 'cache' }
  $plugin = $items[0].Directory.Parent.Parent.FullName
  foreach ($name in 'LICENSE', 'ECC-LICENSE.txt') {
    if ((Get-FileHash -LiteralPath "$plugin/$name").Hash -ne (Get-FileHash -LiteralPath "$root/plugin/$name").Hash) {
      throw "Licence installée incorrecte ($name)"
    }
  }
  node "$root/tests/check.mjs" --discovery
  if ($LASTEXITCODE) {throw 'discovery'}
  codex plugin remove evolx-codex@evolx
  if ($LASTEXITCODE) {throw 'remove'}
  codex plugin marketplace remove evolx
  if ($LASTEXITCODE) {throw 'remove marketplace'}
} finally {
  Pop-Location
  $env:CODEX_HOME=$previous
}
