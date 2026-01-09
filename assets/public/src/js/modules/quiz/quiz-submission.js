( () => {
    window.addEventListener( 'load', () => {
        const quiz = document.querySelector( '.online-casino-finder-quiz' );
        if ( ! quiz ) return;

        const submitQuiz = () => {
            if ( ! window.QuizFormHandler ) return;

            const answers = window.QuizFormHandler.collectAnswers();
            const data = new FormData();

            data.append( 'action', 'wp_rado_casino_finder_get_quiz_result' );

            Object.entries( answers ).forEach( ( [ key, value ] ) => {
                data.append( key, value );
            } );

            if ( window.QuizStepIndicator ) {
                window.QuizStepIndicator.setAllCompleteExceptLast();
            }

            if ( typeof wpRadoCasinoFinderQuiz === 'undefined' ) {
                console.error( 'wpRadoCasinoFinderQuiz is not defined' );
                alert( 'Configuration error. Please refresh the page.' );
                return;
            }

            fetch( wpRadoCasinoFinderQuiz.ajaxUrl, {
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
                handleResponse( res );
            } )
            .catch( ( error ) => {
                console.error( 'Quiz submission error:', error );
                handleError();
            } );
        };

        const handleResponse = ( res ) => {
            if ( ! window.QuizFormHandler || ! window.QuizResultRenderer || ! window.QuizStepManager ) return;

            window.QuizFormHandler.hideForm();

            if ( res.success && res.data && res.data.casino ) {
                window.QuizResultRenderer.renderCasinoResult( res.data.casino );
            } else if ( res.data && res.data.message ) {
                window.QuizResultRenderer.renderMessage( res.data.message );
            } else {
                window.QuizResultRenderer.renderMessage( 'An error occurred. Please try again.' );
            }

            window.QuizStepManager.setShowingResults( true );
            
            if ( window.QuizStepIndicator ) {
                const totalSteps = window.QuizStepManager.getTotalSteps();
                window.QuizStepManager.setActiveStep( totalSteps );
            }
        };

        const handleError = () => {
            if ( ! window.QuizFormHandler || ! window.QuizResultRenderer ) return;

            window.QuizFormHandler.hideForm();
            window.QuizResultRenderer.renderMessage( 'An error occurred. Please try again.' );
        };

        // Expose API
        window.QuizSubmission = {
            submit: submitQuiz
        };
    } );
} )();
