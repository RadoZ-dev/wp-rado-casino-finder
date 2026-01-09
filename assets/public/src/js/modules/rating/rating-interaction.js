( () => {
    window.addEventListener( 'load', () => {
        const ratingContainers = document.querySelectorAll( '.casino-rating-interactive' );
        
        ratingContainers.forEach( container => {
            let hoveredRating = 0;
            
            container.addEventListener( 'mousemove', ( e ) => {
                const star = e.target.closest( '.casino-rating-star' );
                if ( ! star ) return;
                
                const starValue = parseInt( star.dataset.value );
                const rect = star.getBoundingClientRect();
                const mouseX = e.clientX - rect.left;
                const isLeftHalf = mouseX < rect.width / 2;
                
                hoveredRating = isLeftHalf ? starValue - 0.5 : starValue;
                
                if ( window.CasinoRatingDisplay ) {
                    window.CasinoRatingDisplay.renderStars( container, hoveredRating, true );
                }
            } );
            
            container.addEventListener( 'mouseleave', () => {
                const currentRating = parseFloat( container.dataset.currentRating || 0 );
                if ( window.CasinoRatingDisplay ) {
                    window.CasinoRatingDisplay.renderStars( container, currentRating, true );
                }
            } );
            
            container.addEventListener( 'click', ( e ) => {
                const star = e.target.closest( '.casino-rating-star' );
                if ( star && hoveredRating > 0 ) {
                    if ( window.CasinoRatingSubmission ) {
                        window.CasinoRatingSubmission.submit( container, hoveredRating );
                    }
                }
            } );
        } );
    } );
} )();
