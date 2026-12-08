# New 5280 reel project from this skill's template.
# usage: .\new_project.ps1 -Name 5280-ad3 -Video "<Premiere export.mp4>" [-Work D:\minimal-work]
# Copies template\ to <Work>\edits\<Name>, shares node_modules from <Work>\5280-template (npm install there once),
# and puts the cut at public\video.mp4 re-encoded to uniform h264 / yuv420p / 30 fps (Remotion fails on mixed streams).
param([Parameter(Mandatory = $true)][string]$Name, [Parameter(Mandatory = $true)][string]$Video, [string]$Work = 'D:\minimal-work')
$ErrorActionPreference = 'Stop'
$skill = Split-Path $PSScriptRoot -Parent
$base = Join-Path $Work '5280-template'
$proj = Join-Path $Work "edits\$Name"
if (Test-Path $proj) { throw "$proj already exists" }
if (-not (Test-Path "$base\node_modules")) {
  New-Item -ItemType Directory -Force $base | Out-Null
  Copy-Item "$skill\template\package.json" $base
  Push-Location $base; npm install; Pop-Location
}
Copy-Item "$skill\template" $proj -Recurse
New-Item -ItemType Junction -Path "$proj\node_modules" -Target "$base\node_modules" | Out-Null
New-Item -ItemType Directory -Force "$proj\public", "$proj\out" | Out-Null
ffmpeg -v error -y -i $Video -r 30 -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p -c:a aac -b:a 320k "$proj\public\video.mp4"
Copy-Item "$skill\scripts\mix.py" $proj
New-Item -ItemType Directory -Force "$proj\caption-editor" | Out-Null
Copy-Item "$skill\caption-editor\gen_data.py" "$proj\caption-editor"
"project: $proj"
