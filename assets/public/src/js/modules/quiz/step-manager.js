( () => {
    window.addEventListener( 'load', () => {
        const quiz = document.querySelector( '.online-casino-finder-quiz' );
        if ( ! quiz ) return;

        const steps = quiz.querySelectorAll( '.online-casino-finder-quiz__quiz-step' );
        const backBtn = quiz.querySelector( '.online-casino-finder-quiz__back-button' );
        const startOverBtn = quiz.querySelector( '.online-casino-finder-quiz__start-over-button' );

        let currentStep = 0;
        const totalSteps = steps.length;
        let isShowingResults = false;

        const setActiveStep = ( index ) => {
            steps.forEach( s => s.classList.remove( 'is-active' ) );

            if ( steps[ index ] ) {
                steps[ index ].classList.add( 'is-active' );
            }

            if ( window.QuizStepIndicator ) {
                window.QuizStepIndicator.updateStates( index );
            }

            if ( index > 0 && ! isShowingResults ) {
                backBtn.style.display = 'flex';
            } else {
                backBtn.style.display = 'none';
            }

            if ( index > 0 ) {
                startOverBtn.disabled = false;
            } else {
                startOverBtn.disabled = true;
            }
        };

        const goToNextStep = () => {
            if ( currentStep < totalSteps - 1 ) {
                currentStep++;
                setActiveStep( currentStep );
                return false;
            }
            return true;
        };

        const goToPreviousStep = () => {
            if ( currentStep === 0 ) return;

            currentStep--;
            
            const radios = steps[ currentStep ].querySelectorAll( 'input[type="radio"]' );
            radios.forEach( r => r.checked = false );
            
            setActiveStep( currentStep );
        };

        const resetToFirstStep = () => {
            currentStep = 0;

            steps.forEach( s => s.classList.remove( 'is-active' ) );
            steps[ 0 ].classList.add( 'is-active' );
            
            backBtn.style.display = 'none';
            startOverBtn.disabled = true;
        };

        const setShowingResults = ( showing ) => {
            isShowingResults = showing;
        };

        const getCurrentStep = () => currentStep;

        const getTotalSteps = () => totalSteps;

        // Initialize
        setActiveStep( 0 );

        // Expose API
        window.QuizStepManager = {
            setActiveStep,
            goToNextStep,
            goToPreviousStep,
            resetToFirstStep,
            setShowingResults,
            getCurrentStep,
            getTotalSteps,
            isShowingResults: () => isShowingResults
        };
    } );
} )();
