chcp 65001
c.exe -root "d" -exe "%~dp0d.exe" -cmd "%~nx0" -add *
if errorlevel 1 pause