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

    // function to check if there are ships in shipyard
    const shipsInShipyard = () => {
        return shipyardContainerDOM.children.length? true: false;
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

    const changeOrientation = (event) => {
        let keyPress = event.key;
        console.log(keyPress);
    }

    const dragEnterTarget = (event) => {
        const tile = event.target;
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

            if (adjacentTile === null) break;
            adjacentTile.classList.add("tile-selected");
            tilesSelected.push(adjacentTile);
        }
        

        // add class to highlight selected tiles
        tilesSelected.forEach(tileSelected => {
            tileSelected.classList.add("tile-selected");
        })

    }

    const dragOutTArget = (event) => {
       // remove selected tile from target
        playerTilesDOM.forEach(tileSelected => {
            tileSelected.classList.remove("tile-selected");
        })
    }

    // functions to enable or disable ship movement
    const enableShipPlacement = () => {
        // make each ship element dragabble
        ships.forEach(ship => {
            ship.setAttribute("draggable", "true");
            // Add drag event listener to ship
            ship.addEventListener("dragstart", startDragShip);
            ship.addEventListener("drag", (event) => {
                event.preventDefault();
                
                if(event.ctrlKey) {
                    console.log(event.target);
                }
            })
            ship.addEventListener("dragend",endDragShip);
        })
        console.log(playerTilesDOM);
        // event listener for player board
        playerTilesDOM.forEach(tile => {
            tile.addEventListener("dragenter", dragEnterTarget);
            tile.addEventListener("dragleave", dragOutTArget);
        });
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
        shipsInShipyard,
        enableShipPlacement,
        disableShipPlacement,
    }
})();
