chcp 65001
dymcat.exe -root "%~n0" -exe "%~dp0%~n0.exe" -cmd "%~nx0" -add *
if errorlevel 1 pause