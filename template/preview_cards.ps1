# Side-by-side preview of the card designs for one list moment, so the editor can pick (Ad 2: grid was picked).
# usage: .\preview_cards.ps1 -Frames 805-895 -Ref out\5280-ad2_v5.mp4   (Frames = the card span plus ~0.4 s each side)
param([Parameter(Mandatory = $true)][string]$Frames, [Parameter(Mandatory = $true)][string]$Ref, [string]$Tmp = 'D:\minimal-work\tmp')
$env:TEMP = $Tmp; $env:TMP = $Tmp
Set-Location $PSScriptRoot
npx remotion bundle src/index.ts --out-dir build --log=error
$a, $b = $Frames.Split('-') | ForEach-Object { [int]$_ }
foreach ($v in 'grid', 'chips', 'row') {
  npx remotion render build Main "out/cards_$v.mp4" --frames=$Frames --props=('{"cards":"' + $v + '"}') --crf=18 --concurrency=2 --muted --log=error
}
$lbl = { param($i, $t) "[$i]scale=540:960,drawtext=text='$t':fontcolor=white:fontsize=34:box=1:boxcolor=black@0.6:boxborderw=10:x=20:y=20[v$i]" }
$fc = (& $lbl 0 'A  grid') + ';' + (& $lbl 1 'B  chips') + ';' + (& $lbl 2 'C  row') + ';[v0][v1][v2]hstack=3[v]'
ffmpeg -v error -y -i out/cards_grid.mp4 -i out/cards_chips.mp4 -i out/cards_row.mp4 -ss ($a / 30) -t (($b - $a + 1) / 30) -i $Ref -filter_complex $fc -map "[v]" -map 3:a -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -shortest out/cards_options.mp4
"out/cards_options.mp4"
