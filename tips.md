
# Khi bị chiếm cổng front end 3000
## chạy lệnh sau trong terminal rồi chạy lại run npm dev
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue; "Killed all node processes"