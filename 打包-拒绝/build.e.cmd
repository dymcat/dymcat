chcp 65001
d.exe -root "e" -exe "%~dp0e.exe" -cmd "%~nx0" -add *
if errorlevel 1 pause