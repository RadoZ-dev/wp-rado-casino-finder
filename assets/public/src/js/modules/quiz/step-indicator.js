( () => {
    window.addEventListener( 'load', () => {
        const quiz = document.querySelector( '.online-casino-finder-quiz' );
        if ( ! quiz ) return;

        const indicators = quiz.querySelectorAll( '.online-casino-finder-quiz__step-indicator-item' );

        const createConnectingLines = () => {
            indicators.forEach( ( indicator, index ) => {
                if ( index < indicators.length - 1 ) {
                    const lineDiv = document.createElement( 'div' );
                    lineDiv.className = 'online-casino-finder-quiz__step-indicator-connecting-line';
                    indicator.prepend( lineDiv );
                }
            } );
        };

        const positionConnectingLines = () => {
            indicators.forEach( ( indicator, index ) => {
                if ( index >= indicators.length - 1 ) return;
                
                const currentNumber = indicator.querySelector( '.online-casino-finder-quiz__step-indicator-number' );
                
                if ( ! currentNumber ) return;
                
                const numberHeight = currentNumber.offsetHeight;
                const fontSize = parseFloat( window.getComputedStyle( indicator ).fontSize );
                const lineHeightPx = fontSize * 0.25;
                const bottomPosition = ( numberHeight / 2 ) - ( lineHeightPx / 2 );
                
                const lineDiv = indicator.querySelector( '.online-casino-finder-quiz__step-indicator-connecting-line' );
                if ( lineDiv ) {
                    lineDiv.style.bottom = `${bottomPosition}px`;
                }
            } );
        };

        const updateIndicatorStates = ( currentIndex ) => {
            indicators.forEach( ( indicator, idx ) => {
                indicator.classList.remove( 'is-active', 'is-completed' );
                if ( idx < currentIndex ) {
                    indicator.classList.add( 'is-completed' );
                }
            } );
            
            if ( indicators[ currentIndex ] ) {
                indicators[ currentIndex ].classList.add( 'is-active' );
            }
        };

        const setAllCompleteExceptLast = () => {
            indicators.forEach( ( indicator, idx ) => {
                indicator.classList.remove( 'is-active' );
                if ( idx < indicators.length - 1 ) {
                    indicator.classList.add( 'is-completed' );
                }
            } );
            indicators[ indicators.length - 1 ].classList.add( 'is-active' );
        };

        // Initialize
        createConnectingLines();
        positionConnectingLines();

        window.addEventListener( 'resize', positionConnectingLines );

        // Expose API
        window.QuizStepIndicator = {
            updateStates: updateIndicatorStates,
            setAllCompleteExceptLast: setAllCompleteExceptLast
        };
    } );
} )();
