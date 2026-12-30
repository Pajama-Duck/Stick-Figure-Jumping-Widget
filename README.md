# Stick Figure Jumping Widget

This game is a recreation of the game Doodle Jump done with ASCII characters and typescript. It can be embedded within any website to allow users to play a little game. 

## In Progress:
- more interesting UI

## Bugs:
- none that I know of. Please do reach out if you notice anything

## Notes for users:
- copy the whole `v1` folder and nothing else if using in an existing project
	- delete or edit the index.html file as you like
- widget will be placed inside element with id `asc-engine-layer-container` (so you need one of those)
- to scale the widget, change the number inside of `renderer.setSize` (line 871 of `Stick-Figure-Jumping-Widget.index.js`)
- link the script `Stick-Figure-Jumping-Widget.index.js` to your html file
- stylesheet must be linked for the spacing and formatting to appear correctly (`Stick-Figure-Widget-Styles.css`)

If you are wanting to edit the code, keep everything and edit files in src. This project is set up to run locally using npm and compiles the typescript to JavaScript so it works with html (typescript files are in src, JavaScript is in dist)


![An image of the game during play](<Screenshot 2026-12-30 142231.png>)
