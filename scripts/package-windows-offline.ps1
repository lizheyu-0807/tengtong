$ErrorActionPreference = "Stop"

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$releaseDir = Join-Path $root "release"
$appName = "膝关节疼痛门诊助手"
$version = (Get-Content -LiteralPath (Join-Path $root "package.json") -Raw | ConvertFrom-Json).version
$appDir = Join-Path $releaseDir "$appName-win32-x64"
$zipPath = Join-Path $releaseDir "$appName-离线便携版-$version.zip"
$installerScriptPath = Join-Path $releaseDir "install-tengtong-knee-assistant.cmd"
$installerPs1Path = Join-Path $releaseDir "install-tengtong-knee-assistant.ps1"
$electronVersion = (Get-Content -LiteralPath (Join-Path $root "node_modules/electron/package.json") -Raw | ConvertFrom-Json).version
$electronCache = Join-Path $env:LOCALAPPDATA "electron/Cache"
$electronZip = Get-ChildItem -LiteralPath $electronCache -Recurse -Filter "electron-v$electronVersion-win32-x64.zip" -ErrorAction SilentlyContinue |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1 -ExpandProperty FullName

Push-Location $root
try {
  npm.cmd run build

  New-Item -ItemType Directory -Path $releaseDir -Force | Out-Null
  foreach ($oldPath in @($appDir, $zipPath, $installerScriptPath, $installerPs1Path)) {
    if (Test-Path -LiteralPath $oldPath) {
      Remove-Item -LiteralPath $oldPath -Recurse -Force
    }
  }

  if (!$electronZip -or !(Test-Path -LiteralPath $electronZip)) {
    throw "Electron runtime zip not found in $electronCache. Run npm.cmd install once while online, then retry."
  }

  Expand-Archive -LiteralPath $electronZip -DestinationPath $appDir -Force
  Rename-Item -LiteralPath (Join-Path $appDir "electron.exe") -NewName "$appName.exe"

  $resourcesDir = Join-Path $appDir "resources"
  $appResourceDir = Join-Path $resourcesDir "app"
  New-Item -ItemType Directory -Path $appResourceDir -Force | Out-Null
  Copy-Item -LiteralPath (Join-Path $root "package.json") -Destination (Join-Path $appResourceDir "package.json")
  Copy-Item -LiteralPath (Join-Path $root "out") -Destination (Join-Path $appResourceDir "out") -Recurse
  Copy-Item -LiteralPath (Join-Path $root "node_modules/sql.js/dist/sql-wasm.wasm") -Destination (Join-Path $resourcesDir "sql-wasm.wasm")

  Compress-Archive -Path (Join-Path $appDir "*") -DestinationPath $zipPath -CompressionLevel Optimal

  $installScript = @'
$ErrorActionPreference = "Stop"
$appName = "膝关节疼痛门诊助手"
$target = Join-Path $env:LOCALAPPDATA $appName
if (Test-Path -LiteralPath $target) {
  Remove-Item -LiteralPath $target -Recurse -Force
}
New-Item -ItemType Directory -Path $target -Force | Out-Null
$zip = Get-ChildItem -LiteralPath $PSScriptRoot -Filter "*离线便携版*.zip" | Sort-Object LastWriteTime -Descending | Select-Object -First 1 -ExpandProperty FullName
if (!$zip) { throw "未找到离线便携版 zip。" }
Expand-Archive -LiteralPath $zip -DestinationPath $target -Force
$exe = Get-ChildItem -LiteralPath $target -Filter "$appName.exe" -Recurse | Select-Object -First 1 -ExpandProperty FullName
if (!$exe) { throw "安装后未找到 $appName.exe。" }
$target = Split-Path -Parent $exe
$shell = New-Object -ComObject WScript.Shell
$desktopShortcut = $shell.CreateShortcut((Join-Path ([Environment]::GetFolderPath("Desktop")) "$appName.lnk"))
$desktopShortcut.TargetPath = $exe
$desktopShortcut.WorkingDirectory = $target
$desktopShortcut.IconLocation = $exe
$desktopShortcut.Save()
$programs = [Environment]::GetFolderPath("Programs")
$startShortcut = $shell.CreateShortcut((Join-Path $programs "$appName.lnk"))
$startShortcut.TargetPath = $exe
$startShortcut.WorkingDirectory = $target
$startShortcut.IconLocation = $exe
$startShortcut.Save()
Start-Process -FilePath $exe
'@
  $utf8WithBom = New-Object System.Text.UTF8Encoding($true)
  [System.IO.File]::WriteAllText($installerPs1Path, $installScript, $utf8WithBom)

  $runCmd = @(
    "@echo off",
    "cd /d ""%~dp0""",
    'where pwsh >nul 2>nul',
    'if %ERRORLEVEL% EQU 0 (',
    '  pwsh -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-tengtong-knee-assistant.ps1"',
    ') else (',
    '  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-tengtong-knee-assistant.ps1"',
    ')'
  ) -join "`r`n"
  Set-Content -LiteralPath $installerScriptPath -Value $runCmd -Encoding ASCII

  Write-Host "Created portable app: $appDir"
  Write-Host "Created zip: $zipPath"
  Write-Host "Created installer script: $installerScriptPath"
} finally {
  Pop-Location
}
