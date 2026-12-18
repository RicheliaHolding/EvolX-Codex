<#
.SYNOPSIS
Installe un rôle dans le dossier .codex/agents du projet sans écraser de fichier.
.EXAMPLE
./install-role.ps1 -Project C:\Projets\MonApp -Role ex_python_reviewer -WhatIf
.NOTES
Pour redistribuer un rôle, joindre la licence d’origine fournie dans roles/ECC-LICENSE.txt.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
  [Parameter(Mandatory)][string]$Project,
  [Parameter(Mandatory)][ValidatePattern('^ex_[a-z0-9_]+$')][string]$Role
)
$ErrorActionPreference = 'Stop'
$source = Get-Item -LiteralPath (Join-Path $PSScriptRoot "roles/$Role.toml")
$target = Get-Item -LiteralPath $Project
if (!$target.PSIsContainer -or $target.PSProvider.Name -ne 'FileSystem') { throw 'Projet introuvable' }
$dir = $target.FullName
foreach ($part in '.codex','agents') {
  $dir = Join-Path $dir $part
  if ((Test-Path -LiteralPath $dir) -and ((Get-Item -Force -LiteralPath $dir).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
    throw "Dossier redirigé à vérifier : $dir"
  }
}
$file = Join-Path $dir $source.Name
if ($PSCmdlet.ShouldProcess($file, 'Installer un rôle Codex')) {
  [IO.Directory]::CreateDirectory($dir) | Out-Null
  [IO.File]::Copy($source.FullName,$file,$false)
  Write-Output $file
}
