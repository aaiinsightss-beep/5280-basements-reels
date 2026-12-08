# Chunked render (resumable): skips chunks already rendered, joins them and adds the voice from public\video.mp4.
# usage: .\render_final.ps1 -Frames 1538 -Name 5280-ad2 [-Tmp D:\minimal-work\tmp]
# Delete out\chunks before rendering a new version, or the old chunks are reused.
param([Parameter(Mandatory = $true)][int]$Frames, [Parameter(Mandatory = $true)][string]$Name, [string]$Tmp = 'D:\minimal-work\tmp')
$env:TEMP = $Tmp; $env:TMP = $Tmp
Set-Location $PSScriptRoot
npx remotion bundle src/index.ts --out-dir build --log=error
New-Item -ItemType Directory -Force out\chunks | Out-Null
$ranges = @(for ($a = 0; $a -lt $Frames; $a += 400) { "$a-$([Math]::Min($a + 399, $Frames - 1))" })
foreach ($r in $ranges) {
  $o = "out/chunks/c_$r.mp4"
  if (Test-Path $o) { continue }
  npx remotion render build Main "out/chunks/tmp_$r.mp4" --frames=$r --crf=12 --x264-preset=slow --concurrency=2 --muted --log=error
  if ($LASTEXITCODE -eq 0) { Move-Item "out/chunks/tmp_$r.mp4" $o -Force } else { "FAILED $r"; exit 1 }
}
$list = ($ranges | ForEach-Object { "file 'c_$_.mp4'" }) -join "`n"
[IO.File]::WriteAllText("$PSScriptRoot\out\chunks\list.txt", $list)
ffmpeg -v error -y -f concat -safe 0 -i out/chunks/list.txt -i public/video.mp4 -map 0:v -map 1:a -c:v copy -c:a copy -shortest "out/${Name}_final_voice.mp4"
# must print $Frames
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "out/${Name}_final_voice.mp4"
