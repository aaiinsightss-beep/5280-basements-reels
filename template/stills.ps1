# usage: .\stills.ps1 15 60 115 ...   -> renders stills from ./build and tiles them into out/sheet.jpg (6 cols, labelled)
param([Parameter(ValueFromRemainingArguments = $true)][int[]]$Frames)
$ErrorActionPreference = 'Continue'
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force out\stills | Out-Null
foreach ($fr in $Frames) {
  npx remotion still build Main ("out/stills/f{0:D4}.png" -f $fr) --frame=$fr --log=error | Out-Null
}
$inputs = @(); $labels = @()
$i = 0
foreach ($fr in $Frames) {
  $inputs += @('-i', ("out/stills/f{0:D4}.png" -f $fr))
  $labels += ("[{0}]scale=270:480[s{0}]" -f $i)
  $i++
}
$n = $Frames.Count
$cols = [Math]::Min(6, $n); $rows = [Math]::Ceiling($n / $cols)
$layout = (0..($n - 1) | ForEach-Object { "{0}_{1}" -f (($_ % $cols) * 270), ([Math]::Floor($_ / $cols) * 480) }) -join '|'
$chain = ($labels -join ';') + ';' + ((0..($n - 1) | ForEach-Object { "[s$_]" }) -join '') + "xstack=inputs=${n}:layout=${layout}:fill=black"
if ($n -eq 1) { $chain = "[0]scale=270:480" }
ffmpeg -v error -y @inputs -filter_complex $chain out/sheet.jpg
"sheet: " + ($Frames -join ', ')
