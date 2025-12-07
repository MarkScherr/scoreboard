function addScoreBoard(isFoosball) {
    let game = isFoosball ? 'Foosball' : 'Shuffle'
    let list = game.toLowerCase() + 'HighScoreList';
    $('#center' + game + 'Div').append('<div class="players-container"><ul id="' + list + '" class="list-unstyled players"></ul></div>');
    let highScores = []
    $.ajax({
        type: 'GET',
        url: BASE_URL + '/user/highScores/' + isFoosball,
        success: function(resultList){
            $.each(resultList, function(index, type) {
                currentMap = new Map();
                currentMap.set('userName', type.userName);
                currentMap.set('wins', type.wins);
                currentMap.set('weightedRanking', type.weightedRanking);
//                if (highScores.length <= TOP_SCORE_MAXIMUM) {
                    highScores.push(currentMap);
//                }
            });
            updateHighScoreDisplay(highScores, list);
        },
        error: function() {
        }
    });
}

function updateHighScoreDisplay(highScores, list) {
    const highScoreList = $('#'+ list);
    let index = 0;
    highScores.forEach((map) => {
        console.log(map.get('userName'));
        index++;
        highScoreList.append(
            '<li><h3>' + index + '. '+ map.get('userName') + ': ' +
            map.get('weightedRanking') + ' points</h3></li>');
    });
    scrollHighScores(list);
}

function scrollHighScores(listId, scrollSpeed = 30) {
    const ul = document.getElementById(listId);
    if (!ul) return;

    const container = ul.parentElement;
    const liHeight = ul.querySelector('li')?.offsetHeight || 30; // default if not found
    let top = 0;

    ul.style.position = 'relative';
    ul.style.top = top + 'px';

    const interval = setInterval(() => {
        top -= 1;
        ul.style.top = top + 'px';

        // Reset when all items have scrolled past container
        if (Math.abs(top) >= ul.offsetHeight) {
            top = container.offsetHeight; // start again from top
        }
    }, scrollSpeed);
}
