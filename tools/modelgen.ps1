[CmdletBinding()]
param(
    [ValidateSet('Generate','Check','Verify','Plan','Apply','CheckApplication','Rollback')][string]$Mode = 'Verify',
    [string]$ExecutablePath,
    [string]$DdlPath,
    [string]$AdoptionId
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$workspaceRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$backendScript = Join-Path $workspaceRoot 'biozenses-api/scripts/Modelgen.ps1'
if (-not (Test-Path -LiteralPath $backendScript)) { throw 'Backend Modelgen command not found.' }
$forward = @{Mode=$Mode}
if ($ExecutablePath) { $forward.ExecutablePath = $ExecutablePath }
if ($DdlPath) { $forward.DdlPath = $DdlPath }
if ($AdoptionId) { $forward.AdoptionId = $AdoptionId }
& $backendScript @forward
exit $LASTEXITCODE
