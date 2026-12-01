# Exports every slide of the deck to PNG with PowerPoint, for review: .\render.ps1
$deck = Join-Path $PSScriptRoot 'CEF-Arvox-Gym.pptx'
$out = Join-Path $PSScriptRoot 'render'
New-Item -ItemType Directory -Force $out | Out-Null
Get-ChildItem $out -Filter *.png | Remove-Item -Force
$app = New-Object -ComObject PowerPoint.Application
$p = $app.Presentations.Open($deck, $true, $false, $false)
foreach ($slide in $p.Slides) { $slide.Export((Join-Path $out ("slide{0:D2}.png" -f $slide.SlideIndex)), 'PNG', 1600, 900) }
$p.Close(); $app.Quit()
Get-ChildItem $out -Filter *.png | ForEach-Object Name
