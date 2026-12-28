export const GameDom = (()=>{
    // Game board elements
    const playerBoardDOM = document.querySelector("#player .board-tiles");
    const opponentBoardDOM = document.querySelector("#opponent .board-tiles"); 
    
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
    
    // functions to enable or disable ship movement
    const enableShipPlacement = () => {
        // make each ship element dragabble
        ships.forEach(ship => {
            ship.setAttribute("draggable", "true");
            // Add drag event listener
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
        shipsInShipyard,
        enableShipPlacement,
        disableShipPlacement
    }
})();
