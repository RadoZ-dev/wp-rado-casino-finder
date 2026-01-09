( () => {
    window.addEventListener( 'load', () => {
        const quiz = document.querySelector( '.online-casino-finder-quiz' );
        if ( ! quiz ) return;

        const resultDiv = quiz.querySelector( '.online-casino-finder-quiz__result' );
        const steps = quiz.querySelectorAll( '.online-casino-finder-quiz__quiz-step' );

        let originalLastStepHTML = steps[ steps.length - 1 ].innerHTML;
        let originalResultHTML = resultDiv.innerHTML;

        const showResult = () => {
            resultDiv.style.display = 'flex';
        };

        const hideResult = () => {
            resultDiv.style.display = 'none';
        };

        const renderCasinoResult = ( casino ) => {
            const logoImg = resultDiv.querySelector( '.online-casino-finder-quiz__result-casino-logo' );
            const logoLink = resultDiv.querySelector( '.online-casino-finder-quiz__result-logo' );
            const slotGamesCount = resultDiv.querySelector( '.online-casino-finder-quiz__result-slot-games-count' );
            const packagesValue = resultDiv.querySelector( '.online-casino-finder-quiz__result-packages-yes-or-no' );
            const vipValue = resultDiv.querySelector( '.online-casino-finder-quiz__result-vip-yes-or-no' );
            const offer = resultDiv.querySelector( '.online-casino-finder-quiz__result-offer' );
            const bonusCode = resultDiv.querySelector( '.online-casino-finder-quiz__result-bonus-code' );
            const postLink = resultDiv.querySelector( '.online-casino-finder-quiz__result-post-link' );
            const affiliateBtn = resultDiv.querySelector( '.online-casino-finder-quiz__result-affiliate-button' );
            const casinoNameSpans = resultDiv.querySelectorAll( '.online-casino-finder-quiz__casino-name' );
            
            if ( logoImg && casino.logo ) {
                logoImg.src = casino.logo;
                logoImg.alt = casino.name;
            }
            
            if ( logoLink && casino.affiliateLink ) {
                logoLink.href = casino.affiliateLink;
            }
            
            if ( slotGamesCount ) {
                slotGamesCount.textContent = casino.numberOfSlotGames || '0';
            }
            
            if ( packagesValue ) {
                packagesValue.textContent = casino.packages || 'N/A';
            }
            
            if ( vipValue ) {
                vipValue.textContent = casino.vip || 'N/A';
            }
            
            if ( offer ) {
                offer.textContent = casino.offer || '';
            }
            
            if ( bonusCode ) {
                bonusCode.textContent = casino.bonusCode || '';
                
                bonusCode.style.cursor = 'pointer';
                bonusCode.addEventListener( 'click', () => {
                    const originalText = bonusCode.textContent;
                    
                    navigator.clipboard.writeText( originalText ).then( () => {
                        bonusCode.textContent = 'COPIED!';
                        
                        setTimeout( () => {
                            bonusCode.textContent = originalText;
                        }, 2000 );
                    } ).catch( err => {
                        console.error( 'Failed to copy:', err );
                    } );
                } );
            }
            
            if ( postLink ) {
                postLink.href = casino.permalink;
            }
            
            if ( casinoNameSpans.length > 0 ) {
                casinoNameSpans.forEach( span => {
                    span.textContent = casino.name;
                } );
            }
            
            if ( affiliateBtn && casino.affiliateLink ) {
                affiliateBtn.href = casino.affiliateLink;
            }

            showResult();
        };

        const renderMessage = ( message ) => {
            resultDiv.innerHTML = '<p style="text-align: center; padding: 2em;">' + message + '</p>';
            resultDiv.style.display = 'block';
        };

        const restoreOriginalContent = () => {
            const lastStep = steps[ steps.length - 1 ];
            lastStep.innerHTML = originalLastStepHTML;
            resultDiv.innerHTML = originalResultHTML;
            hideResult();
        };

        // Expose API
        window.QuizResultRenderer = {
            renderCasinoResult,
            renderMessage,
            restoreOriginalContent,
            showResult,
            hideResult
        };
    } );
} )();
