for /D smallpyramid in *_files do (
cd smallpyramid
mklink /D 7 0
mklink /D 8 1
mklink /D 9 2
mklink /D 10 3
mklink /D 11 4
cd ..
)

