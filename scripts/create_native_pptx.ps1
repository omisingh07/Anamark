# Native PowerPoint COM Generator
# Reads scripts/slides_data.json and builds 100% native, verified PPTX

Add-Type -AssemblyName System.Drawing

$jsonPath = "D:\Sanamark\scripts\slides_data.json"
$slides = Get-Content -Raw -Encoding UTF8 $jsonPath | ConvertFrom-Json

Write-Host "Starting Microsoft PowerPoint..." -ForegroundColor Cyan
$app = New-Object -ComObject PowerPoint.Application
$app.Visible = [Microsoft.Office.Core.MsoTriState]::msoTrue
$pres = $app.Presentations.Add([Microsoft.Office.Core.MsoTriState]::msoTrue)

# 16:9 Widescreen (960 x 540)
$pres.PageSetup.SlideWidth = 960
$pres.PageSetup.SlideHeight = 540

# Colors (OLE format)
function Get-OleColor($r, $g, $b) {
    return [System.Drawing.ColorTranslator]::ToOle([System.Drawing.Color]::FromArgb($r, $g, $b))
}

$cBg = Get-OleColor 11 15 25
$cCard = Get-OleColor 19 27 46
$cCardBorder = Get-OleColor 35 50 77
$cDarkBox = Get-OleColor 7 10 16
$cWhite = Get-OleColor 255 255 255
$cMuted = Get-OleColor 148 163 184
$cDim = Get-OleColor 100 116 139
$cCyan = Get-OleColor 6 182 212
$cBlue = Get-OleColor 59 130 246
$cPurple = Get-OleColor 139 92 246
$cEmerald = Get-OleColor 16 185 129
$cAmber = Get-OleColor 245 158 11
$cRose = Get-OleColor 244 63 94

$fontFamily = "Segoe UI"

function Resolve-Color($name) {
    switch ($name) {
        "cyan"    { return $cCyan }
        "blue"    { return $cBlue }
        "purple"  { return $cPurple }
        "emerald" { return $cEmerald }
        "amber"   { return $cAmber }
        "rose"    { return $cRose }
        default   { return $cCyan }
    }
}

function Add-BaseHeader($slide, $sData, $accentColor) {
    # Slide Background
    $slide.Background.Fill.Solid()
    $slide.Background.Fill.ForeColor.RGB = $cBg

    # Kicker
    if ($sData.kicker) {
        $tbK = $slide.Shapes.AddTextbox(1, 45, 20, 870, 20)
        $tbK.TextFrame.MarginLeft = 0; $tbK.TextFrame.MarginTop = 0
        $tbK.TextFrame.TextRange.Text = $sData.kicker.ToUpper()
        $tbK.TextFrame.TextRange.Font.Name = $fontFamily
        $tbK.TextFrame.TextRange.Font.Size = 9
        $tbK.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue
        $tbK.TextFrame.TextRange.Font.Color.RGB = $accentColor
    }

    # Title
    if ($sData.title) {
        $tbT = $slide.Shapes.AddTextbox(1, 45, 40, 870, 36)
        $tbT.TextFrame.MarginLeft = 0; $tbT.TextFrame.MarginTop = 0
        $tbT.TextFrame.TextRange.Text = $sData.title
        $tbT.TextFrame.TextRange.Font.Name = $fontFamily
        $tbT.TextFrame.TextRange.Font.Size = 17
        $tbT.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue
        $tbT.TextFrame.TextRange.Font.Color.RGB = $cWhite
    }

    # Subtitle
    if ($sData.subtitle) {
        $tbS = $slide.Shapes.AddTextbox(1, 45, 76, 870, 22)
        $tbS.TextFrame.MarginLeft = 0; $tbS.TextFrame.MarginTop = 0
        $tbS.TextFrame.TextRange.Text = $sData.subtitle
        $tbS.TextFrame.TextRange.Font.Name = $fontFamily
        $tbS.TextFrame.TextRange.Font.Size = 10
        $tbS.TextFrame.TextRange.Font.Color.RGB = $cMuted
    }

    # Line
    $line = $slide.Shapes.AddLine(45, 104, 915, 104)
    $line.Line.ForeColor.RGB = $cCardBorder
    $line.Line.Weight = 1

    # Footer
    $tbF = $slide.Shapes.AddTextbox(1, 45, 510, 600, 20)
    $tbF.TextFrame.MarginLeft = 0; $tbF.TextFrame.MarginTop = 0
    $tbF.TextFrame.TextRange.Text = "SANAMARK AI • Major Project Dissertation • Dept. of Computer Science and Engineering"
    $tbF.TextFrame.TextRange.Font.Name = $fontFamily
    $tbF.TextFrame.TextRange.Font.Size = 8
    $tbF.TextFrame.TextRange.Font.Color.RGB = $cDim

    $tbNum = $slide.Shapes.AddTextbox(1, 750, 510, 165, 20)
    $tbNum.TextFrame.MarginRight = 0; $tbNum.TextFrame.MarginTop = 0
    $tbNum.TextFrame.TextRange.ParagraphFormat.Alignment = 3 # ppAlignRight
    $tbNum.TextFrame.TextRange.Text = "Slide $($sData.slideNum) of 10"
    $tbNum.TextFrame.TextRange.Font.Name = $fontFamily
    $tbNum.TextFrame.TextRange.Font.Size = 8
    $tbNum.TextFrame.TextRange.Font.Color.RGB = $cDim
}

function Set-SlideNotes($slide, $notes) {
    if ($notes) {
        try {
            $slide.NotesPage.Shapes.Item(2).TextFrame.TextRange.Text = $notes
        } catch {}
    }
}

# Iterate through slides
foreach ($sData in $slides) {
    $idx = $sData.slideNum
    Write-Host "Building Slide $idx ($($sData.title))..." -ForegroundColor Yellow
    $slide = $pres.Slides.Add($idx, 12) # 12 = ppLayoutBlank

    switch ($sData.type) {
        "cover" {
            $slide.Background.Fill.Solid()
            $slide.Background.Fill.ForeColor.RGB = $cBg

            $frame = $slide.Shapes.AddShape(5, 45, 30, 870, 480)
            $frame.Fill.Solid(); $frame.Fill.ForeColor.RGB = $cCard
            $frame.Line.ForeColor.RGB = $cCardBorder; $frame.Line.Weight = 1.5

            $tk = $slide.Shapes.AddTextbox(1, 75, 55, 440, 25)
            $tk.TextFrame.TextRange.Text = $sData.kicker
            $tk.TextFrame.TextRange.Font.Name = $fontFamily; $tk.TextFrame.TextRange.Font.Size = 9.5; $tk.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $tk.TextFrame.TextRange.Font.Color.RGB = $cCyan

            $tt = $slide.Shapes.AddTextbox(1, 75, 80, 440, 50)
            $tt.TextFrame.TextRange.Text = $sData.title
            $tt.TextFrame.TextRange.Font.Name = $fontFamily; $tt.TextFrame.TextRange.Font.Size = 34; $tt.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $tt.TextFrame.TextRange.Font.Color.RGB = $cWhite

            $ts = $slide.Shapes.AddTextbox(1, 75, 135, 440, 40)
            $ts.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
            $ts.TextFrame.TextRange.Text = $sData.subtitle
            $ts.TextFrame.TextRange.Font.Name = $fontFamily; $ts.TextFrame.TextRange.Font.Size = 13; $ts.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $ts.TextFrame.TextRange.Font.Color.RGB = $cBlue

            $bulletStr = ($sData.bullets | ForEach-Object { "• " + $_ }) -join "`n"
            $tb = $slide.Shapes.AddTextbox(1, 75, 185, 440, 180)
            $tb.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
            $tb.TextFrame.TextRange.Text = $bulletStr
            $tb.TextFrame.TextRange.Font.Name = $fontFamily; $tb.TextFrame.TextRange.Font.Size = 9.5; $tb.TextFrame.TextRange.Font.Color.RGB = $cMuted

            $tf = $slide.Shapes.AddTextbox(1, 75, 460, 440, 30)
            $tf.TextFrame.TextRange.Text = $sData.footer
            $tf.TextFrame.TextRange.Font.Name = $fontFamily; $tf.TextFrame.TextRange.Font.Size = 9; $tf.TextFrame.TextRange.Font.Color.RGB = $cDim

            if ($sData.image) {
                $imgPath = [System.IO.Path]::GetFullPath($sData.image)
                if (Test-Path $imgPath) {
                    $img = $slide.Shapes.AddPicture($imgPath, 0, -1, 525, 55, 365, 425)
                    try {
                        $img.Line.Visible = -1
                        $img.Line.ForeColor.RGB = $cCyan
                        $img.Line.Weight = 1
                    } catch {}
                }
            }
        }

        "problem" {
            Add-BaseHeader $slide $sData $cRose

            # Left Card: Stats
            $card1 = $slide.Shapes.AddShape(5, 45, 118, 420, 375)
            $card1.Fill.Solid(); $card1.Fill.ForeColor.RGB = $cCard; $card1.Line.ForeColor.RGB = $cRose; $card1.Line.Weight = 1.5

            $h1 = $slide.Shapes.AddTextbox(1, 65, 130, 380, 25)
            $h1.TextFrame.TextRange.Text = "EMPIRICAL DATA (SEBI REPORT 2024)"
            $h1.TextFrame.TextRange.Font.Name = $fontFamily; $h1.TextFrame.TextRange.Font.Size = 11; $h1.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $h1.TextFrame.TextRange.Font.Color.RGB = $cRose

            $sy = 165
            foreach ($st in $sData.stats) {
                $sb = $slide.Shapes.AddShape(5, 65, $sy, 380, 85)
                $sb.Fill.Solid(); $sb.Fill.ForeColor.RGB = $cDarkBox; $sb.Line.ForeColor.RGB = $cCardBorder; $sb.Line.Weight = 1

                $nt = $slide.Shapes.AddTextbox(1, 75, $sy + 10, 95, 35)
                $nt.TextFrame.TextRange.Text = $st.num
                $nt.TextFrame.TextRange.Font.Name = $fontFamily; $nt.TextFrame.TextRange.Font.Size = 17; $nt.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $nt.TextFrame.TextRange.Font.Color.RGB = $cRose

                $lt = $slide.Shapes.AddTextbox(1, 175, $sy + 8, 260, 20)
                $lt.TextFrame.TextRange.Text = $st.label
                $lt.TextFrame.TextRange.Font.Name = $fontFamily; $lt.TextFrame.TextRange.Font.Size = 10; $lt.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $lt.TextFrame.TextRange.Font.Color.RGB = $cWhite

                $dt = $slide.Shapes.AddTextbox(1, 175, $sy + 30, 260, 48)
                $dt.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $dt.TextFrame.TextRange.Text = $st.desc
                $dt.TextFrame.TextRange.Font.Name = $fontFamily; $dt.TextFrame.TextRange.Font.Size = 8.5; $dt.TextFrame.TextRange.Font.Color.RGB = $cMuted

                $sy += 95
            }

            # Right Card: Gaps
            $card2 = $slide.Shapes.AddShape(5, 495, 118, 420, 375)
            $card2.Fill.Solid(); $card2.Fill.ForeColor.RGB = $cCard; $card2.Line.ForeColor.RGB = $cAmber; $card2.Line.Weight = 1.5

            $h2 = $slide.Shapes.AddTextbox(1, 515, 130, 380, 25)
            $h2.TextFrame.TextRange.Text = "CORE ENGINEERING GAPS IDENTIFIED"
            $h2.TextFrame.TextRange.Font.Name = $fontFamily; $h2.TextFrame.TextRange.Font.Size = 11; $h2.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $h2.TextFrame.TextRange.Font.Color.RGB = $cAmber

            $gy = 165
            foreach ($gp in $sData.gaps) {
                $gb = $slide.Shapes.AddShape(5, 515, $gy, 380, 85)
                $gb.Fill.Solid(); $gb.Fill.ForeColor.RGB = $cDarkBox; $gb.Line.ForeColor.RGB = $cCardBorder; $gb.Line.Weight = 1

                $gpn = $slide.Shapes.AddTextbox(1, 525, $gy + 8, 80, 20)
                $gpn.TextFrame.TextRange.Text = $gp.tag
                $gpn.TextFrame.TextRange.Font.Name = $fontFamily; $gpn.TextFrame.TextRange.Font.Size = 9; $gpn.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $gpn.TextFrame.TextRange.Font.Color.RGB = $cAmber

                $gpt = $slide.Shapes.AddTextbox(1, 605, $gy + 8, 280, 20)
                $gpt.TextFrame.TextRange.Text = $gp.title
                $gpt.TextFrame.TextRange.Font.Name = $fontFamily; $gpt.TextFrame.TextRange.Font.Size = 9.5; $gpt.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $gpt.TextFrame.TextRange.Font.Color.RGB = $cWhite

                $gpd = $slide.Shapes.AddTextbox(1, 525, $gy + 30, 360, 48)
                $gpd.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $gpd.TextFrame.TextRange.Text = $gp.desc
                $gpd.TextFrame.TextRange.Font.Name = $fontFamily; $gpd.TextFrame.TextRange.Font.Size = 8.5; $gpd.TextFrame.TextRange.Font.Color.RGB = $cMuted

                $gy += 95
            }
        }

        "table" {
            Add-BaseHeader $slide $sData $cPurple

            $table = $slide.Shapes.AddTable(6, 5, 45, 125, 870, 360)
            for ($c = 1; $c -le 5; $c++) {
                $cell = $table.Table.Cell(1, $c)
                $cell.Shape.Fill.Solid()
                if ($c -eq 5) {
                    $cell.Shape.Fill.ForeColor.RGB = Get-OleColor 14 116 144
                } else {
                    $cell.Shape.Fill.ForeColor.RGB = Get-OleColor 30 41 59
                }
                $cell.Shape.TextFrame.TextRange.Text = $sData.headers[$c - 1]
                $cell.Shape.TextFrame.TextRange.Font.Name = $fontFamily
                $cell.Shape.TextFrame.TextRange.Font.Size = 9.5
                $cell.Shape.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $cell.Shape.TextFrame.TextRange.Font.Color.RGB = $cWhite
            }

            for ($r = 0; $r -lt $sData.rows.Count; $r++) {
                $rowVals = $sData.rows[$r]
                for ($c = 1; $c -le 5; $c++) {
                    $cell = $table.Table.Cell($r + 2, $c)
                    $cell.Shape.Fill.Solid()
                    if ($c -eq 5) {
                        $cell.Shape.Fill.ForeColor.RGB = Get-OleColor 12 74 96
                    } elseif ($r % 2 -eq 0) {
                        $cell.Shape.Fill.ForeColor.RGB = Get-OleColor 19 27 46
                    } else {
                        $cell.Shape.Fill.ForeColor.RGB = Get-OleColor 15 23 42
                    }
                    $cell.Shape.TextFrame.TextRange.Text = $rowVals[$c - 1]
                    $cell.Shape.TextFrame.TextRange.Font.Name = $fontFamily
                    $cell.Shape.TextFrame.TextRange.Font.Size = 9
                    if ($c -eq 5) {
                        $cell.Shape.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue
                        $cell.Shape.TextFrame.TextRange.Font.Color.RGB = $cCyan
                    } else {
                        $cell.Shape.TextFrame.TextRange.Font.Color.RGB = $cMuted
                    }
                }
            }
        }

        "cards4" {
            Add-BaseHeader $slide $sData $cBlue

            $lx = 45
            foreach ($card in $sData.cards) {
                $cClr = Resolve-Color $card.color

                $cShape = $slide.Shapes.AddShape(5, $lx, 122, 205, 365)
                $cShape.Fill.Solid(); $cShape.Fill.ForeColor.RGB = $cCard; $cShape.Line.ForeColor.RGB = $cClr; $cShape.Line.Weight = 1.5

                $bdg = $slide.Shapes.AddShape(5, $lx + 15, 138, 90, 22)
                $bdg.Fill.Solid(); $bdg.Fill.ForeColor.RGB = $cDarkBox; $bdg.Line.ForeColor.RGB = $cClr; $bdg.Line.Weight = 1
                $bdg.TextFrame.TextRange.Text = $card.tag
                $bdg.TextFrame.TextRange.Font.Name = $fontFamily; $bdg.TextFrame.TextRange.Font.Size = 8.5; $bdg.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $bdg.TextFrame.TextRange.Font.Color.RGB = $cClr

                $ctt = $slide.Shapes.AddTextbox(1, $lx + 15, 168, 175, 45)
                $ctt.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $ctt.TextFrame.TextRange.Text = $card.title
                $ctt.TextFrame.TextRange.Font.Name = $fontFamily; $ctt.TextFrame.TextRange.Font.Size = 10.5; $ctt.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $ctt.TextFrame.TextRange.Font.Color.RGB = $cWhite

                $itemStr = ($card.items | ForEach-Object { "• " + $_ }) -join "`n`n"
                $cbt = $slide.Shapes.AddTextbox(1, $lx + 15, 225, 175, 250)
                $cbt.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $cbt.TextFrame.TextRange.Text = $itemStr
                $cbt.TextFrame.TextRange.Font.Name = $fontFamily; $cbt.TextFrame.TextRange.Font.Size = 9; $cbt.TextFrame.TextRange.Font.Color.RGB = $cMuted

                $lx += 222
            }
        }

        "split" {
            $clr = Resolve-Color $sData.accent
            Add-BaseHeader $slide $sData $clr

            # Left Card
            $card = $slide.Shapes.AddShape(5, 45, 118, 395, 375)
            $card.Fill.Solid(); $card.Fill.ForeColor.RGB = $cCard; $card.Line.ForeColor.RGB = $clr; $card.Line.Weight = 1.5

            $lh = $slide.Shapes.AddTextbox(1, 65, 132, 355, 25)
            $lh.TextFrame.TextRange.Text = $sData.leftTitle
            $lh.TextFrame.TextRange.Font.Name = $fontFamily; $lh.TextFrame.TextRange.Font.Size = 10.5; $lh.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $lh.TextFrame.TextRange.Font.Color.RGB = $clr

            $bodyStr = ($sData.leftBody | ForEach-Object { "• " + $_ }) -join "`n`n"
            $lb = $slide.Shapes.AddTextbox(1, 65, 162, 355, 320)
            $lb.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
            $lb.TextFrame.TextRange.Text = $bodyStr
            $lb.TextFrame.TextRange.Font.Name = $fontFamily; $lb.TextFrame.TextRange.Font.Size = 8.8; $lb.TextFrame.TextRange.Font.Color.RGB = $cMuted

            # Right Screenshot
            if ($sData.image) {
                $imgPath = [System.IO.Path]::GetFullPath($sData.image)
                if (Test-Path $imgPath) {
                    $img = $slide.Shapes.AddPicture($imgPath, 0, -1, 455, 118, 460, 375)
                    try {
                        $img.Line.Visible = -1
                        $img.Line.ForeColor.RGB = $clr
                        $img.Line.Weight = 1
                    } catch {}
                }
            }
        }

        "conclusion" {
            Add-BaseHeader $slide $sData $cCyan

            $cx = 45
            foreach ($card in $sData.cards) {
                $cClr = Resolve-Color $card.color

                $cBox = $slide.Shapes.AddShape(5, $cx, 118, 275, 310)
                $cBox.Fill.Solid(); $cBox.Fill.ForeColor.RGB = $cCard; $cBox.Line.ForeColor.RGB = $cClr; $cBox.Line.Weight = 1.5

                $cht = $slide.Shapes.AddTextbox(1, $cx + 15, 130, 245, 30)
                $cht.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $cht.TextFrame.TextRange.Text = $card.title
                $cht.TextFrame.TextRange.Font.Name = $fontFamily; $cht.TextFrame.TextRange.Font.Size = 10.5; $cht.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $cht.TextFrame.TextRange.Font.Color.RGB = $cClr

                $cStr = ($card.items | ForEach-Object { "• " + $_ }) -join "`n`n"
                $cbt = $slide.Shapes.AddTextbox(1, $cx + 15, 168, 245, 250)
                $cbt.TextFrame.WordWrap = [Microsoft.Office.Core.MsoTriState]::msoTrue
                $cbt.TextFrame.TextRange.Text = $cStr
                $cbt.TextFrame.TextRange.Font.Name = $fontFamily; $cbt.TextFrame.TextRange.Font.Size = 8.5; $cbt.TextFrame.TextRange.Font.Color.RGB = $cMuted

                $cx += 298
            }

            # Bottom Banner
            $bannerBox = $slide.Shapes.AddShape(5, 45, 442, 870, 48)
            $bannerBox.Fill.Solid(); $bannerBox.Fill.ForeColor.RGB = $cDarkBox; $bannerBox.Line.ForeColor.RGB = $cCyan; $bannerBox.Line.Weight = 1

            $bnt = $slide.Shapes.AddTextbox(1, 55, 452, 850, 30)
            $bnt.TextFrame.TextRange.ParagraphFormat.Alignment = 2 # ppAlignCenter
            $bnt.TextFrame.TextRange.Text = $sData.banner
            $bnt.TextFrame.TextRange.Font.Name = $fontFamily; $bnt.TextFrame.TextRange.Font.Size = 10.5; $bnt.TextFrame.TextRange.Font.Bold = [Microsoft.Office.Core.MsoTriState]::msoTrue; $bnt.TextFrame.TextRange.Font.Color.RGB = $cWhite
        }
    }

    Set-SlideNotes $slide $sData.notes
}

# Save Presentations
$outRoot = "D:\Sanamark\Sanamark_Presentation.pptx"
$outPublic = "D:\Sanamark\public\Sanamark_Presentation.pptx"
$outPdf = "D:\Sanamark\Sanamark_Presentation.pdf"

Write-Host "Saving native PPTX to $outRoot..." -ForegroundColor Green
$pres.SaveAs($outRoot, 24)

Write-Host "Syncing PPTX to $outPublic..." -ForegroundColor Green
$pres.SaveAs($outPublic, 24)

Write-Host "Exporting PDF to $outPdf..." -ForegroundColor Green
try {
    $pres.SaveAs($outPdf, 32)
} catch {
    Write-Warning "PDF export note: $_"
}

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "SUCCESS: SANAMARK PPTX GENERATED NATIVELY IN POWERPOINT!" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
