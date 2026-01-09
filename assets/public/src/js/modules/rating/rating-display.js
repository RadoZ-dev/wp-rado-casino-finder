( () => {
    window.addEventListener( 'load', () => {
        const renderStars = ( container, rating, interactive = false ) => {
            const fullStars = Math.floor( rating );
            const hasHalfStar = ( rating % 1 ) >= 0.5;
            
            container.innerHTML = '';
            
            for ( let i = 1; i <= 5; i++ ) {
                const star = document.createElement( 'span' );
                star.className = 'casino-rating-star';
                star.dataset.value = i;
                
                if ( i <= fullStars ) {
                    star.classList.add( 'is-full' );
                } else if ( i === fullStars + 1 && hasHalfStar ) {
                    star.classList.add( 'is-half' );
                } else {
                    star.classList.add( 'is-empty' );
                }
                
                if ( interactive ) {
                    star.classList.add( 'is-interactive' );
                }
                
                star.innerHTML = '★';
                
                container.appendChild( star );
            }
        };
        
        const initializeRatings = () => {
            document.querySelectorAll( '.casino-rating-container' ).forEach( container => {
                const currentRating = parseFloat( container.dataset.currentRating || 0 );
                const isInteractive = container.classList.contains( 'casino-rating-interactive' );
                renderStars( container, currentRating, isInteractive );
            } );
        };
        
        initializeRatings();
        
        window.CasinoRatingDisplay = {
            renderStars,
            initializeRatings
        };
    } );
} )();
