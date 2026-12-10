@echo off
setlocal enabledelayedexpansion

:: Giu nguyen va lay dung thu muc hien tai (KHONG lui lai 1 muc cha)
cd /d "%~dp0"

:: Ho tro truyen tham so qua dong lenh: GITHUB.bat upload hoac GITHUB.bat download
if /i "%~1"=="1" goto MODE_UPLOAD
if /i "%~1"=="upload" goto MODE_UPLOAD
if /i "%~1"=="2" goto MODE_DOWNLOAD
if /i "%~1"=="download" goto MODE_DOWNLOAD

:MENU
cls
echo ===================================================
echo          HE THONG DONG BO GITHUB [THU MUC HIEN TAI - KHONG LUI]
echo ===================================================
echo   Thu muc goc lam viec: !CD!
echo ---------------------------------------------------
echo.
echo   [1] UPLOAD   - Day code len GitHub (Commit ^& Push)
echo   [2] DOWNLOAD - Lay ban moi nhat tu GitHub (Dong bo ^& Ghi de)
echo   [0] THOAT    - Thoat chuong trinh
echo.
echo ===================================================
set "mode_choice="
set /p mode_choice="Chon chuc nang [0-2]: "

if defined mode_choice for /f "tokens=1" %%a in ("!mode_choice!") do set "mode_choice=%%a"

if not defined mode_choice goto MODE_EXIT
if "!mode_choice!"=="0" goto MODE_EXIT
if "!mode_choice!"=="1" goto MODE_UPLOAD
if "!mode_choice!"=="2" goto MODE_DOWNLOAD
if /i "!mode_choice!"=="upload" goto MODE_UPLOAD
if /i "!mode_choice!"=="download" goto MODE_DOWNLOAD

echo.
echo [LOI] Lua chon khong hop le. Vui long chon 1, 2 hoac 0.
ping -n 2 127.0.0.1 >nul
goto MENU


:: =====================================================
::                    MODE 1: UPLOAD
:: =====================================================
:MODE_UPLOAD
cls
echo ===================================================
echo               [MODE 1: UPLOAD CODE]
echo             DAY CODE MOI LEN GITHUB
echo ===================================================
echo   Thu muc goc lam viec: !CD!
echo ---------------------------------------------------
echo.

:: Kiem tra Git da duoc cai dat chua
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [LOI] Git chua duoc cai dat va cau hinh trong Environment Path.
    goto END_PAUSE
)

:: 1. Kiem tra xem da khoi tao Git chua (.git folder)
if not exist .git (
    echo [THONG BAO] Thu muc nay chua duoc khoi tao Git.
    set /p init_choice="Ban co muon khoi tao Git kho khong? (Y/N): "
    if /i "!init_choice!"=="Y" (
        echo Dang khoi tao Git...
        git init
    ) else (
        echo Da huy thao tac.
        goto END_PAUSE
    )
)

:: 2. Kiem tra va thiet lap Remote URL
set "git_url="
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo [THONG BAO] Thu muc chua duoc lien ket voi repository tren GitHub.
    set /p git_url="Nhap duong dan GitHub Remote URL (vi du: https://github.com/user/repo.git): "
    if not defined git_url (
        echo [LOI] Duong dan khong duoc de trong. Da huy thao tac.
        goto END_PAUSE
    )
    echo Dang lien ket voi GitHub...
    git remote add origin !git_url!
    git branch -M main
) else (
    for /f "tokens=*" %%i in ('git remote get-url origin') do set "current_url=%%i"
    echo Link GitHub hien tai: !current_url!
    
    :: Lay ten repository de tao link sang khoaitran-hccd
    set "clean_url=!current_url!"
    if "!clean_url:~-1!"=="/" set "clean_url=!clean_url:~0,-1!"
    if "!clean_url:~-4!"==".git" set "clean_url=!clean_url:~0,-4!"
    set "temp_path=!clean_url:/=\!"
    for %%F in ("!temp_path!") do set "repo_name=%%~nxF"
    set "new_khoai_url=https://github.com/khoaitran-hccd/!repo_name!"

    echo.
    echo   [Y] Chuyen nick sang khoaitran-hccd: !new_khoai_url!
    echo   [C] Nhap duong dan URL tuy chinh khac
    echo   [N] Giu nguyen link hien tai
    echo.
    set "change_choice=N"
    set /p change_choice="Ban co muon doi sang khoaitran-hccd (Y) hoac tuy chinh (C)? [Y/C/N]: "
    if /i "!change_choice!"=="Y" (
        git remote remove origin
        git remote add origin !new_khoai_url!
        echo.
        echo [THANH CONG] Da chuyen sang nick khoaitran-hccd: !new_khoai_url!
    ) else if /i "!change_choice!"=="C" (
        set /p git_url="Nhap duong dan GitHub Remote URL moi: "
        if defined git_url (
            git remote remove origin
            git remote add origin !git_url!
            echo.
            echo [THANH CONG] Da cap nhat duong dan moi: !git_url!
        )
    )
)

:: 3. Thiet lap file .gitignore neu can
echo.
set /p gitignore_choice="Ban co muon thiet lap hoac cap nhat file .gitignore khong? (Y/N): "
if /i "!gitignore_choice!" neq "Y" goto gitignore_skip

echo.
echo --- CAU HINH .GITIGNORE ---
echo Nhap ten file hoac thu muc ban muon bo qua (vi du: node_modules, .env, *.log).
echo Nhan [Enter] tren dong trong (an Enter 2 lan lien tiep) de hoan tat.
echo.

:gitignore_loop
set "ignore_line="
set /p ignore_line="-> "
if not defined ignore_line goto gitignore_end
echo !ignore_line!>> .gitignore
goto gitignore_loop

:gitignore_end
echo.
echo Da luu thiet lap vao file .gitignore.

:gitignore_skip

:: Hien thi trang thai cac file thay doi
echo.
echo Trang thai cac file thay doi hien tai:
git status -s
echo.

:: Yeu cau nguoi dung nhap commit message
set "commit_msg="
set /p commit_msg="Nhap ten commit (Commit Message): "

if not defined commit_msg (
    echo [CANH BAO] Ten commit khong duoc de trong!
    set /p commit_msg="Vui long nhap lai ten commit: "
)

if not defined commit_msg (
    echo [LOI] Da huy bo thao tac push code do khong co ten commit.
    goto END_PAUSE
)

echo.
echo [1/3] Dang them tat ca thay doi (git add .) ...
git add .
if %errorlevel% neq 0 (
    echo.
    echo [LOI] Lenh git add that bai! Vui long kiem tra file bi khoa.
    goto END_PAUSE
)

echo [2/3] Dang tao commit: "!commit_msg!" ...
git commit -m "!commit_msg!"
if %errorlevel% neq 0 (
    echo.
    echo [CANH BAO] Khong co file thay doi de commit hoac commit that bai.
    goto END_PAUSE
)

:: Lay ten branch hien tai
set "current_branch=main"
for /f "tokens=*" %%i in ('git branch --show-current 2^>nul') do (
    if not "%%i"=="" set "current_branch=%%i"
)

echo [3/3] Dang tai len GitHub (git push -u origin !current_branch!) ...
git push -u origin !current_branch!
if %errorlevel% neq 0 (
    echo.
    echo [LOI] Day code len GitHub that bai! Vui long kiem tra quyen truy cap hoac mang.
    goto END_PAUSE
)

echo.
echo ===================================================
echo        DA HOAN THANH PUSH CODE LEN GITHUB!
echo ===================================================
goto END_PAUSE


:: =====================================================
::                   MODE 2: DOWNLOAD
:: =====================================================
:MODE_DOWNLOAD
cls
echo ===================================================
echo              [MODE 2: DOWNLOAD CODE]
echo       DONG BO VA GHI DE BAN MOI NHAT TU GITHUB
echo ===================================================
echo.
echo [CANH BAO] Thao tac nay se HUY BO TOAN BO moi thay doi chua commit
echo o may tinh va dong bo 100%% ve ban moi nhat tren GitHub!
echo.

:: 1. Yeu cau nhap mat khau
set "pass="
set /p pass="Nhap mat khau de tiep tuc: "

if defined pass for /f "tokens=1" %%a in ("!pass!") do set "pass=%%a"

if "!pass!" neq "2003" (
    echo.
    echo [LOI] Mat khau khong chinh xac! Thao tac da bi huy.
    echo.
    goto END_PAUSE
)

echo.
echo [XAC NHAN] Mat khau dung. Dang kiem tra moi truong Git...
echo.

:: 2. Kiem tra Git
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [LOI] Git chua duoc cai dat hoac chua them vao Environment Path.
    goto END_PAUSE
)

:: 3. Kiem tra thu muc .git
if not exist .git (
    echo [LOI] Thu muc hien tai chua duoc khoi tao Git - thu muc .git khong ton tai.
    goto END_PAUSE
)

:: 4. Kiem tra remote origin
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo [LOI] Thu muc chua duoc lien ket voi remote 'origin' tren GitHub.
    goto END_PAUSE
)

:: 5. Xac dinh nhanh hien tai
set "branch="
for /f "tokens=*" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "branch=%%b"
if not defined branch set "branch=main"

echo Remote Repository:
git remote get-url origin
echo Nhanh hien tai   : !branch!
echo.
echo ---------------------------------------------------
echo Dang tien hanh lay ban moi nhat tu GitHub...
echo ---------------------------------------------------

:: 6. Fetch va reset hard de huy moi thay doi local
git fetch origin
if %errorlevel% neq 0 (
    echo.
    echo [LOI] Khong the ket noi hoac fetch tu GitHub. Vui long kiem tra ket noi mang.
    goto END_PAUSE
)

echo.
echo Dang ghi de va xoa bo cac thay doi local...
git reset --hard origin/!branch!
if %errorlevel% neq 0 (
    echo.
    echo [LOI] Reset ve origin/!branch! that bai.
    goto END_PAUSE
)

:: 7. Xoa cac file untracked moi tao (giu lai file script GITHUB.bat, UPLOAD.bat, UDOWNLOAD.bat)
git clean -fd -e GITHUB.bat -e GITHUB_CURRENT.bat -e UPLOAD.bat -e UDOWNLOAD.bat

echo.
echo ===================================================
echo [THANH CONG] Da dong bo ve ban moi nhat tu GitHub!
echo Toan bo thay doi o local da duoc huy bo.
echo ===================================================
goto END_PAUSE


:END_PAUSE
echo.
pause
goto MENU

:MODE_EXIT
exit /b 0
