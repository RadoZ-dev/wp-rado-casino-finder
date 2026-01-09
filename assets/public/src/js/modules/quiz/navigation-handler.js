( () => {
    window.addEventListener( 'load', () => {
        const quiz = document.querySelector( '.online-casino-finder-quiz' );
        if ( ! quiz ) return;

        const backBtn = quiz.querySelector( '.online-casino-finder-quiz__back-button' );
        const startOverBtn = quiz.querySelector( '.online-casino-finder-quiz__start-over-button' );
        const steps = quiz.querySelectorAll( '.online-casino-finder-quiz__quiz-step' );

        if ( backBtn ) {
            backBtn.addEventListener( 'click', () => {
                if ( ! window.QuizStepManager ) return;

                if ( window.QuizStepManager.getCurrentStep() === 0 ) return;

                if ( window.QuizStepManager.isShowingResults() ) {
                    if ( window.QuizResultRenderer ) {
                        window.QuizResultRenderer.restoreOriginalContent();
                    }
                    window.QuizStepManager.setShowingResults( false );
                    
                    if ( window.QuizFormHandler ) {
                        window.QuizFormHandler.showForm();
                    }
                    
                    window.QuizStepManager.setActiveStep( window.QuizStepManager.getCurrentStep() );
                    return;
                }

                window.QuizStepManager.goToPreviousStep();
            } );
        }

        if ( startOverBtn ) {
            startOverBtn.addEventListener( 'click', () => {
                if ( ! window.QuizStepManager ) return;

                if ( window.QuizResultRenderer ) {
                    window.QuizResultRenderer.restoreOriginalContent();
                }
                
                window.QuizStepManager.setShowingResults( false );

                if ( window.QuizFormHandler ) {
                    window.QuizFormHandler.resetForm();
                    window.QuizFormHandler.showForm();
                }

                window.QuizStepManager.resetToFirstStep();

                if ( window.QuizStepIndicator ) {
                    window.QuizStepIndicator.updateStates( 0 );
                }
            } );
        }
    } );
} )();
