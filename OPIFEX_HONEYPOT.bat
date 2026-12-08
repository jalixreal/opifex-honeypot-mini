@echo off
chcp 65001 >nul 2>&1
title OPİFEX HONEYPOT MINI
node "%~dp0opifex_honeypot.js" %*
pause
