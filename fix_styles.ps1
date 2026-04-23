$content = [System.IO.File]::ReadAllText('index.html', [System.Text.Encoding]::UTF8)
$old = ' style="fill:rgba(200,200,200,0.01)"'
$content = $content.Replace($old, '')
[System.IO.File]::WriteAllText('index.html', $content, [System.Text.Encoding]::UTF8)
Write-Host 'Done'
