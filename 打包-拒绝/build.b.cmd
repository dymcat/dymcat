chcp 65001
a.exe -root "b" -exe "%~dp0b.exe" -cmd "%~nx0" -add *
if errorlevel 1 pause