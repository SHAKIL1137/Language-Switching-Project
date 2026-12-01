@echo off
title Portfolio App
cd /d "%~dp0"
start "" "http://127.0.0.1:5500"
npx --yes http-server -p 5500 -c-1
