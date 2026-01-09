( () => {
    window.addEventListener( 'load', () => {
        const submit = ( container, rating ) => {
            const postId = container.dataset.postId;
            const nonce = container.dataset.nonce;
            
            if ( ! postId || ! nonce ) {
                console.error( 'Missing post ID or nonce' );
                return;
            }
            
            if ( typeof wpRadoCasinoRating === 'undefined' ) {
                console.error( 'wpRadoCasinoRating is not defined' );
                return;
            }
            
            const data = new FormData();
            data.append( 'action', 'wp_rado_casino_submit_rating' );
            data.append( 'post_id', postId );
            data.append( 'rating', rating );
            data.append( 'nonce', nonce );
            
            container.classList.add( 'is-submitting' );
            
            fetch( wpRadoCasinoRating.ajaxUrl, {
                method: 'POST',
                credentials: 'same-origin',
                body: data
            } )
            .then( res => {
                if ( ! res.ok ) {
                    throw new Error( `Network response was not ok: ${res.status} ${res.statusText}` );
                }
                return res.json();
            } )
            .then( res => {
                container.classList.remove( 'is-submitting' );
                
                if ( res.success ) {
                    container.dataset.currentRating = rating;
                    container.classList.remove( 'casino-rating-interactive' );
                    container.classList.add( 'casino-rating-readonly' );
                    
                    if ( window.CasinoRatingDisplay ) {
                        window.CasinoRatingDisplay.renderStars( container, rating, false );
                    }
                    
                    updateAverageDisplay( container, res.data.average, res.data.count );
                    showSuccessMessage( container );
                } else {
                    alert( res.data.message || 'Failed to submit rating' );
                    
                    const currentRating = parseFloat( container.dataset.currentRating || 0 );
                    if ( window.CasinoRatingDisplay ) {
                        window.CasinoRatingDisplay.renderStars( container, currentRating, true );
                    }
                }
            } )
            .catch( err => {
                container.classList.remove( 'is-submitting' );
                console.error( 'Rating submission error:', err );
                alert( 'An error occurred. Please try again.' );
                
                const currentRating = parseFloat( container.dataset.currentRating || 0 );
                if ( window.CasinoRatingDisplay ) {
                    window.CasinoRatingDisplay.renderStars( container, currentRating, true );
                }
            } );
        };
        
        const updateAverageDisplay = ( container, average, count ) => {
            const wrapper = container.closest( '.casino-rating-wrapper' );
            if ( ! wrapper ) return;
            
            const avgDisplay = wrapper.querySelector( '.casino-rating-average' );
            const countDisplay = wrapper.querySelector( '.casino-rating-count' );
            
            if ( avgDisplay ) {
                avgDisplay.textContent = average.toFixed( 1 );
            }
            
            if ( countDisplay ) {
                const ratingText = count === 1 ? 'rating' : 'ratings';
                countDisplay.textContent = `(${count} ${ratingText})`;
            }
        };
        
        const showSuccessMessage = ( container ) => {
            const wrapper = container.closest( '.casino-rating-wrapper' );
            if ( ! wrapper ) return;
            
            const existingNotice = wrapper.querySelector( '.casino-rating-notice' );
            if ( existingNotice ) return;
            
            const notice = document.createElement( 'p' );
            notice.className = 'casino-rating-notice';
            notice.textContent = 'Thank you for rating!';
            wrapper.appendChild( notice );
        };
        
        window.CasinoRatingSubmission = {
            submit
        };
    } );
} )();
