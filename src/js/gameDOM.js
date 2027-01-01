export const GameDom = (()=>{
    // Game board elements
    const playerBoardDOM = document.querySelector("#player .board-tiles");
    const opponentBoardDOM = document.querySelector("#opponent .board-tiles"); 
    let playerTilesDOM;

    // Ship elements
    const cruiserDOM = document.querySelector("#cruiser");
    const battleshipDOM = document.querySelector("#battleship");
    const destroyerDOM = document.querySelector("#destroyer");
    const carrierDOM = document.querySelector("#carrier");
    const submarineDOM = document.querySelector("#submarine");
    const ships = [cruiserDOM, battleshipDOM, destroyerDOM, carrierDOM, submarineDOM]

    // Ships shipyard container
    const shipyardContainerDOM = document.querySelector(".ships");

    // function to generate tiles and append to board
    const renderBoardTiles = (board) => {
        for(let i = 1; i <= 10; i++) {
            for(let j = 1; j <= 10; j++ ) {
                // create tile element
                let tile = document.createElement("div");
                tile.classList.add("tile");
                // set x and y coordinates
                tile.setAttribute("x-coor", String(j));
                tile.setAttribute("y-coor", String(i));
                //append to player gameboard
                board.appendChild(tile);
            }
        }       
    }

    // render game board function
    const renderGameBoard = () => {
        renderBoardTiles(playerBoardDOM);
        renderBoardTiles(opponentBoardDOM);

        // select created tiles for later
        playerTilesDOM = playerBoardDOM.querySelectorAll(".tile");
    }

    // functions to create miss and hit dots
    const createHitDot = () => {
        let hitDot = document.createElement("div");
        hitDot.classList.add("hit-dot");
        return hitDot;
    } 

    const createMissDot = () => {
        let missDot = document.createElement("div");
        missDot.classList.add("miss-dot");
        return missDot;
    }

    // function to clear opponent and player board
    const clearGameBoard = () => {
        opponentBoardDOM.innerHTML = "";
        playerBoardDOM.innerHTML = "";
    } 
    
    // functions to move ships and place in board
    let shipSelected, tilesSelected;
    let dragging = false;


    const startDragShip = (event) => {
        // hide ship from shipyard
        const ship = event.target;
        shipSelected = ship;
        dragging = true;
        ship.classList.add("dragging")
    }
    
    const endDragShip = (event) => {
        const ship = event.target;
        ship.classList.remove("dragging")
        dragging = false;
        ship.setAttribute("orientation", "horizontal");
    }

    const dragEnterTarget = (event) => {
        const tile = event.target;
        if (tile.classList.contains("boat-dot")) return;
        
        tile.classList.add("tile-selected");

        // select tile to the right if ship orientation is horizontal
        let shipLength = +shipSelected.getAttribute("ship-length")
        let shipOrientation = shipSelected.getAttribute("orientation");

        tilesSelected = [tile];

        let xCoor = +tile.getAttribute("x-coor");
        let yCoor = +tile.getAttribute("y-coor");

        for(let i = 1; i < shipLength; i++) {
            let tileQueryCoordinates = shipOrientation === "horizontal"? 
            `[x-coor="${xCoor + i}"][y-coor="${yCoor}"]`:
            `[x-coor="${xCoor}"][y-coor="${yCoor + i}"]`
            let adjacentTile = playerBoardDOM.querySelector(tileQueryCoordinates);

            if (adjacentTile === null || adjacentTile.getAttribute("occupied") === "true") break;
            adjacentTile.classList.add("tile-selected");
            tilesSelected.push(adjacentTile);

            console.log("valid-tile");
        }
        
    }

    const dragOutTArget = (event) => {
       // remove selected tile from target
        playerTilesDOM.forEach(tileSelected => {
            tileSelected.classList.remove("tile-selected");
        })
    }

    const shipDrop = (event) => {
        event.preventDefault();
        // verify that ship length is equal to amount of tiles selected
        if (+shipSelected.getAttribute("ship-length") !== tilesSelected.length) { 
            tilesSelected.forEach(tile => {
                tile.classList.remove("tile-selected")
            });
            return;
        }
        // change tiles selected to ship design 
        tilesSelected.forEach(tileSelected => {
            // add class to style tile
            tileSelected.classList.add("ship-tile");
            // add dot to show ship dot
            let shipDot = document.createElement("div");
            shipDot.classList.add("boat-dot"); 
            tileSelected.appendChild(shipDot);
            tileSelected.setAttribute("occupied", "true")
        })
       shipSelected.parentNode.removeChild(shipSelected);
    }

    const dragShip = (event) => {
        
    }

    // functions to enable or disable ship movement
    const enableShipPlacement = () => {
        // make each ship element dragabble
        ships.forEach(ship => {
            ship.setAttribute("draggable", "true");
            // Add drag event listener to ship
            ship.addEventListener("dragstart", startDragShip);
            ship.addEventListener("drag", dragShip);
            ship.addEventListener("dragend",endDragShip);
        })

        // event listener for player board
        playerTilesDOM.forEach(tile => {
            tile.addEventListener("dragenter", dragEnterTarget);
            tile.addEventListener("dragleave", dragOutTArget);
            tile.addEventListener("dragover", (e) => {
                e.preventDefault();
            });
            tile.addEventListener("drop",shipDrop);
        });

        // event listener to handle ship rotation
        let shiftHeld = false;
        document.addEventListener('dragover', (e) => {
            e.preventDefault();

            if(e.shiftKey) {
                if (!shiftHeld) {
                   if (shipSelected.getAttribute("orientation") === "horizontal") {
                        shipSelected.setAttribute("orientation", "vertical");
                    } else {
                        shipSelected.setAttribute("orientation", "horizontal");
                    }
                    shiftHeld = true;
                }
            } else {
                shiftHeld = false;
            }
        })

    }




    const disableShipPlacement = () => {
        ships.forEach(ship => {
            ship.removeAttribute("draggable");
            // remove drag event listener
        })
    }
    
    return {
        renderGameBoard,
        clearGameBoard,
        createHitDot,
        createMissDot,
        enableShipPlacement,
        disableShipPlacement,
    }
})();
